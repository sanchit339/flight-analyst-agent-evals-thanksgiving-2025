window.REPORTS = [
 {
  "title": "Which airlines and airports should we warn students about before they book flights home for winter break?",
  "at": "2026-12-15T16:30:24.845Z",
  "body": "# Which airlines and airports should we warn students about before they book flights home for winter break?\n\n**Short answer:** Warn students about **O'Hare (ORD)** first, and about **Envoy Air, JetBlue and Allegiant** as the carriers with the lowest on-time rates. Both findings come from one holiday weekend, so treat them as a warning about what can happen at Thanksgiving-type peaks, not as permanent rankings.\n\n**Definitions used (team playbook):** scheduled flights = every flight after removing exact duplicate rows, including cancelled and diverted flights. On-time rate = completed flights that arrived less than 15 minutes late (`arr_delay < 15`) divided by **scheduled** flights, so cancelled and diverted flights count as not on time. Cancellation rate = cancelled flights divided by scheduled flights. Only airlines and airports with at least 1,000 scheduled flights are compared. Data: US DOT on-time reports, 91,956 scheduled domestic flights, Nov 26 to 30, 2025 (600 duplicate rows removed).\n\n## Airports: O'Hare stands out\n- **ORD: 34.22% on-time and an 18.41% cancellation rate** (827 of 4,492 scheduled departures cancelled). 800 of those 827 cancellations were on Nov 29 and 30, after the Chicago snowstorm. For a student, a connection through Chicago on a storm weekend is the biggest risk in this data.\n- Next lowest on-time rates among the 28 airports with 1,000+ departures: **MSP 51.69%**, **DTW 58.52%** (3.90% cancelled), **DFW 64.19%**, **DCA 64.48%**.\n- Best: SEA 82.56%, LAS 81.55%, SFO 81.37%, SLC 80.88%.\n- Across all flights the on-time rate was **70.76%** and 2,665 flights (2.90%) were cancelled.\n\n## Airlines: lowest on-time rates and highest cancellation rates\n| Airline | Scheduled flights | On-time rate | Cancellation rate |\n|---|---|---|---|\n| Envoy Air | 3,807 | 62.91% | 8.98% |\n| JetBlue Airways | 3,368 | 64.25% | 5.34% |\n| Allegiant Air | 2,024 | 65.27% | 1.68% |\n| American Airlines | 12,418 | 66.38% | 2.11% |\n| SkyWest Airlines | 10,553 | 66.70% | 6.78% |\n| Delta Air Lines | 13,062 | 78.57% | 0.35% |\n| Alaska Airlines | 3,181 | 79.57% | 1.19% |\n\n- **Envoy Air** is the one to flag: lowest on-time rate and the highest cancellation rate (8.98%). Envoy flew 666 of its 3,807 scheduled flights out of ORD, and 155 of its 342 cancellations were there, so the storm explains part of it. The data doesn't show causes, though.\n- **SkyWest** had the most cancellations by count (716) and the second-highest cancellation rate (6.78%).\n- **Delta** (78.57% on-time, 0.35% cancelled) and **Alaska** (79.57%) were the most reliable large carriers. Hawaiian had 77.29% but only 1,079 scheduled flights, so it is a small sample.\n\n## Caveats\nThis is five days of one holiday weekend with one major weather event, so the airline and airport gaps may reflect where the storm hit rather than how the carriers perform in general. The data has no cause for delays. Use it as a \"book carefully, avoid tight connections through ORD\" tip rather than a ranking of airlines for the whole winter break.\n\n## SQL used\n```sql\n-- Airlines (on-time and cancellation rate)\nSELECT a.airline_name, COUNT(*) AS scheduled,\n  ROUND(100.0*SUM(cancelled=0 AND diverted=0 AND arr_delay<15)/COUNT(*),2) AS on_time_pct,\n  ROUND(100.0*SUM(cancelled)/COUNT(*),2) AS cancel_rate_pct\nFROM (SELECT DISTINCT * FROM flights) f JOIN airlines a USING(airline_code)\nGROUP BY a.airline_name ORDER BY on_time_pct;\n\n-- Airports (origin, at least 1,000 scheduled departures)\nSELECT origin, COUNT(*) AS scheduled, SUM(cancelled) AS cancelled,\n  ROUND(100.0*SUM(cancelled)/COUNT(*),2) AS cancel_rate_pct,\n  ROUND(100.0*SUM(cancelled=0 AND diverted=0 AND arr_delay<15)/COUNT(*),2) AS on_time_pct\nFROM (SELECT DISTINCT * FROM flights)\nGROUP BY origin HAVING COUNT(*)>=1000 ORDER BY on_time_pct;\n\n-- ORD cancellations by day\nSELECT flight_date, COUNT(*) AS scheduled, SUM(cancelled) AS cancelled\nFROM (SELECT DISTINCT * FROM flights) WHERE origin='ORD' GROUP BY flight_date;\n```\n",
  "chart": {
   "title": "On-time rate by airline (share of scheduled flights), Nov 26-30, 2025",
   "unit": "%",
   "labels": [
    "Envoy Air",
    "JetBlue Airways",
    "Allegiant Air",
    "American Airlines",
    "SkyWest Airlines",
    "PSA Airlines",
    "Republic Airways",
    "Spirit Airlines",
    "United Airlines",
    "Frontier Airlines",
    "Southwest Airlines",
    "Hawaiian Airlines",
    "Delta Air Lines",
    "Alaska Airlines"
   ],
   "values": [
    62.91,
    64.25,
    65.27,
    66.38,
    66.7,
    67.25,
    68.46,
    69.74,
    70.14,
    71.51,
    73.39,
    77.29,
    78.57,
    79.57
   ]
  }
 }
];
