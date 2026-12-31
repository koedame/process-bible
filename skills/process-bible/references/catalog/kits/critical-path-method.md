# Start the Critical Path Method

List the activities and their links in one table, compute the longest path and the float, and recompute after each update.

This page as Markdown: https://process-bible.koeda.me/start/critical-path-method.md

This kit puts one project with a delivery date on the [Critical Path Method](../processes/critical-path-method.md), using a table that a spreadsheet can open. The sources for the method are cited on that page.

## Before you start

**Our reading:** do not start until these hold.

- The work has an end, and most of its activities can be named now.
- Someone who does each activity can say what it waits for and how long it takes.
- One person will keep the table current.

A college guide reprinted by NASA prefers this method to [PERT](../processes/pert.md) when time and cost are well understood early. When durations are very uncertain and time matters more than cost, it prefers PERT.

## Smallest version

A list of activities with their predecessors and durations, the longest path, the float of everything else, and a recalculation after each update. The method's page lists these steps. **Our reading:** a chart, cost data and a scheduling tool can wait.

## First day

**Our reading:** this order gets one project from nothing to a first path in a day. It fits a few dozen activities.

1. Copy the [activity table](critical-path-method/activities.csv) and delete the example rows.
2. List the activities with the people who do them. Give each an ID and the IDs it waits for.
3. Ask those people for one duration each, in working days.
4. Forward pass: in dependency order, the early start is the latest early finish among the predecessors, or 0. Early finish is early start plus duration.
5. Backward pass: in reverse order, the late finish is the earliest late start among the successors, or the project's end. Late start is late finish minus duration.
6. Float is late start minus early start. The activities with no float form the critical path.
7. Check who is double-booked. Move work where needed and compute again.

The NASA handbook recommends leveling resources so that the planned end date can be checked against the people and equipment available.

## First two weeks

The NASA handbook asks for the path to be found again after each update and compared with the last one. **Our reading:** do it once a week.

1. Record for each activity what is finished and how many days remain.
2. Recompute, and add an entry to the [update log](critical-path-method.md#file-update-logmd).
3. If the path moved, say which activities joined it and why.
4. Add any dependency that somebody discovered the hard way.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Activity table](critical-path-method/activities.csv): six example activities with both passes worked. `B` can slip one day; the others set the date of day 13.
- [Update log](critical-path-method.md#file-update-logmd): the end date, the path and what changed.

## Signs it is working, signs it is not

**Our reading:** look at these after two updates.

| Working | Not working |
|---|---|
| People can say why the end date is what it is | The date is typed in and the table is bent to match |
| A delay on the path is discussed the week it appears | The delay shows up at the end |
| Missing links get added | The table has not changed since the first day |
| Activities off the path are allowed to move | Every task is called critical |

## What to add next

**Our reading:** add one of these only when its problem appears.

- **People are the limit more often than the links are:** look at [Critical Chain Project Management](../processes/critical-chain-project-management.md).
- **Durations are guesses:** take three estimates per activity, as in the [PERT kit](pert.md).
- **The date must come in:** record a shorter, costlier estimate for activities on the path, and compare the cost of each day saved.

## Hand it to your agent

Save the two templates into `docs/schedule/` in your repository, then paste this to your coding agent.

```text
Set up a critical path schedule for this repository in docs/schedule/.
activities.csv has these columns: id, activity, depends_on (ids separated by
semicolons), duration_days, owner, early_start, early_finish, late_start,
late_finish, float_days. update-log.md records, per update: date, end day,
critical path, what changed. If either file is missing, create it.

1. Read the README, any plan, roadmap, TODO or issue files.
2. Replace the example rows with activities you found there, and remove the
   example baseline from update-log.md. Add a column "source" naming the file
   each came from. Use only dependencies and durations that a file states. Put TODO for every duration and owner that no file gives,
   and list dependencies you only suspect under the table in
   docs/schedule/questions.md, not in the CSV.
3. Write docs/schedule/critical_path.py (standard library only). It reads the
   CSV, does a forward and a backward pass, writes the five computed columns and
   prints the end day and the critical path. It must stop with a clear message on
   a TODO duration, an unknown id or a dependency cycle.
4. Run the script on the example below in a temporary file and confirm that it
   gives an end day of 13 and a float of 1 for B only:
   A 3 days; B 5 after A; C 4 after A; D 2 after C; E 3 after B and D;
   F 1 after E.
5. Do not ask me questions. Do not invent dates or people. End with a list of
   what a person has to supply before the schedule can be computed.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: update-log.md

```markdown
# Schedule updates

Add the newest entry at the top. Days are working days from the project start.

## Baseline (day 0)

- **End day:** 13
- **Critical path:** A, C, D, E, F
- **Near the path:** B, one day of float
- **Changed since last time:** first version
- **Decision needed:** none
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
