# Starting the waterfall model

One project run in stages, with Royce's early design, a pilot, three customer reviews and a written way back to an earlier stage.

This page as Markdown: https://process-bible.koeda.me/start/waterfall-model.md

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
2. Fill in the [stage plan](waterfall-model.md#file-stage-planmd): the stages, the documents due at each and a date for each review.
3. Write a one-page overview of the program that everyone can read, with a first sketch of storage and timing.
4. List the parts you have never built before. Decide whether a pilot is needed.
5. Write the rule for going back, in the [change record](waterfall-model.md#file-change-recordmd).

## First two weeks

**Our reading:** the order is ours, and a large project takes longer.

1. Finish the preliminary design and review it with the customer. Record the outcome in a [review record](waterfall-model.md#file-review-recordmd).
2. Build the pilot of the risky parts, if you planned one. Change the design with what it showed.
3. Write the requirements and analysis documents, and keep them current as the design moves.
4. Plan testing now. Consider testers who did not design the part, and a second reader for the code.
5. Hold the next review before coding starts.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Stage plan](waterfall-model.md#file-stage-planmd)
- [Review record](waterfall-model.md#file-review-recordmd)
- [Change record](waterfall-model.md#file-change-recordmd)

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

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: change-record.md

```markdown
# Change record

A later stage may send work back to an earlier one. Write it here before anyone edits an approved document.

1. Whoever finds the problem adds a row.
2. The person named in the stage plan decides.
3. The earlier document is updated first, then what depends on it.

| Date | Found in stage | Problem | Goes back to | Decided by | Effect on date and cost |
|---|---|---|---|---|---|
| TODO | | | | | |
```

### File: review-record.md

```markdown
# Review record

**Review:** TODO (after preliminary design, before coding, or after testing)
**Date:** TODO
**Attended for the customer:** TODO

## Looked at

| Document | Version |
|---|---|
| TODO | |

## Findings

| Finding | Stage it goes back to | Owner |
|---|---|---|
| TODO | | |

## Decision

- [ ] Go on
- [ ] Go on after these changes: TODO
- [ ] Repeat this stage
- [ ] Stop

**Reason:** TODO
```

### File: stage-plan.md

```markdown
# Stage plan

**Project:** TODO
**Customer for reviews:** TODO
**Who can send work back:** TODO

| Stage | Documents due | Done when | Review and date |
|---|---|---|---|
| Preliminary program design | Overview, storage and timing sketch | Everyone on the team can read the overview | Customer review after preliminary design: TODO |
| Requirements and analysis | Requirements, analysis notes | Each requirement can be checked | |
| Program design | Design of parts and interfaces | Every requirement has a part that meets it | Customer review before coding: TODO |
| Coding | Code, second reader's notes | Each part has been read by a second person | |
| Testing | Test plan, test results | The plan has been run and results recorded | Customer review after testing: TODO |
| Operation | Operating instructions | The people who run it have used them | |

## Pilot

**Needed?** TODO (yes if the program is unlike earlier ones)
**Risky parts it covers:** TODO
**Ends by:** TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
