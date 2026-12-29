---
type: Starter Kit
title: Starting spec-driven development
description: One feature taken through specification, plan and tasks, each reviewed before the next, with an owner for the specification.
x-pb-id: spec-driven-development
x-pb-process: spec-driven-development
x-pb-reviewed: 2026-12-27
---
This kit tries [spec-driven development](../processes/spec-driven-development.md) on one feature with plain Markdown files. GitHub's Spec Kit is one tool built for the same four phases; the page cites it and the reviews of such tools.

## Before you start

- A feature, not a small bug. Birgitta Böckeler reports one tool turning a small bug into 4 user stories with 16 acceptance criteria.
- Someone who will review documents before any code exists.

**Our reading:** you also need these.

- Behavior that people can describe now. If nobody knows what it should do, try a prototype first.
- A coding agent that can read files in the repository.

## Smallest version

GitHub describes four phases, Specify, Plan, Tasks and Implement, with a check before moving on. **Our reading:** keep all four checks, keep each document short, and name who updates the specification.

## First day

**Our reading:** end the day with a reviewed specification and no code.

1. Choose one feature.
2. Copy [spec.md](spec-driven-development/spec.md) to `specs/<feature>/spec.md`. Write what to build and why, and leave how for the plan.
3. Mark each open point with `[NEEDS CLARIFICATION]`, as the Spec Kit text does.
4. Ask the agent to list what is ambiguous or missing. Answer, and edit the file.
5. Have a second person go through the [review checklist](spec-driven-development/review.md).

## First two weeks

**Our reading:** follow one feature to the end before starting another.

1. Ask for a plan in [plan.md](spec-driven-development/plan.md). Check it against the code and the specification.
2. Ask for tasks in [tasks.md](spec-driven-development/tasks.md). Each should be small enough to review on its own.
3. Have the agent do one task, then read the change and run the checks. Repeat.
4. Compare the finished behavior with each acceptance line in the specification.
5. When a requirement changes, edit the specification first, then the plan and code.

## Templates

- [spec.md](spec-driven-development/spec.md): behavior, acceptance lines and open points.
- [plan.md](spec-driven-development/plan.md): how it will be built.
- [tasks.md](spec-driven-development/tasks.md): the steps and how each is checked.
- [Review checklist](spec-driven-development/review.md): one list per phase.

## Signs it is working, signs it is not

**Our reading:** check these when the first feature is done.

| Working | Not working |
|---|---|
| Review of the specification changed it | It was approved unread |
| The documents are shorter than the code change | Reviewers skim pages of repeated text |
| Each task's diff matches its task | The agent builds things nobody asked for |
| The specification still matches the behavior | Code moved on and the file did not |

Böckeler saw an agent ignore notes about existing classes and create duplicates. A study of repositories using another such tool found specifications contradicted by later tests and code.

## What to add next

**Our reading:** add these only after one feature has gone through.

- A project file of standing rules that every plan must follow.
- A check in code review: does this change alter behavior that a specification describes?
- A shorter path for bugs: a failing test and a fix, without the four documents.

## Hand it to your agent

Copy the four templates into `specs/_templates/`. Describe your feature in the last line, then paste this.

```text
Write a specification draft for one feature. The templates are in
specs/_templates/: spec.md, plan.md, tasks.md and review.md. If one is missing,
say so and stop.

1. Read the README and the code near the feature described in my last line.
2. Create specs/<short-feature-name>/spec.md from spec.md. Describe behavior a user
   or caller can observe. Put no libraries, file names or design in it.
3. Wherever my description does not settle something, write
   [NEEDS CLARIFICATION: the question] instead of choosing.
4. Stop after spec.md. Do not write plan.md, tasks.md or code; I review the
   specification first.
5. Do not ask me questions in chat. End with the list of open points.

The feature:
```
