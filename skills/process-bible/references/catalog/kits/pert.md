# Start PERT

Ask for three times per activity, compute the expected time and the longest path, and report a range instead of one date.

This page as Markdown: https://process-bible.koeda.me/start/pert.md

This kit puts one uncertain, one-off effort on [PERT](../processes/pert.md), using a table that a spreadsheet can open. The sources for the technique are cited on that page.

## Before you start

- The effort has many linked activities and has not been done the same way before. A NASA Langley report lists one-of-a-kind, costly work with many linked activities among the places where PERT is effective.
- **Our reading:** the people responsible for each activity will give estimates without being held to the shortest one.

The same report says it would not be cost effective for a production line, and that research planned only as results arrive seldom has a plan to model. It put the point where computer processing generally pays off at 100 to 200 activities. **Our reading:** below that, a spreadsheet is enough.

## Smallest version

A network of activities, three times for each, the expected time, and the longest path with the slack of the other activities. **Our reading:** probability calculations on the end date and cost data can wait.

## First day

**Our reading:** this order gets a first network and a range by the end of a day.

1. Copy the [estimate table](pert/estimates.csv) and delete the example rows.
2. Draw the activities and the order they must follow, with the people who know the work.
3. Ask whoever is responsible for each activity for an optimistic, a most likely and a pessimistic time. Ask for the pessimistic one first.
4. Compute the expected time as (optimistic + 4 × most likely + pessimistic) / 6. This is the common form that a college guide reprinted by NASA gives.
5. Find the longest path by expected time, and the slack of every other activity.
6. Write the [status report](pert.md#file-status-reportmd), with the range and the paths that could overtake.

## First two weeks

**Our reading:** update once a week, at the level of detail at which people already plan. The NASA report warns that requiring very fine detail from contractors can be very costly.

1. Replace the three times of each finished activity with its real duration.
2. Ask for new times only where something has changed.
3. Recompute, and compare the longest path with last week's.
4. Read the result as data. The report says the output is data for an analysis, so write what you conclude and what you checked it against.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Estimate table](pert/estimates.csv): six example activities. Their longest path is `A`, `C`, `D`, `E`, `F` at 14 days. `B` has only half a day of slack and a pessimistic time of 10.
- [Status report](pert.md#file-status-reportmd): the date range, the paths and the decisions needed.

## Signs it is working, signs it is not

**Our reading:** look at these after two updates.

| Working | Not working |
|---|---|
| Pessimistic times are well above the likely ones where work is new | All three times are nearly equal everywhere |
| A near-critical path gets attention before it overtakes | Only one path is ever discussed |
| The range narrows as activities finish | One date is promised from the expected times |
| Estimates come from the people doing the work | A manager fills in the table alone |

## What to add next

**Our reading:** add one of these only when its problem appears.

- **The expected end date keeps proving early:** studies cited on the method's page say PERT results can be optimistic. Sample the durations many times with a script and report how often each path was longest.
- **Durations are well known after all:** drop to one estimate, as in the [Critical Path Method kit](critical-path-method.md).

## Hand it to your agent

Save the two templates into `docs/pert/` in your repository, then paste this to your coding agent.

```text
Set up a PERT schedule for this repository in docs/pert/. estimates.csv has
these columns: id, activity, depends_on (ids separated by semicolons),
optimistic, most_likely, pessimistic, expected, owner. Times are working days.
status-report.md holds the date range, the longest path, the near-critical
activities and the decisions needed. If either file is missing, create it.

1. Read the README, any plan, roadmap, TODO or issue files.
2. Replace the example rows with activities you found there, and add a column
   "source" naming the file each came from. Never make up a time: put TODO
   unless a person's estimate is written in a file.
3. Write docs/pert/pert.py (standard library only). expected is
   (optimistic + 4 * most_likely + pessimistic) / 6; the script writes it into
   the CSV. It finds the longest path by expected time and the slack of every
   activity, and prints the sum of the optimistic and of the pessimistic times
   along that path. It must stop with a clear message on a TODO time, an unknown id or a dependency cycle.
4. Test it on this example in a temporary file (id, after, o/m/p): A, none,
   2/3/4; B, A, 3/5/10; C, A, 3/4/5; D, C, 1/2/3; E, B and D, 2/3/10;
   F, E, 1/1/1. The longest path must be A, C, D, E, F at 14 days, with 0.5 days
   of slack for B.
5. Do not ask me questions. End with a list of who has to give which estimate.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: status-report.md

```markdown
# PERT status

**Date of this update:** TODO

| | Working days from start |
|---|---|
| Expected end (longest path) | 14 |
| All optimistic times on that path | 9 |
| All pessimistic times on that path | 23 |

The last two rows bound the longest path only. They are not probabilities.

- **Longest path:** A, C, D, E, F
- **Could overtake it:** B (0.5 days of slack, pessimistic time 10)
- **Changed since last update:** first version
- **What we conclude:** TODO
- **Checked against:** TODO
- **Decision needed:** none
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
