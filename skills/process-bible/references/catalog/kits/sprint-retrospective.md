# Start a Sprint Retrospective

A running sheet for the first retrospective and a log that makes the chosen changes visible.

This page as Markdown: https://process-bible.koeda.me/start/sprint-retrospective.md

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
3. Run [the running sheet](sprint-retrospective.md#file-running-sheetmd). It follows the five phases of Derby and Larsen: set the stage, gather data, generate insights, decide what to do, close.
4. Open by reading Kerth's Prime Directive aloud. It is in the running sheet.
5. Write each change in [the action log](sprint-retrospective.md#file-action-logmd), with an owner and a check.

## First two weeks

Step 1 follows the Scrum Guide. Varying the format, as in step 4, draws on a study of Scrum teams by Verwijs and Russo. Steps 2 and 3 are our reading.

1. Put the chosen changes in the next Sprint Backlog, as the [Scrum](scrum.md) Guide allows.
2. Mid-Sprint, ask each owner whether the change has started.
3. Open the next retrospective with the log: done, and did it help?
4. Change the data-gathering activity the second or third time, so the same answers do not come back by habit.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Running sheet](sprint-retrospective.md#file-running-sheetmd)
- [Action log](sprint-retrospective.md#file-action-logmd)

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

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: action-log.md

```markdown
# Action log

| Sprint | Problem | Change | Owner | How we will check | Result next retrospective |
|---|---|---|---|---|---|
| 1 (example: delete) | Reviews waited two days | Look at open reviews right after the Daily Scrum | Sam | Days a change waits for review | |
```

### File: running-sheet.md

```markdown
# Sprint Retrospective, 75 minutes (two-week Sprint)

| Phase | Minutes | What happens |
|---|---|---|
| Set the stage | 5 | Read the Prime Directive. Check last Sprint's actions in the action log. |
| Gather data | 20 | Read the facts. Each person writes notes: what helped, what got in the way. One point per note. |
| Generate insights | 25 | Group the notes. Pick the two groups that cost most. For each, ask why until the answer is something the team can change. |
| Decide what to do | 20 | Choose one or two changes. Give each an owner and a way to check it. |
| Close | 5 | Ask what to do differently in this meeting next time. |

## Prime Directive (Norm Kerth)

"Regardless of what we discover, we understand and truly believe that everyone did the best job they could, given what they knew at the time, their skills and abilities, the resources available, and the situation at hand."
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
