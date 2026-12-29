---
type: Starter Kit
title: Start the Kanban Method
description: A board of the workflow you already have, limits on work in progress, and a meeting that reads the numbers.
x-pb-id: kanban-method
x-pb-process: kanban-method
x-pb-reviewed: 2026-12-27
---
This kit puts the [Kanban Method](../processes/kanban-method.md) on top of the way your team works today. Roles, job titles and meetings stay as they are on the first day. The sources for what it states are listed on that page.

## Before you start

**Our reading:** the method is worth trying when these hold.

- A team or service that receives requests and finishes them, with at least a few weeks of work ahead.
- Whoever sets priorities agrees that new work waits when a limit is full. Without that, the limit lasts until the first urgent request.
- Somewhere everyone can see: a wall, or the board in the tracker you already use.

## Smallest version

**Our reading:** keep these five and you still have the method's core. Drop the limit and you have a task board.

- The workflow as it is, with a marked commitment point and delivery point.
- Every item in progress on the board.
- A limit on work in progress.
- Written rules for moving an item.
- Lead time, delivery rate and work in progress, looked at together.

## First day

1. List the steps an item really passes through, including the waiting ones such as "waiting for review".
2. Mark the commitment point, where you promise to finish an item, and the delivery point, where someone receives it.
3. Add every item people are working on now, including the ones nobody wrote down.
4. **Our reading:** set each limit at what is on the board today or one below it, and lower it later. A limit far above today's count changes nothing.
5. Write the rules from [the board template](kanban-method/board.md) next to the board, in your own words.
6. Start the [flow log](kanban-method/flow-log.csv) with the items now committed. Leave the delivery date empty until each one is delivered.

## First two weeks

1. Each day, read the board from the delivery end toward the start, and ask what would move the item nearest to done.
2. When a column is full, help finish something in it before pulling new work.
3. Write down every time a limit was broken, and why. Those notes are the agenda for the first review.
4. Hold the first [flow review](kanban-method/flow-review.md) once a few items have been delivered.
5. Change one rule as an experiment, say what number you expect to move, and keep the change only if it does.

**Our reading:** the official guide's STATIK, six steps for designing a kanban system, takes more time than this. Run it when a whole service, with several teams, is in scope.

## Templates

- [Board, limits and rules](kanban-method/board.md)
- [Flow log](kanban-method/flow-log.csv): one row per item, with the dates lead time is counted from.
- [Flow review agenda](kanban-method/flow-review.md)

## Signs it is working, signs it is not

**Our reading** applies to these signs except where one names a source.

Working:

- People ask to help with a blocked item before starting another.
- Lead time of recent items varies less than in the first weeks.
- Somebody outside the team has been told "after this one", and accepted it.

Not working:

- Limits are raised whenever they are reached.
- Large limits lead to task switching and partly done work, as seen in one doctoral study.
- The flow log stops being filled in, so nobody can say whether a change helped.
- Everyone is fully busy. The official guide warns that flow becomes very poor with no slack.

## What to add next

**Our reading:** add these when the board shows the need.

- Classes of service, such as a single lane for urgent work, once urgent requests keep breaking limits.
- Separate limits for review and testing, where the queues usually show first.
- If your team runs [Scrum](scrum.md) and wants to move away from Sprints step by step, read [Scrumban](../processes/scrumban.md).

## Hand it to your agent

Copy the three templates into the root of your repository, then paste the text below. It writes files only. Creating the board and its column limits in your tracker is yours to do.

```text
This repository holds board.md, flow-log.csv and flow-review.md, a starter kit for the Kanban Method.
Fit them to this repository. Do not ask questions; write down assumptions instead.

1. Read the repository (README, CI files, pull request and issue templates, git log) and work out
   the steps a change passes through. Include waiting steps such as "waiting for review".
2. Move the three files into docs/kanban/. If you cannot move a file, write the copy, leave the original and tell me.
3. In docs/kanban/board.md, replace the columns with those steps. Mark the commitment point and the
   delivery point. Keep a work-in-progress limit on every column between them. Where you cannot tell
   the current amount of work, keep the template's number and mark it "to confirm".
4. Keep the header of flow-log.csv and remove the example rows.
5. Write docs/kanban/setup.md: the steps a person has to do in the tracker (create columns, set
   limits), and every assumption you made.
Do not change code, CI or any file outside docs/kanban/.
```
