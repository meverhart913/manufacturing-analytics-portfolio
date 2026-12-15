# Inventory eligibility and shortage exposure (with Shared-Pool Constrained Allocation)

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#inventory-allocation) · [Historical work narrative](../../../projects/cr4-inventory/README.md)

## Decision question

1. **Legacy baseline (`144` observations):** Which fictional requirements have insufficient qualified stock under independent pools?
2. **Flagship shared-pool solver (`180` orders · `18` pools):** When competing requirements share eligible stock pools, how much demand can deterministic due-date priority and augmenting-path reassignment recover compared with naive single-pass allocation?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

---

## Part A: Shared-Pool Constrained Allocation Module (Flagship)

- **Module:** [shared_pool_allocation.js](shared_pool_allocation.js) (uses the independently audited augmenting-path `allocate(demands, pools)` algorithm verbatim)
- **Generator & scenarios:** [shared_pool_data.js](shared_pool_data.js) (deterministic seed `20261213`)
- **Relational fixtures (baseline run):** [Demands CSV (180 rows)](shared_pool_demands.csv) · [Pools CSV (18 rows)](shared_pool_pools.csv) · [Eligibility edges CSV (442 rows)](shared_pool_eligibility.csv) · [Solved allocations CSV](shared_pool_allocations.csv)
- **Tests:** [test_shared_pool.js](test_shared_pool.js) (`node dashboards/cases/inventory-allocation/test_shared_pool.js`)

### Priority & solver semantics

- **Order priority:** Strict lexicographic maximization by `due` date (`YYYY-MM-DD`) ascending, then `id` ascending (text order).
- **Augmenting-path reassignment:** Earlier multi-pool orders may be shifted onto alternate eligible pools without reducing their total covered units so later constrained orders can use newly freed primary stock (`+104` additional units covered in the baseline scenario vs greedy sequential allocation without reassignment).
- **Explicit eligibility & edge cases:** Integer quantities only; partial fills permitted; zero-eligibility (`DEM-0178`) and zero-demand (`DEM-0179`) rows preserved explicitly; `-0` normalized.
- **View vs rerun separation:** Changing Family, Due Period, or Outcome filters in the dashboard **slices the already-solved output** without reallocating or double-counting. Only clicking **Run scenario** executes `allocate(...)`.
- **Bounded scope:** ~180 orders and 18 pools (~3.6–18.8 ms in Node). Not a reservation system, cost-optimal solver, lot-splitting engine, production scalability claim, or ERP execution tool.

---

## Part B: Legacy Independent-Pool Baseline

Grain: Independent requirement / stock pool (not shared). 144 fictional records across 12 illustrative periods, three family categories and four observations per group-period. Deterministic generator seed: `20261686`.

| KPI | Aggregation | Unit |
|---|---|---|
| Qualified coverage | SUM(covered) / SUM(demand) × 100 | % |
| Uncovered units | SUM(shortfall) | count |
| Pending-review units | SUM(pending) | count |
| Qualified stock | SUM(qualified) | count |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Escalate shortfalls, keep pending material separate until eligibility is confirmed, and evaluate cross-pool eligibility before expediting. Independent baseline pools prevent double allocation by construction; the shared-pool solver prevents double allocation via integer pool capacity constraints (`SUM(allocated) <= available`) and explicit eligibility edges.

## Reproduce

Open [dashboards/index.html#inventory-allocation](../../index.html#inventory-allocation) locally (see [suite instructions](../../README.md)). Run `node dashboards/cases/inventory-allocation/test_shared_pool.js` from the repo root to execute all 270 shared-pool assertions. All numeric values shown are simulated, not historical savings or business outcomes.
