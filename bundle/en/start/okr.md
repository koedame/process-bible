---
type: Starter Kit
title: Start OKRs
description: Write one quarter's objectives with measurable key results, publish them, check them during the quarter and grade them at the end.
x-pb-id: okr
x-pb-process: okr
x-pb-reviewed: 2026-12-27
---
This kit runs one quarter of [OKR](../processes/okr.md) for one team, or a few teams that depend on each other. The sources are cited on that page.

## Before you start

**Our reading:** do not start until these hold.

- Someone can state what the organization most wants this year, even in two sentences.
- At least one result you care about can be measured today, or can be within weeks.
- Grades will stay out of pay and performance reviews.

The re:Work guide says grades are not the same as an employee evaluation. In a study of one large software company, data access and data pipelines were among the main challenges.

## Smallest version

Objectives for one quarter, each with measurable key results, published where other teams can read them, checked during the quarter and graded at its end. **Our reading:** individual OKRs, a tool and company-wide rollout can wait.

## First day

**Our reading:** this order gives a team a published draft in one day.

1. Copy the [OKR sheet](okr/okrs.md) and write the organization's objectives at the top.
2. Draft three to five objectives, with about three key results each, as the re:Work guide suggests. **Our reading:** a single team can start with two.
3. Write each key result as an outcome with a number now and a number wanted. The guide says words such as "consult" or "analyze" signal that an activity was written down.
4. Connect each team objective to at least one of the organization's, as the guide asks.
5. Publish the sheet. Ask one neighboring team what it would change.

## First two weeks

1. **Our reading:** collect the starting value of every key result. Replace any that cannot be measured.
2. Hold the first [check-in](okr/check-in.md). **Our reading:** every two weeks is enough to begin with.
3. Drop or rewrite an objective that is clearly not going to happen. The guide says to abandon such objectives.

At the end of the quarter, grade each key result. The guide puts the sweet spot for a stretch goal at 60% to 70%, and says to treat low grades as data.

## Templates

- [OKR sheet](okr/okrs.md): objectives, key results, links upward and final grades.
- [Check-in](okr/check-in.md): 30 minutes on the numbers, not a task report.

## Signs it is working, signs it is not

**Our reading:** check these at the middle of the quarter and at its end.

| Working | Not working |
|---|---|
| People use an objective to turn work down | The key results are a task list |
| The numbers are updated before the check-in | Nobody opens the sheet until grading |
| Some grades are low and are discussed openly | Every result is at 100% |
| Another team changed a plan after reading them | Priorities change from above and the sheet does not |

The guide itself warns against goals a team can meet without using all its capacity, and against a list of work that would happen anyway.

## What to add next

**Our reading:** add these from the second quarter.

- **Teams block each other:** agree shared key results before the quarter starts.
- **Yearly direction is unclear:** write annual objectives first. The re:Work guide says Google sets annual and quarterly ones.
- **Routine operations crowd the sheet:** keep them on a separate health dashboard.

## Hand it to your agent

Save the two templates into `docs/okr/` in your repository, then paste this to your coding agent.

```text
Set up OKR files for this repository in docs/okr/: okrs.md (organization
objectives; then team objectives, each with about three key results giving the
measure, starting value, target, how it is measured, and a grade) and check-in.md
(a 30-minute agenda on the current values). If either is missing, create it.

1. Read the README and any plan, roadmap or metrics files.
2. In okrs.md, draft at most three objectives from what those files say the
   project is trying to achieve, naming the file for each. Mark them "proposed".
3. Write key results as outcomes, not tasks. Say how each would be measured. Use
   a starting value or target only if a file states it, otherwise TODO.
4. Do not invent organization objectives, numbers, owners or dates, and leave
   every grade empty.
5. Do not ask me questions. End with a list of what people have to decide, and
   which measurements do not exist yet.
```
