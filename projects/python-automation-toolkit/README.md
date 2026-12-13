# Python Automation Toolkit

<p>
  <img src="https://img.shields.io/badge/Python-3.10%2B-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python 3.10 plus">
  <img src="https://img.shields.io/badge/Dependencies-Standard%20library-475569?style=flat-square" alt="Standard library">
  <img src="https://img.shields.io/badge/Tests-unittest-0f766e?style=flat-square" alt="unittest">
</p>

A command-line utility that validates a CSV task queue, classifies deadlines and optionally exports a clean report.

## What it automates

```mermaid
flowchart TD
    A[Read CSV] --> B[Validate columns and rows]
    B --> C[Parse due dates]
    C --> D[Classify deadline]
    D --> E[Sort tasks]
    E --> F[Print summary]
    E --> G[Optional CSV export]
```

## Features

- CSV input processing using Python's standard library.
- Required-field validation and row-level error reporting.
- ISO date parsing and configurable due-soon threshold.
- Three deadline states: `OVERDUE`, `DUE SOON` and `ON TRACK`.
- Sorted output and summary counts.
- Optional export to a separate CSV file.
- Protection against overwriting the input file.
- Unit tests using `unittest`.

## Requirements

- Python 3.10 or newer.
- No third-party packages.

## Quick start

Run the sample:

```bash
python main.py sample_tasks.csv
```

Export a separate report:

```bash
python main.py sample_tasks.csv --output task_report.csv
```

Change the due-soon window to 14 days:

```bash
python main.py sample_tasks.csv --due-soon-days 14 --output task_report.csv
```

Run the tests:

```bash
python -m unittest -v
```

## Project structure

| File | Purpose |
|---|---|
| `main.py` | CSV processing, validation, classification and reporting |
| `sample_tasks.csv` | Fictional sample input |
| `test_main.py` | Unit tests for core rules and file handling |

## Scope & limitations

This is a local educational utility. It does not connect to email, calendars, company systems or external APIs. It does not send notifications or modify the source data.

**Testing:** the Python test suite is included in the repository's GitHub Actions workflow.
