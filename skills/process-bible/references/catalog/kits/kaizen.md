# Start Kaizen

One team, one improvement board and small changes that are tried, recorded, standardized and checked later.

This page as Markdown: https://process-bible.koeda.me/start/kaizen.md

This kit starts daily [Kaizen](../processes/kaizen.md) with one team, without a special event. What the kit takes from the Kaizen Institute and from studies is cited on that page.

## Before you start

**Our reading:** all of these conditions are ours.

- The people who do the work may change how they do it.
- Some time each week is reserved for trying changes. The abstract of a hospital study names lack of time and high workload as reasons for decline.
- A lead who answers every suggestion, including with a no and a reason.

## Smallest version

The Kaizen Institute describes involving every person, looking at the problem where it happens and standardizing what works.

**Our reading:** keep one visible list, one change tried at a time, a written result and a later check that it held.

## First day

**Our reading:** this order is ours.

1. Go where the work happens and watch one task from start to end.
2. Ask each person for one thing that gets in the way. Put each on the [board](kaizen.md#file-boardmd) as a problem, not a solution.
3. Pick one that the team can change itself.
4. Write the change and the expected result on a [change card](kaizen.md#file-change-cardmd), and try it.

## First two weeks

**Our reading:** the rhythm in this section is ours.

1. Spend 15 minutes on the board twice a week.
2. Keep one or two changes in trial. Record what happened, including failures. The abstract of a study of 186 suggestions reports low compliance with the improvement template on testing and putting solutions into effect.
3. When a change works, write the new standard where people will find it.
4. Set a date about 30 days out to check that it held.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Improvement board](kaizen.md#file-boardmd): problems, trials, standards and later checks.
- [Change card](kaizen.md#file-change-cardmd): one change from problem to check.

## Signs it is working, signs it is not

**Our reading:** check these after two weeks and again after 90 days.

| Working | Not working |
|---|---|
| Suggestions come from many people | One person fills the board |
| Cards have a result written | Cards go from idea to done |
| A standard document changed | The fix lives in one person's head |
| The later check happened | Old habits are back unnoticed |

## What to add next

**Our reading:** add one when the board shows the need.

- **Trials are vague:** use the steps of the [PDCA / PDSA cycle](../processes/pdca-pdsa-cycle.md).
- **The waste crosses teams:** run a kaizen event. The Environmental Protection Agency says one generally lasts one to seven days; prepare it and schedule follow-ups.
- **The team cannot see where time goes:** [value stream mapping](../processes/value-stream-mapping.md).

## Hand it to your agent

Save the two templates into `docs/kaizen/` in your repository, then paste this to your coding agent.

```text
Set up a Kaizen board for this repository in docs/kaizen/: board.md (tables for
Problems, In trial, Standardized, Check later) and change-card.md (problem,
change, expected result, how to see it, result, new standard, check date). Keep
existing files and headings.

1. Read the README, the CI configuration, the change history and any TODO or
   issue files.
2. In board.md, add up to eight problems that someone doing the work would meet,
   each with the file or commit that shows it, marked "proposed". Write
   problems, not solutions.
3. Fill one change card, saved as card-001.md, for the smallest problem the team
   can change itself. Leave result, names and dates as TODO. Do not apply the
   change.
4. Do not ask me questions. End with a list of what a person has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: board.md

```markdown
# Improvement board

## Problems

| Problem, as seen | Where | Raised by |
|---|---|---|
| TODO | TODO | TODO |

## In trial (one or two at most)

| Card | Who | Started |
|---|---|---|
| TODO | TODO | TODO |

## Standardized

| Card | Where the new standard is written |
|---|---|
| TODO | TODO |

## Check later

| Card | Check on | Did it hold? |
|---|---|---|
| TODO | TODO | TODO |
```

### File: change-card.md

```markdown
# Change card

| Field | Entry |
|---|---|
| Problem, and who it affects (often the next step) | TODO |
| Change to try | TODO |
| Expected result | TODO |
| How we will see it | TODO |
| Trial from and to | TODO |
| What happened | TODO |
| Keep, change or drop | TODO |
| New standard (link) | TODO |
| Check again on | TODO |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
