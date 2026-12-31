# Start a DMAIC project

One process with defects you can count, a one-page charter, a baseline and a control plan.

This page as Markdown: https://process-bible.koeda.me/start/dmaic.md

This kit starts one [DMAIC](../processes/dmaic.md) project on one process. It gets you through defining and the start of measuring; a whole project can take months. What the kit takes from the US Environmental Protection Agency and others is cited on that page.

## Before you start

**Our reading:** all of these conditions are ours.

- A process that runs again and again, with a defect you can count.
- A person who owns the process and can change its procedures.
- Time set aside over several months. The Agency says the phases can take several months to a year or more.
- No agreed solution yet. If the fix is already chosen, make it and measure it without calling it DMAIC.

For a small known waste, a [Kaizen](../processes/kaizen.md) event of about a week may be enough.

## Smallest version

The five phases, in order: define, measure, analyze, improve, control.

**Our reading:** keep a written problem and goal, a baseline measured before any change, a root cause confirmed with data, and a named check after the change. Belt titles and statistical software can wait, though the Agency describes projects led by trained green belts and black belts.

## First day

**Our reading:** this order is ours.

1. Name the project lead and the process owner. The Agency describes a team of typically five to ten members from inside and outside the process.
2. Fill in the [charter](dmaic.md#file-chartermd): the problem, the goal and what must change to reach it. Leave the cause and the solution blank.
3. Walk through the process with the people who run it, and write down its steps.
4. Write one definition of a defect that two people would apply the same way.

## First two weeks

**Our reading:** the steps in this section are ours.

1. Fill in the [measurement plan](dmaic.md#file-measurement-planmd): what is counted, where the data comes from and who records it.
2. Test the definition on twenty past cases. If two people disagree, rewrite it.
3. Collect the baseline. Use existing records first.
4. Write the date of the first analysis meeting in the calendar. Do not propose fixes before it.

After that, confirm root causes with data, try solutions, assess the result, and write the change into procedures with the [control plan](dmaic.md#file-control-planmd).

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Charter](dmaic.md#file-chartermd): problem, goal, scope and people.
- [Measurement plan](dmaic.md#file-measurement-planmd): the defect, the data and the baseline.
- [Control plan](dmaic.md#file-control-planmd): what is checked after the change and what happens then.

## Signs it is working, signs it is not

**Our reading:** check these at the end of each phase.

| Working | Not working |
|---|---|
| The baseline was taken before any change | The baseline is estimated afterwards |
| A cause was dropped because the data did not support it | Every suspected cause was "confirmed" |
| The control check has an owner and a date | The project ends with a presentation |

The abstract of a review of Lean and Six Sigma in acute care reports follow-up data in only 15 of 47 articles.

## What to add next

**Our reading:** add one when the project shows the need.

- **The delay is in handovers more than defects:** look at [Lean](../processes/lean.md).
- **Small problems keep turning up:** let the process team handle them with [Kaizen](../processes/kaizen.md).

## Hand it to your agent

Save the three templates into `docs/dmaic/` in your repository, then paste this to your coding agent.

```text
Prepare a DMAIC project on a repeating process in this repository, such as
builds, releases or reviews. Work in docs/dmaic/ with charter.md (problem, goal,
what must change, scope, team), measurement-plan.md (definition of a defect,
data source, who records it, baseline) and control-plan.md (measure, check
interval, owner, what to do if it gets worse). Keep existing files and headings.

1. Read the README, CI configuration, change history and any issue or incident
   notes.
2. Pick the one process where the repository shows repeated failures or rework.
   Say which files or commits show it. If nothing does, say so and leave the
   process as TODO.
3. In measurement-plan.md, propose a definition of a defect and name data that
   exists in the repository. Compute a baseline only from that data and show the
   command you used. Otherwise write TODO.
4. In charter.md, write the problem as observed. Leave goal, people and dates as
   TODO. Do not name a cause or a solution.
5. Do not ask me questions. End with a list of what a person has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: charter.md

```markdown
# DMAIC charter

| Field | Entry |
|---|---|
| Process | TODO |
| Problem, as observed (what, how often, since when) | TODO |
| Goal (measure, from, to, by when) | TODO |
| What must change to reach it | TODO |
| In scope | TODO |
| Out of scope | TODO |
| Process owner | TODO |
| Project lead | TODO |
| Team, inside and outside the process | TODO |

| Phase | Done when | Date |
|---|---|---|
| Define | Problem and goal are agreed with the owner | TODO |
| Measure | A baseline exists | TODO |
| Analyze | Root causes are confirmed with data | TODO |
| Improve | A tried solution has been assessed | TODO |
| Control | The change is in the procedures and checks are scheduled | TODO |
```

### File: control-plan.md

```markdown
# Control plan

**Change made:** TODO
**Procedure updated (link):** TODO
**Baseline and value after the change:** TODO

| Measure | Check interval | Owner | Act when | Action |
|---|---|---|---|---|
| TODO | TODO | TODO | TODO | TODO |

**Next review date:** TODO
```

### File: measurement-plan.md

```markdown
# Measurement plan

**A defect is:** TODO (two people must judge the same case the same way)

| Measure | Data source | How it is counted | Who records | How often |
|---|---|---|---|---|
| Defects per run | TODO | TODO | TODO | TODO |
| Runs in the period | TODO | TODO | TODO | TODO |

**Baseline period:** TODO
**Baseline value:** TODO
**Known gaps in the data:** TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
