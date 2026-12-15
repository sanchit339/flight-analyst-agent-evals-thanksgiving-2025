-- q6: Which route had the worst average arrival delay from November 26 to 30, 2025?
-- Final query from the "verify 2" run (6/6). Run with: node tools/run-sql.js --question q6 --sql "..."
SELECT origin||'-'||dest AS route, COUNT(*) AS completed, ROUND(AVG(MAX(arr_delay,0)),2) AS avg_delay FROM (SELECT DISTINCT * FROM flights) WHERE cancelled=0 AND diverted=0 GROUP BY origin,dest HAVING COUNT(*)>=50 ORDER BY avg_delay DESC LIMIT 5
