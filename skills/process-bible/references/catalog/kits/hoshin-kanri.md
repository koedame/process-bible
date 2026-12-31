# Start Hoshin Kanri

A few annual objectives, one round of catchball and a monthly review.

This page as Markdown: https://process-bible.koeda.me/start/hoshin-kanri.md

This kit starts [Hoshin Kanri](../processes/hoshin-kanri.md) with two levels, such as leadership and its teams. The full yearly cycle takes a year. What the kit takes from a literature review and from theses is cited on that page.

## Before you start

**Our reading:** all of these conditions are ours.

- A long-term direction that leadership can write in a few sentences.
- Leaders who will change an objective when the answer from below says it cannot be met.
- A monthly review slot that will be kept. A review reports one company struggling after review meetings were neglected.
- If you are one small team, talking may be enough. A thesis supposes as much for a small subsidiary.

## Smallest version

**Our reading:** a written vision, a few annual objectives, one round down and back up before they are fixed, and a review at least monthly. An X-matrix is optional at the start.

## First day

**Our reading:** this order is ours.

1. Leadership fills in the [annual plan](hoshin-kanri.md#file-annual-planmd) with the vision and at most three objectives. Mark them as drafts.
2. List what will be dropped or delayed to make room.
3. Send each team the draft objectives and a blank [catchball sheet](hoshin-kanri.md#file-catchball-sheetmd).
4. Book the answer meeting and twelve monthly reviews.

## First two weeks

**Our reading:** the steps in this section are ours.

1. Each team answers with what it can do, what it needs and what conflicts.
2. Managers compare the answers side by side and mark gaps and conflicts between teams.
3. Change the objectives or the plans, and send them back.
4. Agree targets and action plans, and write them into the annual plan.
5. Hold the first [monthly review](hoshin-kanri.md#file-monthly-reviewmd) within the first month.

A large company may need far longer. A review reports a case of 12 months of catchball across nine processes with 700 managers.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Annual plan](hoshin-kanri.md#file-annual-planmd): vision, objectives, targets and what is dropped.
- [Catchball sheet](hoshin-kanri.md#file-catchball-sheetmd): a team's answer to the draft.
- [Monthly review](hoshin-kanri.md#file-monthly-reviewmd): agenda and table.

## Signs it is working, signs it is not

**Our reading:** check these after three monthly reviews.

| Working | Not working |
|---|---|
| An objective or target changed after a team's answer | Every draft came back agreed |
| Something was dropped | Last year's goals are all still there |
| Reviews decide on help or changes | Reviews are status reading |
| Teams can name the objective their work serves | The matrix is filled and unread |

## What to add next

**Our reading:** add one when a review shows the need.

- **Actions stall:** run each with the [PDCA / PDSA cycle](../processes/pdca-pdsa-cycle.md).
- **You want more frequent goal cycles:** compare with [OKR](../processes/okr.md).

## Hand it to your agent

Save the three templates into `docs/hoshin/` in your repository, then paste this to your coding agent.

```text
Prepare Hoshin Kanri working files for this repository in docs/hoshin/:
annual-plan.md (vision; at most three objectives with target and owner; what we
drop), catchball-sheet.md (objective, what we can do, what we need, conflicts)
and monthly-review.md (objective, target, actual, obstacle, decision). Keep
existing files and headings.

1. Read the README, roadmap or planning files, change history and issues.
2. In catchball-sheet.md, list the work the repository shows is under way, with
   the file or commit, as input for the team's answer. Mark it "proposed".
3. In annual-plan.md, copy a vision only if the repository states one, and name
   the file. Do not invent objectives, targets, owners or dates: leave TODO.
4. Leave monthly-review.md empty of data.
5. Do not ask me questions. End with a list of what leadership has to decide and
   which meetings a person has to book.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: annual-plan.md

```markdown
# Annual plan: TODO (year)

**Vision (about five years):** TODO

| Annual objective | Target (measure, from, to) | Owner | Action plans |
|---|---|---|---|
| TODO | TODO | TODO | TODO |
| TODO | TODO | TODO | TODO |
| TODO | TODO | TODO | TODO |

**Dropped or delayed to make room:** TODO
**Agreed on (date), after catchball:** TODO
```

### File: catchball-sheet.md

```markdown
# Catchball: TODO (team)

| Draft objective | What we can do | What we need | What it conflicts with | What we propose to change |
|---|---|---|---|---|
| TODO | TODO | TODO | TODO | TODO |

**Work we would stop:** TODO
**Answer received by leadership on, and their reply:** TODO
```

### File: monthly-review.md

```markdown
# Monthly review: TODO (month)

60 minutes. Start with what is off target.

| Objective | Target to date | Actual | Obstacle | Decision, who, by when |
|---|---|---|---|---|
| TODO | TODO | TODO | TODO | TODO |

- Does any objective need to change?
- Did last month's decisions happen?
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
