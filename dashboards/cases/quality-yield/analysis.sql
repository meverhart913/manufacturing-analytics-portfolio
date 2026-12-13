-- SQLite-compatible; load data.csv as observations first.
-- Filter using bound parameters in applications. All data fictional.
SELECT
  1.0 * SUM(first_pass) * 100 / NULLIF(SUM(inspected), 0) AS kpi_1,
  1.0 * SUM(first_pass + recovered) * 100 / NULLIF(SUM(inspected), 0) AS kpi_2,
  SUM(recovered) * 1 AS kpi_3,
  SUM(inspected - first_pass) * 1 AS kpi_4
FROM observations;

SELECT "group", month,
  1.0 * SUM(first_pass) * 100 / NULLIF(SUM(inspected), 0) AS kpi_1,
  1.0 * SUM(first_pass + recovered) * 100 / NULLIF(SUM(inspected), 0) AS kpi_2,
  SUM(recovered) * 1 AS kpi_3,
  SUM(inspected - first_pass) * 1 AS kpi_4
FROM observations
GROUP BY "group", month ORDER BY month, "group";
