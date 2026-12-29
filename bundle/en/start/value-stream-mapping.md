---
type: Starter Kit
title: Start value stream mapping
description: Map one flow from request to delivery with its waits, draw the flow you want, and change one constraint.
x-pb-id: value-stream-mapping
x-pb-process: value-stream-mapping
x-pb-reviewed: 2026-12-27
---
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
3. Pull a few recent items and fill in the [data sheet](value-stream-mapping/data-sheet.md). Rough figures are enough.
4. Walk through the real steps with the [session run sheet](value-stream-mapping/session.md), and add waits and handoffs.
5. Draw the future state.
6. Choose one constraint and write it in the [improvement plan](value-stream-mapping/improvement-plan.md).

## First two weeks

1. Make the one change as an experiment.
2. Time new items the same way as before.
3. **Our reading:** look at the figure weekly with the people who do the work.
4. When the change has had its effect or has failed, choose the next one.
5. Draw a new map once the future state has become the current one.

## Templates

- [Data sheet](value-stream-mapping/data-sheet.md): one row for each step, with work and wait time.
- [Session run sheet](value-stream-mapping/session.md): the order of the mapping session.
- [Improvement plan](value-stream-mapping/improvement-plan.md): one constraint, one change and its measure.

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
