---
type: Starter Kit
title: Start a Sprint Retrospective
description: A running sheet for the first retrospective and a log that makes the chosen changes visible.
x-pb-id: sprint-retrospective
x-pb-process: sprint-retrospective
x-pb-reviewed: 2026-12-27
---
This kit runs your first [Sprint Retrospective](../processes/sprint-retrospective.md) and the next one, which is where you learn whether the first did anything. The sources for what it states are listed on that page.

## Before you start

- A team that works in Sprints. **Our reading:** any fixed interval of one to four weeks will do for the same meeting.
- A room where people can say what went wrong. The Agile Alliance glossary notes that a manager's presence may inhibit discussion of performance issues.
- Someone to keep time and write the actions down.

## Smallest version

- The whole team, at the end of every Sprint. For a one-month Sprint the meeting lasts at most three hours.
- A look at how the work went, with a fact or two from the Sprint.
- One or two changes, each with a name, put where the team plans its work.

## First day

1. **Our reading:** book 75 minutes at the end of a two-week Sprint.
2. Collect facts beforehand: what was finished, what waited, what broke.
3. Run [the running sheet](sprint-retrospective/running-sheet.md). It follows the five phases of Derby and Larsen: set the stage, gather data, generate insights, decide what to do, close.
4. Open by reading Kerth's Prime Directive aloud. It is in the running sheet.
5. Write each change in [the action log](sprint-retrospective/action-log.md), with an owner and a check.

## First two weeks

Step 1 follows the Scrum Guide. Varying the format, as in step 4, draws on a study of Scrum teams by Verwijs and Russo. Steps 2 and 3 are our reading.

1. Put the chosen changes in the next Sprint Backlog, as the [Scrum](scrum.md) Guide allows.
2. Mid-Sprint, ask each owner whether the change has started.
3. Open the next retrospective with the log: done, and did it help?
4. Change the data-gathering activity the second or third time, so the same answers do not come back by habit.

## Templates

- [Running sheet](sprint-retrospective/running-sheet.md)
- [Action log](sprint-retrospective/action-log.md)

## Signs it is working, signs it is not

**Our reading:** working:

- A change from two Sprints ago is now just how the team works.
- People raise a problem during the Sprint because they know where it will go.

Not working:

- The same issues return with no measurable improvement, which the Agile Alliance glossary reads as a sign of an empty ritual.
- Much talk and no next steps, a recurring headache in one set of case studies.
- **Our reading:** the log fills with open actions that nobody planned time for.

## What to add next

**Our reading:** add these when a retrospective shows the need.

- A [Definition of Done](../processes/definition-of-done.md) line when a retrospective finds the same kind of defect twice.
- A [Sprint Review](../processes/sprint-review.md) if the team has none, so that someone also looks at the product.

## Hand it to your agent

Copy the two templates into the root of your repository, then paste the text below. The agent prepares facts and files. The team does the talking and chooses the changes.

```text
This repository holds running-sheet.md and action-log.md, a starter kit for a Sprint Retrospective.
Prepare the next retrospective. Do not ask questions; write down assumptions instead.

1. Move both files into docs/retrospective/. If you cannot move a file, write the copy,
   leave the original and tell me.
2. Write docs/retrospective/facts.md from what the repository shows for the last 14 days: merged
   changes, reverts, failing-check or fix-up commits, and work that started and did not finish.
   Cite the commit or file for each line. Where the repository shows nothing, say "nothing found".
   Do not name individuals and do not judge anyone's work.
3. Do not invent actions. Leave action-log.md with its header and no example row.
4. Do not change any file outside docs/retrospective/.
```
