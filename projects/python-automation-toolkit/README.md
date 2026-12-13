# Python Automation Toolkit

A command-line automation utility that validates a CSV task queue, classifies deadlines and optionally exports a clean report.

## Automation workflow

1. Read a CSV task list.
2. Validate required fields and ISO-formatted dates.
3. Identify overdue, due-soon and on-track tasks.
4. Sort the results by due date.
5. Print a summary and optionally export a separate CSV report.

## What it demonstrates

- File processing with Python's standard library.
- Input validation and row-level exception reporting.
- Date arithmetic and configurable due-soon thresholds.
- Reusable functions and typed data structures.
- Safe output handling: the report cannot overwrite the input file.
- Automated tests with `unittest`.

## Requirements
- Python 3.10 or newer.
- No third-party packages.

## Run
```bash
python main.py sample_tasks.csv
```

Export a separate report:
```bash
python main.py sample_tasks.csv --output task_report.csv
```

Change the due-soon window:
```bash
python main.py sample_tasks.csv --due-soon-days 14 --output task_report.csv
```

Run tests:
```bash
python -m unittest -v
```

The included CSV uses fictional tasks and owners. Edit its dates to test different deadline scenarios.

## Scope and limitations
This is a local educational utility. It does not connect to email, calendars, company systems or external APIs. It does not send notifications or modify the source data.