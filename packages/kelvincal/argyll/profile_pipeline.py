"""Component 2 (Backend): Orchestration of the ArgyllCMS pipeline (targen -> dispread -> colprof)."""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import time
from typing import Callable

from kelvincal.argyll import processes
from kelvincal.argyll.dispread_runner import PipelineCancelled, run_dispread, terminate
from kelvincal.argyll.spotread_session import DEFAULT_DISPLAY_TYPE
from kelvincal.core.i18n import translate
from kelvincal.core.paths import user_icc_dir


PATCH_PROGRESS_RE = re.compile(r"patch\s+(\d+)\s+of\s+(\d+)", re.IGNORECASE)

# colprof -a values. "X" builds a cLUT (+ matrix fallback), "s" a shaper+matrix profile and "m" a
# pure matrix+gamma profile. Pure matrix only fits displays with clean power-law channels; on a
# QD-OLED it mis-fits badly (measured avg err 31.8) where shaper+matrix fits cleanly (avg err 0.72).
PROFILE_TYPE_CLUT = "X"
PROFILE_TYPE_SHAPER = "s"
PROFILE_TYPE_MATRIX = "m"
PROFILE_TYPES = (PROFILE_TYPE_CLUT, PROFILE_TYPE_SHAPER, PROFILE_TYPE_MATRIX)

# colprof -v prints a final fit summary; above this average CIEDE2000 error the profile is usable but
# the fit is poor, so the run warns instead of failing.
FIT_ERROR_WARN_THRESHOLD = 3.0

# "Profile check complete, peak err = 0.72, avg err = 0.31, RMS = 0.40" (colprof -v). Older/newer
# builds spell the same numbers "max. = ... avg. = ...", so both forms are accepted.
FIT_ERROR_RE = re.compile(
    r"(?:peak\s+err|max\.?)\s*=\s*([0-9]*\.?[0-9]+)\s*,\s*"
    r"(?:avg\s+err|avg\.?)\s*=\s*([0-9]*\.?[0-9]+)\s*,\s*"
    r"RMS\s*=\s*([0-9]*\.?[0-9]+)",
    re.IGNORECASE,
)


@dataclass
class FitError:
    """The fit summary colprof prints with -v (CIEDE2000 errors over the measured patches)."""

    peak: float
    avg: float
    rms: float


def parse_fit_error(output: str) -> FitError | None:
    """Returns the last fit summary in `output`, or None when colprof printed none."""
    matches = FIT_ERROR_RE.findall(output or "")
    if not matches:
        return None
    peak, avg, rms = matches[-1]
    return FitError(peak=float(peak), avg=float(avg), rms=float(rms))


def evaluate_fit(
    output: str, on_status_fn: Callable[[str], None] | None = None
) -> tuple[FitError | None, str | None]:
    """Parses colprof's fit summary and returns (fit, warning); warns above FIT_ERROR_WARN_THRESHOLD.

    A poor fit is reported, never raised: the profile is still written and may be the best available.
    """
    fit = parse_fit_error(output)
    if fit is None or fit.avg <= FIT_ERROR_WARN_THRESHOLD:
        return fit, None
    warning = translate(
        "Pipeline",
        "colprof fit is poor: average error {avg:.2f} (warning above {limit:.1f}). "
        "The profile was written, but consider a different profile type or more patches.",
    ).format(avg=fit.avg, limit=FIT_ERROR_WARN_THRESHOLD)
    if on_status_fn:
        on_status_fn(warning)
    return fit, warning


def colprof_command(config: "ProfileConfig", staged_icc: Path, base_path: Path, timestamp: str) -> list[str]:
    """The colprof argv for `config`; `-v` is required for the fit summary that `evaluate_fit` parses."""
    return [
        "colprof",
        "-v",
        f"-q{config.profile_quality}",
        f"-a{config.profile_type}",
        "-D",
        f"KelvinCal {config.monitor_name} ({timestamp})",
        "-O",
        str(staged_icc),
        str(base_path),
    ]


def targen_layout(patch_count: int) -> tuple[int, int, int]:
    """Returns (single_steps -s, gray_steps -g, multi_steps -m) for a targen run with `-f patch_count`.

    `-f` is the total patch count, so every fixed patch (gray ramp, cube grid) is taken from the
    adaptive full-spread budget. The fixed share is kept small: about 20 % gray steps (17..52) and a
    coarse cube grid, so that roughly 60 % of a 175-patch set remains for `-G` optimized spread patches.
    """
    gray_steps = max(17, min(52, round(patch_count * 0.2)))
    if patch_count >= 800:
        multi_steps = 5
    elif patch_count >= 400:
        multi_steps = 4
    elif patch_count >= 100:
        multi_steps = 3
    else:
        multi_steps = 2
    return 5, gray_steps, multi_steps


@dataclass
class ProfileConfig:
    """Configuration for a display calibration and profiling run."""

    monitor_name: str
    patch_count: int = 175              # Number of test patches for targen (-f)
    gamma: float = 2.2
    tone_curve: str = "gamma"           # "gamma", "srgb", "bt1886", "lstar"
    whitepoint_xy: tuple[float, float] | None = None
    workflow: str = "ddc"               # "ddc" | "software" | "profile"
    cal_path: Path | None = None        # .cal file from dispcal (Phase 1s, software workflow)
    observer: str | None = None         # spotread/dispread/dispcal -Q observer (e.g. "2015_2")
    profile_quality: str = "h"          # colprof -q (l=low, m=medium, h=high, u=ultra)
    profile_type: str = PROFILE_TYPE_CLUT  # colprof -a (X = cLUT + Matrix, s = Shaper + Matrix, m = Matrix)
    display_type: str = DEFAULT_DISPLAY_TYPE  # dispread -y ("" = none; see spotread_session.DEFAULT_DISPLAY_TYPE)
    ccss_path: str | None = None
    output_dir: Path = field(default_factory=user_icc_dir)


@dataclass
class StagedProfile:
    """Holds a newly generated ICC profile and its .ti3 measurements in a temporary staging directory."""

    staging_dir: Path
    staged_icc_path: Path
    ti3_path: Path
    suggested_output_path: Path
    cal_path: Path | None = None
    fit_error: FitError | None = None
    fit_warning: str | None = None

    def save_to(self, destination: Path | None = None) -> Path:
        """Copies the staged ICC profile to its final destination and cleans up the staging directory."""
        dest = destination or self.suggested_output_path
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(self.staged_icc_path, dest)
        self.cleanup()
        return dest

    def cleanup(self) -> None:
        """Removes the temporary staging directory."""
        shutil.rmtree(self.staging_dir, ignore_errors=True)


class CalibrationPipeline:
    """Drives targen, dispread (-d dummy -C), and colprof to generate an ICC profile."""

    def __init__(self, config: ProfileConfig) -> None:
        self.config = config

    def generate_staged_profile(
        self,
        update_patch_fn: Callable[[tuple[int, int, int], int, int], None],
        on_status_fn: Callable[[str], None] | None = None,
        cancel_check: Callable[[], bool] | None = None,
        on_measurement_finished: Callable[[], None] | None = None,
        review_measurements: Callable[[Path], None] | None = None,
        on_prompt: Callable[[str, str], bool] | None = None,
    ) -> StagedProfile:
        """Executes Phase 2 (patch measurement) and Phase 3 (ICC profile generation) in a staging folder.

        `cancel_check` is polled while dispread/colprof run; when it returns True the running ArgyllCMS
        process is terminated and `PipelineCancelled` is raised. `on_measurement_finished` is called
        once dispread has completed, right before colprof starts. `review_measurements(ti3_path)` runs
        between both; it may correct the .ti3 in place or raise `PipelineCancelled`.
        """
        def _cancelled() -> bool:
            return cancel_check is not None and cancel_check()

        for tool in ("targen", "dispread", "colprof"):
            if not shutil.which(tool):
                raise RuntimeError(translate("Errors", "ArgyllCMS tool '{tool}' was not found in PATH.").format(tool=tool))

        timestamp = datetime.now().strftime("%Y-%m-%d_%H-%M")
        safe_name = "".join(
            c if c.isalnum() or c in ("-", "_") else "_" for c in self.config.monitor_name
        )
        base_name = f"KelvinCal_{safe_name}_{timestamp}"

        staging_dir = Path(tempfile.mkdtemp(prefix="kelvincal_stage_"))
        try:
            base_path = staging_dir / base_name

            # 1. targen: fixed gray ramp + small cube grid, remaining budget as adaptive full-spread patches (-G)
            if on_status_fn:
                on_status_fn(
                    translate("Pipeline", "Generating {count} test patches with targen...").format(
                        count=self.config.patch_count
                    )
                )
            single_steps, gray_steps, multi_steps = targen_layout(self.config.patch_count)

            subprocess.run(
                [
                    "targen",
                    "-v",
                    "-d",
                    "3",  # RGB Display
                    "-G",  # Good-fit (farthest point) distribution
                    "-e",
                    "4",  # White patches
                    "-B",
                    "1",  # Black patches
                    "-s",
                    str(single_steps),
                    "-g",
                    str(gray_steps),
                    "-m",
                    str(multi_steps),
                    "-f",
                    str(self.config.patch_count),
                    str(base_path),
                ],
                check=True,
                capture_output=True,
                text=True,
            )

            # Read actual patch count from generated .ti1 file (NUMBER_OF_SETS)
            total_patches = self.config.patch_count
            ti1_file = staging_dir / f"{base_name}.ti1"
            if ti1_file.exists():
                m_sets = re.search(
                    r"^NUMBER_OF_SETS\s+(\d+)",
                    ti1_file.read_text(encoding="utf-8", errors="replace"),
                    re.MULTILINE,
                )
                if m_sets:
                    total_patches = int(m_sets.group(1))

            # 2. dispread: Measure patches synchronously via local Unix domain socket + Wayland PatchWindow
            if on_status_fn:
                on_status_fn(
                    translate(
                        "Pipeline",
                        "Starting measurement ({count} patches, -g {gray} -m {multi}) with dispread...",
                    ).format(count=total_patches, gray=gray_steps, multi=multi_steps)
                )

            dispread_opts = ["-Y", "p"]  # Sensor is already placed on screen; skip interactive prompt
            if self.config.display_type:
                dispread_opts.extend(["-y", self.config.display_type])
            if self.config.ccss_path:
                dispread_opts.extend(["-X", self.config.ccss_path])
            if self.config.observer and self.config.observer != "1931_2":
                dispread_opts.extend(["-Q", self.config.observer])
            staged_cal: Path | None = None
            if self.config.cal_path and Path(self.config.cal_path).is_file():
                staged_cal = base_path.with_suffix(".cal")
                if Path(self.config.cal_path).resolve() != staged_cal.resolve():
                    shutil.copy2(self.config.cal_path, staged_cal)
                # With `-d dummy -C hook`, `-k` cannot load a hardware VideoLUT; `-K` applies the 1D
                # calibration curves to the RGB patch values sent to the hook while still embedding the
                # CAL table into the resulting .ti3 so colprof writes the vcgt tag.
                dispread_opts.extend(["-K", str(staged_cal)])
            run_dispread(
                base_path, dispread_opts, total_patches, update_patch_fn, on_status_fn, cancel_check, on_prompt
            )

            staged_icc = staging_dir / f"{base_name}.icc"
            ti3_file = staging_dir / f"{base_name}.ti3"
            if review_measurements:
                review_measurements(ti3_file)
            if on_measurement_finished:
                on_measurement_finished()

            # 3. colprof: Compute the ICC profile inside the staging folder
            if on_status_fn:
                on_status_fn(
                    translate(
                        "Pipeline", "Computing 3D-LUT / Matrix ICC profile with colprof ({name})..."
                    ).format(name=staged_icc.name)
                )
            colprof = subprocess.Popen(
                colprof_command(self.config, staged_icc, base_path, timestamp),
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=True,
            )
            processes.register(colprof)
            colprof_chunks: list[str] = []
            try:
                while True:
                    if _cancelled():
                        raise PipelineCancelled()
                    try:
                        out_tail, _ = colprof.communicate(timeout=0.1)
                        if out_tail:
                            colprof_chunks.append(out_tail)
                        break
                    except subprocess.TimeoutExpired:
                        continue
            except BaseException:
                terminate(colprof)
                raise
            finally:
                processes.unregister(colprof)
            colprof_out = "".join(colprof_chunks)
            if colprof.returncode != 0:
                raise RuntimeError(translate("Errors", "{tool} failed (exit code {code}):\n{output}").format(
                    tool="colprof", code=colprof.returncode, output=colprof_out))

            if not staged_icc.exists():
                raise RuntimeError(translate("Errors", "The ICC profile was not created at {path}.").format(path=staged_icc))

            # Sanity-check the fit colprof reports with -v; a poor fit warns but keeps the profile.
            fit_error, fit_warning = evaluate_fit(colprof_out, on_status_fn)

            suggested_out = self.config.output_dir / f"{base_name}.icc"
            return StagedProfile(
                staging_dir=staging_dir,
                staged_icc_path=staged_icc,
                ti3_path=ti3_file,
                suggested_output_path=suggested_out,
                cal_path=staged_cal,
                fit_error=fit_error,
                fit_warning=fit_warning,
            )
        except Exception:
            shutil.rmtree(staging_dir, ignore_errors=True)
            raise
