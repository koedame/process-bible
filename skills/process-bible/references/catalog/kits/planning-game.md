# Start the Planning Game

One release plan and a first one-to-three-week iteration, with the customer choosing and the programmers estimating.

This page as Markdown: https://process-bible.koeda.me/start/planning-game.md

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

1. Name the customer and write the name on [the release plan](planning-game.md#file-release-planmd).
2. The customer writes stories, one per [story card](planning-game.md#file-story-cardmd), in their own words.
3. Programmers estimate each story in ideal programming weeks, as Don Wells describes release planning. Split a story they cannot estimate.
4. The customer chooses as a release the fewest stories that carry the most value and still make sense together.
5. Choose an iteration length of one to three weeks.
6. Fill in [the iteration plan](planning-game.md#file-iteration-planmd). The first time, there is no past speed, so the programmers say what they can take.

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

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Story card](planning-game.md#file-story-cardmd)
- [Release plan](planning-game.md#file-release-planmd): the chosen stories, the speed and the date.
- [Iteration plan](planning-game.md#file-iteration-planmd): stories, tasks, the limit and what was put off.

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

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: iteration-plan.md

```markdown
# Iteration ___ : ____-__-__ to ____-__-__

Finished last time (the limit for this time):

## Stories the customer chose

| Story | Task | Who signed up | That person's estimate | Done |
|---|---|---|---|---|
| | | | | |

Total of task estimates:

If the total is above the limit, the customer puts a story off:

- Put off:

## At the end

Finished stories and their estimates:
Not finished (choose again or drop):
Amount finished (the next limit):
```

### File: release-plan.md

```markdown
# Release plan

Customer (chooses scope and date):
Programmers (give estimates):
Speed: stories' estimates finished per iteration of ___ weeks: ___  (first plan: a guess)

Pick one and fill the other:
- [ ] These stories, so the date is:
- [ ] This date, so the budget is ___ ideal weeks

## Chosen for this release

| Story | Estimate | Note |
|---|---|---|
| | | |
| **Total** | | |

## Not chosen yet

| Story | Estimate | Note |
|---|---|---|
| | | |

## Changes

| Date | What changed | Who decided |
|---|---|---|
| | | |
```

### File: story-card.md

```markdown
# Story: <short name>

In the customer's words, two or three sentences:

> A member can see their last twelve invoices and download one as a PDF.

How the customer will know it works:

- The newest invoice is at the top.
- The downloaded file opens and shows the same total as the screen.

Estimate (programmers only, ideal weeks):
Chosen for release:        Iteration:        Finished on:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
