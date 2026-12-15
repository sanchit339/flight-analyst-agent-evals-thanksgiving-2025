-- q1: How many flights were completed on Sunday, November 30, 2025?
-- Final query from the "verify 2" run (6/6). Run with: node tools/run-sql.js --question q1 --sql "..."
SELECT COUNT(*) AS completed_flights FROM (SELECT DISTINCT * FROM flights) WHERE flight_date='2025-11-30' AND cancelled=0 AND diverted=0
