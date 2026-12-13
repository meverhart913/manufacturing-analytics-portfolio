-- SQLite-compatible; load data.csv as observations first.
-- Filter using bound parameters in applications. All data fictional.
SELECT
  SUM(saved_min) * 1 AS kpi_1,
  1.0 * SUM(assisted_min) * 1 / NULLIF(SUM(record), 0) AS kpi_2,
  1.0 * SUM(complete) * 100 / NULLIF(SUM(record), 0) AS kpi_3,
  SUM(exception) * 1 AS kpi_4
FROM observations;

SELECT "group", month,
  SUM(saved_min) * 1 AS kpi_1,
  1.0 * SUM(assisted_min) * 1 / NULLIF(SUM(record), 0) AS kpi_2,
  1.0 * SUM(complete) * 100 / NULLIF(SUM(record), 0) AS kpi_3,
  SUM(exception) * 1 AS kpi_4
FROM observations
GROUP BY "group", month ORDER BY month, "group";
