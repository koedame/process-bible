# Start Scrumban

Add limits and pull to a running Scrum team, one change at a time, before touching the Sprint.

This page as Markdown: https://process-bible.koeda.me/start/scrumban.md

This kit starts [Scrumban](../processes/scrumban.md) from a team that already works in Sprints. The first changes leave the Sprint in place. The sources for what it states are listed on that page.

## Before you start

The first point follows Corey Ladas. The other two are our reading.

- A team that runs Scrum now. Ladas starts from a standard Scrum team.
- A reason to change that the team can name, such as items left unfinished at the end of each Sprint, or urgent work that breaks Sprints.
- The team and the Product Owner agree that each change is an experiment that can be undone.

## Smallest version

- A board that shows each item with its state.
- A limit on the items each person, and then the team, has in progress.
- A short ready queue that people pull from.
- One change at a time, then time to stabilize.

## First day

1. Put the current Sprint Backlog on a board with the columns in [the board template](scrumban.md#file-boardmd).
2. Count what each person has in progress now.
3. Agree on a limit per person. **Our reading:** two is a reasonable first number.
4. Agree what to do at the limit: finish, help, or raise the block.
5. Open the [change log](scrumban.md#file-change-logmd) and write this limit as change 1, with the number you expect to move.

## First two weeks

1. Keep every Scrum event and the Sprint length as they are.
2. Note the start and finish date of each item, so you can read cycle time.
3. Once the personal limit holds, add a limit for the whole team. A limit per person alone can still let work pile up, as one company found.
4. Add a small ready queue, and let planning fill it.
5. At the retrospective, read the change log and keep, adjust or undo the last change.

Later, in the order of Ladas's essay, come a fixed-size backlog, separate timing for planning and release, and planning triggered when the backlog runs low. **Our reading:** drop the Sprint only when a limit and a trigger have both held for some weeks.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Board and limits](scrumban.md#file-boardmd)
- [Change log](scrumban.md#file-change-logmd)

## Signs it is working, signs it is not

Our reading of the signs:

Working:

- Fewer items are in progress on any day than before, and more of them finish.
- Planning takes less time and nobody misses the detail that was cut.
- An urgent item has a known place to go.

Not working:

- The limit is broken daily and nobody stops to ask why.
- Sprints were dropped first, and nothing now says when to plan or release.
- Changes are made and never looked at again.

## What to add next

- An expedite lane with a limit of one, if urgent work keeps interrupting. One company used this.
- **Our reading:** a [Definition of Done](../processes/definition-of-done.md), so that pulled work does not pile up half finished.
- If you want Kanban practices beyond limits and pull, read the [Kanban Method](../processes/kanban-method.md).

## Hand it to your agent

Copy the two templates into the root of your repository, then paste the text below. Board columns and limits in your tracker are set by you.

```text
This repository holds board.md and change-log.md, a starter kit for Scrumban: a Scrum team adds
limits and pull one change at a time and keeps its Sprints at first.
Fit them to this repository. Do not ask questions; write down assumptions instead.

1. Read the repository (README, CI files, pull request and issue templates, git log) and work out
   the states a change passes through.
2. Move both files into docs/scrumban/. If you cannot move a file, write the copy, leave the original and tell me.
3. In board.md, adjust the columns to those states. Keep the limit of 2 items per person in progress.
   Do not remove Sprints and do not add a team limit yet: that is a later change.
4. In change-log.md, fill in change 1 (the personal limit) as planned, with the number expected to
   move. Leave the date and result empty.
5. Write docs/scrumban/setup.md: what a person has to do in the tracker, and every assumption.
Do not change code, CI or any file outside docs/scrumban/.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: board.md

```markdown
# Board

| Sprint Backlog | Ready (3) | In progress | Review | Done |
|---|---|---|---|---|

Limit: **2 items in progress per person**, counting In progress and Review.
No team limit yet. It is the next change, once this one holds.

## At the limit

1. Finish one of your items.
2. If both wait on someone, help them.
3. If you cannot, say so at the Daily Scrum and mark the item blocked.

## Pull

Take the top item of Ready. Planning keeps Ready filled from the Sprint Backlog.

## Dates

Write on each item the day it entered In progress and the day it reached Done.
```

### File: change-log.md

```markdown
# Change log: one change at a time

| # | Change | Why | Number we expect to move | Started | Looked at | Keep, adjust or undo |
|---|---|---|---|---|---|---|
| 1 | At most 2 items in progress per person | Items start faster than they finish | Items unfinished at Sprint end | | | |

## Next candidates, in order

1. A limit for the whole team.
2. A small ready queue filled at planning.
3. A fixed-size backlog.
4. Separate timing for planning and release.
5. Planning triggered when the backlog falls below a set level.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
