-- SQLite-compatible; load data.csv as observations first.
-- Filter using bound parameters in applications. All data fictional.
SELECT
  1.0 * SUM(required_hr) * 100 / NULLIF(SUM(regular_hr), 0) AS kpi_1,
  SUM(regular_gap) * 1 AS kpi_2,
  SUM(flex_gap) * 1 AS kpi_3,
  1.0 * SUM(required_hr) * 100 / NULLIF(SUM(flex_hr), 0) AS kpi_4
FROM observations;

SELECT "group", month,
  1.0 * SUM(required_hr) * 100 / NULLIF(SUM(regular_hr), 0) AS kpi_1,
  SUM(regular_gap) * 1 AS kpi_2,
  SUM(flex_gap) * 1 AS kpi_3,
  1.0 * SUM(required_hr) * 100 / NULLIF(SUM(flex_hr), 0) AS kpi_4
FROM observations
GROUP BY "group", month ORDER BY month, "group";
