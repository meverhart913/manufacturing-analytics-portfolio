-- SQLite-compatible; load data.csv as observations first.
-- Filter using bound parameters in applications. All data fictional.
SELECT
  1.0 * SUM(covered) * 100 / NULLIF(SUM(demand), 0) AS kpi_1,
  SUM(shortfall) * 1 AS kpi_2,
  SUM(pending) * 1 AS kpi_3,
  SUM(qualified) * 1 AS kpi_4
FROM observations;

SELECT "group", month,
  1.0 * SUM(covered) * 100 / NULLIF(SUM(demand), 0) AS kpi_1,
  SUM(shortfall) * 1 AS kpi_2,
  SUM(pending) * 1 AS kpi_3,
  SUM(qualified) * 1 AS kpi_4
FROM observations
GROUP BY "group", month ORDER BY month, "group";
