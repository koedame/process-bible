# Start Stage-Gate®

Write down the stages for one kind of project, name who can fund or stop it, and hold the first gate with a scorecard.

This page as Markdown: https://process-bible.koeda.me/start/stage-gate.md

This kit sets up the [Stage-Gate®](../processes/stage-gate.md) process for one kind of new-product project and takes one real project to its first gate. Stage-Gate® is a registered trademark of [Stage-Gate Inc.](https://www.stage-gate.com) The sources are cited on the method's page.

## Before you start

- A new product with a launch. Cooper's overview describes the process as a roadmap from idea to launch.

Our reading is that a gate also needs the following.

- Leaders who control people and money will attend, and have stopped or would stop a project.
- More than one idea competes for the same people. Without that, a gate has little to choose between.

**Our reading:** a queue of small fixes, or work released every day, does not need gates.

## Smallest version

Stages with a gate in front of each, and at each gate three things that Cooper's overview names: deliverables, criteria and an output. The output is a decision with an agreed plan. A go also confirms the resources for the next stage and the date of the next gate.

**Our reading:** a portfolio tool, numeric scores and a separate route per project size can wait.

## First day

**Our reading:** this order ends the day with a gate date in the calendar.

1. Pick one kind of project and one live example.
2. Copy the [stage plan](stage-gate.md#file-stage-planmd). The overview describes a discovery step and five stages: concept, business case, development, testing and validation, and launch.
3. Name the gatekeepers and write down that they can fund and stop.
4. Fill in the [scorecard](stage-gate.md#file-scorecardmd) criteria for the next gate, before anyone sees the project's results.
5. Book the gate meeting and give the team the list of deliverables.

## First two weeks

**Our reading:** hold one real gate in this time.

1. The team does the work of its current stage, including work with customers. The overview asks for customer and user engagement in every stage.
2. The team sends its deliverables two days before the meeting.
3. Run the [gate meeting](stage-gate.md#file-gate-meetingmd). Answer go, kill, hold or recycle.
4. For a go, record the people, the money and the next gate date. For the other three, record the reason and what happens to the people.

The overview says a gate commits resources and is not a status review.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Stage plan](stage-gate.md#file-stage-planmd): the stages, what each gate must see, and the gatekeepers.
- [Gate scorecard](stage-gate.md#file-scorecardmd): criteria for readiness and business value, and the decision.
- [Gate meeting](stage-gate.md#file-gate-meetingmd): a 45-minute agenda that ends in one of four answers.

## Signs it is working, signs it is not

**Our reading:** check these after three gate meetings.

| Working | Not working |
|---|---|
| A project has been killed or put on hold | Every project passes |
| A go names people and money | The meeting ends with "keep us posted" |
| Criteria were written before the results | Criteria are rewritten to let a project through |
| The team gets an answer at the meeting | The decision waits for another meeting |

## What to add next

- **Weak projects pass late:** make criteria stricter at later gates, as a US Department of Energy gate guide describes.

The next two additions are our reading.

- **Small changes queue at gates:** give them a shorter route with fewer stages.
- **Gates rest on forecasts:** ask the stage before to bring a working prototype.

## Hand it to your agent

Save the three templates into `docs/stage-gate/` in your repository, then paste this to your coding agent.

```text
Set up Stage-Gate® documents for this repository in docs/stage-gate/:
stage-plan.md (stages, deliverables per gate, gatekeepers), scorecard.md
(criteria for readiness and business value, then a decision: go, kill, hold or
recycle) and gate-meeting.md (a short agenda ending in that decision). If one is
missing, create it.

1. Read the README and any plan, design or roadmap files.
2. In stage-plan.md, say which stage the work seems to be in, and name the files
   you based that on. Mark it "proposed".
3. Make a copy of scorecard.md for the next gate as docs/stage-gate/next-gate.md.
   List the deliverables that already exist in the repository, with their paths,
   and those that are missing.
4. Do not invent gatekeepers, budgets, market figures or dates, and do not fill
   in the decision. Leave TODO.
5. Do not ask me questions. End with a list of what people have to decide before
   the gate can be held.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: gate-meeting.md

```markdown
# Gate meeting (45 minutes)

Deliverables and the scorecard are sent two days ahead. Gatekeepers read them first.

| Minutes | What happens |
|---|---|
| 5 | The team states what it asks for: people, money and time for the next stage |
| 15 | Gatekeepers ask about what they read. No presentation of the whole project |
| 10 | Go through the scorecard, criterion by criterion |
| 10 | Gatekeepers decide: go, kill, hold or recycle |
| 5 | Read the decision, the resources and the next gate date back to the team |
```

### File: scorecard.md

```markdown
# Gate scorecard

**Project:** TODO
**Gate before stage:** TODO
**Date:** TODO

## Readiness

| Criterion | Met? | Evidence |
|---|---|---|
| Every deliverable for this gate is here | | |
| The work of the last stage is finished, or what is left is named | | |
| The biggest open risk is stated, with how the next stage tests it | | |

## Business value

| Criterion | Met? | Evidence |
|---|---|---|
| A named group of users has this problem | | |
| The expected return is worth the cost of the next stage | | |
| No project waiting for the same people is clearly worth more | | |

## Decision

- [ ] Go: continue with the resources below
- [ ] Kill: stop and free the people
- [ ] Hold: worth doing, not now
- [ ] Recycle: redo part of the last stage and come back

**Reason:** TODO
**People and money for the next stage:** TODO
**Next gate date:** TODO
```

### File: stage-plan.md

```markdown
# Stage plan

**Kind of project this covers:** TODO
**Gatekeepers (they can fund and stop):** TODO (names)

Change the deliverables to what your product needs. Keep each list short.

| Gate before | What the team brings to that gate |
|---|---|
| Concept | The idea in one page: who has the problem, and why us |
| Business case | Findings from talks with users, a first view of the market and the main technical risk |
| Development | The business case, a product definition and a plan with costs |
| Testing and validation | A working product and the results of the team's own tests |
| Launch | Results of tests with customers, and the launch and support plan |

The discovery step, where ideas are found, comes before the first gate.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
