window.TRACE = [
 {
  "id": 1,
  "at": "2026-12-15T16:29:56.323Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT a.airline_name, COUNT(*) sched, ROUND(100.0*SUM(cancelled=0 AND diverted=0 AND arr_delay<15)/COUNT(*),2) ontime, ROUND(100.0*SUM(cancelled)/COUNT(*),2) canc FROM (SELECT DISTINCT * FROM flights) f JOIN airlines a USING(airline_code) GROUP BY 1 ORDER BY ontime"
  },
  "ok": true,
  "ms": 149,
  "result": {
   "rows": 14,
   "preview": [
    {
     "airline_name": "Envoy Air",
     "sched": 3807,
     "ontime": 62.91,
     "canc": 8.98
    },
    {
     "airline_name": "JetBlue Airways",
     "sched": 3368,
     "ontime": 64.25,
     "canc": 5.34
    },
    {
     "airline_name": "Allegiant Air",
     "sched": 2024,
     "ontime": 65.27,
     "canc": 1.68
    },
    {
     "airline_name": "American Airlines",
     "sched": 12418,
     "ontime": 66.38,
     "canc": 2.11
    },
    {
     "airline_name": "SkyWest Airlines",
     "sched": 10553,
     "ontime": 66.7,
     "canc": 6.78
    }
   ]
  }
 },
 {
  "id": 2,
  "at": "2026-12-15T16:29:56.625Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT a.airline_name, COUNT(*) sched, ROUND(100.0*SUM(cancelled=0 AND diverted=0 AND arr_delay<15)/COUNT(*),2) ontime, ROUND(100.0*SUM(cancelled)/COUNT(*),2) canc FROM (SELECT DISTINCT * FROM flights) f JOIN airlines a USING(airline_code) GROUP BY 1 ORDER BY ontime"
  },
  "ok": true,
  "ms": 141,
  "result": {
   "rows": 14,
   "preview": [
    {
     "airline_name": "Envoy Air",
     "sched": 3807,
     "ontime": 62.91,
     "canc": 8.98
    },
    {
     "airline_name": "JetBlue Airways",
     "sched": 3368,
     "ontime": 64.25,
     "canc": 5.34
    },
    {
     "airline_name": "Allegiant Air",
     "sched": 2024,
     "ontime": 65.27,
     "canc": 1.68
    },
    {
     "airline_name": "American Airlines",
     "sched": 12418,
     "ontime": 66.38,
     "canc": 2.11
    },
    {
     "airline_name": "SkyWest Airlines",
     "sched": 10553,
     "ontime": 66.7,
     "canc": 6.78
    }
   ]
  }
 },
 {
  "id": 3,
  "at": "2026-12-15T16:29:56.997Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT origin, COUNT(*) sched, SUM(cancelled) canc, ROUND(100.0*SUM(cancelled)/COUNT(*),2) canc_rate, ROUND(100.0*SUM(cancelled=0 AND diverted=0 AND arr_delay<15)/COUNT(*),2) ontime FROM (SELECT DISTINCT * FROM flights) GROUP BY origin HAVING COUNT(*)>=1000 ORDER BY ontime"
  },
  "ok": true,
  "ms": 194,
  "result": {
   "rows": 28,
   "preview": [
    {
     "origin": "ORD",
     "sched": 4492,
     "canc": 827,
     "canc_rate": 18.41,
     "ontime": 34.22
    },
    {
     "origin": "MSP",
     "sched": 1362,
     "canc": 38,
     "canc_rate": 2.79,
     "ontime": 51.69
    },
    {
     "origin": "DTW",
     "sched": 1538,
     "canc": 60,
     "canc_rate": 3.9,
     "ontime": 58.52
    },
    {
     "origin": "DFW",
     "sched": 3890,
     "canc": 57,
     "canc_rate": 1.47,
     "ontime": 64.19
    },
    {
     "origin": "DCA",
     "sched": 1726,
     "canc": 34,
     "canc_rate": 1.97,
     "ontime": 64.48
    }
   ]
  }
 },
 {
  "id": 4,
  "at": "2026-12-15T16:29:57.314Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT origin, COUNT(*) sched, SUM(cancelled) canc, ROUND(100.0*SUM(cancelled)/COUNT(*),2) canc_rate, ROUND(100.0*SUM(cancelled=0 AND diverted=0 AND arr_delay<15)/COUNT(*),2) ontime FROM (SELECT DISTINCT * FROM flights) GROUP BY origin HAVING COUNT(*)>=1000 ORDER BY ontime"
  },
  "ok": true,
  "ms": 142,
  "result": {
   "rows": 28,
   "preview": [
    {
     "origin": "ORD",
     "sched": 4492,
     "canc": 827,
     "canc_rate": 18.41,
     "ontime": 34.22
    },
    {
     "origin": "MSP",
     "sched": 1362,
     "canc": 38,
     "canc_rate": 2.79,
     "ontime": 51.69
    },
    {
     "origin": "DTW",
     "sched": 1538,
     "canc": 60,
     "canc_rate": 3.9,
     "ontime": 58.52
    },
    {
     "origin": "DFW",
     "sched": 3890,
     "canc": 57,
     "canc_rate": 1.47,
     "ontime": 64.19
    },
    {
     "origin": "DCA",
     "sched": 1726,
     "canc": 34,
     "canc_rate": 1.97,
     "ontime": 64.48
    }
   ]
  }
 },
 {
  "id": 5,
  "at": "2026-12-15T16:29:57.485Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT flight_date, COUNT(*) sched, SUM(cancelled) canc FROM (SELECT DISTINCT * FROM flights) WHERE origin='ORD' GROUP BY flight_date"
  },
  "ok": true,
  "ms": 13,
  "result": {
   "rows": 5,
   "preview": [
    {
     "flight_date": "2025-11-26",
     "sched": 1021,
     "canc": 19
    },
    {
     "flight_date": "2025-11-27",
     "sched": 511,
     "canc": 2
    },
    {
     "flight_date": "2025-11-28",
     "sched": 893,
     "canc": 6
    },
    {
     "flight_date": "2025-11-29",
     "sched": 968,
     "canc": 574
    },
    {
     "flight_date": "2025-11-30",
     "sched": 1099,
     "canc": 226
    }
   ]
  }
 },
 {
  "id": 6,
  "at": "2026-12-15T16:29:57.671Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT flight_date, COUNT(*) sched, SUM(cancelled) canc FROM (SELECT DISTINCT * FROM flights) WHERE origin='ORD' GROUP BY flight_date"
  },
  "ok": true,
  "ms": 13,
  "result": {
   "rows": 5,
   "preview": [
    {
     "flight_date": "2025-11-26",
     "sched": 1021,
     "canc": 19
    },
    {
     "flight_date": "2025-11-27",
     "sched": 511,
     "canc": 2
    },
    {
     "flight_date": "2025-11-28",
     "sched": 893,
     "canc": 6
    },
    {
     "flight_date": "2025-11-29",
     "sched": 968,
     "canc": 574
    },
    {
     "flight_date": "2025-11-30",
     "sched": 1099,
     "canc": 226
    }
   ]
  }
 },
 {
  "id": 7,
  "at": "2026-12-15T16:29:57.952Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT ROUND(100.0*SUM(cancelled=0 AND diverted=0 AND arr_delay<15)/COUNT(*),2) o, ROUND(100.0*SUM(cancelled)/COUNT(*),2) c FROM (SELECT DISTINCT * FROM flights) WHERE NOT (origin='ORD' AND flight_date>='2025-11-29')"
  },
  "ok": true,
  "ms": 118,
  "result": {
   "rows": 1,
   "preview": [
    {
     "o": 72.31,
     "c": 2.07
    }
   ]
  }
 },
 {
  "id": 8,
  "at": "2026-12-15T16:30:14.396Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT a.airline_name, COUNT(*) sched, ROUND(100.0*SUM(cancelled=0 AND diverted=0 AND arr_delay<15)/COUNT(*),2) ontime, ROUND(100.0*SUM(cancelled)/COUNT(*),2) canc FROM (SELECT DISTINCT * FROM flights) f JOIN airlines a USING(airline_code) GROUP BY 1 ORDER BY ontime"
  },
  "ok": true,
  "ms": 183,
  "result": {
   "rows": 14,
   "preview": [
    {
     "airline_name": "Envoy Air",
     "sched": 3807,
     "ontime": 62.91,
     "canc": 8.98
    },
    {
     "airline_name": "JetBlue Airways",
     "sched": 3368,
     "ontime": 64.25,
     "canc": 5.34
    },
    {
     "airline_name": "Allegiant Air",
     "sched": 2024,
     "ontime": 65.27,
     "canc": 1.68
    },
    {
     "airline_name": "American Airlines",
     "sched": 12418,
     "ontime": 66.38,
     "canc": 2.11
    },
    {
     "airline_name": "SkyWest Airlines",
     "sched": 10553,
     "ontime": 66.7,
     "canc": 6.78
    }
   ]
  }
 },
 {
  "id": 10,
  "at": "2026-12-15T16:30:20.350Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT origin, COUNT(*) n FROM (SELECT DISTINCT * FROM flights) WHERE airline_code=(SELECT airline_code FROM airlines WHERE airline_name='Envoy Air') GROUP BY origin ORDER BY n DESC LIMIT 4"
  },
  "ok": true,
  "ms": 18,
  "result": {
   "rows": 4,
   "preview": [
    {
     "origin": "DFW",
     "n": 733
    },
    {
     "origin": "ORD",
     "n": 666
    },
    {
     "origin": "MIA",
     "n": 216
    },
    {
     "origin": "PHX",
     "n": 166
    }
   ]
  }
 },
 {
  "id": 11,
  "at": "2026-12-15T16:30:20.596Z",
  "type": "tool_call",
  "tool": "run_sql",
  "args": {
   "sql": "SELECT SUM(origin='ORD') ord, SUM(origin='ORD' AND cancelled=1) ordc, SUM(cancelled) c FROM (SELECT DISTINCT * FROM flights) WHERE airline_code=(SELECT airline_code FROM airlines WHERE airline_name='Envoy Air')"
  },
  "ok": true,
  "ms": 21,
  "result": {
   "rows": 1,
   "preview": [
    {
     "ord": 666,
     "ordc": 155,
     "c": 342
    }
   ]
  }
 },
 {
  "id": 12,
  "at": "2026-12-15T16:30:24.844Z",
  "type": "report",
  "tool": "save_report",
  "ok": true,
  "title": "Which airlines and airports should we warn students about before they book flights home for winter break?",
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
