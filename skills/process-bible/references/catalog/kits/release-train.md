# Start a release train

Publish departure dates, cut a release branch on each, accept only fixes on it and let late features wait.

This page as Markdown: https://process-bible.koeda.me/start/release-train.md

This kit gives you a schedule of departure dates, the train rules and a script that cuts the release branch. The [release train page](../processes/release-train.md) has the reasons and the sources.

## Before you start

- Releasing costs enough that you cannot do it for every change, for example app store verification or a release board.
- If the main branch is always releasable, Martin Fowler says a release can be cut from it on a schedule, without branches for coming trains.
- Someone who can say no to a late feature.

## Smallest version

Fixed departure dates that everyone knows, a release branch cut on each, only fixes on that branch, and a feature that is not ready waits for the next.

## First day

**Our reading:** the order and timing of these steps, and of the first two weeks, are ours. Where a step names a source, the point is theirs.

1. Pick a period that is hard but plausible. Try two to six weeks for a first try.
2. Write the next four departures in [the train schedule](release-train.md#file-schedulemd).
3. Agree [the train rules](release-train.md#file-rulesmd), including the freeze day and who may approve an urgent fix.
4. Add [the cut script](release-train/cut-train.sh) as `scripts/cut-train.sh`.

## First two weeks

Steps 3 and 4 follow Martin Fowler's account of release trains. Steps 1, 2, 5 and 6 are our reading.

1. Ask each developer which departure a finished feature will take.
2. From the freeze day until the cut, merge to the main branch only what should ride this train.
3. On departure day, run the cut script, whatever is missing.
4. Stabilize the branch with fixes only, and copy each fix to the main branch and to any later open train.
5. Record what rode each train and what missed it.
6. After two departures, compare the release work with the waiting and adjust the period.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Train schedule](release-train.md#file-schedulemd)
- [Train rules](release-train.md#file-rulesmd)
- [Cut script](release-train/cut-train.sh): creates `release/<date>` from the remote main branch.

## Signs it is working, signs it is not

**Our reading:** judge after three departures.

| Working | Not working |
|---|---|
| Missing a train is mildly annoying | The date moves for one feature |
| Feature dates can be predicted | Features are pushed onto the branch after the freeze |
| Fixes on a train reach main | A fixed bug returns in the next release |

## What to add next

Fowler says it is often wiser to remove the friction in releasing and release more often. Shorten the period as that improves, and look at [continuous delivery](../processes/continuous-delivery.md).

## Hand it to your agent

Paste this into a coding agent in your repository. Protecting `release/*` branches is a setting you change yourself.

```text
Set up a release train in this repository. Work only on files; do not push or create branches, and do not change settings.

1. Read the README, the CI configuration and recent tags to learn how releases happen now.
2. Create docs/release-schedule.md with a table of departure date, freeze date, release owner, what rode and what missed. Use TODO for dates and names you do not know.
3. Create docs/release-rules.md: the date does not move; the release branch is cut on the departure date, not on the freeze date; from the freeze date no new feature joins that train and it takes the next one; after departure only fixes go on the release branch; each fix also goes to main; who may approve an urgent fix, and how.
4. Create scripts/cut-train.sh (POSIX sh, executable) that takes a date YYYY-MM-DD, fetches origin, refuses to overwrite an existing branch, creates release/<date> from origin/main and pushes it. If you cannot make a file executable, leave it as it is and tell me the command to run.
5. If the tests run only on main, make them run on pushes to release/** too. Do this only for workflows that build and test. If a workflow also deploys, publishes or uses secrets, leave it as it is and tell me, so that a release branch cannot start a deployment.
6. Do not ask me questions. End by listing what I must decide and the settings I must change.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: rules.md

```markdown
# Train rules

1. The departure date does not move for a feature.
2. A feature that is not merged and ready by the freeze takes the next train. It stays unmerged until the branch is cut.
3. A feature added after the freeze that shows a bug is reverted, not fixed on the train.
4. After departure the release branch takes only fixes.
5. Every fix on a release branch is also copied to main and to later open trains.
6. A fix that cannot wait for the next train needs the release owner's approval, a second reviewer and the same checks as any other change.
```

### File: schedule.md

```markdown
# Train schedule

Period: every 4 weeks. Freeze: 3 working days before departure.

| Departs | Freeze from | Release owner | Rode | Missed |
|---|---|---|---|---|
| 2027-02-01 | 2027-01-27 | | | |
| 2027-03-01 | 2027-02-24 | | | |
| 2027-03-29 | 2027-03-24 | | | |
| 2027-04-26 | 2027-04-21 | | | |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
