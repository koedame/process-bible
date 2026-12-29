---
type: Starter Kit
title: Start with the Five Focusing Steps
description: State the goal, watch where work waits, get the most from that step and match the rest to it.
x-pb-id: theory-of-constraints
x-pb-process: theory-of-constraints
x-pb-reviewed: 2026-12-27
---
This kit runs the [Five Focusing Steps](../processes/theory-of-constraints.md) once on one flow of work. What the kit takes from Goldratt and the TOC Institute is cited on that page.

## Before you start

**Our reading:** the first and third conditions are ours.

- A flow that repeats, with steps you can name.
- A goal and a measure of it. Goldratt says both must be defined before the first step.
- Someone with authority over the steps before and after the suspected constraint.

## Smallest version

Identify the constraint, exploit it, subordinate the rest to it, elevate it, and go back to the first step.

**Our reading:** one sheet for the goal and the steps, and a count of waiting items kept for two weeks, is enough for the first round.

## First day

**Our reading:** this order is ours.

1. Write the goal and its measure on the [constraint sheet](theory-of-constraints/constraint-sheet.md).
2. Draw the steps work passes through, including review and waiting for decisions.
3. Count what is waiting before each step now, and note the age of the oldest item.
4. Start the [queue log](theory-of-constraints/queue-log.md). Name a suspected constraint, and write it as a guess.

## First two weeks

**Our reading:** the timing in this section is ours.

1. Count the queues each working day. After a week, confirm or change the guess. Ask also whether a policy, not a person or a machine, is the limit.
2. Get more from the constraint before spending money: remove work that does not need it, check inputs before they reach it, and do not let it wait.
3. Limit what earlier steps start to what the constraint can take.
4. Compare the goal measure with day one.
5. Only then consider adding capacity. When the queue moves elsewhere, start again at step one.

## Templates

- [Constraint sheet](theory-of-constraints/constraint-sheet.md): the goal and the five steps.
- [Queue log](theory-of-constraints/queue-log.md): waiting items by step and day.

## Signs it is working, signs it is not

**Our reading:** check these after two weeks.

| Working | Not working |
|---|---|
| Fewer items wait before the constraint | The queue is as long as before |
| Some other step idles on purpose | Everyone is kept busy |
| The goal measure moved | Only the output of one step moved |
| A rule was changed or removed | The first answer was "hire more people" |

## What to add next

**Our reading:** add one when it fits your flow.

- **Limits for every column:** the [Kanban Method](../processes/kanban-method.md).
- **A project with a deadline:** [Critical Chain Project Management](../processes/critical-chain-project-management.md).

## Hand it to your agent

Save the two templates into `docs/constraints/` in your repository, then paste this to your coding agent.

```text
Look for the constraint in the delivery flow of this repository. Work in
docs/constraints/ with constraint-sheet.md (goal and measure, steps of the flow,
suspected constraint and evidence, exploit, subordinate, elevate) and
queue-log.md (date, items waiting before each step, oldest). Keep existing files
and headings.

1. Read the README, CI and release configuration and the change history.
2. Write the steps the repository shows work passing through.
3. Look for evidence of waiting, such as timestamps in the history. Name a
   suspected constraint only with that evidence and label it a guess. If there
   is none, say so and list what to count.
4. Leave the goal, the measure and the names as TODO. Do not change any
   configuration or code.
5. Do not ask me questions. End with what a person has to decide and count.
```
