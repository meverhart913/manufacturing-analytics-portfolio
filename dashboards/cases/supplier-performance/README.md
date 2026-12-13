# Supplier delivery and quality performance

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#supplier-performance) · [Historical work narrative](../../../projects/supply-chain-resilience/README.md)

## Decision question

Which supplier groups need corrective action or contingency planning?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

## Data and method

Grain: Received fictional purchase-order line. 144 fictional records across 12 illustrative periods, three supplier categories and four observations per group-period. The date labels are fictional scenario periods. Deterministic generator seed: 20261765.

| KPI | Aggregation | Unit |
|---|---|---|
| On-time delivery | SUM(on_time) / SUM(record) × 100 | % |
| OTIF | SUM(otif) / SUM(record) × 100 | % |
| Acceptance rate | SUM(accepted) / SUM(received) × 100 | % |
| Unreceived quantity | SUM(ordered - received) | count |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Separate late, short and quality failures; qualification remains a separate gate.

Received lines only; excludes open orders and censored delivery risk. OTIF means on time and full quantity, not quality acceptance.

## Reproduce

Open the suite locally (see [instructions](../../README.md)). Use the group/month filters and metric selector; export the filtered records. All numeric values shown are simulated, not historical savings or business outcomes.
