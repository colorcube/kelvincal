"""Runs the CalibrationController in a CalibrationThread with the Qt patch bridge (offscreen)."""

from __future__ import annotations

import os
import unittest

os.environ.setdefault("QT_QPA_PLATFORM", "offscreen")

from PySide6.QtCore import QTimer
from PySide6.QtWidgets import QApplication

from kelvincal.ddc.contrast_optimizer import ContrastOptimizationConfig
from kelvincal.gui.controller import CalibrationController, CancelToken
from kelvincal.gui.workers import CalibrationThread, QtCalibrationObserver, QtPatchDisplay
from test_controller import FakeCompositor, FakeDDC, FakePanel, FakeSensor, _display


class TestCalibrationThread(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.app = QApplication.instance() or QApplication([])

    def _run(self, press: str) -> tuple[dict, QtPatchDisplay, list[int]]:  # noqa: ANN001
        display = _display()
        display.connector = self.app.screens()[0].name()
        panel = FakePanel()
        cancel = CancelToken()
        patch = QtPatchDisplay(display.connector, cancel)
        observer = QtCalibrationObserver()
        steps: list[int] = []
        observer.contrast_step_measured.connect(lambda s: steps.append(s.contrast))
        controller = CalibrationController(
            display, FakeCompositor(), patch, observer, cancel, FakeDDC(panel),  # type: ignore[arg-type]
            sensor_factory=lambda _c: FakeSensor(panel),  # type: ignore[return-value]
        )
        thread = CalibrationThread(controller, lambda c: c.run_contrast(ContrastOptimizationConfig()))
        out: dict = {}
        thread.succeeded.connect(lambda r: out.setdefault("result", r.optimal_contrast))
        thread.failed.connect(lambda m: out.setdefault("error", m))
        thread.cancelled.connect(lambda: out.setdefault("cancelled", True))
        thread.finished.connect(self.app.quit)
        signal = patch.window.confirmed if press == "space" else patch.window.aborted
        QTimer.singleShot(100, signal.emit)
        QTimer.singleShot(15000, self.app.quit)  # safety net against dead-locks
        thread.start()
        self.app.exec()
        thread.wait(2000)
        return out, patch, steps

    def test_confirmed_run_measures_through_bridge(self) -> None:
        out, patch, steps = self._run("space")
        self.assertIn(out.get("result"), (71, 72))
        self.assertGreater(len(steps), 4)
        self.assertEqual(patch.window.current_rgb, (255, 255, 255))
        self.assertFalse(patch.window.isVisible())
        patch.dispose()

    def test_escape_at_placement_cancels(self) -> None:
        out, patch, steps = self._run("esc")
        self.assertTrue(out.get("cancelled"))
        self.assertEqual(steps, [])
        patch.dispose()

    def test_measurement_reviewer_async_from_worker_thread(self) -> None:
        import threading

        from PySide6.QtWidgets import QWidget

        from kelvincal.argyll.ti3_check import MeasurementCheck, Outlier, Ti3Patch
        from kelvincal.gui.controller import REVIEW_ACCEPT, REVIEW_CANCEL
        from kelvincal.gui.workers import QtMeasurementReviewer

        parent = QWidget()
        cancel = CancelToken()
        hidden: list[bool] = []
        reviewer = QtMeasurementReviewer(parent, before_dialog=lambda: hidden.append(True), cancel=cancel)
        check = MeasurementCheck(
            scores=[0.4, 6.2],
            outliers=[Outlier(Ti3Patch(1, "2", (50.0, 50.0, 50.0), (20.0, 20.0, 20.0)), 6.2)],
            threshold=3.5,
        )
        result: dict[str, str] = {}

        def worker() -> None:
            result["decision"] = reviewer(check, 0)
            QTimer.singleShot(0, self.app.quit)

        def accept_when_open() -> None:
            dlg = reviewer._active_dialog
            if dlg is None:
                QTimer.singleShot(20, accept_when_open)
                return
            dlg._done(REVIEW_ACCEPT)

        t = threading.Thread(target=worker)
        t.start()
        QTimer.singleShot(20, accept_when_open)
        QTimer.singleShot(5000, self.app.quit)
        self.app.exec()
        t.join(timeout=2.0)
        self.assertEqual(hidden, [True])
        self.assertEqual(result.get("decision"), REVIEW_ACCEPT)

        # Cancelling while the dialog is open unblocks the worker thread immediately with REVIEW_CANCEL
        result.clear()
        t2 = threading.Thread(target=worker)
        t2.start()
        QTimer.singleShot(40, cancel.cancel)
        QTimer.singleShot(5000, self.app.quit)
        self.app.exec()
        t2.join(timeout=2.0)
        self.assertEqual(result.get("decision"), REVIEW_CANCEL)
        if reviewer._active_dialog is not None:
            reviewer._active_dialog.close()
        parent.deleteLater()


if __name__ == "__main__":
    unittest.main()
