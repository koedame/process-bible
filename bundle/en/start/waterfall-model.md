---
type: Starter Kit
title: Starting the waterfall model
description: One project run in stages, with Royce's early design, a pilot, three customer reviews and a written way back to an earlier stage.
x-pb-id: waterfall-model
x-pb-process: waterfall-model
x-pb-reviewed: 2026-12-27
---
This kit starts the [waterfall model](../processes/waterfall-model.md) on one project in the form Winston Royce argued for in 1970, not as a single pass. The page cites the sources.

## Before you start

- Someone can write down the requirements now, and they are likely to stay. The page reports that the systems engineering body of knowledge suits sequential development to stable requirements with regulatory, safety or contract duties.
- A customer or a person who speaks for one can attend formal reviews.
- **Our reading:** if nobody can say what the screens or results should be until they try one, choose an [iterative and incremental](../processes/iterative-and-incremental-development.md) approach instead.

## Smallest version

**Our reading:** this is the least we would call Royce's version and not only stage names.

- Stages with a short list of documents due at each one.
- A preliminary program design before detailed analysis.
- A small pilot of the risky parts, when the program is unlike earlier ones.
- Reviews with the customer after preliminary design, before coding and after testing.
- A written way for a later stage to send work back.

## First day

**Our reading:** this order gets the plan on paper in one day.

1. Name who approves each review, and who can send work back.
2. Fill in the [stage plan](waterfall-model/stage-plan.md): the stages, the documents due at each and a date for each review.
3. Write a one-page overview of the program that everyone can read, with a first sketch of storage and timing.
4. List the parts you have never built before. Decide whether a pilot is needed.
5. Write the rule for going back, in the [change record](waterfall-model/change-record.md).

## First two weeks

**Our reading:** the order is ours, and a large project takes longer.

1. Finish the preliminary design and review it with the customer. Record the outcome in a [review record](waterfall-model/review-record.md).
2. Build the pilot of the risky parts, if you planned one. Change the design with what it showed.
3. Write the requirements and analysis documents, and keep them current as the design moves.
4. Plan testing now. Consider testers who did not design the part, and a second reader for the code.
5. Hold the next review before coding starts.

## Templates

- [Stage plan](waterfall-model/stage-plan.md)
- [Review record](waterfall-model/review-record.md)
- [Change record](waterfall-model/change-record.md)

## Signs it is working, signs it is not

**Our reading:** check these at each review.

| Working | Not working |
|---|---|
| A review has sent work back at least once | Every review passes on its planned date |
| The pilot changed something in the design | The pilot became the product without review |
| The test period keeps its planned length | Testing shrinks as the date approaches |
| Documents match what is being built | A signed screen specification that nobody has tried |

## What to add next

- **Requirements keep changing:** shorten the pass and deliver in increments; see [iterative and incremental development](../processes/iterative-and-incremental-development.md).
- **Faults surface late:** write each level's check beside its requirement, as in the [V-model](v-model.md).
- **Risk drives the plan:** let a [spiral](spiral-model.md) cycle choose the next step.

## Hand it to your agent

Save the three templates into `docs/waterfall/` in your repository, then paste this to your coding agent.

```text
Prepare waterfall working documents for this repository. The templates are in
docs/waterfall/: stage-plan.md, review-record.md and change-record.md. If one is
missing, create it with: stages with documents due and review dates; one review
with its findings and decision; a list of changes sent back to an earlier stage.

1. Read the README, any requirements or design documents, the tests and the
   source tree.
2. In stage-plan.md, write next to each document the path of the file that
   already serves it, or "missing". Leave dates and approvers as TODO.
3. Write docs/waterfall/overview.md, one page: what the software does, its main
   parts, and what you can tell about storage and timing. Mark each statement you
   could not confirm from the code or documents with "unconfirmed".
4. In the same file, list parts that look new or risky, each with your evidence,
   as candidates for a pilot.
5. Do not approve a review and do not change source code. Do not ask me
   questions. End with a list of what a person has to decide.
```
