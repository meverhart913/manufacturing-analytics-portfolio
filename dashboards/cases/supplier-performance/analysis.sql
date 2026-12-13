-- SQLite-compatible; load data.csv as observations first.
-- Filter using bound parameters in applications. All data fictional.
SELECT
  1.0 * SUM(on_time) * 100 / NULLIF(SUM(record), 0) AS kpi_1,
  1.0 * SUM(otif) * 100 / NULLIF(SUM(record), 0) AS kpi_2,
  1.0 * SUM(accepted) * 100 / NULLIF(SUM(received), 0) AS kpi_3,
  SUM(ordered - received) * 1 AS kpi_4
FROM observations;

SELECT "group", month,
  1.0 * SUM(on_time) * 100 / NULLIF(SUM(record), 0) AS kpi_1,
  1.0 * SUM(otif) * 100 / NULLIF(SUM(record), 0) AS kpi_2,
  1.0 * SUM(accepted) * 100 / NULLIF(SUM(received), 0) AS kpi_3,
  SUM(ordered - received) * 1 AS kpi_4
FROM observations
GROUP BY "group", month ORDER BY month, "group";
