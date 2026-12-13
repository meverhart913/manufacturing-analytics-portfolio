# Capacity and backlog scenario planning

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#capacity-backlog) · [Historical work narrative](../../../projects/capacity-planner/README.md)

## Decision question

Which work centers are overloaded under a regular-time or overtime scenario?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

## Data and method

Grain: Work-center planning bucket; independent capacity allocation. 144 fictional records across 12 illustrative periods, three work center categories and four observations per group-period. The date labels are fictional scenario periods. Deterministic generator seed: 20261844.

| KPI | Aggregation | Unit |
|---|---|---|
| Regular load | SUM(required_hr) / SUM(regular_hr) × 100 | % |
| Regular overload | SUM(regular_gap) | h |
| Flex overload | SUM(flex_gap) | h |
| Flex load | SUM(required_hr) / SUM(flex_hr) × 100 | % |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Compare overload at bucket level before reallocating labor or promising delivery.

Flex is a fictional +8 hours per bucket, not a feasible finite schedule. Material, precedence and staffing constraints omitted.

## Reproduce

Open the suite locally (see [instructions](../../README.md)). Use the group/month filters and metric selector; export the filtered records. All numeric values shown are simulated, not historical savings or business outcomes.
