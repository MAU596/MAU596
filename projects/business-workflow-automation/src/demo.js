import { createRequest, getWorkflowSummary, transitionRequest } from "./workflow.js";

const created = createRequest({
  id: "DEMO-001",
  title: "Prepare a sample report",
  requester: "Alex",
  category: "Administration",
}, new Date("2026-12-13T09:00:00.000Z"));

const inProgress = transitionRequest(created, "IN_PROGRESS", "Work started", new Date("2026-12-13T10:00:00.000Z"));
const completed = transitionRequest(inProgress, "COMPLETED", "Example completed", new Date("2026-12-13T11:00:00.000Z"));

console.log("Request history:");
for (const event of completed.history) {
  console.log("- " + event.at + ": " + event.status + " — " + event.note);
}
console.log("\nSummary:");
console.log(getWorkflowSummary([completed]));