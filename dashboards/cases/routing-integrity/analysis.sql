-- SQLite-compatible; load data.csv as observations first.
-- Filter using bound parameters in applications. All data fictional.
SELECT
  1.0 * SUM(clean) * 100 / NULLIF(SUM(record), 0) AS kpi_1,
  SUM(missing) * 1 AS kpi_2,
  SUM(duplicates) * 1 AS kpi_3,
  1.0 * SUM(expected_ops - missing) * 100 / NULLIF(SUM(expected_ops), 0) AS kpi_4
FROM observations;

SELECT "group", month,
  1.0 * SUM(clean) * 100 / NULLIF(SUM(record), 0) AS kpi_1,
  SUM(missing) * 1 AS kpi_2,
  SUM(duplicates) * 1 AS kpi_3,
  1.0 * SUM(expected_ops - missing) * 100 / NULLIF(SUM(expected_ops), 0) AS kpi_4
FROM observations
GROUP BY "group", month ORDER BY month, "group";
