# Lead-time heuristic error demonstration

**Synthetic portfolio demonstration — not employer results.**

[Open dashboard source](../../index.html#lead-time-validation) · [Historical work narrative](../../../projects/capacity-planner/README.md)

## Decision question

How do the errors of a fixed load heuristic compare with a constant baseline in this generated example?

The case is inspired by the decision-making pattern in the linked career narrative. Its fictional data, metrics, and calculations are independently created; no actual company data, rules, deployment, or impact are asserted.

## Data and method

Grain: Completed fictional order in an illustrative error cohort. 144 fictional records across 12 illustrative periods, three demand class categories and four observations per group-period. The date labels are fictional scenario periods. Deterministic generator seed: 20262002.

| KPI | Aggregation | Unit |
|---|---|---|
| Model MAE | SUM(model_ae) / SUM(record) | d |
| Baseline MAE | SUM(base_ae) / SUM(record) | d |
| Model bias | SUM(signed_error) / SUM(record) | d |
| Completed orders | SUM(record) | count |

Zero denominators return unavailable, never zero. Filters recalculate metrics on selected records. See [CSV](data.csv) and [SQL](analysis.sql).

## Decision and limitations

Compare model and baseline errors by load class; validate prospective predictions before quoting.

Fixed illustrative heuristic, not a trained model. Outcomes intentionally depend on load. This dashboard is not holdout validation or evidence of real predictive value; see the separate chronological holdout exercise in the methodology.

## Reproduce

Open the suite locally (see [instructions](../../README.md)). Use the group/month filters and metric selector; export the filtered records. All numeric values shown are simulated, not historical savings or business outcomes.

## Separate chronological holdout exercise

[Python analysis](holdout.py) · [Expected reference results](holdout-reference.json). Fit ordinary least squares using only January–August booking load and actual completion time. Freeze slope/intercept and training median baseline; evaluate on September–December records only. Use MAE and signed bias. This is a toy time-ordered experiment, not a production ML result: outcomes were generated from load, completion-period labels are fictional, and no real as-of booking-time source or production data was used. Run `python dashboards/cases/lead-time-validation/holdout.py` from the root. The dashboard still shows the original fixed heuristic and is explicitly separate.
