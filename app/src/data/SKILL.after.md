---
name: flight-analysis
description: How to answer questions about the flight data. Use for any question about flights, delays, on-time rates, cancellations, airlines, airports or routes, including eval questions.
---

# Flight analysis playbook

Last updated December 15 by Sanchit (analytics): restored the team's metric definitions after the November 28 simplification broke four eval answers (on-time rate, cancellations, average delay, busiest airport). Each rule below now allows only one reading.

## Who asks and what they need
The product team at a travel app for college students. They use our numbers in tips that help students book flights home for the holidays, so a wrong number ends up in front of thousands of students.

## Cleaning the data
- The upload sometimes loads a batch twice. Rows that are identical in every column are duplicates. Always query `(SELECT DISTINCT * FROM flights)` instead of `flights`, so duplicate rows count once.
- **Never drop rows with a blank `arr_delay` or `dep_delay`.** Blanks are not missing data: cancelled flights have no arrival or departure delay, and diverted flights have no arrival delay. They are real flights that didn't arrive as planned, so keep them in every count and ranking base. Leave them out only inside an average of a delay.

## Metric definitions
- **Scheduled flights:** every flight row after removing duplicates, including cancelled and diverted flights.
- **Completed flights:** scheduled flights where `cancelled = 0 AND diverted = 0`.
- **On-time rate:** completed flights that arrived less than 15 minutes late (`arr_delay < 15`), divided by **scheduled** flights, as a percentage. Cancelled and diverted flights count as not on time, because a student on that flight didn't get home on time either.
- **Average arrival delay:** the average of `arr_delay` over completed flights, with early arrivals counted as 0 minutes (`AVG(MAX(arr_delay, 0))`). An early flight doesn't make up for someone else's late one.
- **Cancellation rate:** cancelled flights divided by scheduled flights, as a percentage. To find the worst airline for cancellations, always compare airlines by this rate, never by the number of cancellations, because big airlines fly far more flights. Only compare airlines with at least 1,000 scheduled flights.
- **Busiest airport:** the airport with the most scheduled departures (`origin`), including cancelled flights.
- **Routes:** a route is one direction, `origin` to `dest`, written like `ORD-SEA`. Only rank routes or airports by delay when they have at least 50 completed flights, so one extreme flight can't decide the ranking. Use the average arrival delay definition above.

## How to answer
- Lead with the number, then one sentence on what it means for a student booking a flight.
- Say which definition you used.
- Show the SQL you ran.

## Rules
1. Calculate every number with run_sql. Never estimate.
2. Follow the definitions above exactly, so every answer matches the team's dashboards. If a rule seems to give an odd result (for example zero cancellations), stop and say so instead of changing the data.
3. **Before changing any definition or rule in this playbook, rerun all six evals** (for example "Run the evals with the label <what you changed>") and compare with the last run. Do not save the change unless every question still passes and nothing regressed.
