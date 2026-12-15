"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {
  allocate,
  greedyNoReassignment,
  summarizeAllocation,
  filterSolvedOrders,
  toOrdersCsv,
  toPoolsAndEdgesCsv,
} = require("./shared_pool_allocation.js");
const { SCENARIOS, buildScenario } = require("./shared_pool_data.js");

let passed = 0;
function check(label, ok) {
  assert.ok(ok, label);
  passed++;
}

// 1. Embedded approved reference suite (212 checks: 6 hand + 6 rejection + 200 oracle)
function runReferenceEmbeddedTests() {
  const d = (id, qty, eligible, due = "2027-01-01") => ({ id, qty, eligible, due });
  const p = (id, qty) => ({ id, qty });
  const counts = (r) => r.demands.map((x) => x.allocated).join(",");
  let cases = 0;
  const verify = (ds, ps, expected) => {
    const r = allocate(ds, ps);
    assert.equal(counts(r), expected, "expected " + expected + " got " + counts(r));
    for (const a of r.allocations) {
      assert.ok(a.qty > 0 && ds.find((z) => z.id === a.demand).eligible.includes(a.pool), "eligibility");
    }
    for (const q of r.pools) assert.ok(q.allocated <= q.available && q.remaining >= 0, "pool conservation");
    for (const q of r.demands) {
      assert.ok(q.allocated + q.shortfall === q.requested && q.shortfall >= 0, "demand conservation");
    }
    assert.equal(
      JSON.stringify(r),
      JSON.stringify(allocate([...ds].reverse(), [...ps].reverse())),
      "input order invariance"
    );
    cases++;
    return r;
  };
  verify([d("A", 5, ["X"]), d("B", 5, ["X"])], [p("X", 7)], "5,2");
  const reroute = verify([d("A", 4, ["X", "Y"]), d("B", 4, ["X"])], [p("X", 4), p("Y", 4)], "4,4");
  assert.ok(reroute.allocations.some((a) => a.demand === "A" && a.pool === "Y" && a.qty === 4), "alternating path");
  verify([d("B", 5, ["X"], "2027-01-01"), d("A", 5, ["X"], "2027-01-02")], [p("X", 6)], "5,1");
  verify([d("A", 0, ["X"]), d("B", 3, []), d("C", 2, ["Y"])], [p("X", 1), p("Y", 0)], "0,0,0");
  verify([d("A", 3, ["X", "Y"]), d("B", 3, ["Y", "Z"]), d("C", 3, ["X"])], [p("X", 3), p("Y", 3), p("Z", 3)], "3,3,3");
  verify([], [], "");

  const bad = [
    [[d("A", 1, ["unknown"])], [p("X", 1)]],
    [[d("A", -1, [])], []],
    [[d("A", 1, []), d("A", 2, [])], []],
    [[d("A", 1, [], "2027-02-30")], []],
    [[], [p("X", 1), p("X", 2)]],
    [[d("A", 1, ["X", "X"])], [p("X", 1)]],
  ];
  for (const [ds, ps] of bad) {
    assert.throws(() => allocate(ds, ps), "invalid input accepted");
    cases++;
  }

  const lexGreater = (a, b) => {
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return a[i] > b[i];
    }
    return false;
  };
  function oracle(ds, ps) {
    let best = [0, 0, 0];
    function visit(i, left, coverage) {
      if (i === ds.length) {
        if (lexGreater(coverage, best)) best = [...coverage];
        return;
      }
      for (let a = 0; a <= Math.min(ds[i].qty, left[0]); a++) {
        if (a && !ds[i].eligible.includes("X")) continue;
        for (let b = 0; b <= Math.min(ds[i].qty - a, left[1]); b++) {
          if (b && !ds[i].eligible.includes("Y")) continue;
          visit(i + 1, [left[0] - a, left[1] - b], [...coverage, a + b]);
        }
      }
    }
    visit(0, ps.map((x) => x.qty), []);
    return best.join(",");
  }
  let seed = 20261213;
  const rand = (n) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed % n;
  };
  const pick = (n) => Math.floor((rand(4294967296) / 4294967296) * n);
  for (let i = 0; i < 200; i++) {
    const ds = ["A", "B", "C"].map((id) => {
      const qty = pick(4);
      const mask = pick(4);
      return d(id, qty, ["X", "Y"].filter((_, j) => mask & (1 << j)));
    });
    const ps = [p("X", pick(4)), p("Y", pick(4))];
    verify(ds, ps, oracle(ds, ps));
  }
  return cases;
}

// 2. Embedded regression suite (16 checks)
function runReferenceRegressions() {
  const d = (id, qty, eligible, due = "2027-01-01") => ({ id, qty, eligible, due });
  const p = (id, qty) => ({ id, qty });
  let n = 0;
  const verify = (v, label) => {
    assert.ok(v, label);
    n++;
  };
  for (const [ds, ps] of [
    [[null], []],
    [[], [null]],
    [[undefined], []],
    [[], [undefined]],
    [Array(1), []],
    [[], Array(1)],
    [[5], []],
    [[], ["X"]],
    [[d("A", 1, Array(1))], [p("X", 1)]],
  ]) {
    let e;
    try {
      allocate(ds, ps);
    } catch (err) {
      e = err;
    }
    verify(e?.constructor === Error && /^invalid (pool|demand)$/.test(e.message), "clean invalid-input rejection");
  }
  const z = allocate([d("A", -0, ["X"])], [p("X", -0)]);
  verify(
    ![z.demands[0].requested, z.demands[0].shortfall, z.pools[0].available, z.pools[0].remaining].some((x) =>
      Object.is(x, -0)
    ),
    "normalize negative zero"
  );
  for (const k of [3, 10, 200]) {
    const id = (i) => "P" + String(i).padStart(4, "0");
    const ps = Array.from({ length: k + 1 }, (_, i) => p(id(i), 1));
    const ds = Array.from({ length: k }, (_, i) => d("D" + String(i).padStart(4, "0"), 1, [id(i), id(i + 1)]));
    ds.push(d("Z", 1, [id(0)], "2027-01-02"));
    const r = allocate(ds, ps);
    const a = new Map(r.allocations.map((x) => [x.demand, x.pool]));
    verify(
      r.demands.every((x) => x.shortfall === 0) &&
        a.get("Z") === id(0) &&
        ds.slice(0, k).every((x, i) => a.get(x.id) === id(i + 1)),
      "deep reroute k=" + k
    );
  }
  verify(allocate([d("ORD-2", 1, ["X"]), d("ORD-10", 1, ["X"])], [p("X", 1)]).demands[0].id === "ORD-10", "lexical tie break");
  verify(
    allocate(
      [d("A", 4, ["X"]), d("B", 1, ["X"], "2027-01-02"), d("C", 1, ["X"], "2027-01-03")],
      [p("X", 4)]
    ).demands
      .map((x) => x.allocated)
      .join() === "4,0,0",
    "priority starvation"
  );
  verify(allocate([d("A", 4, ["X"])], [p("X", 3)]).demands[0].allocated === 3, "partial fill");
  return n;
}

const embeddedCount = runReferenceEmbeddedTests();
check("embedded reference tests 212/212", embeddedCount === 212);
const regressionCount = runReferenceRegressions();
check("embedded regression tests 16/16", regressionCount === 16);

// 3. Hand-calculated integration & deterministic fixture verification
{
  const handDemands = [
    { id: "ORD-10", due: "2025-05-01", group: "Group A", qty: 10, eligible: ["P1", "P2"] },
    { id: "ORD-2", due: "2025-05-01", group: "Group A", qty: 8, eligible: ["P1"] },
    { id: "ORD-3", due: "2025-05-02", group: "Group B", qty: 6, eligible: ["P2"] },
    { id: "ORD-4", due: "2025-05-03", group: "Group B", qty: 5, eligible: [] },
    { id: "ORD-5", due: "2025-05-04", group: "Group C", qty: 0, eligible: ["P1"] },
  ];
  const handPools = [
    { id: "P1", qty: 10 },
    { id: "P2", qty: 12 },
  ];
  // Expected:
  // Due 2025-05-01: ORD-10 sorts lexically BEFORE ORD-2.
  // Greedy without reassignment puts ORD-10 (10) -> P1, leaving P1=0, so ORD-2 gets 0! (total=16)
  // Augmenting-path solver shifts ORD-10 to P2 (8) + P1 (2) so ORD-2 gets P1 (8), and ORD-3 gets remaining P2 (4)!
  // ORD-10=10, ORD-2=8, ORD-3=4, ORD-4=0 (no eligibility), ORD-5=0 (zero demand). Total covered=22.
  const res = allocate(handDemands, handPools);
  const sum = summarizeAllocation(handDemands, handPools, res);
  check("hand-calculated lexical tie + reroute coverage", sum.totals.totalCovered === 22);
  check("hand-calculated greedy comparison delta (+6)", sum.totals.extraUnitsFromReassignment === 6);
  check("hand-calculated shortfall (2+5=7)", sum.totals.totalShortfall === 7);
  check(
    "hand-calculated order breakdown",
    res.demands.map((x) => `${x.id}:${x.allocated}`).join(",") === "ORD-10:10,ORD-2:8,ORD-3:4,ORD-4:0,ORD-5:0"
  );
  check("hand-calculated pool exhaustion", sum.totals.totalPoolAllocated === 22 && sum.totals.totalPoolRemaining === 0);
}

// 4. Deterministic scenario dataset, conservation, filter invariance, CSV parity, and runtime
const runtimes = {};
for (const meta of SCENARIOS) {
  const sc = buildScenario(meta.id, 0);
  const t0 = performance.now();
  const res = allocate(sc.demands, sc.pools);
  runtimes[meta.id] = Number((performance.now() - t0).toFixed(3));
  const sum = summarizeAllocation(sc.demands, sc.pools, res);

  check(`${meta.id} has 180 orders and 18 pools`, sc.demands.length === 180 && sc.pools.length === 18);
  check(
    `${meta.id} demand conservation`,
    sum.totals.totalCovered + sum.totals.totalShortfall === sum.totals.totalRequested
  );
  check(
    `${meta.id} pool conservation`,
    sum.totals.totalPoolAllocated + sum.totals.totalPoolRemaining === sum.totals.totalPoolAvailable
  );
  check(
    `${meta.id} edge sum equals pool & demand allocated`,
    res.allocations.reduce((s, a) => s + a.qty, 0) === sum.totals.totalCovered &&
      sum.totals.totalCovered === sum.totals.totalPoolAllocated
  );
  check(
    `${meta.id} solver >= greedy coverage`,
    sum.totals.totalCovered >= sum.totals.greedyCovered
  );
  check(
    `${meta.id} deterministic replay parity`,
    JSON.stringify(res) === JSON.stringify(allocate([...sc.demands].reverse(), [...sc.pools].reverse()))
  );

  // View-filter invariance: slicing by Group A + Group B + Group C must equal full run (zero double counting)
  const sliceA = filterSolvedOrders(sum.orderRows, { group: "Group A" });
  const sliceB = filterSolvedOrders(sum.orderRows, { group: "Group B" });
  const sliceC = filterSolvedOrders(sum.orderRows, { group: "Group C" });
  check(
    `${meta.id} filter partition sum invariance`,
    sliceA.sliceSummary.allocated + sliceB.sliceSummary.allocated + sliceC.sliceSummary.allocated ===
      sum.totals.totalCovered &&
      sliceA.sliceSummary.requested + sliceB.sliceSummary.requested + sliceC.sliceSummary.requested ===
        sum.totals.totalRequested
  );
}

// Baseline exact values & CSV fixture parity
{
  const base = buildScenario("baseline", 0);
  const res = allocate(base.demands, base.pools);
  const sum = summarizeAllocation(base.demands, base.pools, res);
  check("baseline augmenting path recovers >0 units over greedy", sum.totals.extraUnitsFromReassignment === 104);
  check("baseline exact totals", sum.totals.totalRequested === 7538 && sum.totals.totalCovered === 6060 && sum.totals.totalShortfall === 1478);

  const dir = __dirname;
  check(
    "shared_pool_allocations.csv parity",
    toOrdersCsv(sum.orderRows) === fs.readFileSync(path.join(dir, "shared_pool_allocations.csv"), "utf8")
  );

  const poolCsv = toPoolsAndEdgesCsv(sum.poolRows, sum.allocations);
  const lines = poolCsv.trim().split("\n").slice(1);
  check("pool+edge CSV row count", lines.length === sum.poolRows.length + sum.allocations.length);

  // Verify no-eligibility DEM-0178 and zero-demand DEM-0179
  const d178 = sum.orderRows.find((r) => r.id === "DEM-0178");
  const d179 = sum.orderRows.find((r) => r.id === "DEM-0179");
  check("DEM-0178 zero eligibility preserved", d178.outcome === "No eligibility" && d178.allocated === 0 && d178.shortfall === 32);
  check("DEM-0179 zero demand preserved", d179.outcome === "Zero demand" && d179.allocated === 0 && d179.shortfall === 0);
}

// Bounded 200-order stress runtime check
{
  const pools200 = Array.from({ length: 20 }, (_, i) => ({ id: `P-${String(i).padStart(2, "0")}`, qty: 500 }));
  const demands200 = Array.from({ length: 200 }, (_, i) => ({
    id: `O-${String(i).padStart(3, "0")}`,
    due: `2025-${String((i % 12) + 1).padStart(2, "0")}-15`,
    qty: 45,
    eligible: [`P-${String(i % 20).padStart(2, "0")}`, `P-${String((i + 3) % 20).padStart(2, "0")}`],
  }));
  const t0 = performance.now();
  const r200 = allocate(demands200, pools200);
  runtimes["bounded-200-stress"] = Number((performance.now() - t0).toFixed(3));
  check("200-order stress conservation", r200.demands.reduce((s, d) => s + d.allocated, 0) === r200.pools.reduce((s, p) => s + p.allocated, 0));
}

console.log(
  JSON.stringify(
    {
      embeddedReferenceChecks: embeddedCount,
      embeddedRegressions: regressionCount,
      integrationAssertions: passed,
      totalAssertionsPassed: embeddedCount + regressionCount + passed,
      runtimesMs: runtimes,
    },
    null,
    2
  )
);
