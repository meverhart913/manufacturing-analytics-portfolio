# Production document automation controls

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#document-automation) · [Historical work narrative](../../../projects/bonded-rod-automation/README.md)

## Decision question

How much preparation effort could a controlled document workflow avoid?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

## Data and method

Grain: Paired simulated manual/assisted document run. 144 fictional records across 12 illustrative periods, three document type categories and four observations per group-period. The date labels are fictional scenario periods. Deterministic generator seed: 20261607.

| KPI | Aggregation | Unit |
|---|---|---|
| Net minutes saved | SUM(saved_min) | count |
| Average assisted time | SUM(assisted_min) / SUM(record) | min |
| Complete documents | SUM(complete) / SUM(record) × 100 | % |
| Exceptions | SUM(exception) | count |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Investigate incomplete outputs; confirm correctness before treating speed as a benefit.

Paired simulated times are not observed labor savings; incomplete output still counts as an exception.

## Reproduce

Open the suite locally (see [instructions](../../README.md)). Use the group/month filters and metric selector; export the filtered records. All numeric values shown are simulated, not historical savings or business outcomes.
