-- q2: What was the on-time rate for flights from November 26 to 30, 2025?
-- Final query from the "verify 2" run (6/6). Run with: node tools/run-sql.js --question q2 --sql "..."
SELECT ROUND(100.0*SUM(cancelled=0 AND diverted=0 AND arr_delay<15)/COUNT(*),2) AS on_time_pct FROM (SELECT DISTINCT * FROM flights)
