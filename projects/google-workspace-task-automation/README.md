# Google Workspace Task Automation

A Google Apps Script demonstration that reviews a Google Sheets task queue and prepares Gmail reminder drafts for overdue or upcoming tasks.

## Why this project

Many operational processes start with a spreadsheet but still require people to repeatedly scan rows, identify deadlines and prepare follow-up messages. This example automates the repetitive review while keeping the final communication under human control.

## Features

- Custom Google Sheets menu for previewing and creating reminders.
- Required-column and row-data validation.
- Due-date classification: OVERDUE, DUE SOON or ON TRACK.
- Processes only tasks with `Open` or `In Progress` status.
- Skips completed, cancelled, ineligible and already-drafted tasks.
- Creates Gmail drafts only; it never sends email.
- Records the draft creation timestamp to prevent duplicate drafts on later runs.
- Uses a configurable due-soon window.

## Setup

1. Create a new Google Sheet.
2. Add a tab named `Tasks`.
3. Add these exact headers in row 1:

| Task ID | Task | Owner Email | Due Date | Status | Draft Created At |
|---|---|---|---|---|---|

4. Add fictional sample tasks. `Due Date` should be a real Google Sheets date value. Status should be `Open`, `In Progress`, `Completed` or `Cancelled`.
5. Open **Extensions → Apps Script**.
6. Replace the editor contents with `Code.gs` from this folder and save.
7. Reload the spreadsheet and use the **Task Automation** menu.
8. Run **Preview reminders** first. When ready, choose **Create Gmail drafts**.

## Permissions

Google will ask for authorization because the script reads the active spreadsheet and creates Gmail drafts. Review the requested permissions before approving.

## Safety and control

- The script does not call `GmailApp.sendEmail()` and does not send messages.
- Draft creation is a deliberate menu action; no time-based trigger is installed.
- Preview mode does not create drafts or change sheet values.
- Only rows with valid task details, an email address, a valid date, an eligible status and an empty `Draft Created At` field are processed.
- Test with a separate spreadsheet and fictional email addresses first.

## Limitations

This is an educational example for a spreadsheet owned and configured by the person running it. It is not connected to any employer account, internal system or proprietary workflow. It does not provide multi-user locking, centralized audit storage or enterprise access controls.