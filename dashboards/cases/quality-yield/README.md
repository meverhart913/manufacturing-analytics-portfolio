# Quality and first-pass yield

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#quality-yield) · [Historical work narrative](../../../projects/process-improvement/README.md)

## Decision question

Which line should receive the next defect-reduction experiment?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

## Data and method

Grain: Inspection batch. 144 fictional records across 12 illustrative periods, three line categories and four observations per group-period. The date labels are fictional scenario periods. Deterministic generator seed: 20261212.

| KPI | Aggregation | Unit |
|---|---|---|
| First-pass yield | SUM(first_pass) / SUM(inspected) × 100 | % |
| Final yield | SUM(first_pass + recovered) / SUM(inspected) × 100 | % |
| Rework units | SUM(recovered) | count |
| First-pass failures | SUM(inspected - first_pass) | count |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Investigate lower-yield lines and batches; confirm actual defect counts before selecting a countermeasure.

Dominant batch defect is not a unit-level Pareto; synthetic associations do not establish causation.

## Reproduce

Open the suite locally (see [instructions](../../README.md)). Use the group/month filters and metric selector; export the filtered records. All numeric values shown are simulated, not historical savings or business outcomes.
