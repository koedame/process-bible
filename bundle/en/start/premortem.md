---
type: Starter Kit
title: Start premortems
description: Brief the team on one plan, imagine that it failed, and turn the causes into changes to the plan.
x-pb-id: premortem
x-pb-process: premortem
x-pb-reviewed: 2026-12-27
---
This kit runs a first [premortem](../processes/premortem.md) on one plan. That page has the sources and the limits of the evidence.

## Before you start

**Our reading:** have these first.

- A plan written down well enough to brief in ten minutes.
- Time to change it. A decision that cannot move leaves only a list of worries.
- The person who can change the plan, in the room.
- Someone who knows what users or suppliers would see, if the plan depends on them.

## Smallest version

The team hears the plan, imagines it has failed and produces the threats and hurdles that could explain it, as Gary Klein's page describes. **Our reading:** also give each chosen action an owner and a date.

## First day

**Our reading:** this order fits one session of about two hours and its follow-up in one day.

1. Pick the plan and write it on one page.
2. Choose a facilitator and give them the [run sheet](premortem/run-sheet.md).
3. Hold the session. Fill the [risk sheet](premortem/risks.md) as you go.
4. Change the plan where the group decided to.
5. Put each action on the team's board or task list with its owner.

A UK digital health team reports that it ran out of time before assigning owners. **Our reading:** keep the last twenty minutes for owners, whatever is left unranked.

## First two weeks

**Our reading:** work through these in order.

1. Check that each action has been started or dropped on purpose.
2. Read the list again at the date you set in the session.
3. When the plan changes in a large way, run a shorter session on the changed part.
4. When the work ends, compare what went wrong with the list, and note what was missed.

## Templates

- [Run sheet](premortem/run-sheet.md): timings and the words that set the exercise.
- [Risk sheet](premortem/risks.md): failure, causes, the decisions behind them and actions.

## Signs it is working, signs it is not

**Our reading:** check these after two weeks.

| Working | Not working |
|---|---|
| The plan changed in at least one place | The plan reads as it did before |
| Junior members' causes are on the list | Only the leader's concerns are listed |
| Causes point to a decision the team controls | Causes are "bad luck" or "not enough time" with nothing behind them |
| Actions have owners and dates | Actions belong to "the team" |

## What to add next

**Our reading:** add one when the premortem shows the need.

- **The work has finished:** hold an [after action review](../processes/after-action-review.md).
- **A decision needs to be remembered with its reasons:** write an [architecture decision record](../processes/architecture-decision-records.md).

## Hand it to your agent

Save the two templates into `docs/premortem/` in your repository, add your plan as `docs/premortem/plan.md`, then paste this to your coding agent.

```text
Prepare a premortem for the plan in docs/premortem/plan.md. The templates are
docs/premortem/run-sheet.md and docs/premortem/risks.md. If a template is
missing, create it: a run sheet that briefs the plan, assumes it has failed,
has each person write causes alone, traces each to a decision and assigns
owners; a risk sheet with cause, decision, action, owner and date.

1. Read the plan and the README. Read the code or configuration the plan touches.
2. Create docs/premortem/prep.md with a one-page briefing taken from the plan and
   up to ten candidate causes of failure, each tied to a file or a sentence of
   the plan. Mark them "candidate, not yet judged by the team".
3. Do not fill in risks.md, rank causes or assign owners. If there is no plan
   file, say so and stop.
4. Do not ask me questions. End with a list of who should be in the room.
```

**Our reading:** show the team `prep.md` only after they have written their own causes.
