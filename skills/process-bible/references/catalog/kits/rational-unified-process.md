# Starting the Rational Unified Process

A small RUP configuration with a development case, a risk list, one iteration ending in a running build and a question for each milestone.

This page as Markdown: https://process-bible.koeda.me/start/rational-unified-process.md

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

1. Write the [development case](rational-unified-process.md#file-development-casemd): the artifacts you keep, who writes each and who reads it.
2. Write the [risk list](rational-unified-process.md#file-risk-listmd), worst first.
3. Set the iteration length, and name who answers each [milestone](rational-unified-process.md#file-milestone-reviewmd).
4. Plan the first iteration on the [iteration plan](rational-unified-process.md#file-iteration-planmd), aimed at the top risk or at the main thing the system is for.

## First two weeks

**Our reading:** the order is ours, and a project may take longer than two weeks to finish its first iteration.

1. In inception, write down the purpose, the scope and the few use cases that matter most.
2. Build the first executable release, even if it does very little.
3. Review it with a user, and update the risk list.
4. Hold the first milestone. Decide to go on, rethink or cancel, and write down why.
5. Start elaboration with the iteration that attacks the largest technical risk. The white paper asks for the major risks to be resolved before full construction.

At the end of elaboration, the Lifecycle Architecture milestone, watch the executable demonstration of the major risks and do not accept a description of it. **Our reading:** pick the pilot project for adoption so that a failure there costs little.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Development case](rational-unified-process.md#file-development-casemd)
- [Risk list](rational-unified-process.md#file-risk-listmd)
- [Iteration plan](rational-unified-process.md#file-iteration-planmd)
- [Milestone review](rational-unified-process.md#file-milestone-reviewmd)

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

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: development-case.md

```markdown
# Development case

What this project keeps from the Rational Unified Process. Add a row only when a named person will read the result.

| Artifact | Written by | Read by | Where it lives | Updated when |
|---|---|---|---|---|
| Purpose and scope | TODO | TODO | TODO | at each milestone |
| Risk list | TODO | TODO | `risk-list.md` | each iteration |
| Iteration plan | TODO | TODO | `iteration-plan.md` | each iteration |
| Milestone decisions | TODO | TODO | `milestone-review.md` | at each milestone |

**Iteration length:** TODO
```

### File: iteration-plan.md

```markdown
# Iteration plan

**Iteration:** TODO (number and phase)
**Start and end:** TODO
**Goal:** TODO (one sentence, tied to a risk or a use case)

## Work

| Item | Who | Done when |
|---|---|---|
| TODO | | |

## The release at the end

- **What runs:** TODO
- **How to build and run it:** TODO
- **Who looks at it:** TODO

## After the iteration

- What we learned:
- Changes to the risk list:
```

### File: milestone-review.md

```markdown
# Milestone reviews

One section per milestone. The person who decides writes the answer.

## End of inception

- Do we agree what the system is for and what is out of scope?
- Is it worth continuing?

Decision (go on / rethink / cancel), by, date: 

## End of elaboration (Lifecycle Architecture)

- Did an executable demonstration deal with the major risks?
- Is the architecture stable enough to build on?

Decision (go on / rethink / cancel), by, date:

## End of construction

- Is the product ready for users to try in their setting?

Decision (go on / wait one release), by, date:

## End of transition

- Do users accept it? Is the remaining feedback tuning, configuration, installation or usability?

Decision (release / another iteration), by, date:
```

### File: risk-list.md

```markdown
# Risk list

Worst first. The top one shapes the next iteration.

| Rank | Risk | Evidence | What we will do | Owner | State |
|---|---|---|---|---|---|
| 1 | TODO | | | | open |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
