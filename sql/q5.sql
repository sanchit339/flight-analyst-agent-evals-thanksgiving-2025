-- q5: Which airport had the most scheduled departures from November 26 to 30, 2025?
-- Final query from the "verify 2" run (6/6). Run with: node tools/run-sql.js --question q5 --sql "..."
SELECT origin, COUNT(*) AS scheduled_departures FROM (SELECT DISTINCT * FROM flights) GROUP BY origin ORDER BY scheduled_departures DESC LIMIT 5
