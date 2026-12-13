import test from "node:test";
import assert from "node:assert/strict";
import {
  createRequest,
  getWorkflowSummary,
  transitionRequest,
} from "../src/workflow.js";

test("creates a normalized request", () => {
  const request = createRequest({
    id: "TEST-1",
    title: "  Example  ",
    requester: " Alex ",
    category: " General ",
  });
  assert.equal(request.title, "Example");
  assert.equal(request.requester, "Alex");
  assert.equal(request.status, "NEW");
});

test("rejects incomplete or missing input", () => {
  assert.throws(
    () => createRequest({ title: "", requester: "Alex", category: "General" }),
    /validation failed/i,
  );
  assert.throws(() => createRequest(null), /validation failed/i);
});

test("allows a valid transition and preserves original request", () => {
  const created = createRequest({
    id: "TEST-2",
    title: "Example",
    requester: "Alex",
    category: "General",
  });
  const updated = transitionRequest(created, "IN_PROGRESS", "Started");
  assert.equal(updated.status, "IN_PROGRESS");
  assert.equal(updated.history.length, 2);
  assert.equal(created.status, "NEW");
});

test("rejects transitions from terminal states", () => {
  const created = createRequest({
    id: "TEST-3",
    title: "Example",
    requester: "Alex",
    category: "General",
  });
  const cancelled = transitionRequest(created, "CANCELLED");
  assert.throws(
    () => transitionRequest(cancelled, "IN_PROGRESS"),
    /not allowed/i,
  );
});

test("summarizes request states", () => {
  const one = createRequest({
    id: "1",
    title: "A",
    requester: "A",
    category: "General",
  });
  const two = transitionRequest(
    createRequest({
      id: "2",
      title: "B",
      requester: "B",
      category: "General",
    }),
    "CANCELLED",
  );
  assert.deepEqual(getWorkflowSummary([one, two]), {
    total: 2,
    NEW: 1,
    IN_PROGRESS: 0,
    COMPLETED: 0,
    CANCELLED: 1,
  });
});

test("rejects unknown states in workflow summaries", () => {
  assert.throws(
    () => getWorkflowSummary([{ status: "WAITING" }]),
    /unknown request status/i,
  );
});
