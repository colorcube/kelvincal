"""Persistent PTY session for ArgyllCMS `spotread` enabling low-latency single-patch measurements."""

from __future__ import annotations

from contextlib import AbstractContextManager
import os
import pty
import re
import select
import shutil
import subprocess
import time
from typing import Callable

from kelvincal.argyll import processes
from kelvincal.argyll.dispread_runner import PROMPT_CALIBRATE, PROMPT_PLACE, is_argyll_prompt, prompt_kind
from kelvincal.argyll.processes import PipelineCancelled
from kelvincal.core.i18n import translate
from kelvincal.core.models import ColorMeasurement

# spotread/dispread -y: measurement mode / built-in correction of the instrument. For an i1 DisplayPro
# "e" = "LCD White LED IPS" (X-Rite WLED family). The former "l" selected the *CCFL* correction, which shifts
# WLED displays by ≈ 100 K (measured 30.10.2026, see Dokumente/kelvincal-tests/2026-10-30/korrekturen).
# A .ccss/.ccmx passed with -X replaces the built-in correction. The mode is chosen per display in the GUI
# ("" = no -y, for instruments without display types).
DEFAULT_DISPLAY_TYPE = "e"


XYZ_REGEX = re.compile(
    r"Result is XYZ:\s*([-+]?\d+(?:\.\d+)?)\s+([-+]?\d+(?:\.\d+)?)\s+([-+]?\d+(?:\.\d+)?)",
    re.IGNORECASE,
)


def parse_spotread_xyz(output_chunk: str) -> tuple[float, float, float] | None:
    """Extracts the most recently measured XYZ tristimulus values from spotread output."""
    matches = list(XYZ_REGEX.finditer(output_chunk))
    if not matches:
        return None
    last = matches[-1]
    return (float(last.group(1)), float(last.group(2)), float(last.group(3)))


class SpotreadSession(AbstractContextManager["SpotreadSession"]):
    """Keeps `spotread -e` open inside a pseudo-terminal (PTY).

    Advantage: The USB colorimeter (e.g. X-Rite i1 DisplayPro / ColorMunki Display) is opened
    only once on startup, reducing each subsequent reading in binary search to ~0.6–1.5 s.
    """

    def __init__(
        self,
        display_type: str = DEFAULT_DISPLAY_TYPE,
        ccss_path: str | None = None,
        non_adaptive: bool = False,
        settle_before_measure_s: float = 0.15,
        observer: str | None = None,
        cancel_check: Callable[[], bool] | None = None,
        on_prompt: Callable[[str, str], bool] | None = None,
    ) -> None:
        self.display_type = display_type
        self.ccss_path = ccss_path
        self.observer = observer          # spotread -Q (only with spectral data / a .ccss), e.g. "2015_2"
        self.non_adaptive = non_adaptive
        self.settle_before_measure_s = settle_before_measure_s
        # polled while waiting for spotread: a cancelled run must not sit out a hanging reading
        self.cancel_check = cancel_check
        # optional UI callback for interactive calibration prompts (e.g. Spyder X dark cap calibration)
        self.on_prompt = on_prompt
        self._proc: subprocess.Popen[bytes] | None = None
        self._master_fd: int | None = None
        self._calibrated_in_read = False

    def __enter__(self) -> SpotreadSession:
        self.start()
        return self

    def __exit__(self, exc_type, exc_val, exc_tb) -> None:
        self.close()

    def start(self, timeout_s: float = 25.0, retries: int = 3, retry_delay_s: float = 0.8) -> None:
        """Starts `spotread -e` inside a PTY and waits until the reading prompt is ready.

        Retries briefly if `spotread` exits immediately (e.g. USB interface still releasing right after `dispread`).
        If the instrument requires an initial dark/reference calibration (e.g. Datacolor Spyder X), `on_prompt`
        guides the user to close the cap and then place the sensor back on the display.
        """
        spotread_bin = shutil.which("spotread")
        if not spotread_bin:
            raise RuntimeError(translate("Errors", "ArgyllCMS tool '{tool}' was not found in PATH.").format(tool="spotread"))

        cmd = [spotread_bin, "-e"]
        if self.display_type:
            cmd.extend(["-y", self.display_type])
        if self.non_adaptive:
            cmd.extend(["-Y", "A"])
        if self.ccss_path:
            cmd.extend(["-X", self.ccss_path])
        if self.observer and self.observer != "1931_2":
            cmd.extend(["-Q", self.observer])

        last_error: RuntimeError | None = None
        attempts = max(1, retries)
        for attempt in range(attempts):
            if self.cancel_check is not None and self.cancel_check():
                raise PipelineCancelled()
            master_fd, slave_fd = pty.openpty()
            self._proc = subprocess.Popen(
                cmd,
                stdin=slave_fd,
                stdout=slave_fd,
                stderr=slave_fd,
                close_fds=True,
            )
            os.close(slave_fd)
            self._master_fd = master_fd
            processes.register(self._proc)

            # Wait for the complete prompt "take a reading: " (handling any dark/tile calibration prompts first)
            try:
                out = self._read_until(
                    pattern=r"take a reading:\s*$",
                    timeout_s=timeout_s,
                    auto_confirm_prompts=True,
                )
                if re.search(r"take a reading:\s*$", out, re.IGNORECASE):
                    time.sleep(0.10)
                    if self._calibrated_in_read and self.on_prompt is not None:
                        if not self.on_prompt(PROMPT_PLACE, ""):
                            raise PipelineCancelled()
                    return
            except BaseException:
                self.close()
                raise

            try:
                self._proc.wait(timeout=0.5)   # the PTY reports EOF slightly before the exit status
            except subprocess.TimeoutExpired:
                pass
            ended = self._proc.poll() is not None
            self.close()
            message = (translate("Errors", "spotread ended before it was ready (is the sensor connected?). "
                                 "Output:\n{output}") if ended else
                       translate("Errors", "spotread did not get ready within {seconds} s (sensor not "
                                 "responding?). Output:\n{output}"))
            last_error = RuntimeError(message.format(output=out.strip(), seconds=f"{timeout_s:g}"))
            if ended and attempt + 1 < attempts and retry_delay_s > 0:
                time.sleep(retry_delay_s * (attempt + 1))
                continue
            raise last_error

    def _drain_trailing_prompt_bytes(self) -> str:
        """Absorbs trailing prompt lines flushed right after 'hit any key to continue,' (e.g. 'or hit Esc or Q to abort:')."""
        assert self._master_fd is not None
        extra = ""
        while True:
            rlist, _, _ = select.select([self._master_fd], [], [], 0.03)
            if self._master_fd not in rlist:
                break
            try:
                chunk = os.read(self._master_fd, 4096).decode("utf-8", errors="replace")
            except OSError:
                break
            if not chunk:
                break
            extra += chunk
        return extra

    def _read_until(self, pattern: str, timeout_s: float, auto_confirm_prompts: bool = False) -> str:
        assert self._master_fd is not None
        buf = ""
        pending = ""
        self._calibrated_in_read = False
        deadline = time.monotonic() + timeout_s
        regex = re.compile(pattern, re.IGNORECASE | re.DOTALL)
        reading_re = re.compile(r"take a reading:\s*$", re.IGNORECASE)

        while time.monotonic() < deadline:
            if self.cancel_check is not None and self.cancel_check():
                raise PipelineCancelled()
            remaining = max(0.05, deadline - time.monotonic())
            rlist, _, _ = select.select([self._master_fd], [], [], min(0.20, remaining))
            if self._master_fd in rlist:
                try:
                    chunk = os.read(self._master_fd, 4096).decode("utf-8", errors="replace")
                except OSError:
                    break
                if not chunk:
                    break
                buf += chunk
                pending += chunk
                if regex.search(buf):
                    return buf
                if auto_confirm_prompts and is_argyll_prompt(pending) and not reading_re.search(buf):
                    tail = self._drain_trailing_prompt_bytes()
                    if tail:
                        buf += tail
                        pending += tail
                        if regex.search(buf):
                            return buf
                    kind = prompt_kind(pending)
                    prompt_text = pending
                    pending = ""
                    if self.on_prompt is not None:
                        if not self.on_prompt(kind, prompt_text):
                            raise PipelineCancelled()
                    if kind == PROMPT_CALIBRATE:
                        self._calibrated_in_read = True
                    deadline = time.monotonic() + timeout_s
                    try:
                        os.write(self._master_fd, b" ")
                    except OSError:
                        break
        return buf

    def measure_rgb(
        self,
        rgb: tuple[int, int, int],
        show_patch_fn: Callable[[tuple[int, int, int]], None] | None = None,
        timeout_s: float = 45.0,
    ) -> ColorMeasurement:
        """Displays `rgb` in the patch window, triggers `spotread` via Space, and returns ColorMeasurement."""
        if self._master_fd is None or self._proc is None:
            raise RuntimeError("SpotreadSession is not started.")

        if show_patch_fn is not None:
            show_patch_fn(rgb)
        if self.settle_before_measure_s > 0:
            time.sleep(self.settle_before_measure_s)

        # Drain any stale bytes in the PTY buffer
        while True:
            rlist, _, _ = select.select([self._master_fd], [], [], 0.0)
            if not rlist:
                break
            try:
                os.read(self._master_fd, 4096)
            except OSError:
                break

        # Send Space key to trigger measurement; if spotread requests a mid-session dark calibration first
        # (e.g. Spyder X after its cache expires) and returns to `take a reading:` without an XYZ result,
        # ask the user to re-place the sensor, restore the patch, and trigger the actual reading.
        os.write(self._master_fd, b" ")
        out = ""
        for _attempt in range(2):
            out = self._read_until(
                r"(?:Result is XYZ:.*?take a reading:\s*$|Calibration complete.*?take a reading:\s*$)",
                timeout_s=timeout_s,
                auto_confirm_prompts=True,
            )
            xyz = parse_spotread_xyz(out)
            if xyz is not None or not self._calibrated_in_read:
                break
            if self.on_prompt is not None and not self.on_prompt(PROMPT_PLACE, ""):
                raise PipelineCancelled()
            if show_patch_fn is not None:
                show_patch_fn(rgb)
            time.sleep(max(0.30, self.settle_before_measure_s))
            os.write(self._master_fd, b" ")
            xyz = None
        else:
            xyz = parse_spotread_xyz(out)

        if xyz is None:
            if self._proc.poll() is not None:
                raise RuntimeError(translate("Errors", "spotread ended during the measurement (sensor unplugged?). "
                                             "Output:\n{output}").format(output=out.strip()))
            raise RuntimeError(translate("Errors", "Could not read a measurement from spotread (is the sensor connected?). "
                                         "Output:\n{output}").format(output=out))

        return ColorMeasurement(rgb=rgb, X=xyz[0], Y=xyz[1], Z=xyz[2])

    def close(self) -> None:
        """Ends `spotread`: 'q' to the PTY, then SIGTERM/SIGKILL if it does not quit (hanging instrument)."""
        if self._master_fd is not None:
            try:
                os.write(self._master_fd, b"q")
            except OSError:
                pass
            try:
                os.close(self._master_fd)
            except OSError:
                pass
            self._master_fd = None

        if self._proc is not None:
            try:
                self._proc.wait(timeout=2.0)
            except subprocess.TimeoutExpired:
                pass
            processes.terminate(self._proc)
            self._proc = None
