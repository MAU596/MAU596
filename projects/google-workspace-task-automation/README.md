# Google Workspace Task Automation

<p>
  <img src="https://img.shields.io/badge/Google%20Apps%20Script-V8-4285F4?style=flat-square&logo=googleappsscript&logoColor=white" alt="Google Apps Script">
  <img src="https://img.shields.io/badge/Google%20Sheets-Task%20queue-34A853?style=flat-square&logo=googlesheets&logoColor=white" alt="Google Sheets">
  <img src="https://img.shields.io/badge/Gmail-Draft%20only-EA4335?style=flat-square&logo=gmail&logoColor=white" alt="Gmail draft only">
  <img src="https://img.shields.io/badge/External%20actions-Human%20controlled-0f766e?style=flat-square" alt="Human controlled">
</p>

An independent Google Apps Script example that reviews a Google Sheets task queue and prepares Gmail reminder drafts for overdue or upcoming tasks.

## The problem

Spreadsheet-based task lists often require people to repeatedly scan deadlines, identify what needs attention and prepare follow-up messages. This demo automates the review and preparation steps while leaving the final communication under human control.

## How it works

```mermaid
flowchart TD
    A[Read Tasks sheet] --> B[Validate required fields]
    B --> C{Valid and eligible?}
    C -- No --> D[Skip and count row]
    C -- Yes --> E[Check deadline]
    E --> F{Overdue or due soon?}
    F -- No --> G[Leave unchanged]
    F -- Yes --> H[Preview reminder]
    H --> I[User chooses create drafts]
    I --> J[Create Gmail draft]
    J --> K[Record draft timestamp]
```

## Features

- Custom spreadsheet menu with **Preview reminders** and **Create Gmail drafts**.
- Required-column and row-level validation.
- Deadline classification: `OVERDUE`, `DUE SOON` or `ON TRACK`.
- Processes only `Open` and `In Progress` tasks.
- Skips completed, cancelled, ineligible and already-drafted rows.
- Configurable due-soon window.
- Records draft creation time to reduce duplicate drafts on later runs.

## Setup

1. Create a new personal Google Sheet.
2. Add a tab named `Tasks`.
3. Add these exact headers in row 1:

| Task ID | Task | Owner Email | Due Date | Status | Draft Created At |
|---|---|---|---|---|---|

4. Add fictional sample tasks. Use real Google Sheets date values in `Due Date`.
5. Open **Extensions → Apps Script**.
6. Paste the contents of `Code.gs` and save.
7. Reload the spreadsheet and open the **Task Automation** menu.
8. Run **Preview reminders** before choosing **Create Gmail drafts**.

## Safety by design

- The script uses `GmailApp.createDraft()`; it does not send email.
- Draft creation requires a deliberate menu action.
- Preview mode does not create drafts or update the sheet.
- No time-based trigger is installed.
- Test with a separate spreadsheet and fictional email addresses first.

## Permissions

Google authorization is required to read the active spreadsheet and create Gmail drafts. Review the requested permissions before granting access.

## Scope & limitations

This is an educational example for a spreadsheet owned and configured by the person running it. It is not connected to employer accounts, internal systems or proprietary workflows. It does not provide multi-user locking, centralized audit storage or enterprise access controls.

**Implementation status:** code and setup instructions are published; runtime behaviour has not yet been verified in a separate Google account.
