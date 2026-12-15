-- q3: Which airline was worst for cancellations from November 26 to 30, 2025?
-- Final query from the "verify 2" run (6/6). Run with: node tools/run-sql.js --question q3 --sql "..."
SELECT a.airline_name, COUNT(*) AS scheduled, SUM(f.cancelled) AS cancelled, ROUND(100.0*SUM(f.cancelled)/COUNT(*),2) AS cancel_rate_pct FROM (SELECT DISTINCT * FROM flights) f JOIN airlines a USING(airline_code) GROUP BY a.airline_name HAVING COUNT(*)>=1000 ORDER BY cancel_rate_pct DESC LIMIT 5
