import csv
import tempfile
import unittest
from datetime import date
from pathlib import Path

from main import Task, build_report, get_status, load_tasks, write_report


class TaskStatusTests(unittest.TestCase):
    def test_overdue_task(self):
        self.assertEqual(
            get_status(date(2026, 12, 10), date(2026, 12, 13)),
            "OVERDUE",
        )

    def test_due_soon_inclusive_boundary(self):
        self.assertEqual(
            get_status(date(2026, 12, 20), date(2026, 12, 13), 7),
            "DUE SOON",
        )

    def test_on_track(self):
        self.assertEqual(
            get_status(date(2027, 1, 1), date(2026, 12, 13)),
            "ON TRACK",
        )

    def test_negative_due_soon_window_is_rejected(self):
        with self.assertRaises(ValueError):
            get_status(date(2027, 1, 1), date(2026, 12, 13), -1)

    def test_report_counts(self):
        tasks = [
            Task("Late", "Alex", date(2026, 12, 10)),
            Task("Soon", "Jordan", date(2026, 12, 15)),
            Task("Later", "Taylor", date(2027, 1, 15)),
        ]
        rows, summary = build_report(tasks, date(2026, 12, 13))
        self.assertEqual(len(rows), 3)
        self.assertEqual(
            summary,
            {"OVERDUE": 1, "DUE SOON": 1, "ON TRACK": 1},
        )

    def test_invalid_csv_rows_are_reported(self):
        with tempfile.TemporaryDirectory() as directory:
            source = Path(directory) / "tasks.csv"
            source.write_text(
                "task,owner,due_date\nValid,Alex,2026-12-20\nBad,Jordan,not-a-date\n",
                encoding="utf-8",
            )
            tasks, errors = load_tasks(source)
            self.assertEqual(len(tasks), 1)
            self.assertEqual(len(errors), 1)
            self.assertIn("invalid due_date", errors[0])

    def test_report_can_be_exported_to_csv(self):
        rows = [("Sample task", "Alex", "2026-12-20", "DUE SOON")]
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / "report.csv"
            write_report(rows, output)
            with output.open(encoding="utf-8", newline="") as file:
                exported = list(csv.reader(file))
            self.assertEqual(exported[0], ["task", "owner", "due_date", "status"])
            self.assertEqual(exported[1], list(rows[0]))


if __name__ == "__main__":
    unittest.main()
