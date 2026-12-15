"use strict";
const $ = (id) => document.getElementById(id);
const node = (tag, value, cls) => {
  const e = document.createElement(tag);
  if (value !== undefined) e.textContent = value;
  if (cls) e.className = cls;
  return e;
};
const opt = (label, value) => {
  const o = node("option", label);
  o.value = value;
  return o;
};

let active;
const fmtNum = (n, digits = 2) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(n);

function format(n, m) {
  return n === null ? "N/A" : fmtNum(n) + (m.unit === "%" ? "%" : m.unit);
}

function menu() {
  const nav = $("navigation");
  nav.replaceChildren();
  TRACKS.forEach((t, i) => {
    const section = node("section");
    section.append(node("h2", t));
    CASES.filter((c) => c.track === i).forEach((c) => {
      const a = node("a", c.title);
      a.href = "#" + c.slug;
      if (c.slug === active.slug) a.setAttribute("aria-current", "page");
      section.append(a);
    });
    nav.append(section);
  });
}

function init() {
  active = CASES.find((c) => "#" + c.slug === location.hash) || CASES[0];
  menu();
  $("track").textContent = TRACKS[active.track];
  $("case-title").textContent = active.title;
  $("question").textContent = active.question;
  $("action").textContent = active.action;
  $("limit").textContent = active.limit;
  $("method").href = "cases/" + active.slug + "/README.md";
  $("history").href = "../projects/" + active.source + "/README.md";

  const isInventory = active.slug === "inventory-allocation";
  const bNote = $("baseline-note");
  bNote.hidden = !isInventory;
  if (isInventory) {
    bNote.textContent =
      "Legacy independent-pool baseline (144 independent observations — no shared-pool reallocation). See the flagship Shared-Pool Constrained Allocation module below.";
  }

  $("group").replaceChildren(
    opt("All groups", "All"),
    ...active.groups.map((g) => opt(g, g))
  );
  $("month").replaceChildren(
    opt("All periods", "All"),
    ...[...new Set(active.rows.map((r) => r.month))].map((m) => opt(m, m))
  );
  $("metric").replaceChildren(...active.metrics.map((m, i) => opt(m.name, String(i))));
  render();

  const spSection = $("shared-pool-section");
  if (isInventory && window.SHARED_POOL_ALLOCATION && window.SHARED_POOL_DATA) {
    spSection.hidden = false;
    initSharedPoolSection();
  } else {
    spSection.hidden = true;
  }
}

function bars(id, entries, m, customFormatter) {
  const root = $(id);
  root.replaceChildren();
  const values = entries.map((e) => e[1]).filter(Number.isFinite);
  const lo = Math.min(0, ...values);
  const hi = Math.max(0, ...values);
  const range = hi - lo || 1;
  const zero = (-lo / range) * 100;
  entries.forEach(([label, v]) => {
    const row = node("div", undefined, "barrow");
    const track = node("div", undefined, "bartrack");
    const line = node("div", undefined, "zero");
    line.style.left = zero + "%";
    track.setAttribute("aria-hidden", "true");
    track.append(line);
    if (v !== null) {
      const bar = node("div", undefined, "bar" + (v < 0 ? " negative" : ""));
      bar.style.left = ((Math.min(0, v) - lo) / range) * 100 + "%";
      bar.style.width = (Math.abs(v) / range) * 100 + "%";
      track.append(bar);
    }
    const textVal = customFormatter ? customFormatter(v) : format(v, m);
    row.append(node("span", label), track, node("span", textVal, "barvalue"));
    root.append(row);
  });
}

function current() {
  return filtered(active.rows, $("group").value, $("month").value);
}

function render() {
  const rows = current();
  const m = active.metrics[Number($("metric").value)];
  $("count").textContent =
    rows.length + " fictional observations selected · " + active.grain;
  $("kpis").replaceChildren(
    ...active.metrics.map((k) => {
      const card = node("div", undefined, "kpi");
      card.append(node("span", k.name), node("strong", format(metric(rows, k), k)));
      return card;
    })
  );
  $("group-title").textContent = m.name + " by " + active.group.toLowerCase();
  $("trend-title").textContent = m.name + " by period (selected filters)";
  bars(
    "group-chart",
    active.groups
      .filter((g) => $("group").value === "All" || g === $("group").value)
      .map((g) => [g, metric(rows.filter((r) => r.group === g), m)]),
    m
  );
  bars(
    "trend-chart",
    [...new Set(rows.map((r) => r.month))].map((period) => [
      period,
      metric(rows.filter((r) => r.month === period), m),
    ]),
    m
  );
  const keys = ["id", "month", "group", ...active.columns];
  const table = $("table");
  const thead = node("thead");
  const tr = node("tr");
  keys.forEach((k) => {
    const th = node("th", k.replaceAll("_", " "));
    th.scope = "col";
    tr.append(th);
  });
  thead.append(tr);
  const tbody = node("tbody");
  rows.slice(0, 30).forEach((r) => {
    const line = node("tr");
    keys.forEach((k) => line.append(node("td", String(r[k]))));
    tbody.append(line);
  });
  table.replaceChildren(thead, tbody);
  $("table-note").textContent =
    "Showing " +
    Math.min(rows.length, 30) +
    " of " +
    rows.length +
    " selected records. Export includes the entire selection.";
}

for (const id of ["group", "month", "metric"]) {
  $(id).addEventListener("change", render);
}
$("reset").addEventListener("click", () => {
  $("group").value = "All";
  $("month").value = "All";
  $("metric").value = "0";
  render();
});
$("export").addEventListener("click", () => {
  downloadCsv(
    active.slug + "-synthetic.csv",
    csv(current(), ["id", "month", "group", "record", ...active.columns])
  );
});

function downloadCsv(filename, content) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = node("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// --- Shared-Pool Constrained Allocation UI State ---
const spState = {
  initialized: false,
  runNumber: 0,
  solvedScenarioId: "baseline",
  solvedShockPct: 0,
  solvedLabel: "",
  solvedDescription: "",
  runtimeMs: 0,
  summary: null,
};

function initSharedPoolSection() {
  const { SCENARIOS } = window.SHARED_POOL_DATA;
  if (!spState.initialized) {
    $("sp-scenario").replaceChildren(...SCENARIOS.map((s) => opt(s.label, s.id)));
    $("sp-shock").value = "0";
    $("sp-outcome").replaceChildren(
      opt("All outcomes", "All"),
      opt("Reassigned (augmenting path)", "Reassigned"),
      opt("Any shortfall (>0)", "Shortfall"),
      opt("Full", "Full"),
      opt("Partial", "Partial"),
      opt("Uncovered", "Uncovered"),
      opt("No eligibility", "No eligibility"),
      opt("Zero demand", "Zero demand")
    );
    spState.initialized = true;
    runSharedPoolScenario();
  } else {
    renderSharedPoolView();
  }
}

function runSharedPoolScenario() {
  const { allocate, summarizeAllocation } = window.SHARED_POOL_ALLOCATION;
  const { buildScenario } = window.SHARED_POOL_DATA;
  const scenarioId = $("sp-scenario").value || "baseline";
  const shockPct = Number($("sp-shock").value || 0);
  const sc = buildScenario(scenarioId, shockPct);
  const t0 = performance.now();
  const result = allocate(sc.demands, sc.pools);
  const runtimeMs = performance.now() - t0;
  const summary = summarizeAllocation(sc.demands, sc.pools, result);

  spState.runNumber += 1;
  spState.solvedScenarioId = sc.scenarioId;
  spState.solvedShockPct = shockPct;
  spState.solvedLabel = sc.label;
  spState.solvedDescription = sc.description;
  spState.runtimeMs = runtimeMs;
  spState.summary = summary;

  $("sp-desc").textContent = sc.description;
  const runStatus = $("sp-run-status");
  runStatus.className = "status-line";
  runStatus.textContent =
    "Solved Run #" +
    spState.runNumber +
    ": " +
    sc.label +
    " (" +
    summary.totals.totalOrders +
    " orders, " +
    summary.totals.totalPools +
    " pools, " +
    runtimeMs.toFixed(1) +
    " ms).";

  $("sp-group").replaceChildren(
    opt("All families", "All"),
    ...sc.groups.map((g) => opt(g, g))
  );
  const periods = [...new Set(summary.orderRows.map((r) => r.period))];
  $("sp-period").replaceChildren(
    opt("All due periods", "All"),
    ...periods.map((p) => opt(p, p))
  );
  $("sp-outcome").value = "All";

  renderSharedPoolView();
}

function markScenarioPending() {
  const { SCENARIOS } = window.SHARED_POOL_DATA;
  const sel = SCENARIOS.find((s) => s.id === $("sp-scenario").value);
  if (sel) $("sp-desc").textContent = sel.description;
  const runStatus = $("sp-run-status");
  runStatus.className = "status-line pending";
  runStatus.textContent =
    'Scenario parameters changed — click "Run scenario" to execute solver (currently displaying Run #' +
    spState.runNumber +
    ": " +
    spState.solvedLabel +
    ").";
}

function getFilteredSharedPoolSlice() {
  const { filterSolvedOrders } = window.SHARED_POOL_ALLOCATION;
  return filterSolvedOrders(spState.summary.orderRows, {
    group: $("sp-group").value,
    period: $("sp-period").value,
    outcome: $("sp-outcome").value,
  });
}

function renderSharedPoolView() {
  if (!spState.summary) return;
  const { totals, poolRows } = spState.summary;
  const slice = getFilteredSharedPoolSlice();

  $("sp-slice-status").textContent =
    "Viewing Run #" +
    spState.runNumber +
    " slice: " +
    slice.sliceSummary.count +
    " of " +
    totals.totalOrders +
    " orders | Requested: " +
    fmtNum(slice.sliceSummary.requested, 0) +
    " | Covered: " +
    fmtNum(slice.sliceSummary.allocated, 0) +
    " | Shortfall: " +
    fmtNum(slice.sliceSummary.shortfall, 0) +
    " (filters slice solved output without reallocating).";

  const kpiSpecs = [
    [
      "Total requested (full run)",
      fmtNum(totals.totalRequested, 0),
      totals.totalOrders + " orders (" + totals.zeroDemandOrders + " zero-demand)",
    ],
    [
      "Shared-pool covered",
      fmtNum(totals.totalCovered, 0) +
        " (" +
        (totals.coveragePct === null ? "N/A" : fmtNum(totals.coveragePct) + "%") +
        ")",
      "+" +
        fmtNum(totals.extraUnitsFromReassignment, 0) +
        " units vs greedy (" +
        fmtNum(totals.greedyCovered, 0) +
        ")",
    ],
    [
      "Uncovered shortfall",
      fmtNum(totals.totalShortfall, 0),
      totals.partialOrders + " partial · " + totals.uncoveredOrders + " uncovered",
    ],
    [
      "Shared stock used",
      fmtNum(totals.totalPoolAllocated, 0) + " / " + fmtNum(totals.totalPoolAvailable, 0),
      (totals.poolUtilizationPct === null ? "N/A" : fmtNum(totals.poolUtilizationPct) + "%") +
        " utilized · " +
        fmtNum(totals.totalPoolRemaining, 0) +
        " remaining",
    ],
    [
      "Reassigned orders",
      fmtNum(totals.reassignedOrders, 0),
      totals.multiPoolOrders + " split across multiple pools",
    ],
  ];

  $("sp-kpis").replaceChildren(
    ...kpiSpecs.map(([label, val, sub]) => {
      const card = node("div", undefined, "kpi");
      card.append(node("span", label), node("strong", val), node("small", sub));
      return card;
    })
  );

  bars(
    "sp-pool-chart",
    poolRows.map((p) => [p.id, p.utilizationPct]),
    { unit: "%" },
    (v) => (v === null ? "N/A" : fmtNum(v, 1) + "%")
  );

  const familyGroups = [...new Set(spState.summary.orderRows.map((r) => r.group))];
  bars(
    "sp-family-chart",
    familyGroups.map((g) => {
      const gRows = slice.rows.filter((r) => r.group === g);
      const req = gRows.reduce((s, r) => s + r.requested, 0);
      const cov = gRows.reduce((s, r) => s + r.allocated, 0);
      return [g, req === 0 ? null : (cov / req) * 100];
    }),
    { unit: "%" },
    (v) => (v === null ? "N/A" : fmtNum(v, 1) + "%")
  );

  // Render solved orders table (capped at 40 rows for display; CSV exports complete view)
  const oTable = $("sp-orders-table");
  const oHead = node("thead");
  const oTr = node("tr");
  [
    "Demand ID",
    "Due Date",
    "Family",
    "Eligible Pools",
    "Requested",
    "Covered",
    "Shortfall",
    "Assigned Pool(s)",
    "Outcome",
  ].forEach((h) => {
    const th = node("th", h);
    th.scope = "col";
    oTr.append(th);
  });
  oHead.append(oTr);
  const oBody = node("tbody");
  slice.rows.slice(0, 40).forEach((r) => {
    const tr = node("tr");
    tr.append(
      node("td", r.id),
      node("td", r.due),
      node("td", r.group),
      node("td", r.eligible.length ? r.eligible.join(", ") : "None"),
      node("td", String(r.requested)),
      node("td", String(r.allocated)),
      node("td", String(r.shortfall)),
      node("td", r.assignedPools)
    );
    const outTd = node("td");
    const cls =
      r.outcome === "Full" || r.outcome === "Zero demand"
        ? "full"
        : r.outcome === "Partial"
          ? "partial"
          : "uncovered";
    outTd.append(node("span", r.outcome, "tag " + cls));
    if (r.reassigned) outTd.append(node("span", "Reassigned", "tag reroute"));
    tr.append(outTd);
    oBody.append(tr);
  });
  oTable.replaceChildren(oHead, oBody);
  $("sp-orders-note").textContent =
    "Showing " +
    Math.min(slice.rows.length, 40) +
    " of " +
    slice.rows.length +
    " orders in current view (Run #" +
    spState.runNumber +
    "). Order CSV export contains all " +
    slice.rows.length +
    " orders in this view.";

  // Render pool ledger table (all 18 pools from full solved run)
  const pTable = $("sp-pools-table");
  const pHead = node("thead");
  const pTr = node("tr");
  ["Pool ID", "Available", "Allocated", "Remaining", "Utilization", "Eligible Orders"].forEach(
    (h) => {
      const th = node("th", h);
      th.scope = "col";
      pTr.append(th);
    }
  );
  pHead.append(pTr);
  const pBody = node("tbody");
  poolRows.forEach((p) => {
    const tr = node("tr");
    tr.append(
      node("td", p.id),
      node("td", String(p.available)),
      node("td", String(p.allocated)),
      node("td", String(p.remaining)),
      node("td", p.utilizationPct === null ? "N/A" : fmtNum(p.utilizationPct, 1) + "%"),
      node("td", String(p.eligibleOrders))
    );
    pBody.append(tr);
  });
  pTable.replaceChildren(pHead, pBody);
  $("sp-pools-note").textContent =
    "Showing all " +
    poolRows.length +
    " shared stock pools from full Run #" +
    spState.runNumber +
    " (" +
    spState.summary.allocations.length +
    " non-zero demand-pool allocation edges).";
}

$("sp-scenario").addEventListener("change", markScenarioPending);
$("sp-shock").addEventListener("input", markScenarioPending);
$("sp-run").addEventListener("click", runSharedPoolScenario);
for (const id of ["sp-group", "sp-period", "sp-outcome"]) {
  $(id).addEventListener("change", renderSharedPoolView);
}
$("sp-reset-view").addEventListener("click", () => {
  $("sp-group").value = "All";
  $("sp-period").value = "All";
  $("sp-outcome").value = "All";
  renderSharedPoolView();
});
$("sp-export-orders").addEventListener("click", () => {
  if (!spState.summary) return;
  const slice = getFilteredSharedPoolSlice();
  downloadCsv(
    "inventory-shared-pool-orders-" + spState.solvedScenarioId + ".csv",
    window.SHARED_POOL_ALLOCATION.toOrdersCsv(slice.rows)
  );
});
$("sp-export-pools").addEventListener("click", () => {
  if (!spState.summary) return;
  downloadCsv(
    "inventory-shared-pool-ledger-" + spState.solvedScenarioId + ".csv",
    window.SHARED_POOL_ALLOCATION.toPoolsAndEdgesCsv(
      spState.summary.poolRows,
      spState.summary.allocations
    )
  );
});

window.addEventListener("hashchange", init);
init();
