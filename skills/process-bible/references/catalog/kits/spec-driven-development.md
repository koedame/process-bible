# Starting spec-driven development

One feature taken through specification, plan and tasks, each reviewed before the next, with an owner for the specification.

This page as Markdown: https://process-bible.koeda.me/start/spec-driven-development.md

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
2. Copy [spec.md](spec-driven-development.md#file-specmd) to `specs/<feature>/spec.md`. Write what to build and why, and leave how for the plan.
3. Mark each open point with `[NEEDS CLARIFICATION]`, as the Spec Kit text does.
4. Ask the agent to list what is ambiguous or missing. Answer, and edit the file.
5. Have a second person go through the [review checklist](spec-driven-development.md#file-reviewmd).

## First two weeks

**Our reading:** follow one feature to the end before starting another.

1. Ask for a plan in [plan.md](spec-driven-development.md#file-planmd). Check it against the code and the specification.
2. Ask for tasks in [tasks.md](spec-driven-development.md#file-tasksmd). Each should be small enough to review on its own.
3. Have the agent do one task, then read the change and run the checks. Repeat.
4. Compare the finished behavior with each acceptance line in the specification.
5. When a requirement changes, edit the specification first, then the plan and code.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [spec.md](spec-driven-development.md#file-specmd): behavior, acceptance lines and open points.
- [plan.md](spec-driven-development.md#file-planmd): how it will be built.
- [tasks.md](spec-driven-development.md#file-tasksmd): the steps and how each is checked.
- [Review checklist](spec-driven-development.md#file-reviewmd): one list per phase.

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

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: plan.md

```markdown
# Plan: <feature>

Specification: spec.md, as reviewed on (date)

## Approach

## Code that already does part of this

Files to reuse or change.

## Data and interfaces that change

## Risks and how to notice them

## How each acceptance line will be checked

| Line | Test or manual step |
|---|---|
```

### File: review.md

```markdown
# Review before moving on

## Specification

- [ ] It says why, and what a user observes.
- [ ] No open point is left.
- [ ] Each acceptance line can be checked.
- [ ] Error and empty cases are covered.

## Plan

- [ ] It builds what the specification says and nothing more.
- [ ] It names existing code, and I checked that the files are there.
- [ ] Each acceptance line has a check.

## Tasks

- [ ] Each is small enough to review in one sitting.
- [ ] The order leaves the code working after each.

## Implementation

- [ ] Every acceptance line passes.
- [ ] The specification matches what was built.
```

### File: spec.md

```markdown
# Specification: <feature>

Owner of this file:

## Why

Who needs it and what they cannot do today.

## Behavior

What a user or caller sees, including errors and empty cases.

## Acceptance

Each line can be checked as true or false.

- [ ] A1. When ..., then ...

## Out of scope

## Open points

- [NEEDS CLARIFICATION: ]
```

### File: tasks.md

```markdown
# Tasks: <feature>

Do one at a time. A task is done when its check passes and a person has read the change.

| Done | Task | Acceptance lines | Check |
|---|---|---|---|
| [ ] | | | |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
