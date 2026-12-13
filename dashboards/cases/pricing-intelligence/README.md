# Commercial pricing intelligence

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#pricing-intelligence) · [Historical work narrative](../../../projects/price-explorer/README.md)

## Decision question

How do volume-weighted fictional selling prices differ by category?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

## Data and method

Grain: Fictional sales line. 144 fictional records across 12 illustrative periods, three category categories and four observations per group-period. The date labels are fictional scenario periods. Deterministic generator seed: 20261923.

| KPI | Aggregation | Unit |
|---|---|---|
| Weighted unit price | SUM(revenue) / SUM(units) | USD |
| Revenue | SUM(revenue) | USD |
| Gross margin | SUM(revenue - cost) / SUM(revenue) × 100 | % |
| Units sold | SUM(units) | count |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Examine price and mix separately; compare like categories before proposing a pricing action.

Generated USD amounts have no relationship to actual transactions; gross margin excludes overhead adjustments.

## Reproduce

Open the suite locally (see [instructions](../../README.md)). Use the group/month filters and metric selector; export the filtered records. All numeric values shown are simulated, not historical savings or business outcomes.
