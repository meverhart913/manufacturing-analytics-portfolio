# Lead-time prediction validation

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#lead-time-validation) · [Historical work narrative](../../../projects/capacity-planner/README.md)

## Decision question

Would a fictional load-based estimate outperform a simple baseline?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

## Data and method

Grain: Completed order in a fictional holdout cohort. 144 fictional records across 12 illustrative periods, three demand class categories and four observations per group-period. The date labels are fictional scenario periods. Deterministic generator seed: 20262002.

| KPI | Aggregation | Unit |
|---|---|---|
| Model MAE | SUM(model_ae) / SUM(record) | d |
| Baseline MAE | SUM(base_ae) / SUM(record) | d |
| Model bias | SUM(signed_error) / SUM(record) | d |
| Completed orders | SUM(record) | count |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Compare model and baseline errors by load class; validate prospective predictions before quoting.

Fixed illustrative heuristic, not a trained model. Synthetic outcomes intentionally depend on load; no proof of real predictive value.

## Reproduce

Open the suite locally (see [instructions](../../README.md)). Use the group/month filters and metric selector; export the filtered records. All numeric values shown are simulated, not historical savings or business outcomes.
