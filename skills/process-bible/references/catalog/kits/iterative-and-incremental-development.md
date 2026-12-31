# Starting iterative and incremental development

A first end-to-end slice, a list that includes rework, and rounds that each end with integrated software in front of a user.

This page as Markdown: https://process-bible.koeda.me/start/iterative-and-incremental-development.md

This kit starts [iterative and incremental development](../processes/iterative-and-incremental-development.md) on one product: it adds parts in rounds and reworks them. The page cites the sources.

## Before you start

- A user, or someone close to users, can look at the result after each round.
- You can integrate and run the software often.

The last two conditions are our reading.

- The team may rework finished parts, and the people who pay accept that this is planned work.
- If you already want fixed roles and events, use [Scrum](scrum.md) instead.

## Smallest version

**Our reading:** this is the least we would call by the name.

- A first slice that runs end to end.
- A list of what remains, including what you expect to redo.
- At least one planned rework pass for the riskiest part.
- A user look and a test after each round, then an updated list.

## First day

1. Choose a first slice that runs from end to end and that someone can use or try.
2. Write the [work list](iterative-and-incremental-development.md#file-work-listmd), with what you already expect to redo.
3. Put one rework pass for the riskiest part, often the user interface, on the calendar.
4. **Our reading:** pick a round length of one to two weeks, and name the user who will look.

## First two weeks

**Our reading:** run two one-week rounds.

1. Build the first slice and integrate it into the running product.
2. Show it to the user and test it. Write the [round review](iterative-and-incremental-development.md#file-round-reviewmd).
3. Update the work list. Put corrections where they compete openly with new parts.
4. In the second round, add one part and rework one.
5. Decide how many passes a part gets, and write down why when you add one. The page reports that Cockburn suggests starting with two for the user interface.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Work list](iterative-and-incremental-development.md#file-work-listmd)
- [Round review](iterative-and-incremental-development.md#file-round-reviewmd)

## Signs it is working, signs it is not

**Our reading:** check these after three rounds.

| Working | Not working |
|---|---|
| Something runs at the end of each round | Rounds are named "requirements", "design" and "test" |
| A correction has been done before a new feature | Corrections always wait behind new work |
| Parts are handed on when their passes are done | Work is handed on while it is still being rewritten |
| Quality is looked at every round | Poor quality surfaces at the end |

## What to add next

- **Rounds slip:** fix their length with a [timebox](timeboxing.md) and cut scope instead.
- **Effects of rework spread:** set which parts may change in a round, and run the tests after each change.
- **Several people, one list:** consider [Scrum](scrum.md) or the [Kanban Method](kanban-method.md).

## Hand it to your agent

Save the two templates into `docs/iterations/` in your repository, then paste this to your coding agent. Keep the filled round reviews where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
Set up iteration files for this repository. The templates are in
docs/iterations/: work-list.md and round-review.md. If one is missing, create it
with: items marked new or rework with a pass count; and a review of one round
with what ran, what the user did, test results and changes to the list.

1. Read the README, the source tree, the tests and any issue or TODO files.
2. Write in work-list.md how to run the software end to end, with the real
   command, and say whether you ran it.
3. Add the open work you found, each with its source file, marked "proposed".
   Put code that the files themselves call temporary or unfinished as "rework".
4. Propose one first slice and one rework pass, with a reason for each.
5. Do not change source code, set dates or name a user. Do not ask me questions.
   End with a list of what a person has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: round-review.md

```markdown
# Round review

**Round:** TODO
**Ends:** TODO

- [ ] Every finished part is integrated into the running product
- [ ] Tests run. Result: TODO
- [ ] A user tried it

## What the user did and said

- TODO

## Changes to the work list

| Added, moved, dropped or to redo | Item | Why |
|---|---|---|
| TODO | | |
```

### File: work-list.md

```markdown
# Work list

**Run it end to end with:** TODO
**Round length:** TODO
**User who looks:** TODO

## First slice

TODO (what a person can do from start to finish)

## Items

| Item | New or rework | Passes planned | Passes done | Round | State |
|---|---|---|---|---|---|
| TODO | | | 0 | | open |

## Why a pass was added

- TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
