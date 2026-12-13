"""A small, dependency-free CSV task status reporter."""

from __future__ import annotations

import argparse
import csv
from dataclasses import dataclass
from datetime import date
from pathlib import Path
from typing import Iterable


@dataclass(frozen=True)
class Task:
    title: str
    owner: str
    due_date: date


def load_tasks(csv_path: Path) -> tuple[list[Task], list[str]]:
    """Load tasks from CSV and return valid tasks plus row-level errors."""
    tasks: list[Task] = []
    errors: list[str] = []

    with csv_path.open("r", encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file)
        required = {"task", "owner", "due_date"}
        if not reader.fieldnames or not required.issubset(reader.fieldnames):
            missing = sorted(required - set(reader.fieldnames or []))
            raise ValueError("CSV is missing required columns: " + ", ".join(missing))

        for row_number, row in enumerate(reader, start=2):
            title = (row.get("task") or "").strip()
            owner = (row.get("owner") or "").strip()
            raw_due_date = (row.get("due_date") or "").strip()

            if not title or not owner or not raw_due_date:
                errors.append(
                    "Row " + str(row_number) +
                    ": task, owner and due_date are required."
                )
                continue

            try:
                due = date.fromisoformat(raw_due_date)
            except ValueError:
                errors.append(
                    "Row " + str(row_number) + ": invalid due_date " +
                    repr(raw_due_date) + " (expected YYYY-MM-DD)."
                )
                continue

            tasks.append(Task(title=title, owner=owner, due_date=due))

    return tasks, errors


def get_status(due_date: date, today: date, due_soon_days: int = 7) -> str:
    """Classify a due date relative to today."""
    if due_soon_days < 0:
        raise ValueError("due_soon_days must be zero or greater")

    days_left = (due_date - today).days
    if days_left < 0:
        return "OVERDUE"
    if days_left <= due_soon_days:
        return "DUE SOON"
    return "ON TRACK"


def build_report(
    tasks: Iterable[Task],
    today: date,
    due_soon_days: int = 7,
) -> tuple[list[tuple[str, str, str, str]], dict[str, int]]:
    rows: list[tuple[str, str, str, str]] = []
    summary = {"OVERDUE": 0, "DUE SOON": 0, "ON TRACK": 0}

    for task in tasks:
        status = get_status(task.due_date, today, due_soon_days)
        summary[status] += 1
        rows.append((task.title, task.owner, task.due_date.isoformat(), status))

    rows.sort(key=lambda row: (row[2], row[0].lower()))
    return rows, summary


def print_report(
    rows: Iterable[tuple[str, str, str, str]],
    summary: dict[str, int],
) -> None:
    print("{:<36} {:<14} {:<12} STATUS".format("TASK", "OWNER", "DUE DATE"))
    print("-" * 76)

    for title, owner, due, status in rows:
        print("{:<36} {:<14} {:<12} {}".format(
            title[:36], owner[:14], due, status
        ))

    print()
    print(
        "Summary: {} overdue | {} due soon | {} on track".format(
            summary["OVERDUE"], summary["DUE SOON"], summary["ON TRACK"]
        )
    )


def write_report(
    rows: Iterable[tuple[str, str, str, str]],
    output_path: Path,
) -> None:
    """Export the classified rows to a separate CSV report."""
    with output_path.open("w", encoding="utf-8", newline="") as file:
        writer = csv.writer(file)
        writer.writerow(["task", "owner", "due_date", "status"])
        writer.writerows(rows)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Validate a CSV task list and report due-date status."
    )
    parser.add_argument("csv_file", type=Path, help="Path to a CSV file")
    parser.add_argument(
        "--due-soon-days",
        type=int,
        default=7,
        help="Days ahead to classify as DUE SOON (default: 7)",
    )
    parser.add_argument(
        "--output",
        type=Path,
        help="Optional path for a separate CSV report",
    )
    args = parser.parse_args()

    if args.due_soon_days < 0:
        parser.error("--due-soon-days must be zero or greater")
    if not args.csv_file.is_file():
        parser.error("File not found: " + str(args.csv_file))
    if args.output and args.output.resolve() == args.csv_file.resolve():
        parser.error("The output report must not overwrite the input file")

    try:
        tasks, errors = load_tasks(args.csv_file)
    except (OSError, ValueError) as error:
        parser.error(str(error))

    rows, summary = build_report(tasks, date.today(), args.due_soon_days)
    print_report(rows, summary)

    if args.output:
        try:
            write_report(rows, args.output)
        except OSError as error:
            parser.error("Could not write report: " + str(error))
        print("Report saved to: " + str(args.output))

    if errors:
        print("\nInput warnings:")
        for error in errors:
            print("- " + error)
        return 1

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
