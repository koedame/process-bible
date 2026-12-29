# Daily Scrum

`daily-scrum` · practice · How a team runs · also called Daily stand-up

A 15-minute event each working day in which Developers check progress toward the Sprint Goal and adapt the plan.

* This page as Markdown: https://process-bible.koeda.me/processes/daily-scrum.md
* Origin: Mike Beedle, Martine Devos, Yonat Sharon, Ken Schwaber, Jeff Sutherland, 1998
* Starter kit: part of [Scrum](scrum.md): [Starting Scrum](../kits/scrum.md)
* With AI (re-evaluated): A proposal calls the event not intrinsic to automated pipelines, but finds short human stand-ups useful when people and agents share accountability.[^sdad-2026]

## Words used here

| Word | What it means here |
|---|---|
| Developers | The people in a Scrum Team who do the work of creating the Increment.[^guide] **Our reading:** testers and designers who do that work are included. |
| Sprint Goal | The single objective for the Sprint.[^guide] |
| Sprint Backlog | The Developers' plan: the Sprint Goal, the items selected for the Sprint and the plan for delivering them.[^guide] |
| Impediments | Things that block the team's progress.[^guide] **Our reading:** other methods often call them blockers. |

## What it solves

- **A plan that falls behind reality.** Developers inspect progress and adapt the Sprint Backlog, adjusting the work planned next.[^guide]
- **Obstacles found late.** The guide says these meetings identify impediments, improve communication, promote quick decisions and remove the need for other meetings.[^guide]
- **Members working blind to each other.** A study of 15 teams lists quick problem identification, cohesion, awareness, coordination and decision making among its benefits.[^stray-2018]

## What it does not solve

- **Planning during the day.** It is not the only time the plan may change, and Developers often meet later to re-plan in detail.[^guide]
- **Our reading:** it does not replace working together. A team whose members only meet here will hear of problems a day late.
- **Our reading:** coordination across several teams needs its own arrangement.

## When it fits, when it strains

- **Our reading:** it fits when the work changes from day to day, because Developers can adapt the plan as they learn.
- **It strains** in large groups. The same study cites a survey in which satisfaction fell when teams had more than 12 members.[^stray-2018]
- **It strains** when members have little in common. The study lists as a main problem that members do not see the information as relevant, particularly where roles, tasks and seniority differ.[^stray-2018]
- **Our reading:** it may strain where automated pipelines do most of the work. One proposal calls the event not intrinsic to such pipelines. It still finds short human stand-ups useful for blockers, dependencies and escalation when people and agents share accountability.[^sdad-2026]

## Strengths and weaknesses

- **Strength:** problem-focused talk was the positive aspect that interviewees in the study mentioned most often.[^stray-2018]
- **Weakness:** the study reports lost productivity because the day is broken into slots.[^stray-2018]
- **Weakness:** junior members were generally more positive than senior ones, who often saw little personal value in it because they already knew what was going on.[^stray-2018]

## How to adopt it

Steps 1 and 4 keep to the Scrum Guide. Steps 2, 3 and 5 are our reading of how to run the fifteen minutes.

1. Pick a time and place and keep them for every working day of the Sprint.[^guide]
2. Stand in front of the Sprint Backlog, and start from the goal and the items in progress.
3. Ask what stands in the way of the goal, and who will work on it.
4. Stop at fifteen minutes and carry longer discussions to those concerned.[^guide]
5. Let members take turns leading, so that they talk to each other.

The study's authors also suggest holding it just before lunch, so that two interruptions merge into one.[^stray-2018]

## How it goes wrong

- **A status report to one person.** When the facilitator's behaviour made members address the facilitator, the meeting often became status reporting, and members spoke of it negatively.[^stray-2018]
- **Managers collect updates.** The study lists managers or Scrum Masters using the meeting mainly to receive status as a main problem.[^stray-2018]
- **Looking back takes over.** In the eight meetings the authors transcribed, what had been done took the most time of the three traditional questions. Interviewees were least happy to spend time on it, and the authors advise dropping it.[^stray-2018]

The study covers 102 observed meetings and 60 interviews in four companies.[^stray-2018]

**Our reading:** it cannot say how common these patterns are elsewhere.

## Problems it addresses

* `progress-invisible`: Developers inspect progress toward the Sprint Goal every working day. (the proposer's own material)[^guide]
* `plan-cannot-change`: The Sprint Backlog is adapted as needed, so the next day's plan reflects what was found. (the proposer's own material)[^guide]

## Problems it is named as not solving

* `cross-team-dependencies`: **Our reading:** It is held for one team's Developers and does not arrange work between teams.
* `unplanned-work-interrupts`: **Our reading:** It shows that interrupting work has arrived, and does not stop it arriving.

## The rows the chooser weighs

* Fits `requirements=evolving`: **Our reading:** The plan for reaching the goal can be adapted every working day.
* Strains `team-count=many`: **Our reading:** Each team's meeting looks inward, and dependencies between teams need another forum.
* Strains `who-writes-code=mostly-agents`: **Our reading:** A meeting that only collects status adds little when agents report their own progress.

## Relations

* this part-of [Scrum](scrum.md): It is one of the events the Scrum Guide defines.
* this part-of [Sprint](sprint.md): It is held on every working day of a Sprint.
* [Scrum of Scrums](scrum-of-scrums.md) confused-with this: The Daily Scrum is one team's meeting; this one is made of representatives of several teams.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^stray-2018]: Viktoria Stray, Nils Brede Moe, Dag I. K. Sjøberg (2018). [Daily Stand-Up Meetings: Start Breaking the Rules (preprint)](https://arxiv.org/abs/1808.07650). Field study or report, accessed 2026-12-26.

[^sdad-2026]: Vu Hung Nguyen, Thanh Nguyen (2026). [SDAD: Spec-Driven Agentic Development for the AI-Native SDLC](https://arxiv.org/abs/2608.20341). Commentary, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
