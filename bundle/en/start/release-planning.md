---
type: Starter Kit
title: Start release planning
description: Estimate stories, let the business choose the order, and fill the first release from your measured pace.
x-pb-id: release-planning
x-pb-process: release-planning
x-pb-reviewed: 2026-12-27
---
This kit runs one release planning meeting and keeps the plan current afterward. The practice comes from [Extreme Programming](../processes/extreme-programming.md), and you can run the meeting without the rest of it. The [release planning page](../processes/release-planning.md) gives the sources.

## Before you start

Don Wells's page describes the estimating in the first line. The other two conditions are our reading.

- You have [user stories](../processes/user-stories.md), and the people who will build them can estimate them.
- Someone who can make business choices attends. Without that person, stop here.
- You work in releases. If every change ships when ready, there is little to fill.

## Smallest version

Developers estimate, the customer puts stories in order, and together they fill the first release from the team's pace. Business people make the business decisions and technical people the technical ones. Plans for single iterations are made just before each begins.

## First day

Don Wells describes steps 2 to 4 and 6. Steps 1 and 5 are our reading.

1. Before the meeting, put one story per row in [stories.csv](release-planning/stories.csv).
2. Run the meeting with the [agenda](release-planning/meeting.md). Developers estimate each story in ideal programming weeks.
3. The customer orders the stories.
4. Choose how to plan. By time: iterations before the date, multiplied by project velocity, gives how much fits. By scope: estimated weeks divided by velocity gives how long it takes.
5. With no measured velocity, state a guess, label it as one, and replace it after the first iteration.
6. Fill the first release so that it is usable and testable. Write it into [release-plan.md](release-planning/release-plan.md).

## First two weeks

Steps 1 and 4 follow Wells, and steps 2 and 3 are our reading.

1. Plan only the next iteration in detail.
2. When it ends, write down the pace you measured.
3. Move stories between releases with that pace, and tell whoever waits for the date.
4. If the plan displeases someone, negotiate scope, date, resources or quality. Do not edit estimates to make it fit.

## Templates

- [stories.csv](release-planning/stories.csv): story, estimate, order and release.
- [meeting.md](release-planning/meeting.md): the meeting, in order.
- [release-plan.md](release-planning/release-plan.md): the plan and its history.

## Signs it is working, signs it is not

The last three entries under "Not working" follow warnings on Wells's page. The first entry there and the whole "Working" column are our reading.

| Working | Not working |
|---|---|
| The order of stories changes as people learn | The first plan is defended as fixed |
| A late release loses scope by open agreement | Estimates shrink after the date is heard |
| Pace comes from finished stories | Quality is lowered to hold the date without anyone saying so |
| New people are added with time to learn | Many people are hired at once to meet a deadline |

## What to add next

- [Planning Poker](../processes/planning-poker.md) for the estimating step, as James Grenning's paper proposes.
- A [spike](../processes/spike.md) when one story is too uncertain to estimate.

## Hand it to your agent

Copy the three templates into `docs/release/`, put your stories in `stories.csv`, then paste this. Estimates come from the people who build, and the order comes from the customer.

```text
Prepare our release planning in docs/release/.

1. Read stories.csv, meeting.md and release-plan.md. If stories.csv has no story rows, say so and stop;
   do not invent stories.
2. Do not write or change any estimate or priority. List the stories that lack one, and who should
   supply it (developers: estimate; customer: order).
3. If a velocity is written in release-plan.md, walk the stories in order and propose what fits in
   release 1 using the arithmetic there. A story without an estimate or an order cannot be placed.
4. Write your proposal under "Proposed" in release-plan.md and leave "Agreed" empty.
5. Change no file outside docs/release/.
```
