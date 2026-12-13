-- SQLite-compatible; load data.csv as observations first.
-- Filter using bound parameters in applications. All data fictional.
SELECT
  1.0 * SUM(good_ideal_min) * 100 / NULLIF(SUM(planned_min), 0) AS kpi_1,
  1.0 * SUM(run_min) * 100 / NULLIF(SUM(planned_min), 0) AS kpi_2,
  1.0 * SUM(ideal_min) * 100 / NULLIF(SUM(run_min), 0) AS kpi_3,
  1.0 * SUM(good) * 100 / NULLIF(SUM(total), 0) AS kpi_4
FROM observations;

SELECT "group", month,
  1.0 * SUM(good_ideal_min) * 100 / NULLIF(SUM(planned_min), 0) AS kpi_1,
  1.0 * SUM(run_min) * 100 / NULLIF(SUM(planned_min), 0) AS kpi_2,
  1.0 * SUM(ideal_min) * 100 / NULLIF(SUM(run_min), 0) AS kpi_3,
  1.0 * SUM(good) * 100 / NULLIF(SUM(total), 0) AS kpi_4
FROM observations
GROUP BY "group", month ORDER BY month, "group";
