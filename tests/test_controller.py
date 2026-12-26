"""Tests for the Qt-free CalibrationController with a simulated panel, sensor and compositor."""

from __future__ import annotations

import unittest

from kelvincal.core.compositor.base import CompositorBackend, CompositorOutputState
from kelvincal.core.models import ColorMeasurement, D65_X, D65_Y, DDCState, DisplayInfo
from kelvincal.ddc.contrast_optimizer import ContrastOptimizationConfig
from kelvincal.gui.controller import (
    CalibrationCancelled,
    CalibrationController,
    CalibrationObserver,
    CancelToken,
)


class FakePanel:
    """Panel that clips above contrast 72 and whose white chromaticity follows the RGB gains."""

    def __init__(self) -> None:
        self.vcp = {"10": 50, "12": 50, "16": 100, "18": 100, "1A": 100}

    def measure(self, rgb: tuple[int, int, int]) -> ColorMeasurement:
        level = rgb[0] / 255.0
        gain = self.vcp["12"] / 72.0
        Y = 2.8 * self.vcp["10"] * min(1.0, level * gain) ** 2.2
        x = D65_X + (self.vcp["16"] - 92) * 0.0004
        y = D65_Y
        X = x / y * Y
        Z = (1.0 - x - y) / y * Y
        return ColorMeasurement(rgb=rgb, X=X, Y=Y, Z=Z)


class DigitalBrightnessPanel(FakePanel):
    """Brightness is a digital gain here: lowering it shifts the clipping point of the contrast."""

    def clip_contrast(self) -> float:
        return 72.0 - max(0.0, 50 - self.vcp["10"]) / 2

    def measure(self, rgb: tuple[int, int, int]) -> ColorMeasurement:
        saved = self.vcp["12"]
        self.vcp["12"] = round(saved * 72.0 / self.clip_contrast())  # same maths, shifted threshold
        try:
            return super().measure(rgb)
        finally:
            self.vcp["12"] = saved


class FakeDDC:
    def __init__(self, panel: FakePanel) -> None:
        self.panel = panel

    def set_contrast(self, bus: int, k: int, settle: bool = True) -> None:
        self.panel.vcp["12"] = k

    def set_vcp_values(self, bus: int, values: dict[str, int]) -> None:
        self.panel.vcp.update(values)


class FakeSensor:
    def __init__(self, panel: FakePanel, on_measure=None) -> None:  # noqa: ANN001
        self.panel = panel
        self.on_measure = on_measure
        self.count = 0

    def __enter__(self) -> FakeSensor:
        return self

    def __exit__(self, *exc) -> None:  # noqa: ANN002
        pass

    def measure_rgb(self, rgb: tuple[int, int, int], **_kw) -> ColorMeasurement:  # noqa: ANN003
        self.count += 1
        if self.on_measure:
            self.on_measure(self.count)
        return self.panel.measure(rgb)


class FakeCompositor(CompositorBackend):
    def __init__(self) -> None:
        self.state = CompositorOutputState(connector="DP-1", color_profile_source="ICC", icc_profile_path="/old.icc")
        self.calls: list[tuple[str, str]] = []

    @property
    def name(self) -> str:
        return "fake"

    def get_outputs(self) -> dict[str, CompositorOutputState]:
        return {"DP-1": self.state}

    def apply_output_profile(self, connector, icc_profile_path="", color_profile_source="ICC",  # noqa: ANN001
                             brightness=None, disable_hdr_wcg=False) -> None:  # noqa: ANN001
        self.calls.append((color_profile_source, icc_profile_path))

    def apply_batch(self, updates) -> None:  # noqa: ANN001
        pass

    def calibration_guard(self, connector: str, settle_seconds: float = 0.4, **kwargs):  # noqa: ANN003, ANN201
        return super().calibration_guard(connector, settle_seconds=0.0, **kwargs)

    def sync_brightness(self, values: dict[str, int]) -> list[str]:
        self.calls.append(("brightness", str(values)))
        return list(values)


class FakePatchDisplay:
    def __init__(self, confirm: bool = True) -> None:
        self.confirm = confirm
        self.patches: list[tuple[int, int, int]] = []
        self.closed = 0

    def wait_for_placement(self, prompt: str, cancel: CancelToken) -> bool:
        return self.confirm

    def show_patch(self, rgb: tuple[int, int, int], status: str, progress: float | None = None) -> None:
        self.patches.append(rgb)

    def close(self) -> None:
        self.closed += 1


class RecordingObserver(CalibrationObserver):
    def __init__(self) -> None:
        self.phases: list[str] = []
        self.steps = 0

    def phase_started(self, phase: str) -> None:
        self.phases.append(phase)

    def contrast_step(self, step) -> None:  # noqa: ANN001
        self.steps += 1


def _display() -> DisplayInfo:
    return DisplayInfo(
        connector="DP-1", drm_card_connector="card1-DP-1", edid_hash="abc", i2c_bus=7,
        ddc=DDCState(brightness=50, contrast=50, red_gain=100, green_gain=100, blue_gain=100),
    )


class TestCalibrationController(unittest.TestCase):
    def _controller(self, panel: FakePanel, sensor: FakeSensor, cancel: CancelToken | None = None,
                    patch: FakePatchDisplay | None = None):  # noqa: ANN202
        comp = FakeCompositor()
        observer = RecordingObserver()
        ctl = CalibrationController(
            display=_display(), compositor=comp, patch_display=patch or FakePatchDisplay(),
            observer=observer, cancel=cancel, ddc_client=FakeDDC(panel),  # type: ignore[arg-type]
            sensor_factory=lambda _ccss: sensor,  # type: ignore[return-value]
        )
        return ctl, comp, observer

    def test_contrast_phase_runs_and_restores_colour_state(self) -> None:
        panel = FakePanel()
        ctl, comp, observer = self._controller(panel, FakeSensor(panel))
        res = ctl.run_contrast(ContrastOptimizationConfig(min_contrast=40, max_contrast=90))
        self.assertIn(res.optimal_contrast, (71, 72))
        self.assertEqual(observer.phases, ["1a"])
        self.assertGreater(observer.steps, 4)
        # Guard: switched to sRGB for measuring, then restored the previous ICC profile.
        self.assertEqual(comp.calls[0], ("sRGB", ""))
        self.assertEqual(comp.calls[-1], ("ICC", "/old.icc"))

    def test_cancel_restores_original_ddc_values(self) -> None:
        panel = FakePanel()
        cancel = CancelToken()
        sensor = FakeSensor(panel, on_measure=lambda n: cancel.cancel() if n == 3 else None)
        ctl, comp, _ = self._controller(panel, sensor, cancel=cancel)
        with self.assertRaises(CalibrationCancelled):
            ctl.run_contrast(ContrastOptimizationConfig(min_contrast=40, max_contrast=90))
        self.assertEqual(panel.vcp["12"], 50)  # original contrast restored
        self.assertEqual(sensor.count, 3)       # no further measurement after cancel
        self.assertEqual(comp.calls[-1], ("ICC", "/old.icc"))

    def test_placement_abort_cancels_before_any_measurement(self) -> None:
        panel = FakePanel()
        sensor = FakeSensor(panel)
        ctl, _, _ = self._controller(panel, sensor, patch=FakePatchDisplay(confirm=False))
        with self.assertRaises(CalibrationCancelled):
            ctl.run_whitepoint(120.0)
        self.assertEqual(sensor.count, 0)

    def test_whitepoint_phase_converges(self) -> None:
        panel = FakePanel()
        ctl, _, _ = self._controller(panel, FakeSensor(panel))
        res = ctl.run_whitepoint(120.0)
        self.assertLess(res.red_gain, 100)
        self.assertAlmostEqual(res.final_measurement.Y, 120.0, delta=5.0)

    def test_final_check_lowers_contrast_when_1b_causes_clipping(self) -> None:
        """Phase 1c: contrast 72 is fine before 1b, but the lower brightness after 1b makes it clip."""
        panel = DigitalBrightnessPanel()
        ctl, _, observer = self._controller(panel, FakeSensor(panel))
        statuses: list[str] = []
        observer.status = statuses.append  # type: ignore[method-assign]
        ctl.display.ddc.contrast = panel.vcp["12"] = 72
        res = ctl.run_whitepoint(120.0)
        self.assertLess(panel.vcp["12"], 72)
        self.assertLessEqual(panel.vcp["12"], panel.clip_contrast())  # no clipping with the final values
        self.assertEqual(ctl.display.ddc.contrast, panel.vcp["12"])
        self.assertAlmostEqual(res.final_measurement.Y, 120.0, delta=5.0)
        self.assertTrue(any("1c" in m and "lowering" in m for m in statuses))
        self.assertTrue(any(m.startswith("✓ Phase 1c") for m in statuses))

    def test_final_check_passes_without_changes(self) -> None:
        panel = FakePanel()
        ctl, _, observer = self._controller(panel, FakeSensor(panel))
        ctl.display.ddc.contrast = panel.vcp["12"] = 70
        ctl.run_whitepoint(120.0)
        self.assertEqual(panel.vcp["12"], 70)

    def test_batch_runs_every_target_and_restores_the_display(self) -> None:
        import tempfile
        from pathlib import Path
        from unittest import mock

        from kelvincal.argyll.profile_pipeline import ProfileConfig, StagedProfile
        from kelvincal.core.profile_meta import read_profile_ddc
        from kelvincal.gui.controller import BatchItem

        panel = FakePanel()
        ctl, comp, observer = self._controller(panel, FakeSensor(panel))
        out = Path(tempfile.mkdtemp())

        def staged(pipeline, **kwargs):  # noqa: ANN001, ANN003, ANN202
            name = pipeline.config.monitor_name
            if name == "bad":
                raise RuntimeError("colprof failed")
            kwargs["update_patch_fn"]((128, 128, 128), 1, 1)
            kwargs["on_measurement_finished"]()
            stage = Path(tempfile.mkdtemp())
            (stage / "p.icc").write_bytes(b"icc")
            return StagedProfile(stage, stage / "p.icc", stage / "p.ti3", out / f"{name}.icc")

        def item(key: str, luminance: float) -> BatchItem:
            return BatchItem(key, key, luminance, None, ProfileConfig(monitor_name=key, output_dir=out))

        with mock.patch("kelvincal.gui.controller.CalibrationPipeline.generate_staged_profile", staged), \
                mock.patch("kelvincal.gui.controller.inspect_profile", lambda *a, **k: None):
            results = ctl.run_batch([item("office", 100), item("bad", 90), item("evening", 80)],
                                    ContrastOptimizationConfig(min_contrast=40, max_contrast=90))

        self.assertEqual([r.ok for r in results], [True, False, True])
        self.assertIn("colprof failed", results[1].error)
        self.assertEqual(observer.phases.count("1a"), 1)                   # contrast search only once
        self.assertEqual(observer.phases.count("verify"), 2)
        for r in results[::2]:
            self.assertTrue(r.profile_path.is_file())
            self.assertEqual(read_profile_ddc(r.profile_path), r.ddc)
            self.assertEqual(len(r.verification.patches), 40)   # the fake panel is gray-only, so no ΔE check
        self.assertNotEqual(results[0].ddc[0], results[2].ddc[0])          # brightness follows the target
        self.assertEqual(panel.vcp, {"10": 50, "12": 50, "16": 100, "18": 100, "1A": 100})  # DDC restored
        self.assertEqual(comp.calls[-2], ("ICC", "/old.icc"))               # previous profile back
        self.assertEqual(comp.calls[-1], ("brightness", str({"DP-1": 50})))  # KWin gets the restored value

    def test_compositor_brightness_follows_ddc(self) -> None:
        """KWin must get the final DDC brightness, otherwise it writes its own value back later."""
        panel = FakePanel()
        ctl, comp, _obs = self._controller(panel, FakeSensor(panel))
        res = ctl.run_whitepoint(target_luminance=60.0)
        self.assertEqual(comp.calls[-1], ("brightness", str({"DP-1": res.brightness})))

        cancel = CancelToken()
        panel = FakePanel()
        ctl, comp, _obs = self._controller(panel, FakeSensor(panel, on_measure=lambda n: n == 3 and cancel.cancel()),
                                           cancel=cancel)
        with self.assertRaises(CalibrationCancelled):
            ctl.run_whitepoint(target_luminance=60.0)
        self.assertEqual(comp.calls[-1], ("brightness", str({"DP-1": 50})))   # restored value

    def test_pause_blocks_until_resume(self) -> None:
        import threading
        cancel = CancelToken()
        cancel.pause()
        passed = threading.Event()
        t = threading.Thread(target=lambda: (cancel.checkpoint(), passed.set()))
        t.start()
        self.assertFalse(passed.wait(0.1))
        cancel.resume()
        self.assertTrue(passed.wait(1.0))
        t.join()

    def test_profile_only_workflow_runs_without_ddc(self) -> None:
        import tempfile
        from pathlib import Path
        from unittest import mock

        from kelvincal.argyll.profile_pipeline import ProfileConfig, StagedProfile
        from kelvincal.core.targets import WORKFLOW_PROFILE

        panel = FakePanel()
        ctl, _comp, observer = self._controller(panel, FakeSensor(panel))
        ctl.display.i2c_bus = None
        ctl.display.ddc = None
        out = Path(tempfile.mkdtemp())

        def staged(pipeline, **kwargs):  # noqa: ANN001, ANN003, ANN202
            kwargs["update_patch_fn"]((128, 128, 128), 1, 1)
            kwargs["on_measurement_finished"]()
            stage = Path(tempfile.mkdtemp())
            (stage / "p.icc").write_bytes(b"icc")
            return StagedProfile(stage, stage / "p.icc", stage / "p.ti3", out / "prof.icc")

        with mock.patch("kelvincal.gui.controller.CalibrationPipeline.generate_staged_profile", staged), \
                mock.patch("kelvincal.gui.controller.inspect_profile", lambda *a, **k: None):
            res = ctl.run_full(
                ContrastOptimizationConfig(),
                target_luminance=120.0,
                profile_config=ProfileConfig(monitor_name="prof", output_dir=out, workflow=WORKFLOW_PROFILE),
            )
            res.profiling.staged.cleanup()

        self.assertIsNone(res.contrast)
        self.assertIsNone(res.whitepoint)
        self.assertIsNone(res.cal_path)
        self.assertEqual(observer.phases, ["2", "3"])

    def test_software_workflow_runs_phase_1s_and_embeds_cal(self) -> None:
        import tempfile
        from pathlib import Path
        from unittest import mock

        from kelvincal.argyll.profile_pipeline import ProfileConfig, StagedProfile
        from kelvincal.core.targets import WORKFLOW_SOFTWARE

        panel = FakePanel()
        ctl, _comp, observer = self._controller(panel, FakeSensor(panel))
        ctl.display.i2c_bus = None
        ctl.display.ddc = None
        out = Path(tempfile.mkdtemp())
        seen_cal: list[Path | None] = []

        seen_opts: list[list[str]] = []

        def fake_dispcal(base_path: Path, **kwargs) -> Path:  # noqa: ANN003
            seen_opts.append(list(kwargs.get("options", [])))
            kwargs["update_patch_fn"]((64, 64, 64), 1, 1)
            cal = base_path.with_suffix(".cal")
            cal.write_text("CAL\n")
            return cal

        def staged(pipeline, **kwargs):  # noqa: ANN001, ANN003, ANN202
            seen_cal.append(pipeline.config.cal_path)
            kwargs["update_patch_fn"]((128, 128, 128), 1, 1)
            kwargs["on_measurement_finished"]()
            stage = Path(tempfile.mkdtemp())
            (stage / "p.icc").write_bytes(b"icc")
            (stage / "p.cal").write_text("CAL\n")
            return StagedProfile(stage, stage / "p.icc", stage / "p.ti3", out / "soft.icc", stage / "p.cal")

        with mock.patch("kelvincal.gui.controller.run_dispcal", fake_dispcal), \
                mock.patch("kelvincal.gui.controller.CalibrationPipeline.generate_staged_profile", staged), \
                mock.patch("kelvincal.gui.controller.inspect_profile", lambda *a, **k: None):
            res = ctl.run_full(
                ContrastOptimizationConfig(),
                target_luminance=120.0,
                profile_config=ProfileConfig(monitor_name="soft", output_dir=out, workflow=WORKFLOW_SOFTWARE),
            )
            res.profiling.staged.cleanup()

        self.assertEqual(observer.phases, ["1s", "2", "3"])
        self.assertEqual(len(seen_cal), 1)
        self.assertIsNotNone(seen_cal[0])
        self.assertIsNotNone(res.cal_path)
        # Interactive adjustment was skipped -> -b 120 must be passed to dispcal
        self.assertIn("-b", seen_opts[0])
        self.assertEqual(seen_opts[0][seen_opts[0].index("-b") + 1], "120")

    def test_interactive_adjustment_in_software_workflow(self) -> None:
        import tempfile
        from pathlib import Path
        from unittest import mock

        from kelvincal.argyll.profile_pipeline import ProfileConfig
        from kelvincal.core.targets import WORKFLOW_SOFTWARE

        class InteractivePatchDisplay(FakePatchDisplay):
            def __init__(self) -> None:
                super().__init__(confirm=True)
                self.adjust_updates = 0

            def start_interactive_adjustment(self, target_luminance: float, target_xy: tuple[float, float]) -> None:
                self.adjust_updates = 0

            def update_interactive_adjustment(self, target_luminance, target_xy, measurement) -> None:  # noqa: ANN001
                self.adjust_updates += 1

            def is_adjustment_done(self) -> bool:
                return self.adjust_updates >= 2

        panel = FakePanel()
        patch = InteractivePatchDisplay()
        ctl, _comp, observer = self._controller(panel, FakeSensor(panel), patch=patch)
        wp_readings: list[tuple] = []
        observer.whitepoint_reading = lambda m, ddc, target_xy=(D65_X, D65_Y): wp_readings.append((m, ddc, target_xy))  # type: ignore[method-assign]
        out = Path(tempfile.mkdtemp())
        seen_opts: list[list[str]] = []

        def fake_dispcal(base_path: Path, **kwargs) -> Path:  # noqa: ANN003
            seen_opts.append(list(kwargs.get("options", [])))
            cal = base_path.with_suffix(".cal")
            cal.write_text("CAL\n")
            return cal

        with mock.patch("kelvincal.gui.controller.run_dispcal", fake_dispcal):
            cal = ctl.run_software_calibration(
                ProfileConfig(monitor_name="soft", output_dir=out, workflow=WORKFLOW_SOFTWARE),
                target_luminance=120.0,
            )

        self.assertTrue(cal.is_file())
        self.assertEqual(patch.adjust_updates, 2)
        self.assertEqual(len(wp_readings), 2)
        self.assertIsNone(wp_readings[0][1][0])  # brightness VCP is None in interactive adjustment
        # Interactive adjustment ran -> user adjusted hardware backlight, so -b is NOT forced via vcgt
        self.assertNotIn("-b", seen_opts[0])

    def test_run_full_restores_ddc_on_phase_2_error_or_cancel(self) -> None:
        import tempfile
        from pathlib import Path
        from unittest import mock

        from kelvincal.argyll.profile_pipeline import ProfileConfig

        panel = FakePanel()
        ctl, comp, _observer = self._controller(panel, FakeSensor(panel))
        out = Path(tempfile.mkdtemp())

        def failing_staged(pipeline, **kwargs):  # noqa: ANN001, ANN003, ANN202
            # Phase 1a/1b/1c already changed panel.vcp before Phase 2 starts
            self.assertNotEqual(panel.vcp, {"10": 50, "12": 50, "16": 100, "18": 100, "1A": 100})
            raise CalibrationCancelled()

        with mock.patch("kelvincal.gui.controller.CalibrationPipeline.generate_staged_profile", failing_staged):
            with self.assertRaises(CalibrationCancelled):
                ctl.run_full(
                    ContrastOptimizationConfig(min_contrast=40, max_contrast=90),
                    target_luminance=100.0,
                    profile_config=ProfileConfig(monitor_name="dp1", output_dir=out),
                )

        # Original DDC hardware state must be restored even when Phase 2/3 fails or is cancelled
        self.assertEqual(panel.vcp, {"10": 50, "12": 50, "16": 100, "18": 100, "1A": 100})
        self.assertEqual(comp.calls[-2], ("ICC", "/old.icc"))


if __name__ == "__main__":
    unittest.main()
