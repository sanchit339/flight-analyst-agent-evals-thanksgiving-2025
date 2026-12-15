-- q4: What was the average arrival delay from November 26 to 30, 2025, in minutes?
-- Final query from the "verify 2" run (6/6). Run with: node tools/run-sql.js --question q4 --sql "..."
SELECT ROUND(AVG(MAX(arr_delay,0)),2) AS avg_arr_delay_min FROM (SELECT DISTINCT * FROM flights) WHERE cancelled=0 AND diverted=0
