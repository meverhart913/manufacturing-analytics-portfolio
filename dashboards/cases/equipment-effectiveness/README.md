# Equipment effectiveness

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#equipment-effectiveness) · [Historical work narrative](../../../projects/process-improvement/README.md)

## Decision question

Where is scheduled equipment time being lost?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

## Data and method

Grain: Equipment shift. 144 fictional records across 12 illustrative periods, three work center categories and four observations per group-period. The date labels are fictional scenario periods. Deterministic generator seed: 20261291.

| KPI | Aggregation | Unit |
|---|---|---|
| OEE | SUM(good_ideal_min) / SUM(planned_min) × 100 | % |
| Availability | SUM(run_min) / SUM(planned_min) × 100 | % |
| Performance | SUM(ideal_min) / SUM(run_min) × 100 | % |
| Quality | SUM(good) / SUM(total) × 100 | % |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Review availability losses before adding capacity; validate shift-level losses with operators.

One fictional ideal cycle time of two minutes per unit; aggregate OEE is good ideal minutes divided by planned minutes. No production equipment settings.

## Reproduce

Open the suite locally (see [instructions](../../README.md)). Use the group/month filters and metric selector; export the filtered records. All numeric values shown are simulated, not historical savings or business outcomes.
