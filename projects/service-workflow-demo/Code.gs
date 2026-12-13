// Independent educational example. No external accounts or services are used.
function planRequests(requests, today) {
  const valid = [], rejected = [];
  requests.forEach(function (r) {
    if (!r.id || !r.title || !/^\d{4}-\d{2}-\d{2}$/.test(r.due) ||
        !["new", "scheduled", "closed"].includes(r.state)) {
      rejected.push(r.id || "missing ID");
      return;
    }
    const parsed = new Date(r.due + "T00:00:00Z");
    if (isNaN(parsed.getTime()) || parsed.toISOString().slice(0,10) !== r.due) {
      rejected.push(r.id);
      return;
    }
    if (r.state !== "closed") valid.push({
      id: r.id, title: r.title, due: r.due,
      priority: r.due < today ? "overdue" : "normal"
    });
  });
  valid.sort((a,b) => a.due.localeCompare(b.due) || a.id.localeCompare(b.id));
  return {queue: valid, rejected: rejected};
}

function runDemo() {
  const result = planRequests([
    {id:"DEMO-01", title:"Check community room lighting", due:"2026-12-10", state:"new"},
    {id:"DEMO-02", title:"Review library equipment", due:"2026-12-20", state:"scheduled"},
    {id:"DEMO-03", title:"Replace notice board", due:"2026-12-01", state:"closed"}
  ], "2026-12-13");
  if (result.queue.length !== 2 || result.queue[0].priority !== "overdue") {
    throw new Error("Demo assertion failed");
  }
  Logger.log(JSON.stringify(result, null, 2));
}
