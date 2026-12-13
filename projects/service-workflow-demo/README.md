# Service Workflow Demo

<p>
  <img src="https://img.shields.io/badge/JavaScript-Apps%20Script%20V8-F7DF1E?style=flat-square&logo=javascript&logoColor=111827" alt="Apps Script V8 JavaScript">
  <img src="https://img.shields.io/badge/Pattern-Request%20prioritization-0f766e?style=flat-square" alt="Request prioritization">
  <img src="https://img.shields.io/badge/Data-Fictional-475569?style=flat-square" alt="Fictional data">
</p>

A small, independent learning example for validating and prioritizing generic community-facility maintenance requests. It demonstrates deadline classification, filtering and deterministic queue ordering using fictional records.

## Logic flow

```mermaid
flowchart TD
    A[Receive sample requests] --> B[Validate ID, title, date and state]
    B --> C{Valid?}
    C -- No --> D[Add to rejected list]
    C -- Yes --> E{Already closed?}
    E -- Yes --> F[Exclude from active queue]
    E -- No --> G[Classify deadline]
    G --> H[Sort by due date and ID]
    H --> I[Return prioritized queue]
```

## What it demonstrates

- Required-field and date validation.
- Filtering of closed requests.
- Deadline classification.
- Deterministic sorting by due date and reference.
- Separation of valid queue items and rejected records.

## Run in Google Apps Script

1. Create a new personal Google Apps Script project.
2. Paste the contents of `Code.gs`.
3. Run `runDemo()`.
4. Inspect the execution log.

No Gmail, Calendar, company systems or live data are used.

## Example scenario

The sample function uses fictional maintenance requests and a fixed ISO date so the expected result is repeatable.

## Scope & limitations

This is a pure planning prototype, not a deployed service desk. It does not send notifications, persist data or schedule appointments. The runtime has not yet been verified in a separate Google Apps Script account.

## Development transparency

This example was created with AI assistance for portfolio learning and review. It is independent of employer applications and proprietary workflows.
