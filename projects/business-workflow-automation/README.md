# Business Workflow Automation

<p>
  <img src="https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E?style=flat-square&logo=javascript&logoColor=111827" alt="JavaScript ES modules">
  <img src="https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js 20 plus">
  <img src="https://img.shields.io/badge/Dependencies-Zero-475569?style=flat-square" alt="Zero dependencies">
  <img src="https://img.shields.io/badge/Tests-node%3Atest-0f766e?style=flat-square" alt="Node test">
</p>

A dependency-free JavaScript example of a controlled request workflow. It validates incoming requests, enforces allowed status transitions and records an in-memory activity history.

## Workflow model

```mermaid
stateDiagram-v2
    [*] --> NEW
    NEW --> IN_PROGRESS
    NEW --> CANCELLED
    IN_PROGRESS --> COMPLETED
    IN_PROGRESS --> CANCELLED
    COMPLETED --> [*]
    CANCELLED --> [*]
```

## What it demonstrates

- Input validation and normalization.
- Explicit state-machine rules.
- Guard clauses and terminal-state protection.
- Immutable-style updates that preserve the original request.
- Timestamped activity history.
- Workflow summaries by status.
- Automated tests with Node.js built-in test runner.

## Requirements

- Node.js 20 or newer.
- No third-party dependencies.

## Quick start

```bash
npm start
npm test
```

## Project structure

| File | Purpose |
|---|---|
| `src/workflow.js` | Request validation, transitions and summaries |
| `src/demo.js` | Small runnable example |
| `test/workflow.test.js` | Automated workflow tests |
| `package.json` | Scripts and runtime requirement |

## Design decisions

- Only explicitly permitted status transitions are accepted.
- Completed and cancelled requests are terminal states.
- Every successful transition appends an event to the history.
- A transition returns a new object rather than mutating the original request.

## Scope & limitations

This is a local educational example. It does not connect to email, databases, calendars, employer environments or external APIs. Data is held in memory and is lost when the process exits.

**Testing:** the Node.js test suite is included in the repository's GitHub Actions workflow.
