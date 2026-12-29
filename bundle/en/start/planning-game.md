---
type: Starter Kit
title: Start the Planning Game
description: One release plan and a first one-to-three-week iteration, with the customer choosing and the programmers estimating.
x-pb-id: planning-game
x-pb-process: planning-game
x-pb-reviewed: 2026-12-27
---
This kit starts the [Planning Game](../processes/planning-game.md) on its own, with one team and one customer. You can run it without the rest of [Extreme Programming](extreme-programming.md). The sources for what it states are listed on the process page.

## Before you start

- One person who plays the customer: a business representative who sets priorities.
- The programmers who will do the work. They give the estimates.

Two more conditions are our reading.

- The customer can attend for an hour or two at the start of every iteration.
- If a contract fixes both scope and date, only the order of work is left to play for. Say so before the first meeting.

## Smallest version

**Our reading:** keep the split between the two sides. Without it you have an ordinary planning meeting.

- The customer chooses scope and never sets an estimate.
- Programmers estimate and do not reorder stories on their own.
- Each iteration takes no more than the team finished in the one before.

## First day

**Our reading:** this order gets from an empty table to a started iteration in one day.

1. Name the customer and write the name on [the release plan](planning-game/release-plan.md).
2. The customer writes stories, one per [story card](planning-game/story-card.md), in their own words.
3. Programmers estimate each story in ideal programming weeks, as Don Wells describes release planning. Split a story they cannot estimate.
4. The customer chooses as a release the fewest stories that carry the most value and still make sense together.
5. Choose an iteration length of one to three weeks.
6. Fill in [the iteration plan](planning-game/iteration-plan.md). The first time, there is no past speed, so the programmers say what they can take.

## First two weeks

Run one-week iterations, so that two of them fit.

1. At the start of each, the customer chooses stories up to the amount finished last time.
2. Programmers split them into tasks, sign up and estimate their own tasks.
3. If the total is too high, the customer puts a story off. The programmers do not shrink estimates to make it fit.
4. When a new request arrives, write a card. **Our reading:** it waits for the next choosing unless the customer swaps an unstarted story of the same size for it.
5. At the end, count only finished stories. Write that number on the next iteration plan.
6. **Our reading:** after the second iteration, work out a new finish date for the release from the two counts, and show it to the customer.

**Our reading:** treat the first date as rough. Ron Jeffries calls first release plans necessarily imprecise.

## Templates

- [Story card](planning-game/story-card.md)
- [Release plan](planning-game/release-plan.md): the chosen stories, the speed and the date.
- [Iteration plan](planning-game/iteration-plan.md): stories, tasks, the limit and what was put off.

## Signs it is working, signs it is not

**Our reading:** working:

- The customer asks what a new story should replace.
- Estimates stay as the programmers gave them when the plan looks bad.
- Unfinished stories are chosen again or dropped, in the open.

Not working. A line that names no one is our reading.

- An estimate shrinks after management sees the plan. Don Wells says to negotiate the plan and leave the estimates alone.
- The team takes on more than it is confident of finishing, which Beck warns leads to slipping quality and burnout.
- The customer sends a list and does not come.
- Finished amounts are compared between teams. Jeffries calls comparing teams on velocity harmful.

## What to add next

**Our reading:** when to add each of these is our judgment.

- [User Stories](user-stories.md) practice, if cards keep turning into specifications.
- [Extreme Programming](extreme-programming.md) practices such as test-first work, if stories pass the meeting and fail in use.
- A [Release Planning](release-planning.md) meeting with more people, when several groups wait on the date.

## Hand it to your agent

Copy the three templates into the root of your repository, then paste the text below. It prepares the files. Choosing stories and estimating stay with people.

```text
This repository holds story-card.md, release-plan.md and iteration-plan.md, a starter kit for the
Planning Game: the customer chooses scope, programmers estimate.
Fit them to this repository. Do not ask questions; write down assumptions instead.

1. Read the README, any TODO or roadmap file and the recent git log.
2. Create docs/planning/ and move the three templates there. If you cannot move a file, write the copy, leave the original and tell me.
3. For up to eight pieces of unfinished work you find, write one card each in docs/planning/stories/,
   copying story-card.md. Say in each card which file it came from and mark it "proposed".
4. Do not fill in any estimate, priority, date, speed or person's name. Leave TODO.
5. In release-plan.md, list the proposed cards in the backlog table, with no story chosen.
6. End with a list of what the customer and the programmers each have to decide.
Do not change code or any file outside docs/planning/ apart from moving the templates.
```
