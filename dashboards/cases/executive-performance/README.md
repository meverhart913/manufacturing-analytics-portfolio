# Executive operational performance

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#executive-performance) · [Historical work narrative](../../../projects/report-factory/README.md)

## Decision question

Where should operations leadership focus its weekly performance review?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

## Data and method

Grain: Fictional department-period summary. 144 fictional records across 12 illustrative periods, three department categories and four observations per group-period. The date labels are fictional scenario periods. Deterministic generator seed: 20262081.

| KPI | Aggregation | Unit |
|---|---|---|
| On-time completion | SUM(on_time) / SUM(due) × 100 | % |
| Yield | SUM(good) / SUM(started) × 100 | % |
| Good units per labor hour | SUM(good) / SUM(labor_hr) | count |
| Contribution margin | SUM(revenue - cost) / SUM(revenue) × 100 | % |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Review service, quality, productivity and margin together; assign a corrective action with a named owner.

Departments are fictional independent cohorts, not a linked enterprise ledger; no accounting reconciliation or OEE claim.

## Reproduce

Open the suite locally (see [instructions](../../README.md)). Use the group/month filters and metric selector; export the filtered records. All numeric values shown are simulated, not historical savings or business outcomes.
