# Process flow and bottlenecks

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#flow-bottlenecks) · [Historical work narrative](../../../projects/process-improvement/README.md)

## Decision question

Which stage dominates observed elapsed time?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

## Data and method

Grain: Completed stage observation. 144 fictional records across 12 illustrative periods, three stage categories and four observations per group-period. The date labels are fictional scenario periods. Deterministic generator seed: 20261370.

| KPI | Aggregation | Unit |
|---|---|---|
| Flow efficiency | SUM(touch_min) / SUM(elapsed_min) × 100 | % |
| Average wait | SUM(queue_min) / SUM(record) | min |
| Average touch | SUM(touch_min) / SUM(record) | min |
| Units observed | SUM(units) | count |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Prioritize queue reduction where waiting dominates, then validate with a time study.

Stage observations are not linked end-to-end; summed stage times are not product lead time or plant throughput.

## Reproduce

Open the suite locally (see [instructions](../../README.md)). Use the group/month filters and metric selector; export the filtered records. All numeric values shown are simulated, not historical savings or business outcomes.
