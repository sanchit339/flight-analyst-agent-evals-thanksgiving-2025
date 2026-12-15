# Flight Analyst Agent: Thanksgiving 2025 evals

My work on Handshake's "Agent Evals: Catch Regressions in a Data Analyst Agent" mission. An AI coding agent acts as a travel app's data analyst, answering flight questions with SQL against US DOT on-time data (Nov 26 to 30, 2025). It passed all six eval questions until a playbook edit on Nov 28 broke four of them. I traced each wrong answer to a rule, rewrote the playbook and reran until nothing regressed.

**Live console:** https://sanchit339.github.io/flight-analyst-agent-evals-thanksgiving-2025/ (eval runs, data tour, metric definitions and the stakeholder report)

## Result
| Run | Score | What changed |
|---|---|---|
| Before the playbook update | 6/6 | Seeded by the mission |
| baseline | **2/6** | Regressions in q2, q3, q4, q5 |
| fix 1: keep blank-delay rows | 4/6 | Stopped dropping blank `arr_delay` rows (fixes q2, q5) |
| fix 2: restore team definitions | **6/6** | Cancellation rate, early arrivals = 0, scheduled departures (fixes q3, q4) |

## What broke and why
- **Blank delays (q2, q3, q5):** the playbook said to drop rows with a blank `arr_delay` as incomplete records. All 2,852 blanks are cancelled or diverted flights, which are real flights. Dropping them left zero cancellations (q3: "no airline"), removed cancelled departures (q5: DEN instead of ORD, because ORD lost 827 cancelled departures to the Chicago storm) and inflated the on-time rate to 73.03% (q2: dividing by completed flights instead of scheduled).
- **Cancellations (q3):** "most cancelled flights" favours big airlines (SkyWest, 716). The team compares cancellation *rate* for airlines with 1,000+ scheduled flights: Envoy Air, 8.98%.
- **Average delay (q4):** averaging raw `arr_delay` let early arrivals cancel out late ones (14.91 min). The team counts early as 0: 23.12 min.

## Files
- `app/`: source of the live console (Vite + React + TypeScript + Tailwind + shadcn/ui). Built and deployed to the `gh-pages` branch
- `docs/`: the original plain HTML console, still served at `/legacy/` on the live site
- `playbook/SKILL.before.md`, `playbook/SKILL.after.md`: the playbook before and after my edits
- `report/report.md`: the stakeholder report on which airlines and airports to warn students about
- `screenshots/`: scorecards before (2/6) and after (6/6)

The starter kit's data, tools and answer key are not included here. The flight data is US DOT BTS On-Time Performance data (public domain); airport data is from OurAirports (public domain).

MIT licensed.
