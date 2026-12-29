---
type: Process
title: Daily Scrum
description: A 15-minute event each working day in which Developers check progress toward the Sprint Goal and adapt the plan.
x-pb-id: daily-scrum
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-aliases: [Daily stand-up]
x-pb-origin:
  by: [Mike Beedle, Martine Devos, Yonat Sharon, Ken Schwaber, Jeff Sutherland]
  year: 1998
  source: beedle-1998
x-pb-relations:
  - to: scrum
    type: part-of
    note: It is one of the events the Scrum Guide defines.
  - to: sprint
    type: part-of
    note: It is held on every working day of a Sprint.
x-pb-solves:
  - problem: progress-invisible
    how: Developers inspect progress toward the Sprint Goal every working day.
    evidence: origin
    source: guide
  - problem: plan-cannot-change
    how: The Sprint Backlog is adapted as needed, so the next day's plan reflects what was found.
    evidence: origin
    source: guide
x-pb-does-not-solve:
  - problem: cross-team-dependencies
    how: It is held for one team's Developers and does not arrange work between teams.
    evidence: reading
  - problem: unplanned-work-interrupts
    how: It shows that interrupting work has arrived, and does not stop it arriving.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: The plan for reaching the goal can be adapted every working day.
    evidence: reading
  - when: { team-count: many }
    effect: strains
    why: Each team's meeting looks inward, and dependencies between teams need another forum.
    evidence: reading
  - when: { who-writes-code: mostly-agents }
    effect: strains
    why: A meeting that only collects status adds little when agents report their own progress.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A proposal calls the event not intrinsic to automated pipelines, but finds short human stand-ups useful when people and agents share accountability.
  source: sdad-2026
x-pb-sources:
  - key: beedle-1998
    title: "SCRUM: An extension pattern language for hyperproductive software development"
    author: [Mike Beedle, Martine Devos, Yonat Sharon, Ken Schwaber, Jeff Sutherland]
    year: 1998
    url: http://jeffsutherland.org/scrum/scrum_plop.pdf
    kind: primary
    accessed: 2026-12-26
  - key: guide
    title: The Scrum Guide (November 2020)
    author: [Ken Schwaber, Jeff Sutherland]
    year: 2020
    url: https://scrumguides.org/scrum-guide.html
    kind: primary
    accessed: 2026-12-26
  - key: stray-2018
    title: "Daily Stand-Up Meetings: Start Breaking the Rules (preprint)"
    author: [Viktoria Stray, Nils Brede Moe, Dag I. K. Sjøberg]
    year: 2018
    url: https://arxiv.org/abs/1808.07650
    kind: field
    accessed: 2026-12-26
  - key: sdad-2026
    title: "SDAD: Spec-Driven Agentic Development for the AI-Native SDLC"
    author: [Vu Hung Nguyen, Thanh Nguyen]
    year: 2026
    url: https://arxiv.org/abs/2608.20341
    kind: commentary
    accessed: 2026-12-26
x-pb-kit: { see: scrum }
x-pb-reviewed: 2026-12-26
---
The Daily Scrum is a 15-minute event in which the Developers of a Scrum Team check progress toward the Sprint Goal and adjust the work ahead as necessary. It is held at the same time and place on every working day of a Sprint.[^guide]

## At a glance

![A flat line for the Sprint Goal sits above a time line with a dot each day and a short arc from each day to the next](daily-scrum.svg)

Time runs from left to right across part of one Sprint. The goal at the top stays the same. Each dot is one Daily Scrum, and each arc is one day: what was planned at one dot is inspected at the next. The plan between two dots can change, and may also change during the day.

## Words used here

| Word | What it means here |
|---|---|
| Developers | The people in a Scrum Team who do the work of creating the Increment.[^guide] **Our reading:** testers and designers who do that work are included. |
| Sprint Goal | The single objective for the Sprint.[^guide] |
| Sprint Backlog | The Developers' plan: the Sprint Goal, the items selected for the Sprint and the plan for delivering them.[^guide] |
| Impediments | Things that block the team's progress.[^guide] **Our reading:** other methods often call them blockers. |

## Where it comes from

A 1998 pattern-language paper by Beedle, Devos, Sharon, Schwaber and Sutherland describes a daily "Scrum Meeting" of about fifteen minutes. A ScrumMaster asked each member what they had done in the last 24 hours, what blocked them and what they would do next. It is the earliest description of the meeting read for this page.[^beedle-1998]

The 2020 Scrum Guide keeps the length and the daily rhythm but drops the fixed questions. Developers may choose any structure that focuses on progress toward the goal and produces an actionable plan for the next day.[^guide]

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

## How it goes wrong

- **A status report to one person.** When the facilitator's behaviour made members address the facilitator, the meeting often became status reporting, and members spoke of it negatively.[^stray-2018]
- **Managers collect updates.** The study lists managers or Scrum Masters using the meeting mainly to receive status as a main problem.[^stray-2018]
- **Looking back takes over.** In the eight meetings the authors transcribed, what had been done took the most time of the three traditional questions. Interviewees were least happy to spend time on it, and the authors advise dropping it.[^stray-2018]

The study covers 102 observed meetings and 60 interviews in four companies.[^stray-2018]

**Our reading:** it cannot say how common these patterns are elsewhere.

## How to adopt it

Steps 1 and 4 keep to the Scrum Guide. Steps 2, 3 and 5 are our reading of how to run the fifteen minutes.

1. Pick a time and place and keep them for every working day of the Sprint.[^guide]
2. Stand in front of the Sprint Backlog, and start from the goal and the items in progress.
3. Ask what stands in the way of the goal, and who will work on it.
4. Stop at fifteen minutes and carry longer discussions to those concerned.[^guide]
5. Let members take turns leading, so that they talk to each other.

The study's authors also suggest holding it just before lunch, so that two interruptions merge into one.[^stray-2018]

## How it relates

It is part of [Scrum](scrum.md) and repeats on each working day of a [Sprint](sprint.md), adapting the plan made in [Sprint Planning](sprint-planning.md).[^guide]

## What changes with AI

The 2020 guide does not mention AI.[^guide]

- A preprint that maps Scrum onto agent-based development says the event is not intrinsic to automated pipelines. It keeps short human stand-ups for blockers, dependencies and escalation when people and agents share accountability.[^sdad-2026]
- **Our reading:** when agents report their own progress, a meeting that only collects status has nothing left to do. Deciding what to change still needs people.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^beedle-1998]: Mike Beedle, Martine Devos, Yonat Sharon, Ken Schwaber, Jeff Sutherland (1998). [SCRUM: An extension pattern language for hyperproductive software development](http://jeffsutherland.org/scrum/scrum_plop.pdf). Primary source, accessed 2026-12-26.

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^stray-2018]: Viktoria Stray, Nils Brede Moe, Dag I. K. Sjøberg (2018). [Daily Stand-Up Meetings: Start Breaking the Rules (preprint)](https://arxiv.org/abs/1808.07650). Field study or report, accessed 2026-12-26.

[^sdad-2026]: Vu Hung Nguyen, Thanh Nguyen (2026). [SDAD: Spec-Driven Agentic Development for the AI-Native SDLC](https://arxiv.org/abs/2608.20341). Commentary, accessed 2026-12-26.
