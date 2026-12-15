# Interactive analytics case-study suite

**Release candidate. Synthetic data only.** This suite is an independently generated demonstration of career-relevant analytical patterns, not a claim of employer deployment or measured employer outcomes. See [confidentiality standard](../docs/data-and-confidentiality.md) and [portfolio overview (start with historical career results)](../README.md).

## Run locally

Clone or download the repository, then open `dashboards/index.html` in a modern browser (no server, account, external libraries, or data upload required). For a local HTTP server use `python -m http.server 8000` from the repository root and visit `http://localhost:8000/dashboards/`. GitHub's file viewer does not execute HTML. Hosted publication is not part of this draft.

Each of the 12 cases includes 144 fictional baseline records across 12 periods and 3 groups (`1,728` total baseline observations), SQLite-compatible SQL queries, CSV data, group/period filters, KPI cards, charts, and CSV export. In addition, the flagship **Inventory eligibility and shared-pool allocation** case (`#inventory-allocation`) integrates a separate **180-order, 18-pool augmenting-path constrained allocation module** with interactive shortage scenarios, reassignment tracking, and separate view-slice CSV exports.

## Featured cases (recommended starting order)

1. **[Inventory eligibility and shared-pool allocation](cases/inventory-allocation/README.md)** — *Supply chain & planning (Flagship).* Combines the legacy 144-record independent-pool baseline with a 180-order, 18-pool augmenting-path solver (`shared_pool_allocation.js`) across four shortage scenarios (`+104` units recovered vs greedy without reassignment in baseline). *Related historical work:* [Working CR4 inventory dashboard in validation](../projects/cr4-inventory/README.md).
2. **[Capacity and backlog scenario planning](cases/capacity-backlog/README.md)** — *Supply chain & planning.* Compares required work-center hours against regular and +8h flex buckets (`144` records), paired with the standalone [Python capacity scenario demo](../demo/capacity_planner/README.md).
3. **[Lead-time heuristic error & chronological holdout](cases/lead-time-validation/README.md)** — *BI & analytics.* Contrasts a fixed-heuristic error dashboard with a separate `96`-train / `48`-test chronological OLS holdout exercise (`holdout.py`).

## All 12 synthetic cases (no-clone summary)

### Operational excellence ([Priority 1 role map](../docs/role-map.md#priority-1--operational-excellence--manufacturing-transformation))

| Case | Decision question | Method & evidence | Primary caveat |
|---|---|---|---|
| [Quality and first-pass yield](cases/quality-yield/README.md) | Which line needs the next defect-reduction experiment? | Weighted FPY vs final yield (`144` rows, SQL + CSV) | Descriptive rates only; no causal SPC/Pareto driver model |
| [Equipment effectiveness](cases/equipment-effectiveness/README.md) | Where is scheduled equipment time being lost? | Availability, performance, quality & OEE (`144` rows) | Aggregate time buckets; no event-level downtime taxonomy |
| [Process flow and bottlenecks](cases/flow-bottlenecks/README.md) | Which stage dominates observed elapsed time? | Queue vs touch time comparison (`144` rows) | Independent stage snapshots; not linked end-to-end WIP tracking |

### ERP & digital manufacturing ([Priority 2 role map](../docs/role-map.md#priority-2--digital-manufacturing--erp--mes--manufacturing-systems))

| Case | Decision question | Method & evidence | Primary caveat |
|---|---|---|---|
| [ERP reconciliation and migration controls](cases/erp-reconciliation/README.md) | Which exceptions must be resolved before trusting migrated data? | Match rate, missing target, absolute variance (`144` rows) | Source-anchored preclassified rows; does not test target-only orphans |
| [Routing data integrity](cases/routing-integrity/README.md) | Which fictional item families have incomplete or duplicate operations? | Clean routing rate, missing & duplicate op counts (`144` rows) | Summary grain per order/family rather than operation-level windows |
| [Production document automation controls](cases/document-automation/README.md) | How much prep effort could a controlled workflow avoid? | Paired manual vs assisted minutes & exception rate (`144` rows) | Simulated timings; actual VBA workflow remains private |

### Supply chain & planning ([Priority 3 role map](../docs/role-map.md#priority-3--supply-chain-analytics--systems--strategy))

| Case | Decision question | Method & evidence | Primary caveat |
|---|---|---|---|
| [Inventory eligibility and shared-pool allocation](cases/inventory-allocation/README.md) | Which requirements lack qualified stock, and what does shared-pool rerouting recover? | Legacy `144`-row baseline + **180-order, 18-pool augmenting-path solver** | Bounded ~180 orders; integer qty, no cost optimality, reservations, or ERP writes |
| [Supplier delivery and quality performance](cases/supplier-performance/README.md) | Which supplier groups need corrective action or contingency planning? | Exact-OTIF & lot acceptance ratios (`144` rows) | Received-line view; omits open PO aging and promise drift |
| [Capacity and backlog scenario planning](cases/capacity-backlog/README.md) | Which work centers overload under regular vs flex capacity? | Regular vs +8h flex load % and overload hours (`144` rows) | Independent buckets; not a feasible finite schedule |

### BI & analytics ([Supporting role map](../docs/role-map.md#supporting--selective-role-families))

| Case | Decision question | Method & evidence | Primary caveat |
|---|---|---|---|
| [Commercial pricing intelligence](cases/pricing-intelligence/README.md) | How do volume-weighted prices and margins differ by category? | Revenue-weighted unit price & margin % (`144` rows) | Aggregate category comparison; omits full price-volume-mix bridge |
| [Lead-time heuristic error demonstration](cases/lead-time-validation/README.md) | How do fixed load-heuristic errors compare with a constant baseline? | MAE & signed bias dashboard + separate `holdout.py` (`96/48` split) | Generated data depends on load; not real-world predictive proof |
| [Executive operational performance](cases/executive-performance/README.md) | Where should operations leadership focus weekly review? | Composite OTD, FPY, productivity & margin scorecard (`144` rows) | Illustrative scorecard without linked financial ledger |

## Technical validation

Run all verification suites from the repository root:

- `node dashboards/tests.js` — 97 suite invariant, CSV parity, and boundary checks
- `node dashboards/cases/inventory-allocation/test_shared_pool.js` — 270 shared-pool allocation checks (212 reference embedded oracle/hand/rejection checks + 16 regressions + 42 integration, filter-invariance, CSV parity, and runtime checks)
- `python3 dashboards/verify_sql.py` — 12 SQLite-reconciled cases (`48` overall KPIs and `1,728` group-period KPIs)
- `python3 dashboards/cases/lead-time-validation/holdout.py` — `96/48` chronological fit-isolation verification
- `python3 -m unittest discover -s demo/capacity_planner/tests -v` — 7 capacity-planner integrity & logic tests

See [validation record](VALIDATION.md) for exact revision coverage, browser verification results, and remaining release gates.

## Evidence boundaries

All metrics represent fictional scenarios. The historical narratives linked from each project are a separate evidence class. The application demonstrates JavaScript, SQL, Python, CSV data modeling, and interactive UI concepts; it does not claim native Power BI (`.pbix`), Tableau (`.twbx`), R, or hosted cloud BI deliverables. No internal system mappings, real transaction amounts, actual thresholds, customer names, employer source code, or specifications are included.
