-- SQLite-compatible; load data.csv as observations first.
-- Filter using bound parameters in applications. All data fictional.
SELECT
  1.0 * SUM(revenue) * 1 / NULLIF(SUM(units), 0) AS kpi_1,
  SUM(revenue) * 1 AS kpi_2,
  1.0 * SUM(revenue - cost) * 100 / NULLIF(SUM(revenue), 0) AS kpi_3,
  SUM(units) * 1 AS kpi_4
FROM observations;

SELECT "group", month,
  1.0 * SUM(revenue) * 1 / NULLIF(SUM(units), 0) AS kpi_1,
  SUM(revenue) * 1 AS kpi_2,
  1.0 * SUM(revenue - cost) * 100 / NULLIF(SUM(revenue), 0) AS kpi_3,
  SUM(units) * 1 AS kpi_4
FROM observations
GROUP BY "group", month ORDER BY month, "group";
