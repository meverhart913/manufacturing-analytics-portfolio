# Routing data integrity

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#routing-integrity) · [Historical work narrative](../../../projects/routing-engine/README.md)

## Decision question

Which fictional item families have incomplete or duplicate operations?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

## Data and method

Grain: Item routing summary. 144 fictional records across 12 illustrative periods, three item family categories and four observations per group-period. The date labels are fictional scenario periods. Deterministic generator seed: 20261528.

| KPI | Aggregation | Unit |
|---|---|---|
| Clean routings | SUM(clean) / SUM(record) × 100 | % |
| Missing operations | SUM(missing) | count |
| Duplicate operations | SUM(duplicates) | count |
| Operation coverage | SUM(expected_ops - missing) / SUM(expected_ops) × 100 | % |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Review duplicate and missing keys; obtain engineering approval before changing master data.

Fictional summary counts, not actual routes; operation order and semantic validity are outside this example.

## Reproduce

Open the suite locally (see [instructions](../../README.md)). Use the group/month filters and metric selector; export the filtered records. All numeric values shown are simulated, not historical savings or business outcomes.
