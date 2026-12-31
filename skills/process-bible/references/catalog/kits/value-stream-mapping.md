# Start value stream mapping

Map one flow from request to delivery with its waits, draw the flow you want, and change one constraint.

This page as Markdown: https://process-bible.koeda.me/start/value-stream-mapping.md

This kit maps one software delivery flow. The [value stream mapping page](../processes/value-stream-mapping.md) has the reasons and the sources.

## Before you start

- A flow that has run many times, so there are past items to time. **Our reading:** a one-off effort has nothing stable to measure.
- People who do each step, not only their managers. DORA's guide advises no more than about ten stakeholders.
- Someone who can act on the result. The EPA toolkit says the method by itself will not produce the change.

## Smallest version

A map of the current state with waits, a drawing of the state you want, and a plan with at least one change that is carried out. The EPA toolkit gives these three steps. A current-state map alone is not the method.

## First day

**Our reading:** this order fits one flow into a day. A research thesis reports workshops of about fifteen hours per product, so plan more for a large one.

1. Agree the outcome you want, such as a shorter time from commit to production.
2. Pick one flow and its start and end points.
3. Pull a few recent items and fill in the [data sheet](value-stream-mapping.md#file-data-sheetmd). Rough figures are enough.
4. Walk through the real steps with the [session run sheet](value-stream-mapping.md#file-sessionmd), and add waits and handoffs.
5. Draw the future state.
6. Choose one constraint and write it in the [improvement plan](value-stream-mapping.md#file-improvement-planmd).

## First two weeks

1. Make the one change as an experiment.
2. Time new items the same way as before.
3. **Our reading:** look at the figure weekly with the people who do the work.
4. When the change has had its effect or has failed, choose the next one.
5. Draw a new map once the future state has become the current one.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Data sheet](value-stream-mapping.md#file-data-sheetmd): one row for each step, with work and wait time.
- [Session run sheet](value-stream-mapping.md#file-sessionmd): the order of the mapping session.
- [Improvement plan](value-stream-mapping.md#file-improvement-planmd): one constraint, one change and its measure.

## Signs it is working, signs it is not

**Our reading:** check these two weeks after the session.

| Working | Not working |
|---|---|
| The map was drawn from real items | It shows how the process is supposed to work |
| The team can name the longest wait and its figure | The argument is about precise numbers |
| One change is under way, with an owner | A long list of changes has started, or none |
| Friction outside the agreed outcome is left alone | Every complaint is on the plan |

## What to add next

- Run week-long [Kaizen](../processes/kaizen.md) events on activities the map picks out, as an EPA case study did.
- **Our reading:** limit work in progress where items queue.

## Hand it to your agent

Save the three templates into `docs/value-stream/` in your repository, then paste this to your coding agent. It can time only what the repository records.

```text
Prepare a first draft of a value stream map for this repository. The templates are in docs/value-stream/: data-sheet.md (step, who, work time, wait time, source), session.md (run sheet) and improvement-plan.md (constraint, change, measure). If one is missing, create it with those contents.

1. Read the CI and deployment configuration and the contribution guide, and list the steps from a change being started to it reaching users.
2. From git history (commits, merges, tags), measure what can be measured for the last ten changes that were merged or released. Say which command gave each figure. A commit time is not the time work started; say so.
3. Fill data-sheet.md. Where nothing records a time, write "unknown" and who could answer. Do not estimate.
4. Do not draw a future state and do not fill the improvement plan beyond the measures you can take from the repository. The team decides those.
5. Do not change anything outside docs/value-stream/. Do not ask me questions. End with the questions for the mapping session.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: data-sheet.md

```markdown
# Data sheet

Flow: TODO
Starts when: TODO
Ends when: TODO
Outcome we want: TODO
Items looked at (IDs and dates): TODO

| # | Step | Who | Work time (typical) | Wait before the step (typical) | Handoff? | Sent back how often | Source of the figures |
|---|---|---|---|---|---|---|---|
| 1 | TODO | TODO | TODO | TODO | TODO | TODO | TODO |

Total work time: TODO
Total wait time: TODO
Lead time (work plus wait): TODO
```

### File: improvement-plan.md

```markdown
# Improvement plan

Constraint: TODO
Figure now (from the data sheet): TODO
Figure we want: TODO

| Change | Owner | Start | Review on | Result |
|---|---|---|---|---|
| TODO | TODO | TODO | TODO | |

Only one change is open at a time. Keep it, change it or drop it at the review, then pick the next.
```

### File: session.md

```markdown
# Mapping session

People (about ten at most): TODO

1. Read out the outcome we want. Change it now or not at all today.
2. Name where the flow starts and ends.
3. Walk one recent item through every step it took, in order. Include rework.
4. For each step, write the work time and the wait before it. Rough figures are enough.
5. Mark handoffs, queues and where information comes from.
6. Circle the longest waits.
7. Draw the flow we want on the same scale.
8. Pick one constraint to change first. Name an owner.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
