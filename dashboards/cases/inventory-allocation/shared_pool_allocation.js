(function () {
"use strict";
// Synthetic shared-pool constrained allocation module.
// Core allocate(demands, pools) algorithm is integrated verbatim from the
// independently audited synthetic reference.
// Lexicographically maximizes covered demand by due date then lexical ID,
// with augmenting-path reassignment across explicitly eligible shared stock pools.
// Integer quantities only; bounded demonstration (~180 orders); no reservations,
// cost optimality, lot splitting, production scalability, or ERP execution claims.

function allocate(demands, pools) {
  const okQty = (x) => Number.isSafeInteger(x) && x >= 0;
  const okId = (x) => typeof x === "string" && x.trim() === x && x.length > 0;
  const okDate = (x) =>
    typeof x === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(x) &&
    Number.isFinite(Date.parse(x + "T00:00:00Z")) &&
    new Date(x + "T00:00:00Z").toISOString().slice(0, 10) === x;
  if (!Array.isArray(demands) || !Array.isArray(pools)) throw Error("arrays required");
  if (
    Array.from(pools).some((p) => !p || typeof p !== "object" || !okId(p.id) || !okQty(p.qty)) ||
    new Set(pools.map((p) => p.id)).size !== pools.length
  ) {
    throw Error("invalid pool");
  }
  const ps = pools
    .map((p) => ({ ...p, qty: p.qty + 0 }))
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const pidx = new Map(ps.map((p, i) => [p.id, i]));
  if (
    Array.from(demands).some(
      (d) =>
        !d ||
        typeof d !== "object" ||
        !okId(d.id) ||
        !okDate(d.due) ||
        !okQty(d.qty) ||
        !Array.isArray(d.eligible) ||
        new Set(d.eligible).size !== d.eligible.length ||
        Array.from(d.eligible).some((p) => !pidx.has(p))
    ) ||
    new Set(demands.map((d) => d.id)).size !== demands.length
  ) {
    throw Error("invalid demand");
  }
  if (
    !okQty(ps.reduce((a, p) => a + p.qty, 0)) ||
    !okQty(demands.reduce((a, d) => a + d.qty, 0))
  ) {
    throw Error("unsafe total");
  }
  const ds = demands
    .map((d) => ({ ...d, qty: d.qty + 0 }))
    .sort((a, b) =>
      a.due < b.due ? -1 : a.due > b.due ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0
    );
  const n = ds.length;
  const m = ps.length;
  const x = Array.from({ length: n }, () => Array(m).fill(0));
  const eligible = ds.map((d) => d.eligible.map((p) => pidx.get(p)).sort((a, b) => a - b));
  const pu = Array(m).fill(0);
  const sum = (a) => a.reduce((t, v) => t + v, 0);
  const used = (j) => pu[j];
  for (let i = 0; i < n; i++) {
    while (sum(x[i]) < ds[i].qty) {
      const parent = new Map([[i, null]]);
      const queue = [i];
      let end = null;
      for (let h = 0; h < queue.length && end === null; h++) {
        const v = queue[h];
        if (v < n) {
          for (const j of eligible[v]) {
            const w = n + j;
            if (!parent.has(w)) {
              parent.set(w, v);
              queue.push(w);
            }
          }
        } else {
          const j = v - n;
          if (used(j) < ps[j].qty) {
            end = v;
            break;
          }
          for (let k = 0; k < i; k++) {
            if (x[k][j] > 0 && !parent.has(k)) {
              parent.set(k, v);
              queue.push(k);
            }
          }
        }
      }
      if (end === null) break;
      let delta = Math.min(ds[i].qty - sum(x[i]), ps[end - n].qty - used(end - n));
      for (let v = end; parent.get(v) !== null; v = parent.get(v)) {
        const u = parent.get(v);
        if (u >= n) delta = Math.min(delta, x[v][u - n]);
      }
      if (!(delta > 0)) throw Error("invalid augmenting path");
      for (let v = end; parent.get(v) !== null; v = parent.get(v)) {
        const u = parent.get(v);
        if (u < n) x[u][v - n] += delta;
        else x[v][u - n] -= delta;
      }
      pu[end - n] += delta;
    }
  }
  return {
    demands: ds.map((d, i) => ({
      id: d.id,
      due: d.due,
      requested: d.qty,
      allocated: sum(x[i]),
      shortfall: d.qty - sum(x[i]),
    })),
    pools: ps.map((p, j) => ({
      id: p.id,
      available: p.qty,
      allocated: used(j),
      remaining: p.qty - used(j),
    })),
    allocations: ds.flatMap((d, i) =>
      ps.flatMap((p, j) => (x[i][j] ? [{ demand: d.id, pool: p.id, qty: x[i][j] }] : []))
    ),
  };
}

// Informational first-eligible-pool sequential pass (NO augmenting-path reassignment)
// used strictly as a comparison reference to quantify reassignment gains.
function greedyNoReassignment(demands, pools) {
  const ps = pools
    .map((p) => ({ id: p.id, remaining: p.qty + 0 }))
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const poolMap = new Map(ps.map((p) => [p.id, p]));
  const ds = demands
    .map((d) => ({ ...d, qty: d.qty + 0 }))
    .sort((a, b) =>
      a.due < b.due ? -1 : a.due > b.due ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0
    );
  const allocations = [];
  const demandResults = ds.map((d) => {
    let need = d.qty;
    let allocated = 0;
    const eligSorted = [...d.eligible].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    for (const pid of eligSorted) {
      if (need === 0) break;
      const p = poolMap.get(pid);
      if (!p || p.remaining <= 0) continue;
      const take = Math.min(need, p.remaining);
      p.remaining -= take;
      need -= take;
      allocated += take;
      allocations.push({ demand: d.id, pool: pid, qty: take });
    }
    return { id: d.id, due: d.due, requested: d.qty, allocated, shortfall: d.qty - allocated };
  });
  return { demands: demandResults, allocations };
}

function summarizeAllocation(demands, pools, result) {
  const demandMeta = new Map(demands.map((d) => [d.id, d]));
  const greedy = greedyNoReassignment(demands, pools);
  const greedyByDemand = new Map(greedy.demands.map((d) => [d.id, d.allocated]));
  const greedyEdgesByDemand = new Map();
  for (const e of greedy.allocations) {
    if (!greedyEdgesByDemand.has(e.demand)) greedyEdgesByDemand.set(e.demand, []);
    greedyEdgesByDemand.get(e.demand).push(`${e.pool}:${e.qty}`);
  }

  const edgesByDemand = new Map();
  for (const e of result.allocations) {
    if (!edgesByDemand.has(e.demand)) edgesByDemand.set(e.demand, []);
    edgesByDemand.get(e.demand).push(e);
  }

  const eligibleCountByPool = new Map(pools.map((p) => [p.id, 0]));
  for (const d of demands) {
    for (const pid of d.eligible) {
      eligibleCountByPool.set(pid, (eligibleCountByPool.get(pid) || 0) + 1);
    }
  }

  const orderRows = result.demands.map((d) => {
    const meta = demandMeta.get(d.id) || {};
    const edges = edgesByDemand.get(d.id) || [];
    const greedyAlloc = greedyByDemand.get(d.id) || 0;
    const greedySig = (greedyEdgesByDemand.get(d.id) || []).join("|");
    const solverSig = edges.map((e) => `${e.pool}:${e.qty}`).join("|");
    const reassigned = solverSig !== greedySig;
    let outcome = "Full";
    if (d.requested === 0) outcome = "Zero demand";
    else if (meta.eligible && meta.eligible.length === 0) outcome = "No eligibility";
    else if (d.allocated === 0) outcome = "Uncovered";
    else if (d.shortfall > 0) outcome = "Partial";

    return {
      id: d.id,
      due: d.due,
      period: d.due.slice(0, 7),
      group: meta.group || "Unassigned",
      eligible: meta.eligible ? [...meta.eligible] : [],
      requested: d.requested,
      allocated: d.allocated,
      shortfall: d.shortfall,
      greedyAllocated: greedyAlloc,
      assignedPools: edges.map((e) => `${e.pool} (${e.qty})`).join(", ") || "None",
      poolCount: edges.length,
      reassigned,
      outcome,
    };
  });

  const poolRows = result.pools.map((p) => ({
    id: p.id,
    available: p.available,
    allocated: p.allocated,
    remaining: p.remaining,
    utilizationPct: p.available === 0 ? null : (p.allocated / p.available) * 100,
    eligibleOrders: eligibleCountByPool.get(p.id) || 0,
  }));

  const totalRequested = orderRows.reduce((s, r) => s + r.requested, 0);
  const totalCovered = orderRows.reduce((s, r) => s + r.allocated, 0);
  const totalShortfall = orderRows.reduce((s, r) => s + r.shortfall, 0);
  const greedyCovered = greedy.demands.reduce((s, r) => s + r.allocated, 0);
  const totalPoolAvailable = poolRows.reduce((s, r) => s + r.available, 0);
  const totalPoolAllocated = poolRows.reduce((s, r) => s + r.allocated, 0);
  const totalPoolRemaining = poolRows.reduce((s, r) => s + r.remaining, 0);

  return {
    orderRows,
    poolRows,
    allocations: result.allocations,
    totals: {
      totalOrders: orderRows.length,
      totalPools: poolRows.length,
      totalRequested,
      totalCovered,
      totalShortfall,
      coveragePct: totalRequested === 0 ? null : (totalCovered / totalRequested) * 100,
      greedyCovered,
      extraUnitsFromReassignment: totalCovered - greedyCovered,
      totalPoolAvailable,
      totalPoolAllocated,
      totalPoolRemaining,
      poolUtilizationPct:
        totalPoolAvailable === 0 ? null : (totalPoolAllocated / totalPoolAvailable) * 100,
      fullOrders: orderRows.filter((r) => r.outcome === "Full").length,
      partialOrders: orderRows.filter((r) => r.outcome === "Partial").length,
      uncoveredOrders: orderRows.filter((r) => r.outcome === "Uncovered" || r.outcome === "No eligibility").length,
      zeroDemandOrders: orderRows.filter((r) => r.outcome === "Zero demand").length,
      multiPoolOrders: orderRows.filter((r) => r.poolCount > 1).length,
      reassignedOrders: orderRows.filter((r) => r.reassigned).length,
    },
  };
}

// Pure read-only view slicer: filters already-solved orders without reallocating or double-counting.
function filterSolvedOrders(orderRows, { group = "All", period = "All", outcome = "All" } = {}) {
  const filtered = orderRows.filter((r) => {
    if (group !== "All" && r.group !== group) return false;
    if (period !== "All" && r.period !== period) return false;
    if (outcome === "Reassigned" && !r.reassigned) return false;
    if (outcome === "Shortfall" && r.shortfall <= 0) return false;
    if (
      outcome !== "All" &&
      outcome !== "Reassigned" &&
      outcome !== "Shortfall" &&
      r.outcome !== outcome
    ) {
      return false;
    }
    return true;
  });
  const requested = filtered.reduce((s, r) => s + r.requested, 0);
  const allocated = filtered.reduce((s, r) => s + r.allocated, 0);
  const shortfall = filtered.reduce((s, r) => s + r.shortfall, 0);
  return {
    rows: filtered,
    sliceSummary: {
      count: filtered.length,
      requested,
      allocated,
      shortfall,
      coveragePct: requested === 0 ? null : (allocated / requested) * 100,
      reassignedCount: filtered.filter((r) => r.reassigned).length,
    },
  };
}

function csvCell(v) {
  return '"' + String(v).replace(/"/g, '""') + '"';
}

function toOrdersCsv(orderRows) {
  const headers = [
    "id",
    "due",
    "period",
    "group",
    "eligible_pools",
    "requested",
    "allocated",
    "shortfall",
    "assigned_pools",
    "reassigned",
    "outcome",
  ];
  const lines = [headers.join(",")];
  for (const r of orderRows) {
    lines.push(
      [
        r.id,
        r.due,
        r.period,
        r.group,
        r.eligible.join(";"),
        r.requested,
        r.allocated,
        r.shortfall,
        r.assignedPools,
        r.reassigned ? "yes" : "no",
        r.outcome,
      ]
        .map(csvCell)
        .join(",")
    );
  }
  return lines.join("\n") + "\n";
}

function toPoolsAndEdgesCsv(poolRows, allocations) {
  const headers = ["record_type", "pool_id", "demand_id", "available", "allocated", "remaining", "eligible_orders"];
  const lines = [headers.join(",")];
  for (const p of poolRows) {
    lines.push(["pool", p.id, "", p.available, p.allocated, p.remaining, p.eligibleOrders].map(csvCell).join(","));
  }
  for (const a of allocations) {
    lines.push(["allocation", a.pool, a.demand, "", a.qty, "", ""].map(csvCell).join(","));
  }
  return lines.join("\n") + "\n";
}

const exported = {
  allocate,
  greedyNoReassignment,
  summarizeAllocation,
  filterSolvedOrders,
  toOrdersCsv,
  toPoolsAndEdgesCsv,
};

if (typeof window !== "undefined") window.SHARED_POOL_ALLOCATION = exported;
if (typeof module !== "undefined") module.exports = exported;
})();
