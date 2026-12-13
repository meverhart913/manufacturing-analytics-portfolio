# Interactive analytics case-study suite

**Release candidate. Synthetic data only.** This suite is a new, independently generated demonstration of career-relevant analytical patterns, not a claim of employer deployment or measured employer outcomes. See [confidentiality standard](../docs/data-and-confidentiality.md).

## Run locally

Clone or download the repository, then open `dashboards/index.html` in a modern browser (no server, account, external libraries, or data upload required). For a local HTTP server use `python -m http.server 8000` from the repository root and visit `http://localhost:8000/dashboards/`. GitHub's file viewer does not execute HTML. Hosted publication is not part of this draft.

Each case offers group/period filters, four calculated KPIs, group comparison, period trend, filtered-record table and CSV export. Select a case by link or navigation. All 1,728 fictional records are bundled locally; each case also has a CSV, SQL queries and methodology. The source includes a shared calculation module and independent case invariants.

## Operational excellence

- [Quality and first-pass yield](cases/quality-yield/README.md) — Which line should receive the next defect-reduction experiment?
- [Equipment effectiveness](cases/equipment-effectiveness/README.md) — Where is scheduled equipment time being lost?
- [Process flow and bottlenecks](cases/flow-bottlenecks/README.md) — Which stage dominates observed elapsed time?

## ERP & digital manufacturing

- [ERP reconciliation and migration controls](cases/erp-reconciliation/README.md) — Which reconciliation exceptions must be resolved before relying on migrated data?
- [Routing data integrity](cases/routing-integrity/README.md) — Which fictional item families have incomplete or duplicate operations?
- [Production document automation controls](cases/document-automation/README.md) — How much preparation effort could a controlled document workflow avoid?

## Supply chain & planning

- [Inventory eligibility and shortage exposure](cases/inventory-allocation/README.md) — Which fictional requirements have insufficient qualified stock?
- [Supplier delivery and quality performance](cases/supplier-performance/README.md) — Which supplier groups need corrective action or contingency planning?
- [Capacity and backlog scenario planning](cases/capacity-backlog/README.md) — Which work centers are overloaded under a regular-time or overtime scenario?

## BI & analytics

- [Commercial pricing intelligence](cases/pricing-intelligence/README.md) — How do volume-weighted fictional selling prices differ by category?
- [Lead-time heuristic error demonstration](cases/lead-time-validation/README.md) — How do the errors of a fixed load heuristic compare with a constant baseline in this generated example?
- [Executive operational performance](cases/executive-performance/README.md) — Where should operations leadership focus its weekly performance review?

## Technical validation

Run `node dashboards/tests.js` and `python dashboards/verify_sql.py` from the repo root. Node and Python 3 are optional for the dashboard itself. SQL is SQLite-compatible and demonstrates aggregation, not SQL Server deployment. Echo independently reported the original candidate's Node and SQLite tests passed. See [validation record](VALIDATION.md) for the exact revision and scope. The revised candidate requires rerun and browser testing. No hosted workflow or external cost is required.

## Evidence boundaries

All metrics represent fictional scenarios. The historical narratives linked from each project are a separate evidence class. The shared dashboard suite demonstrates descriptive aggregation; its fixed lead-time heuristic is an error demonstration, not model validation. A separate time-ordered fitting exercise is included in the [lead-time case](cases/lead-time-validation/README.md). Neither proves real predictive value. The application demonstrates JavaScript, SQL, CSV data modeling and interactive BI concepts; it does not claim native Power BI, Tableau, R or Excel artifacts. No internal system mappings, real transaction amounts, actual thresholds, customer names, source code or specifications are included.
