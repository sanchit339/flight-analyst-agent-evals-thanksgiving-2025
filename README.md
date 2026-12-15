# Flight Analyst Agent: Thanksgiving 2025 evals

**A data analyst agent dropped from 6/6 to 2/6 on its evals after one playbook edit. I traced each wrong answer to a rule, fixed the rules, and got back to 6/6 with nothing else breaking.** [Open the live console](https://sanchit339.github.io/flight-analyst-agent-evals-thanksgiving-2025/)

![Agent Console scorecard after the clean verify run: 6/6, with the 2/6 baseline and the fixes shown beside it](screenshots/scorecard-verify-6of6.png)

This is my work on Handshake's *Agent Evals: Catch Regressions in a Data Analyst Agent* mission. The agent answers questions about every scheduled US domestic flight from Nov 26 to 30, 2025 (US DOT on-time data, 91,956 flights after removing 600 duplicate rows) using SQL and a written playbook. Six questions have hand-checked answers. They are the evals.

## Contents
[The score story](#the-score-story) · [What went wrong, question by question](#what-went-wrong-question-by-question) · [The playbook changes](#the-playbook-changes) · [Final SQL](#final-sql) · [Stakeholder note](#stakeholder-note) · [What I took away](#what-i-took-away) · [How it was built](#how-it-was-built) · [Author](#author)

## The score story
| Run | Score | What happened |
|---|---|---|
| Seeded | 6/6 | Before the Nov 28 playbook update. The mission only keeps this score. |
| `baseline` | **2/6** | After the update. q2, q3, q4 and q5 regressed. q1 and q6 still passed. |
| `fix 1` | 4/6 | Stopped dropping blank-delay rows. That fixed q2 and q5. |
| `fix 2` | **6/6** | Restored the team's cancellation, early-arrival and departure definitions. That fixed q3 and q4. |
| `verify` | **6/6** | A clean rerun after clearing the query log. I also re-derived every answer with separately written SQL before comparing them with the expected answers. |
| `verify 2` | **6/6** | Rerun after adding the "rerun the evals before changing a definition" rule to the playbook. |

Every run is in the console. Open [baseline](https://sanchit339.github.io/flight-analyst-agent-evals-thanksgiving-2025/?run=1) to see the regressions.

## What went wrong, question by question
First, the data fact behind most of the damage: **all 2,852 blank `arr_delay` rows (after removing duplicates) are cancelled (2,665) or diverted (187) flights.** Nothing is missing data. The Nov 28 playbook told the agent to drop them as "incomplete records", which quietly removed every cancelled flight from the analysis.

| Q | Question | Baseline answer | Correct answer | Rule that caused it |
|---|---|---|---|---|
| q1 | Completed flights on Sun Nov 30 | 20,700 (right) | 20,700 | None. It passed in every run, because completed flights never have blank delays. |
| q2 | On-time rate, Nov 26 to 30 | 73.03% | **70.76%** | "Drop blank `arr_delay` rows" removed the cancelled and diverted flights, so the rate was divided by completed flights only. The team divides by all scheduled flights and counts cancelled and diverted ones as not on time. |
| q3 | Worst airline for cancellations | "No airline": zero cancelled rows were left | **Envoy Air** (8.98%) | The same blank-row rule deleted every cancellation. Even with the rows back (fix 1), "the airline with the most cancelled flights" gave SkyWest (716), because it is just a big airline. The team compares cancellation *rate* for airlines with 1,000+ scheduled flights. |
| q4 | Average arrival delay | 14.91 min | **23.12 min** | A plain `AVG(arr_delay)` lets early arrivals (negative delays) cancel out late ones. The team counts early arrivals as 0. |
| q5 | Airport with the most scheduled departures | DEN | **ORD** (4,492) | Dropping blank rows removed O'Hare's 827 cancelled departures from the Chicago storm. Cancelled flights are still scheduled departures. |
| q6 | Route with the worst average arrival delay | ORD-SEA (right) | ORD-SEA | None. The route rule (at least 50 completed flights) was never broken. The average is 95.78 min with raw delays and 98.48 min with early arrivals as 0, and the same route wins either way. |

## The playbook changes
Full text: [before](playbook/SKILL.before.md) and [after](playbook/SKILL.after.md). Each rule now allows only one reading.

| Rule | What it says now | Why it exists |
|---|---|---|
| Never drop blank delays | Keep blank-delay rows in every count. Leave them out only when averaging a delay. | Blanks are cancelled or diverted flights. A student on one of them did not get home as planned, so they belong in the counts. |
| On-time rate | Completed flights under 15 min late, divided by **scheduled** flights. | Otherwise the rate looks better than what students actually experienced. |
| Cancellation rate | Cancelled divided by scheduled. Compare only airlines with 1,000+ scheduled flights. | Big airlines have more cancellations just by flying more. A rate is fair, and 1,000 flights avoids tiny-sample noise. |
| Early arrivals | Average delay counts early arrivals as 0 minutes. | An early flight does not make up for someone else's late one. |
| Busiest airport | Count scheduled departures, including cancelled flights. | The question asks about scheduled departures, and cancelled flights were scheduled. |
| Duplicates | Rows identical in every column count once (`SELECT DISTINCT * FROM flights`). | The upload can load a batch twice. The data has 600 exact copies. |
| Odd results | If a rule gives something strange, such as zero cancellations, stop and say so. | The baseline reported "no airline" instead of questioning the rule that caused it. |
| **Change control** | **Rerun all six evals before changing any definition or rule. Keep the change only if all six still pass.** | The Nov 28 edit aimed to make answers "quicker to produce" and ended up breaking four of six. Making the evals the gate for every change would have caught it. |

I added the change-control rule after the fixes, then reran the evals (`verify 2`) and they still scored 6/6.

## Final SQL
These are the queries from the 6/6 run, exactly as the agent ran them with the `run_sql` tool.

| Eval | Query |
|---|---|
| q1 completed flights on Nov 30 | [sql/q1.sql](sql/q1.sql) |
| q2 on-time rate | [sql/q2.sql](sql/q2.sql) |
| q3 worst airline for cancellations | [sql/q3.sql](sql/q3.sql) |
| q4 average arrival delay | [sql/q4.sql](sql/q4.sql) |
| q5 busiest airport | [sql/q5.sql](sql/q5.sql) |
| q6 worst route by delay | [sql/q6.sql](sql/q6.sql) |

The flights database and the answer key from the starter kit are not published here. The SQL needs the mission's `flights.db` to run.

## Stakeholder note
*The product team asked which airlines and airports to warn students about before they book winter-break flights home.* The full write-up, with the airline chart and SQL, is in the console's [Report tab](https://sanchit339.github.io/flight-analyst-agent-evals-thanksgiving-2025/?tab=report) and in [report/report.md](report/report.md).

- **Airport to watch: Chicago O'Hare (ORD).** 34.22% of its scheduled departures were on time, and 18.41% were cancelled. 800 of its 827 cancellations were on Nov 29 and 30, after the Chicago snowstorm. Avoid tight connections through ORD on a stormy holiday weekend.
- **Airline to watch: Envoy Air.** The lowest on-time rate of the 14 airlines (62.91%) and the highest cancellation rate (8.98%). Envoy is a regional carrier that flies as American Eagle for American Airlines, according to [Envoy's own site](https://www.envoyair.com/our-company/). In this data it flew 666 of its 3,807 scheduled flights from ORD, and 155 of its 342 cancellations were there, so the storm explains part of its numbers.
- **Caveat:** this is five days of one holiday weekend with one big weather event. It says where to be careful at peak travel times. It is not a ranking for the whole winter break.

## What I took away
1. **A blank is not always missing data.** Before dropping rows, I checked why they were blank. Here the answer was "cancelled or diverted", and dropping them hid the very thing being measured.
2. **A passing eval can pass for the wrong reason.** In `fix 1`, q2 turned green while its rule was still wrong, because the old formula happened to land on 70.76% once the blank rows were back. I only noticed when I rewrote the rule to say exactly what to divide by.
3. **One bad rule can break several questions, and each one looks different.** The blank-row rule showed up as a wrong percentage, a missing airline and the wrong busiest airport. The fix was one change to the root rule, not three patches.
4. **Evals only cover what they ask.** Six questions say nothing about the stakeholder report, so I re-derived its numbers separately with SQL. I also read the console's definitions page, which includes the expected answers, as the mission has you do. I worked out each fix from the data and the team's definitions, then checked it against the evals.

## How it was built
- **Agent and evals:** an AI coding agent ran the starter kit's SQLite tools, answered the six questions, saved the stakeholder report and scored each run, following the mission's instructions.
- **Console:** a rebuild of the starter's plain HTML console with **shadcn/ui** on **Vite, React 19, TypeScript and Tailwind CSS v4**. Components: Card, Table, Badge, Tabs, Progress, Accordion, Button, Separator and Chart (Recharts). It has light and dark modes and works on a phone. Source is in [`app/`](app/).
- **Tabs:** eval runs, metric definitions, playbook before and after, report, and a data tour. The starter's interactive map became a day-by-day table.
- **Hosting:** built with the right base path and deployed to GitHub Pages from the `gh-pages` branch. The original console is kept at [/legacy/](https://sanchit339.github.io/flight-analyst-agent-evals-thanksgiving-2025/legacy/).
- **Data:** US DOT Bureau of Transportation Statistics on-time data (public domain) and OurAirports (public domain). MIT licensed.

## Author
Sanchit Ingale, Senior Software Engineer at TCS · GitHub: [Sanchit339](https://github.com/Sanchit339) · [Handshake AI Showcase project](https://app.joinhandshake.com/ai-showcase/projects/3953426)
