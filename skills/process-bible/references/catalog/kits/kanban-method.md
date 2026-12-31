# Start the Kanban Method

A board of the workflow you already have, limits on work in progress, and a meeting that reads the numbers.

This page as Markdown: https://process-bible.koeda.me/start/kanban-method.md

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
5. Write the rules from [the board template](kanban-method.md#file-boardmd) next to the board, in your own words.
6. Start the [flow log](kanban-method/flow-log.csv) with the items now committed. Leave the delivery date empty until each one is delivered.

## First two weeks

1. Each day, read the board from the delivery end toward the start, and ask what would move the item nearest to done.
2. When a column is full, help finish something in it before pulling new work.
3. Write down every time a limit was broken, and why. Those notes are the agenda for the first review.
4. Hold the first [flow review](kanban-method.md#file-flow-reviewmd) once a few items have been delivered.
5. Change one rule as an experiment, say what number you expect to move, and keep the change only if it does.

**Our reading:** the official guide's STATIK, six steps for designing a kanban system, takes more time than this. Run it when a whole service, with several teams, is in scope.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Board, limits and rules](kanban-method.md#file-boardmd)
- [Flow log](kanban-method/flow-log.csv): one row per item, with the dates lead time is counted from.
- [Flow review agenda](kanban-method.md#file-flow-reviewmd)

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

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: board.md

```markdown
# Board

| Options | Ready (5) | Doing (3) | Waiting for review (2) | Reviewing (2) | Done |
|---|---|---|---|---|---|
| not promised yet | **commitment point** →  promised from here | | | | ← **delivery point**: the requester has it |

The number in brackets is the most items the column may hold.

## Rules for moving an item

- Into Ready: the requester and the team agree it should be done next, and it has an owner to ask.
- Into Doing: someone has room. They take the top item of Ready.
- Into Waiting for review: the change builds, its tests pass and the description says how to check it.
- Into Reviewing: a reviewer takes the oldest waiting item first.
- Into Done: merged and in the hands of the person who asked.

## When a limit is full

Pull nothing into that column. Help finish an item in it, or in a column after it.

## Blocked items

Mark the item, write what it waits for and the date. It still counts against the limit.
```

### File: flow-review.md

```markdown
# Flow review (30 minutes, same time every one or two weeks)

1. Delivery rate: how many items reached Done since the last review? (5 min)
2. Lead time: how long did each take from the commitment point? Which took longest, and why? (10 min)
3. Work in progress: how many items are past the commitment point now? Which limits were broken? (5 min)
4. Choose one rule or limit to change. (10 min)

## Record

| Date | Delivered | Longest lead time (days) | In progress | Change tried | Number we expect to move | Kept? |
|---|---|---|---|---|---|---|
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
