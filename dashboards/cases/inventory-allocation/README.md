# Inventory eligibility and shortage exposure

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#inventory-allocation) · [Historical work narrative](../../../projects/cr4-inventory/README.md)

## Decision question

Which fictional requirements have insufficient qualified stock?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

## Data and method

Grain: Independent requirement / stock pool (not shared). 144 fictional records across 12 illustrative periods, three family categories and four observations per group-period. The date labels are fictional scenario periods. Deterministic generator seed: 20261686.

| KPI | Aggregation | Unit |
|---|---|---|
| Qualified coverage | SUM(covered) / SUM(demand) × 100 | % |
| Uncovered units | SUM(shortfall) | count |
| Pending-review units | SUM(pending) | count |
| Qualified stock | SUM(qualified) | count |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Escalate shortfalls; keep pending material separate until eligibility is confirmed.

Independent pools deliberately prevent double allocation. No actual material qualification rules or transaction execution.

## Reproduce

Open the suite locally (see [instructions](../../README.md)). Use the group/month filters and metric selector; export the filtered records. All numeric values shown are simulated, not historical savings or business outcomes.
