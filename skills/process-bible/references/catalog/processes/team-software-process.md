# Team Software Process

`team-software-process` · framework · How a team runs · also called TSP

A defined process from the Software Engineering Institute in which a team plans its own work, measures it and replans from the data.

* This page as Markdown: https://process-bible.koeda.me/processes/team-software-process.md
* Origin: Watts S. Humphrey, 1999
* Starter kit: nothing to start: TSP starts with developers trained in the Personal Software Process and a trained coach, and this page has read only summaries of how its launch runs.
* With AI (no-change-reported): The Software Engineering Institute material read for this page does not mention AI agents.

## Words used here

| Word | What it means here |
|---|---|
| Launch | The meetings that open the work, where the team sets goals, takes roles, estimates and makes its plans.[^mchale-2011] **Our reading:** elsewhere the word often means releasing a product. |
| Cycle | **Our reading:** a stretch of work that opens with a launch or replan and has its own plan. It is longer than the weekly check. |
| Replan | **Our reading:** remaking the plan for the next cycle from the data the team has gathered. |
| PSP | The Personal Software Process, which teaches each developer to plan and manage their own work.[^mchale-2011] |
| Coach | **Our reading:** a trained person who helps the team follow the process and read its data. The word is narrower here than a general agile coach. |

## What it solves

- **Commitments that miss.** The report says early experience showed teams meeting cost and schedule commitments more precisely, with better quality and productivity.[^humphrey-2000]
- **Plans made for the team.** In the launch the team sets goals, takes roles, estimates and produces its task, quality and risk plans.[^mchale-2011]
- **Defects found late.** Personal reviews, peer inspections and coaching are common features of TSP projects.[^menzies-2016] The summary of a 2003 SEI report says TSP teams were delivering essentially defect-free software on schedule.[^davis-2003]

## What it does not solve

- **Setup cost.** A bank's pilot needed months of effort, training, management support and coaching to get its gains.[^nichols-2012]
- **Our reading:** it gives little direction on how to find out what users need.
- **Our reading:** its measurements depend on people logging their time and defects honestly. A team that fears how the numbers will be used will not give good ones.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Traceability is required | fits | **Our reading:** plan, time and defects are recorded as the work goes. |
| Several teams on one product | fits | A multi-team form is designed for up to about 150 members.[^humphrey-2000] |
| Nobody knows what to build yet | strains | **Our reading:** the launch asks for goals, estimates and a task plan. |
| Agents write most of the code | strains | **Our reading:** its plans rest on the data of individual developers. |

## Strengths and weaknesses

- **Our reading:** it builds a habit of self-management. An analysis of 171 TSP projects reports that all teams managed their own work and met at least weekly to evaluate progress and replan. It compared them with no other way of working.[^menzies-2016]
- **Strength:** the same analysis calls the added effort not onerous. It cites McHale's figures: under 3% of a developer's time for tracking, weekly meetings of at most an hour, and about 5% for launches and replans.[^menzies-2016]
- **Weakness:** the abstract of a review of published cases says many showed improvement without explaining exactly where. It also says the reported data lacked sufficient formality, reliability or scientific rigour.[^saldana-2008]
- **Weakness:** teams need a trained coach, and each developer learns PSP first.[^menzies-2016]

## How to adopt it

1. Win support from senior management first. The standard TSP approach typically secures it through a seminar for executives.[^mchale-2011]
2. Train developers in PSP and everyone else in their part of the process.[^nichols-2012]
3. Hold the launch. In one project it was nine meetings over four days.[^mchale-2011]
4. **Our reading:** track time, tasks and defects from the first week.
5. **Our reading:** compare plan with actual work every week, and replan at the end of each cycle.

## How it goes wrong

- **Falling behind early.** Both projects of the bank's pilot fell behind schedule early on. Time tracking, a coach and data discussed in status meetings let the teams see why.[^nichols-2012]
- **Our reading:** training developers without winning management over leaves the team making plans that nobody accepts.
- **Our reading:** data collected only to report upward stops being true, and the replan loses its basis.

**Our reading:** the bank and stock exchange accounts come from SEI staff, who have a stake in the method. They are case descriptions, not controlled comparisons.[^nichols-2012][^mchale-2011]

## Problems it addresses

* `dates-slip`: A 2000 report on it says early experience showed teams meeting cost and schedule commitments more precisely. (the proposer's own material)[^humphrey-2000]
* `defects-found-late`: In one bank pilot, teams came to find and remove defects earlier in the process. (a study or report)[^nichols-2012]

## Problems it is named as not solving

* `user-needs-unknown`: **Our reading:** It gives little direction on how to find out what people need.

## The rows the chooser weighs

* Fits `audit=traceability-required`: **Our reading:** The team records its plan, time and defects as it works.
* Fits `team-count=several`: A multi-team form is designed for up to about 150 members. (the proposer's own material)[^humphrey-2000]
* Strains `requirements=unknown`: **Our reading:** The launch asks for goals, estimates and a task plan, which are hard to make when nobody knows what to build.
* Strains `who-writes-code=mostly-agents`: **Our reading:** Its plans and quality measures are built on the data of individual developers.

## Relations

* this used-with [Capability Maturity Model Integration](capability-maturity-model-integration.md): The 2000 report describes how TSP relates to the Capability Maturity Model and to the Personal Software Process.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^humphrey-2000]: Watts S. Humphrey (2000). [The Team Software Process (TSP), report CMU/SEI-2000-TR-023 (summary page)](https://www.sei.cmu.edu/library/the-team-software-process-tsp/). Primary source, accessed 2026-12-26.

[^davis-2003]: Noopur Davis, Julia Mullaney (2003). [The Team Software Process (TSP) in Practice: A Summary of Recent Results (summary page)](https://www.sei.cmu.edu/library/the-team-software-process-tsp-in-practice-a-summary-of-recent-results/). Field study or report, accessed 2026-12-26.

[^mchale-2011]: James McHale (2011). [Using TSP to Architect a New Trading System](https://www.sei.cmu.edu/blog/using-tsp-to-architect-a-new-trading-system/). Field study or report, accessed 2026-12-26.

[^nichols-2012]: Bill Nichols (2012). [Improving Software Team Performance with TSP](https://www.sei.cmu.edu/blog/improving-software-team-performance-with-tsp/). Field study or report, accessed 2026-12-26.

[^menzies-2016]: Tim Menzies, William Nichols, Forrest Shull, Lucas Layman (2016). [Are Delayed Issues Harder to Resolve? Revisiting Cost-to-Fix of Defects throughout the Lifecycle](https://arxiv.org/abs/1609.04886). Field study or report, accessed 2026-12-26.

[^saldana-2008]: Javier Saldaña Ramos, Javier García Guzmán, Antonio de Amescua Seco, Ana Sanz Esteban (2008). [A study of reported practical experiences about TSP implementations (abstract)](https://api.crossref.org/works/10.1002/spip.384). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
