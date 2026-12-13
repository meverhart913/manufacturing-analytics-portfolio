-- SQLite-compatible; load data.csv as observations first.
-- Filter using bound parameters in applications. All data fictional.
SELECT
  1.0 * SUM(matched) * 100 / NULLIF(SUM(record), 0) AS kpi_1,
  SUM(record - target_present) * 1 AS kpi_2,
  SUM(record - matched) * 1 AS kpi_3,
  SUM(abs_variance) * 1 AS kpi_4
FROM observations;

SELECT "group", month,
  1.0 * SUM(matched) * 100 / NULLIF(SUM(record), 0) AS kpi_1,
  SUM(record - target_present) * 1 AS kpi_2,
  SUM(record - matched) * 1 AS kpi_3,
  SUM(abs_variance) * 1 AS kpi_4
FROM observations
GROUP BY "group", month ORDER BY month, "group";
