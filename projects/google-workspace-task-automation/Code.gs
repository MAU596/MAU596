const CONFIG = Object.freeze({
  SHEET_NAME: "Tasks",
  DUE_SOON_DAYS: 7,
  HEADERS: ["Task ID", "Task", "Owner Email", "Due Date", "Status", "Draft Created At"],
});

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Task Automation")
    .addItem("Preview reminders", "previewTaskReminders")
    .addItem("Create Gmail drafts", "createTaskReminderDrafts")
    .addToUi();
}

function previewTaskReminders() {
  const scan = scanTaskQueue_();
  const message = formatSummary_(scan, false);
  Logger.log(message);
  SpreadsheetApp.getUi().alert("Task reminder preview", message, SpreadsheetApp.getUi().ButtonSet.OK);
}

function createTaskReminderDrafts() {
  const scan = scanTaskQueue_();
  const sheet = scan.sheet;
  let created = 0;
  let failed = 0;
  const now = new Date();

  scan.eligible.forEach(function (item) {
    try {
      const subject = item.dueCategory + " — " + item.task;
      const body = [
        "Hello,",
        "",
        "This is a reminder about the following task:",
        "Task: " + item.task,
        "Reference: " + item.id,
        "Due date: " + formatDate_(item.dueDate),
        "Task status: " + item.taskStatus,
        "Deadline status: " + item.dueCategory,
        "",
        "Please review the task status and take any required action.",
        "",
        "This message was prepared as a draft by a local Google Apps Script demonstration.",
      ].join("\n");

      GmailApp.createDraft(item.email, subject, body);
      sheet.getRange(item.rowNumber, scan.draftColumn).setValue(now);
      created += 1;
    } catch (error) {
      failed += 1;
      Logger.log("Could not create draft for row " + item.rowNumber + ": " + error.message);
    }
  });

  const message = formatSummary_(scan, true) +
    "\n\nDrafts created: " + created +
    "\nFailures: " + failed +
    "\n\nNo emails were sent.";
  SpreadsheetApp.getUi().alert("Draft creation complete", message, SpreadsheetApp.getUi().ButtonSet.OK);
}

function scanTaskQueue_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = spreadsheet.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) throw new Error("Sheet tab not found: " + CONFIG.SHEET_NAME);

  const values = sheet.getDataRange().getValues();
  if (values.length < 2) throw new Error("The Tasks sheet has no task rows yet.");

  const headers = values[0].map(function (value) { return String(value).trim(); });
  const columns = {};
  CONFIG.HEADERS.forEach(function (header) {
    const index = headers.indexOf(header);
    if (index === -1) throw new Error("Missing required column: " + header);
    columns[header] = index;
  });

  const today = startOfDay_(new Date());
  const eligible = [];
  const counts = { overdue: 0, dueSoon: 0, skipped: 0, invalid: 0 };

  values.slice(1).forEach(function (row, index) {
    const rowNumber = index + 2;
    const id = String(row[columns["Task ID"]] || "").trim();
    const task = String(row[columns["Task"]] || "").trim();
    const email = String(row[columns["Owner Email"]] || "").trim();
    const status = String(row[columns["Status"]] || "").trim();
    const dueDate = parseSheetDate_(row[columns["Due Date"]]);
    const draftCreatedAt = row[columns["Draft Created At"]];

    if (!id || !task || !isValidEmail_(email) || !dueDate) {
      counts.invalid += 1;
      return;
    }
    if (["open", "in progress"].indexOf(status.toLowerCase()) === -1 || draftCreatedAt) {
      counts.skipped += 1;
      return;
    }

    const daysUntilDue = Math.floor(
      (startOfDay_(dueDate).getTime() - today.getTime()) / 86400000
    );
    let category = null;
    if (daysUntilDue < 0) category = "OVERDUE";
    else if (daysUntilDue <= CONFIG.DUE_SOON_DAYS) category = "DUE SOON";
    if (!category) return;

    if (category === "OVERDUE") counts.overdue += 1;
    else counts.dueSoon += 1;

    eligible.push({
      rowNumber: rowNumber,
      id: id,
      task: task,
      email: email,
      taskStatus: status,
      dueCategory: category,
      dueDate: dueDate,
    });
  });

  return {
    sheet: sheet,
    draftColumn: columns["Draft Created At"] + 1,
    eligible: eligible,
    counts: counts,
  };
}

function parseSheetDate_(value) {
  if (value instanceof Date && !isNaN(value.getTime())) return value;
  return null;
}

function isValidEmail_(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function startOfDay_(value) {
  return new Date(value.getFullYear(), value.getMonth(), value.getDate());
}

function formatDate_(value) {
  return Utilities.formatDate(value, Session.getScriptTimeZone(), "dd.MM.yyyy");
}

function formatSummary_(scan, completed) {
  return [
    completed ? "Eligible tasks processed." : "Preview only — no drafts were created.",
    "Overdue tasks: " + scan.counts.overdue,
    "Due soon tasks: " + scan.counts.dueSoon,
    "Rows skipped (completed, cancelled or already drafted): " + scan.counts.skipped,
    "Rows with invalid or incomplete data: " + scan.counts.invalid,
    "Eligible reminder drafts: " + scan.eligible.length,
    "",
    "Due-soon window: " + CONFIG.DUE_SOON_DAYS + " day(s).",
  ].join("\n");
}
