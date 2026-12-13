# Automation Portfolio

A collection of independent demonstrations exploring how repetitive work can be turned into structured, testable digital workflows.

<p>
  <img src="https://img.shields.io/badge/Portfolio-Business%20Automation-0f766e?style=flat-square" alt="Business automation portfolio">
  <img src="https://img.shields.io/badge/Sample%20data-Fictional-475569?style=flat-square" alt="Fictional sample data">
  <img src="https://img.shields.io/badge/Employer%20systems-Not%20connected-475569?style=flat-square" alt="Not connected to employer systems">
</p>

> These projects are independent learning demonstrations. They do not contain or connect to employer source code, accounts, customer data or internal systems.

## Start here

| Project | Focus | Technologies | Maturity |
|---|---|---|---|
| [Google Workspace Task Automation](google-workspace-task-automation/) | Deadline review and human-controlled Gmail draft preparation | Apps Script · Sheets · Gmail | Script example; setup and runtime validation required |
| [Python Automation Toolkit](python-automation-toolkit/) | CSV validation, deadline classification and report export | Python · unittest | Runnable CLI example; tests in CI |
| [Business Workflow Automation](business-workflow-automation/) | Request validation, state transitions and activity history | JavaScript · Node.js | Runnable example; tests in CI |
| [Digital Inspection Workflow App](digital-inspection-app/) | Guided checklist and live inspection progress | React Native · Expo | Mobile UI prototype |
| [Service Workflow Demo](service-workflow-demo/) | Generic request validation and prioritization | Apps Script · JavaScript | Logic demonstration; runtime validation pending |
| [Digital Field Report Demo](field-report-demo/) | Checklist-driven report preview | React Native · Expo | UI prototype; device validation pending |

## Workflow patterns

The projects explore a common automation lifecycle:

```mermaid
flowchart LR
    A[Capture input] --> B[Validate data]
    B --> C[Apply business rules]
    C --> D[Update workflow]
    D --> E[Report or prepare action]
    E --> F[Human review]
```

## Engineering practices

- Input validation and explicit error handling.
- Small, reusable functions and clear separation of concerns.
- Predictable workflow states and auditable event history.
- Human approval for actions that affect external services.
- Automated tests for core business rules where applicable.
- Clear setup instructions, permissions and limitations.

## Quality & testing

The repository's GitHub Actions workflow runs the Python and JavaScript unit tests when relevant files change. Other demonstrations are clearly labelled where manual setup or runtime verification is still required.

**[Back to the profile README →](../)**
