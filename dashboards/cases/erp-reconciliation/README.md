# ERP reconciliation and migration controls

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#erp-reconciliation) · [Historical work narrative](../../../projects/erp-validation/README.md)

## Decision question

Which reconciliation exceptions must be resolved before relying on migrated data?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

## Data and method

Grain: Expected fictional source line with zero or one target record. 144 fictional records across 12 illustrative periods, three domain categories and four observations per group-period. The date labels are fictional scenario periods. Deterministic generator seed: 20261449.

| KPI | Aggregation | Unit |
|---|---|---|
| Exact match | SUM(matched) / SUM(record) × 100 | % |
| Missing targets | SUM(record - target_present) | count |
| Unmatched lines | SUM(record - matched) | count |
| Absolute quantity variance | SUM(abs_variance) | count |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Quarantine missing or mismatched records; investigate by domain with source owners.

Source-anchored example cannot detect target-only or duplicate target records; real migrations need bidirectional key and financial controls.

## Reproduce

Open the suite locally (see [instructions](../../README.md)). Use the group/month filters and metric selector; export the filtered records. All numeric values shown are simulated, not historical savings or business outcomes.
