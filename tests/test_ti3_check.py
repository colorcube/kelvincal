"""Measurement plausibility check (.ti3) and the re-measure loop of the controller."""

from __future__ import annotations

from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from kelvincal.argyll.ti3_check import check_measurements, parse_ti3, replace_xyz
from kelvincal.core.models import ColorMeasurement, DisplayInfo
from kelvincal.gui.controller import (
    REVIEW_ACCEPT,
    REVIEW_CANCEL,
    REVIEW_REMEASURE,
    CalibrationController,
)

# simulated wide-gamut LCD: gamma 2.2 per channel, slight non-additivity in saturated reds
PRIMARIES = ((48.0, 23.0, 1.5), (31.0, 70.0, 9.0), (16.0, 7.0, 98.0))
BLACK = (0.08, 0.085, 0.12)
LUMINANCE = 140.0


def display_xyz(rgb: tuple[float, float, float]) -> tuple[float, float, float]:
    """XYZ (white Y = 100 scale) of a 0..100 RGB patch."""
    t = [(v / 100) ** 2.2 for v in rgb]
    crosstalk = 0.03 * t[0] * (1 - t[2])  # systematic, smooth: must not be reported
    return tuple(BLACK[k] + sum(PRIMARIES[c][k] * t[c] for c in range(3)) * (1 - crosstalk) for k in range(3))


def build_ti3() -> str:
    patches: list[tuple[float, float, float]] = [(100, 100, 100), (0, 0, 0)]
    for c in range(3):
        for v in (12.5, 25, 37.5, 50, 62.5, 75, 87.5, 100):
            rgb = [0.0, 0.0, 0.0]
            rgb[c] = v
            patches.append(tuple(rgb))
    patches += [(v, v, v) for v in range(5, 100, 5)]
    steps = (0, 33.3, 66.7, 100)
    patches += [(r, g, b) for r in steps for g in steps for b in steps]
    lines = [
        "CTI3", "", 'DESCRIPTOR "test"', f'LUMINANCE_XYZ_CDM2 "133.0 {LUMINANCE} 150.0"',
        'NORMALIZED_TO_Y_100 "YES"', "", "NUMBER_OF_FIELDS 7", "BEGIN_DATA_FORMAT",
        "SAMPLE_ID RGB_R RGB_G RGB_B XYZ_X XYZ_Y XYZ_Z", "END_DATA_FORMAT", "",
        f"NUMBER_OF_SETS {len(patches)}", "BEGIN_DATA",
    ]
    for i, rgb in enumerate(patches, start=1):
        x, y, z = display_xyz(rgb)
        lines.append(f"{i} {rgb[0]:.4f} {rgb[1]:.4f} {rgb[2]:.4f} {x:.5f} {y:.5f} {z:.5f}")
    lines.append("END_DATA")
    return "\n".join(lines) + "\n"


def popup(xyz: tuple[float, float, float]) -> tuple[float, float, float]:
    """A light-grey notification covering part of the measured area."""
    return tuple(0.65 * v + 0.35 * w for v, w in zip(xyz, (80.0, 84.0, 95.0)))


class Ti3CheckTest(unittest.TestCase):
    def test_clean_data_has_no_outliers(self) -> None:
        check = check_measurements(parse_ti3(build_ti3()))
        self.assertTrue(check.ok, [(o.patch.sample_id, o.delta_e) for o in check.outliers])
        self.assertLess(max(check.scores), 2.0)

    def test_popup_is_found(self) -> None:
        text = build_ti3()
        data = parse_ti3(text)
        victims = [data.patches[30], data.patches[60]]
        bad = replace_xyz(text, {p.sample_id: popup(p.xyz) for p in victims})
        check = check_measurements(parse_ti3(bad))
        self.assertEqual(sorted(o.patch.sample_id for o in check.outliers), sorted(p.sample_id for p in victims))

    def test_disturbed_primary_does_not_break_the_model(self) -> None:
        """The full-intensity primaries anchor the tone curves; a bad one must not flag the whole set."""
        text = build_ti3()
        data = parse_ti3(text)
        red = next(p for p in data.patches if p.rgb == (100.0, 0.0, 0.0))
        other = data.patches[50]
        bad = replace_xyz(text, {red.sample_id: tuple(v * 0.8 for v in red.xyz), other.sample_id: popup(other.xyz)})
        check = check_measurements(parse_ti3(bad))
        self.assertEqual(sorted(o.patch.sample_id for o in check.outliers), sorted([red.sample_id, other.sample_id]))

    def test_replace_keeps_everything_else(self) -> None:
        text = build_ti3()
        out = replace_xyz(text, {"3": (1.0, 2.0, 3.0)})
        self.assertEqual(len(out.splitlines()), len(text.splitlines()))
        patch = parse_ti3(out).patches[2]
        self.assertEqual(patch.xyz, (1.0, 2.0, 3.0))
        self.assertEqual(parse_ti3(out).keywords["NORMALIZED_TO_Y_100"], "YES")
        self.assertAlmostEqual(parse_ti3(out).white_luminance or 0, LUMINANCE)

    def test_disturbed_black_patch_only_flags_black(self) -> None:
        """A single bad black patch (e.g. popup on 0,0,0) must not corrupt the tone-curve fit for all other patches."""
        text = build_ti3()
        data = parse_ti3(text)
        black_patch = next(p for p in data.patches if p.rgb == (0.0, 0.0, 0.0))
        bad = replace_xyz(text, {black_patch.sample_id: popup(black_patch.xyz)})
        check = check_measurements(parse_ti3(bad))
        self.assertEqual([o.patch.sample_id for o in check.outliers], [black_patch.sample_id])

    def test_parse_and_apply_embedded_cal_curves(self) -> None:
        """Embedded CAL table in .ti3 maps 0..100 target RGB to calibrated 0..255 patch RGB for re-measurement."""
        text = build_ti3() + (
            "CAL\n\nNUMBER_OF_FIELDS 4\nBEGIN_DATA_FORMAT\nRGB_I RGB_R RGB_G RGB_B\nEND_DATA_FORMAT\n"
            "NUMBER_OF_SETS 3\nBEGIN_DATA\n"
            "0.0 0.0 0.0 0.0\n"
            "0.5 0.5 0.4 0.3\n"
            "1.0 1.0 0.8 0.6\n"
            "END_DATA\n"
        )
        data = parse_ti3(text)
        self.assertEqual(len(data.cal_curves), 3)
        self.assertEqual(data.apply_cal((100.0, 100.0, 100.0)), (255, round(0.8 * 255), round(0.6 * 255)))
        self.assertEqual(data.apply_cal((50.0, 50.0, 50.0)), (round(0.5 * 255), round(0.4 * 255), round(0.3 * 255)))

    def test_parse_ti3_counts_invalid_and_non_finite_readings(self) -> None:
        text = build_ti3()
        lines = text.splitlines()
        # Replace XYZ values on the first two patches with NaN / non-numeric and Inf
        for idx, bad in ((13, ("nan", "-nan", "10.0")), (14, ("inf", "10.0", "10.0"))):
            parts = lines[idx].split()
            parts[4:7] = bad
            lines[idx] = " ".join(parts)
        data = parse_ti3("\n".join(lines) + "\n")
        self.assertEqual(data.invalid_patches, 2)
        self.assertEqual(len(data.patches), len(parse_ti3(text).patches) - 2)


class _Sensor:
    """spotread stand-in: measures the simulated display in absolute cd/m²."""

    def __init__(self, disturb_calls: int = 0, fail_first: bool = False) -> None:
        self.measured: list[tuple[int, int, int]] = []
        self._disturb_calls = disturb_calls
        self._fail_first = fail_first

    def __enter__(self):  # noqa: ANN204
        if self._fail_first:
            self._fail_first = False
            raise RuntimeError("sensor disconnected")
        return self

    def __exit__(self, *exc) -> None:  # noqa: ANN002
        pass

    def measure_rgb(self, rgb: tuple[int, int, int], **_kw) -> ColorMeasurement:  # noqa: ANN003
        self.measured.append(rgb)
        xyz = display_xyz(tuple(v * 100 / 255 for v in rgb))
        if self._disturb_calls > 0:
            self._disturb_calls -= 1
            xyz = popup(popup(xyz))  # worse than a single popup
        f = LUMINANCE / 100
        return ColorMeasurement(rgb, xyz[0] * f, xyz[1] * f, xyz[2] * f)


class _Patch:
    def show_patch(self, rgb, status, progress=None) -> None:  # noqa: ANN001
        pass


class ReviewLoopTest(unittest.TestCase):
    def setUp(self) -> None:
        self._sleep = patch("kelvincal.gui.controller.time.sleep")
        self._sleep.start()
        self.addCleanup(self._sleep.stop)

    def _run(
        self,
        decisions: list[str],
        victim_indices: list[int],
        *,
        disturb_calls: int = 0,
        fail_first: bool = False,
    ) -> tuple[str, str, _Sensor, list[tuple[int, int]], BaseException | None]:
        sensor = _Sensor(disturb_calls=disturb_calls, fail_first=fail_first)
        calls: list[tuple[int, int]] = []

        def reviewer(check, attempt: int) -> str:  # noqa: ANN001
            calls.append((len(check.outliers), attempt))
            return decisions[min(len(calls) - 1, len(decisions) - 1)]

        ctl = CalibrationController(
            display=DisplayInfo(connector="DP-1", drm_card_connector="c", edid_hash="x", i2c_bus=1),
            compositor=None,  # type: ignore[arg-type]
            patch_display=_Patch(),  # type: ignore[arg-type]
            sensor_factory=lambda _ccss: sensor,  # type: ignore[arg-type,return-value]
            reviewer=reviewer,
        )
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "m.ti3"
            text = build_ti3()
            data = parse_ti3(text)
            victims = [data.patches[i] for i in victim_indices]
            initial = replace_xyz(text, {v.sample_id: popup(v.xyz) for v in victims})
            path.write_text(initial, encoding="latin-1")
            error: BaseException | None = None
            try:
                ctl._review_measurements(path)
            except BaseException as exc:  # noqa: BLE001
                error = exc
            return initial, path.read_text(encoding="latin-1"), sensor, calls, error

    def test_auto_remeasure_fixes_few_outliers_without_prompt(self) -> None:
        _initial, text, sensor, calls, error = self._run([REVIEW_CANCEL], [30, 60])
        self.assertIsNone(error)
        self.assertEqual(calls, [])
        self.assertEqual(len(sensor.measured), 2)
        self.assertTrue(check_measurements(parse_ti3(text)).ok)

    def test_auto_remeasure_does_not_run_for_many_outliers(self) -> None:
        _initial, text, sensor, calls, error = self._run([REVIEW_REMEASURE], [20, 40, 60, 80])
        self.assertIsNone(error)
        self.assertEqual(calls, [(4, 0)])
        self.assertEqual(len(sensor.measured), 4)
        self.assertTrue(check_measurements(parse_ti3(text)).ok)

    def test_auto_remeasure_falls_back_to_dialog_when_still_bad(self) -> None:
        initial, text, sensor, calls, error = self._run(
            [REVIEW_ACCEPT], [40], disturb_calls=1
        )
        self.assertIsNone(error)
        self.assertEqual(calls, [(1, 1)])
        self.assertEqual(len(sensor.measured), 1)
        self.assertEqual(text, initial)  # worse reading was not written

        # Manual re-measure afterwards fixes it cleanly.
        _initial2, text2, sensor2, calls2, error2 = self._run(
            [REVIEW_REMEASURE], [40], disturb_calls=1
        )
        self.assertIsNone(error2)
        self.assertEqual(calls2, [(1, 1)])
        self.assertEqual(len(sensor2.measured), 2)
        self.assertTrue(check_measurements(parse_ti3(text2)).ok)

    def test_auto_remeasure_sensor_error_falls_back_to_dialog(self) -> None:
        _initial, text, sensor, calls, error = self._run(
            [REVIEW_REMEASURE], [40], fail_first=True
        )
        self.assertIsNone(error)
        self.assertEqual(calls, [(1, 0)])
        self.assertEqual(len(sensor.measured), 1)
        self.assertTrue(check_measurements(parse_ti3(text)).ok)

    def test_remeasure_applies_embedded_cal_curves(self) -> None:
        sensor = _Sensor()
        ctl = CalibrationController(
            display=DisplayInfo(connector="DP-1", drm_card_connector="c", edid_hash="x", i2c_bus=1),
            compositor=None,  # type: ignore[arg-type]
            patch_display=_Patch(),  # type: ignore[arg-type]
            sensor_factory=lambda _ccss: sensor,  # type: ignore[arg-type,return-value]
        )
        text = build_ti3() + (
            "CAL\n\nNUMBER_OF_FIELDS 4\nBEGIN_DATA_FORMAT\nRGB_I RGB_R RGB_G RGB_B\nEND_DATA_FORMAT\n"
            "NUMBER_OF_SETS 2\nBEGIN_DATA\n0.0 0.0 0.0 0.0\n1.0 1.0 0.8 0.6\nEND_DATA\n"
        )
        data = parse_ti3(text)
        ctl._remeasure(data, [data.patches[0]])  # patch 0 is white (100, 100, 100)
        self.assertEqual(sensor.measured, [(255, round(0.8 * 255), round(0.6 * 255))])

    def test_accept_keeps_the_data(self) -> None:
        initial, text, sensor, calls, error = self._run([REVIEW_ACCEPT], [20, 40, 60, 80])
        self.assertIsNone(error)
        self.assertEqual(calls, [(4, 0)])
        self.assertEqual(sensor.measured, [])
        self.assertEqual(text, initial)
        self.assertFalse(check_measurements(parse_ti3(text)).ok)

    def test_cancel_stops_the_pipeline(self) -> None:
        _initial, _text, _sensor, _calls, error = self._run([REVIEW_CANCEL], [20, 40, 60, 80])
        self.assertEqual(type(error).__name__, "PipelineCancelled")

    def test_invalid_nan_ti3_raises_clear_error(self) -> None:
        ctl = CalibrationController(
            display=DisplayInfo(connector="DP-1", drm_card_connector="c", edid_hash="x", i2c_bus=1),
            compositor=None,  # type: ignore[arg-type]
            patch_display=_Patch(),  # type: ignore[arg-type]
            sensor_factory=lambda _ccss: _Sensor(),  # type: ignore[arg-type,return-value]
        )
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "nan.ti3"
            lines = build_ti3().splitlines()
            parts = lines[13].split()
            parts[4] = "-nan"
            lines[13] = " ".join(parts)
            path.write_text("\n".join(lines) + "\n", encoding="latin-1")
            with self.assertRaises(RuntimeError) as ctx:
                ctl._review_measurements(path)
            self.assertIn("invalid", str(ctx.exception).lower())


if __name__ == "__main__":
    unittest.main()
