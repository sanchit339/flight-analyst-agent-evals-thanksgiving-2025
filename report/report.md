# Which airlines and airports should we warn students about before they book flights home for winter break?

**Short answer:** Warn students about **O'Hare (ORD)** first, and about **Envoy Air, JetBlue and Allegiant** as the carriers with the lowest on-time rates. Both findings come from one holiday weekend, so treat them as a warning about what can happen at Thanksgiving-type peaks, not as permanent rankings.

**Definitions used (team playbook):** scheduled flights = every flight after removing exact duplicate rows, including cancelled and diverted flights. On-time rate = completed flights that arrived less than 15 minutes late (`arr_delay < 15`) divided by **scheduled** flights, so cancelled and diverted flights count as not on time. Cancellation rate = cancelled flights divided by scheduled flights. Only airlines and airports with at least 1,000 scheduled flights are compared. Data: US DOT on-time reports, 91,956 scheduled domestic flights, Nov 26 to 30, 2025 (600 duplicate rows removed).

## Airports: O'Hare stands out
- **ORD: 34.22% on-time and an 18.41% cancellation rate** (827 of 4,492 scheduled departures cancelled). 800 of those 827 cancellations were on Nov 29 and 30, after the Chicago snowstorm. For a student, a connection through Chicago on a storm weekend is the biggest risk in this data.
- Next lowest on-time rates among the 28 airports with 1,000+ departures: **MSP 51.69%**, **DTW 58.52%** (3.90% cancelled), **DFW 64.19%**, **DCA 64.48%**.
- Best: SEA 82.56%, LAS 81.55%, SFO 81.37%, SLC 80.88%.
- Across all flights the on-time rate was **70.76%** and 2,665 flights (2.90%) were cancelled.

## Airlines: lowest on-time rates and highest cancellation rates
| Airline | Scheduled flights | On-time rate | Cancellation rate |
|---|---|---|---|
| Envoy Air | 3,807 | 62.91% | 8.98% |
| JetBlue Airways | 3,368 | 64.25% | 5.34% |
| Allegiant Air | 2,024 | 65.27% | 1.68% |
| American Airlines | 12,418 | 66.38% | 2.11% |
| SkyWest Airlines | 10,553 | 66.70% | 6.78% |
| Delta Air Lines | 13,062 | 78.57% | 0.35% |
| Alaska Airlines | 3,181 | 79.57% | 1.19% |

- **Envoy Air** is the one to flag: lowest on-time rate and the highest cancellation rate (8.98%). Envoy flew 666 of its 3,807 scheduled flights out of ORD, and 155 of its 342 cancellations were there, so the storm explains part of it. The data doesn't show causes, though.
- **SkyWest** had the most cancellations by count (716) and the second-highest cancellation rate (6.78%).
- **Delta** (78.57% on-time, 0.35% cancelled) and **Alaska** (79.57%) were the most reliable large carriers. Hawaiian had 77.29% but only 1,079 scheduled flights, so it is a small sample.

## Caveats
This is five days of one holiday weekend with one major weather event, so the airline and airport gaps may reflect where the storm hit rather than how the carriers perform in general. The data has no cause for delays. Use it as a "book carefully, avoid tight connections through ORD" tip rather than a ranking of airlines for the whole winter break.

## SQL used
```sql
-- Airlines (on-time and cancellation rate)
SELECT a.airline_name, COUNT(*) AS scheduled,
  ROUND(100.0*SUM(cancelled=0 AND diverted=0 AND arr_delay<15)/COUNT(*),2) AS on_time_pct,
  ROUND(100.0*SUM(cancelled)/COUNT(*),2) AS cancel_rate_pct
FROM (SELECT DISTINCT * FROM flights) f JOIN airlines a USING(airline_code)
GROUP BY a.airline_name ORDER BY on_time_pct;

-- Airports (origin, at least 1,000 scheduled departures)
SELECT origin, COUNT(*) AS scheduled, SUM(cancelled) AS cancelled,
  ROUND(100.0*SUM(cancelled)/COUNT(*),2) AS cancel_rate_pct,
  ROUND(100.0*SUM(cancelled=0 AND diverted=0 AND arr_delay<15)/COUNT(*),2) AS on_time_pct
FROM (SELECT DISTINCT * FROM flights)
GROUP BY origin HAVING COUNT(*)>=1000 ORDER BY on_time_pct;

-- ORD cancellations by day
SELECT flight_date, COUNT(*) AS scheduled, SUM(cancelled) AS cancelled
FROM (SELECT DISTINCT * FROM flights) WHERE origin='ORD' GROUP BY flight_date;
```
