-- SQLite-compatible; load data.csv as observations first.
-- Filter using bound parameters in applications. All data fictional.
SELECT
  1.0 * SUM(on_time) * 100 / NULLIF(SUM(due), 0) AS kpi_1,
  1.0 * SUM(good) * 100 / NULLIF(SUM(started), 0) AS kpi_2,
  1.0 * SUM(good) * 1 / NULLIF(SUM(labor_hr), 0) AS kpi_3,
  1.0 * SUM(revenue - cost) * 100 / NULLIF(SUM(revenue), 0) AS kpi_4
FROM observations;

SELECT "group", month,
  1.0 * SUM(on_time) * 100 / NULLIF(SUM(due), 0) AS kpi_1,
  1.0 * SUM(good) * 100 / NULLIF(SUM(started), 0) AS kpi_2,
  1.0 * SUM(good) * 1 / NULLIF(SUM(labor_hr), 0) AS kpi_3,
  1.0 * SUM(revenue - cost) * 100 / NULLIF(SUM(revenue), 0) AS kpi_4
FROM observations
GROUP BY "group", month ORDER BY month, "group";
