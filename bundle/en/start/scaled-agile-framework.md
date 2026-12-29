---
type: Starter Kit
title: Start an Agile Release Train
description: Plan one increment with the teams that share a mission, integrate every two weeks and inspect it at the end.
x-pb-id: scaled-agile-framework
x-pb-process: scaled-agile-framework
x-pb-reviewed: 2026-12-27
---
This kit starts one Agile Release Train as Dean Leffingwell's posts of 2011 describe it. It is not the current [Scaled Agile Framework](../processes/scaled-agile-framework.md) site, which the process page did not read. It leaves out the portfolio level.

## Before you start

- 5 to 15 agile teams with one product or mission. Leffingwell recommended the train for this size.
- Each team already working in short iterations.

Our reading is that a train also needs these two.

- A person who can order the work across all the teams.
- Leaders who will free every team for the same planning days.

## Smallest version

**Our reading:** these make a train. Without them the teams only share a calendar.

- One increment length for all teams, planned together.
- The whole system integrated and demonstrated every two weeks.
- An Inspect and Adapt workshop at the end of the increment.
- Release dates decided apart from the increment.

## First day

**Our reading:** the first day prepares the planning. It does not hold it.

1. List the teams that share the mission, and name who orders the work.
2. Choose the length. Leffingwell gives about eight to twelve weeks, often four development sprints and, where applicable, a hardening sprint.
3. Choose two-week sprints that start and end on the same days for every team.
4. Book the planning for everyone in one room, and the Inspect and Adapt at the end.
5. Fill in [the planning agenda](scaled-agile-framework/planning.md) with names.

## First two weeks

**Our reading:** this order covers planning and the first sprint.

1. Hold the planning with all teams. Each team drafts what it can do and writes its needs from others on [the dependency board](scaled-agile-framework/dependencies.csv).
2. Agree a few objectives for the increment and who owns each risk.
3. Set up one place where all teams' work integrates.
4. Start the first sprint.
5. At its end, integrate the whole system and demonstrate it. Fix what did not integrate before adding more.

At the end of the increment, hold the [Inspect and Adapt workshop](scaled-agile-framework/inspect-and-adapt.md): a program demo, a review and problem solving. Change one thing about how the train works.

## Templates

**Our reading:** the agendas and columns in these files are ours.

- [Planning agenda](scaled-agile-framework/planning.md)
- [Dependency board](scaled-agile-framework/dependencies.csv)
- [Inspect and Adapt](scaled-agile-framework/inspect-and-adapt.md)

## Signs it is working, signs it is not

**Our reading:** working:

- The two-week demo runs on one integrated system.
- Teams raise a dependency before it blocks them.
- The plan changes during the increment because of what the demo showed.

Not working:

- Teams believe they may release only at increment boundaries. Leffingwell calls this a common misunderstanding.
- Unfinished work is deferred to the hardening sprint.
- Progress is measured as how closely the framework is followed.
- **Our reading:** planning turns into reporting.

## What to add next

**Our reading:** when to add each of these is our judgment.

- [Continuous Integration](continuous-integration.md) across teams, if the two-week integration takes days.
- A way to learn what users need, since the train plans what it is given.
- If there are few teams, compare [Scrum of Scrums](scrum-of-scrums.md) or [Nexus](nexus.md) before adding a train.

## Hand it to your agent

Copy the three templates into the root of the repository where the teams coordinate, then paste the text below. It writes files only.

```text
This repository holds planning.md, dependencies.csv and inspect-and-adapt.md, a starter kit for an
Agile Release Train. Fit them to this repository. Do not ask questions; write down assumptions.

1. Create docs/train/ and move the three templates there. Remove the example row from the
   CSV. If you cannot move a file, write the copy, leave the original and tell me.
2. Read the README, CODEOWNERS, CI files and directory layout.
3. Write docs/train/integration.md: what is built and tested together today, with the real commands
   or workflow names, and which parts are never tested together. If you cannot tell, say so.
4. List teams in planning.md only if a file such as CODEOWNERS names them. Otherwise leave TODO.
5. Leave dates, objectives, owners and release dates as TODO.
Do not change code or CI.
```
