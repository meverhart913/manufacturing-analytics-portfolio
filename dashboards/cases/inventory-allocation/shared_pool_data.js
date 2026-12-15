(function () {
"use strict";
// Deterministic seed-based synthetic relational generator for the
// shared-pool constrained allocation module (~180 orders, 18 stock pools).
// Fictional data only; zero employer data, reservations, or ERP writes.

const SHARED_POOL_SEED = 20261213;

function createRng(seed) {
  let state = seed >>> 0;
  return function pick(n) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((state / 4294967296) * n);
  };
}

function generateBaseDataset() {
  const pick = createRng(SHARED_POOL_SEED);
  const groups = ["Group A", "Group B", "Group C"];
  const familyPools = {
    "Group A": ["POOL-A1", "POOL-A2", "POOL-A3", "POOL-A4"],
    "Group B": ["POOL-B1", "POOL-B2", "POOL-B3", "POOL-B4"],
    "Group C": ["POOL-C1", "POOL-C2", "POOL-C3", "POOL-C4"],
  };
  const sharedPools = ["POOL-SH1", "POOL-SH2", "POOL-SH3", "POOL-SH4", "POOL-SH5", "POOL-SH6"];

  const basePools = [
    { id: "POOL-A1", family: "Group A", qty: 340 },
    { id: "POOL-A2", family: "Group A", qty: 360 },
    { id: "POOL-A3", family: "Group A", qty: 410 },
    { id: "POOL-A4", family: "Group A", qty: 460 },
    { id: "POOL-B1", family: "Group B", qty: 330 },
    { id: "POOL-B2", family: "Group B", qty: 350 },
    { id: "POOL-B3", family: "Group B", qty: 400 },
    { id: "POOL-B4", family: "Group B", qty: 450 },
    { id: "POOL-C1", family: "Group C", qty: 325 },
    { id: "POOL-C2", family: "Group C", qty: 345 },
    { id: "POOL-C3", family: "Group C", qty: 390 },
    { id: "POOL-C4", family: "Group C", qty: 440 },
    { id: "POOL-SH1", family: "Shared", qty: 420 },
    { id: "POOL-SH2", family: "Shared", qty: 410 },
    { id: "POOL-SH3", family: "Shared", qty: 400 },
    { id: "POOL-SH4", family: "Shared", qty: 390 },
    { id: "POOL-SH5", family: "Shared", qty: 380 },
    { id: "POOL-SH6", family: "Shared", qty: 370 },
  ];

  const demands = [];
  let seq = 1;
  for (let m = 1; m <= 12; m++) {
    const mm = String(m).padStart(2, "0");
    for (let slot = 0; slot < 15; slot++) {
      const group = groups[slot % 3];
      const fPools = familyPools[group];
      // Deliberately create same-day pairs to exercise lexical ID tie-breaking.
      const dayNum = 2 + Math.floor(slot / 2) * 3 + (slot % 3 === 0 ? 0 : 1);
      const dd = String(Math.min(28, dayNum)).padStart(2, "0");
      const due = `2025-${mm}-${dd}`;
      const id = "DEM-" + String(seq).padStart(4, "0");

      let qty = 24 + pick(35); // integer 24..58
      const primary = fPools[slot % 2]; // POOL-A1/A2 etc. (alphabetically earlier, tighter)
      const backup = fPools[2 + (slot % 2)]; // POOL-A3/A4 etc. (backup capacity)
      const shA = sharedPools[(m + slot) % sharedPools.length];
      const shB = sharedPools[(m + slot + 2) % sharedPools.length];

      // Early-month slots have broad eligibility; later slots in each month
      // include single-pool requirements on primary pools so augmenting-path
      // reassignment shifts earlier orders onto backup/shared pools.
      let eligible;
      if (slot < 9) {
        eligible = slot % 2 === 0 ? [primary, backup, shA] : [primary, shA, shB];
      } else if (slot % 3 === 0) {
        eligible = [primary];
      } else if (slot % 3 === 1) {
        eligible = [primary, shB];
      } else {
        eligible = [backup, shA];
      }

      // Explicit boundary edge cases inside the 180-order fixture.
      if (seq === 178) {
        eligible = [];
        qty = 32;
      } else if (seq === 179) {
        qty = 0;
        eligible = [primary];
      }

      // Deduplicate defensively while preserving deterministic order.
      const uniqElig = [...new Set(eligible)];
      demands.push({ id, due, group, qty, eligible: uniqElig });
      seq++;
    }
  }

  return {
    seed: SHARED_POOL_SEED,
    groups,
    demands,
    pools: basePools,
  };
}

const SCENARIOS = [
  {
    id: "baseline",
    label: "Baseline shared-pool supply",
    description:
      "Full fictional pool capacities (180 orders, 18 pools) demonstrating multi-pool eligibility and augmenting-path reassignment.",
  },
  {
    id: "shortage-25",
    label: "Shortage shock (-25% pool supply)",
    description:
      "All 18 stock pools reduced by 25% (integer floor), exposing due-date priority starvation and partial fills.",
  },
  {
    id: "pool-shock",
    label: "Key pool outage (-70% POOL-A1 & POOL-SH1)",
    description:
      "Severe reduction on primary pool POOL-A1 and shared pool POOL-SH1, forcing cross-pool rerouting.",
  },
  {
    id: "restricted-elig",
    label: "Eligibility freeze (remove POOL-SH5 & POOL-SH6)",
    description:
      "Backup pools POOL-SH5 and POOL-SH6 blocked from eligibility, showing coverage loss when cross-qualification narrows.",
  },
];

function buildScenario(scenarioId = "baseline", shockPct = 0) {
  const base = generateBaseDataset();
  const pct = Number.isFinite(Number(shockPct))
    ? Math.max(0, Math.min(90, Math.trunc(Number(shockPct))))
    : 0;
  const meta = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];

  let pools = base.pools.map((p) => ({ id: p.id, family: p.family, qty: p.qty }));
  let demands = base.demands.map((d) => ({
    id: d.id,
    due: d.due,
    group: d.group,
    qty: d.qty,
    eligible: [...d.eligible],
  }));

  if (meta.id === "shortage-25") {
    pools = pools.map((p) => ({ ...p, qty: Math.floor(p.qty * 0.75) }));
  } else if (meta.id === "pool-shock") {
    pools = pools.map((p) =>
      p.id === "POOL-A1" || p.id === "POOL-SH1"
        ? { ...p, qty: Math.floor(p.qty * 0.3) }
        : p
    );
  } else if (meta.id === "restricted-elig") {
    const blocked = new Set(["POOL-SH5", "POOL-SH6"]);
    demands = demands.map((d) => ({
      ...d,
      eligible: d.eligible.filter((pid) => !blocked.has(pid)),
    }));
  }

  if (pct > 0) {
    const scale = (100 - pct) / 100;
    pools = pools.map((p) => ({ ...p, qty: Math.floor(p.qty * scale) }));
  }

  return {
    seed: base.seed,
    scenarioId: meta.id,
    label: meta.label + (pct > 0 ? ` + ${pct}% shock` : ""),
    description: meta.description,
    groups: base.groups,
    demands,
    pools,
  };
}

const exported = {
  SHARED_POOL_SEED,
  SCENARIOS,
  generateBaseDataset,
  buildScenario,
};

if (typeof window !== "undefined") window.SHARED_POOL_DATA = exported;
if (typeof module !== "undefined") module.exports = exported;
})();
