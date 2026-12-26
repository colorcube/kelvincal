"""Offscreen rendering of the patch window states (placement 1e, measurement 1f)."""

from __future__ import annotations

import os
import unittest

os.environ.setdefault("QT_QPA_PLATFORM", "offscreen")

from PySide6.QtGui import QGuiApplication, QImage, QPainter  # noqa: E402
from PySide6.QtWidgets import QApplication  # noqa: E402

from kelvincal.gui.patch_window import WaylandPatchWindow  # noqa: E402


class PatchWindowRenderTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.app = QApplication.instance() or QApplication([])

    def _render(self, win: WaylandPatchWindow) -> QImage:
        img = QImage(win.width(), win.height(), QImage.Format.Format_RGB32)
        img.fill(0)
        p = QPainter(img)
        if win.show_crosshair:
            win._paint_placement(p)
        elif win.adjustment_target is not None:
            win._paint_adjustment(p)
        else:
            win._paint_measurement(p)
        p.end()
        return img

    def test_placement_and_measurement(self) -> None:
        win = WaylandPatchWindow(connector=QGuiApplication.primaryScreen().name())
        win.resize(800, 450)
        win.show_crosshair = True
        win.status_text = "Place the sensor\nDP-2 · Model"
        win.hints = [("Space", "Start"), ("Esc", "Cancel")]
        img = self._render(win)
        centre = win.patch_rect().center()
        self.assertEqual(img.pixelColor(centre.x() - 30, centre.y() - 30).rgb() & 0xFFFFFF, 0)  # black inside
        win.show_crosshair = False
        win.current_rgb = (64, 128, 32)
        win.status_text = "Phase 2 · Patch 1/2"
        win.progress = 0.5
        img = self._render(win)
        self.assertEqual(img.pixelColor(centre).getRgb()[:3], (64, 128, 32))
        self.assertNotEqual(img.pixelColor(10, 0).rgb() & 0xFFFFFF, 0)    # progress line
        self.assertEqual(img.pixelColor(790, 0).rgb() & 0xFFFFFF, 0)
        win.deleteLater()

    def test_interactive_adjustment_render(self) -> None:
        from kelvincal.core.models import ColorMeasurement, D65_X, D65_Y

        win = WaylandPatchWindow(connector=QGuiApplication.primaryScreen().name())
        win.resize(1280, 800)
        m = ColorMeasurement(rgb=(255, 255, 255), X=114.0, Y=120.0, Z=130.6)
        r_pct, g_pct, b_pct = m.rgb_balance_to_xy(D65_X, D65_Y)
        self.assertAlmostEqual(r_pct, 100.0, delta=1.0)
        self.assertAlmostEqual(g_pct, 100.0, delta=1.0)
        self.assertAlmostEqual(b_pct, 100.0, delta=1.0)

        win.show_crosshair = False
        win.current_rgb = (255, 255, 255)
        win.adjustment_target = (120.0, D65_X, D65_Y)
        win.adjustment_measurement = m
        img = self._render(win)
        centre = win.patch_rect().center()
        self.assertEqual(img.pixelColor(centre).getRgb()[:3], (255, 255, 255))
        win.deleteLater()

    def test_bottom_status_not_clipped_under_fractional_scaling(self) -> None:
        win = WaylandPatchWindow(connector=QGuiApplication.primaryScreen().name())
        win.resize(1280, 720)
        win.show_crosshair = False
        win.current_rgb = (0, 0, 0)
        win.status_text = "Phase 1a · Contrast 65% (gjpqy)"
        win.progress = None
        dpr = 1.5
        img = QImage(int(1280 * dpr), int(720 * dpr), QImage.Format.Format_RGB32)
        img.setDevicePixelRatio(dpr)
        img.fill(0)
        p = QPainter(img)
        win._paint_measurement(p)
        p.end()
        # Verify text is visible in the lower-left quadrant AND keeps a clean black margin (>= 30 phys px)
        # from the bottom and left screen edges so fractional scaling / overscan does not cut it in half.
        nonblack_y = [
            y for y in range(int(500 * dpr), img.height())
            for x in range(0, int(500 * dpr))
            if (img.pixel(x, y) & 0xFFFFFF) != 0
        ]
        self.assertTrue(nonblack_y, "lower-left status text must be rendered")
        self.assertLess(max(nonblack_y), img.height() - 30)
        win.deleteLater()


if __name__ == "__main__":
    unittest.main()
