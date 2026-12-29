---
type: Starter Kit
title: Starting the Rational Unified Process
description: A small RUP configuration with a development case, a risk list, one iteration ending in a running build and a question for each milestone.
x-pb-id: rational-unified-process
x-pb-process: rational-unified-process
x-pb-reviewed: 2026-12-27
---
This kit starts the [Rational Unified Process](../processes/rational-unified-process.md) (RUP) on one project without the full catalog of artifacts. The page cites the sources, including Rational's white paper.

## Before you start

The first and last points are our reading.

- Check with IBM what licence and support the product needs. This kit uses only the ideas the page describes and does not include Rational's material.
- Someone can stop or redirect the project at a milestone. The white paper's first two milestones may cancel a project or send it back to be rethought.
- The team can produce an executable release inside one iteration, even a small internal one.
- A single small team that wants few documents should look at [Extreme Programming](../processes/extreme-programming.md) or [Scrum](../processes/scrum.md) first.

## Smallest version

**Our reading:** we would not call less than this RUP.

- Four phases: inception, elaboration, construction and transition, each with a milestone that someone decides.
- Iterations of a set length that each end in a running release.
- A risk list that decides what each iteration tackles first.
- A development case that says which artifacts you keep.

## First day

**Our reading:** do not start from the full catalog. Start with no artifacts and add only those that someone will read.

1. Write the [development case](rational-unified-process/development-case.md): the artifacts you keep, who writes each and who reads it.
2. Write the [risk list](rational-unified-process/risk-list.md), worst first.
3. Set the iteration length, and name who answers each [milestone](rational-unified-process/milestone-review.md).
4. Plan the first iteration on the [iteration plan](rational-unified-process/iteration-plan.md), aimed at the top risk or at the main thing the system is for.

## First two weeks

**Our reading:** the order is ours, and a project may take longer than two weeks to finish its first iteration.

1. In inception, write down the purpose, the scope and the few use cases that matter most.
2. Build the first executable release, even if it does very little.
3. Review it with a user, and update the risk list.
4. Hold the first milestone. Decide to go on, rethink or cancel, and write down why.
5. Start elaboration with the iteration that attacks the largest technical risk. The white paper asks for the major risks to be resolved before full construction.

At the end of elaboration, the Lifecycle Architecture milestone, watch the executable demonstration of the major risks and do not accept a description of it. **Our reading:** pick the pilot project for adoption so that a failure there costs little.

## Templates

- [Development case](rational-unified-process/development-case.md)
- [Risk list](rational-unified-process/risk-list.md)
- [Iteration plan](rational-unified-process/iteration-plan.md)
- [Milestone review](rational-unified-process/milestone-review.md)

## Signs it is working, signs it is not

**Our reading:** check these at each milestone.

| Working | Not working |
|---|---|
| Every iteration ends with something that runs | Elaboration produces documents only |
| The top risk changes as it gets resolved | The risk list has not changed since it was written |
| A milestone has sent the project back or changed its scope | Milestones are dates that pass |
| Each kept artifact has a reader who can name what they took from it | Artifacts are written because the template exists |
| Users give feedback during construction | Feedback is saved for transition |

## What to add next

**Our reading:** add one of these when you see its problem.

- **Requirements are misread:** add more detail to use cases, only for the parts being built next.
- **Changes are lost:** record who changed what and why.
- **A second team joins:** agree the architecture and the interfaces in writing before the teams split.

## Hand it to your agent

Save the four templates into `docs/rup/` in your repository, then paste this to your coding agent.

```text
Set up a small Rational Unified Process configuration for this repository. The
templates are in docs/rup/: development-case.md, risk-list.md, iteration-plan.md
and milestone-review.md. If one is missing, create it with: the artifacts kept,
their writer and reader; risks with their response; one iteration's goal, work
and running release; four milestone decisions.

1. Read the README, the build and test configuration and the source tree.
2. In development-case.md, list only artifacts that already exist here or that the
   template marks as needed. Give real paths. Do not add artifacts from the full
   RUP catalog.
3. In risk-list.md, add up to five risks that the repository gives evidence for,
   each with that evidence, marked "proposed".
4. In iteration-plan.md, write how to build and run the software with the real
   commands. Leave the goal, dates and names as TODO.
5. Leave every milestone decision blank.
6. Do not ask me questions. End with a list of what a person has to decide.
```
