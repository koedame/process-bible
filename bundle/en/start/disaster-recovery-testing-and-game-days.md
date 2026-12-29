---
type: Starter Kit
title: Start disaster recovery drills
description: Run a discussion-only exercise first, then plan one small test with a written way back.
x-pb-id: disaster-recovery-testing-and-game-days
x-pb-process: disaster-recovery-testing-and-game-days
x-pb-reviewed: 2026-12-27
---
This kit starts [disaster recovery testing and game days](../processes/disaster-recovery-testing-and-game-days.md) in one team. That page has the sources and the reasons.

## Before you start

**Our reading:** have these first.

- A service that people depend on, and some written idea of how to recover it.
- A manager who agrees that a drill that finds a fault is a good result.
- For any test that touches a running system: a way to stop it and to undo it.

## Smallest version

A role-play about one failure, a short debrief and actions with owners. NIST calls a discussion-only exercise a tabletop, and it deploys no equipment. **Our reading:** it does not show that the systems behave as described, so plan a test on a running or copied system as the next step.

## First day

**Our reading:** this order fits one day.

1. Pick one narrow question, such as what happens if access to one DNS server is lost. Google's workbook says past postmortems supply ideas for others.
2. Name a game master who prepares the scenario and two engineers who respond.
3. Run [the role-play](disaster-recovery-testing-and-game-days/role-play.md) for an hour. This is the form Google's SRE book calls "Wheel of Misfortune".
4. Note each step where someone guessed or could not find a command, a password or a page.
5. Write [the after action report](disaster-recovery-testing-and-game-days/after-action-report.md) and assign the actions.

## First two weeks

**Our reading:** work through these in order.

1. Fix the gaps the role-play found.
2. Write [an exercise plan](disaster-recovery-testing-and-game-days/exercise-plan.md) for one small test on a copy, such as restoring a backup.
3. Have someone outside the organizing team review the plan. Google's 2019 post asks for senior approval when production is at high risk.
4. Announce it, and agree that a real emergency stops the exercise.
5. Run it, debrief, then test the fixes before you widen the scope.
6. Put the next exercise in the calendar. NIST also calls for exercises after changes to the organization or the plan.

## Templates

- [Role-play](disaster-recovery-testing-and-game-days/role-play.md): the game master's sheet for one hour.
- [Exercise plan](disaster-recovery-testing-and-game-days/exercise-plan.md): scenario, expected effect, way back and approval.
- [After action report](disaster-recovery-testing-and-game-days/after-action-report.md): what happened and who does what next.

## Signs it is working, signs it is not

**Our reading:** check these after the third exercise.

| Working | Not working |
|---|---|
| Exercises find faults in runbooks, access or systems | Every exercise goes as planned |
| Actions are fixed and tested again | The next exercise finds the same gap |
| Different people respond each time | The expert answers every question |
| People ask for the next one | Exercises are postponed for releases |

## What to add next

**Our reading:** add one when the simpler form stops finding things.

- Tests on production, with senior approval and a small scope.
- Exercises where the usual expert is unavailable. Google says DiRT disables people who may hold undocumented knowledge.
- [Chaos engineering](chaos-engineering.md), to test a stated hypothesis about the system again and again.

## Hand it to your agent

Save the three templates into `docs/drills/` in your repository, then paste this to your coding agent.

```text
Prepare disaster recovery drills for this repository. The templates are in
docs/drills/: role-play.md, exercise-plan.md and after-action-report.md. If one
is missing, create it: a game master's sheet; a plan with scenario, expected
effect, way to stop and undo, reviewer and approval; a report with findings and
owned actions.

1. Read the README, deployment and infrastructure files, backup configuration and
   any runbooks.
2. Create docs/drills/scenarios.md: up to five failures this system could suffer,
   narrow ones first. For each give the file that shows the dependency, what you
   expect users to see and the recovery steps the repository documents. Write
   "none found" where there are none.
3. Fill one copy of role-play.md as docs/drills/first-role-play.md from the first
   scenario.
4. Run no tests, commands or changes against any system. This is preparation only.
5. Do not ask me questions. End with a list of what a person has to decide.
```
