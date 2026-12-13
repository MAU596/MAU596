# Business Workflow Automation

A dependency-free JavaScript example of a controlled request workflow. It validates incoming requests, enforces allowed status transitions and records an in-memory activity history.

## Automation workflow

1. Validate the incoming request and normalize text fields.
2. Create the request in the `NEW` state.
3. Enforce permitted transitions between `NEW`, `IN_PROGRESS`, `COMPLETED` and `CANCELLED`.
4. Append a timestamped history event for each transition.
5. Produce a summary of requests by state.

## What it demonstrates
- Input validation and predictable error handling.
- Explicit state-machine rules.
- Guard clauses and terminal-state protection.
- Immutable-style updates that preserve the previous request object.
- Automated tests with Node.js built-in test runner.

## Requirements
- Node.js 20 or newer.
- No third-party dependencies.

## Run
```bash
npm start
npm test
```

## Workflow
```text
NEW -> IN_PROGRESS -> COMPLETED
  |          |
  +----------+----> CANCELLED
```

## Scope and limitations
This is a local educational example. It does not connect to email, databases, calendars, company environments or external APIs. Data is held in memory and is lost when the process exits.