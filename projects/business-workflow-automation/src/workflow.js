const ALLOWED_TRANSITIONS = Object.freeze({
  NEW: ["IN_PROGRESS", "CANCELLED"],
  IN_PROGRESS: ["COMPLETED", "CANCELLED"],
  COMPLETED: [],
  CANCELLED: [],
});

export function createRequest(input, now = new Date()) {
  const source = input ?? {};
  const title = String(source.title ?? "").trim();
  const requester = String(source.requester ?? "").trim();
  const category = String(source.category ?? "").trim();

  const errors = [];
  if (!title) errors.push("title is required");
  if (!requester) errors.push("requester is required");
  if (!category) errors.push("category is required");

  if (errors.length) {
    throw new Error("Request validation failed: " + errors.join(", "));
  }

  return {
    id: source.id ?? (globalThis.crypto?.randomUUID?.() || "DEMO-" + now.getTime()),
    title,
    requester,
    category,
    status: "NEW",
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    history: [{ status: "NEW", at: now.toISOString(), note: "Request created" }],
  };
}

export function transitionRequest(request, nextStatus, note = "", now = new Date()) {
  if (
    !request ||
    !Object.hasOwn(ALLOWED_TRANSITIONS, request.status) ||
    !Array.isArray(request.history)
  ) {
    throw new Error("Invalid request or current status");
  }

  if (!ALLOWED_TRANSITIONS[request.status].includes(nextStatus)) {
    throw new Error("Transition not allowed: " + request.status + " -> " + nextStatus);
  }

  const timestamp = now.toISOString();
  return {
    ...request,
    status: nextStatus,
    updatedAt: timestamp,
    history: [
      ...request.history,
      { status: nextStatus, at: timestamp, note: String(note).trim() },
    ],
  };
}

export function getWorkflowSummary(requests) {
  return requests.reduce((summary, request) => {
    if (!Object.hasOwn(ALLOWED_TRANSITIONS, request.status)) {
      throw new Error("Unknown request status: " + request.status);
    }
    summary.total += 1;
    summary[request.status] += 1;
    return summary;
  }, { total: 0, NEW: 0, IN_PROGRESS: 0, COMPLETED: 0, CANCELLED: 0 });
}
