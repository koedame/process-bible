# Starting the spiral model

One cycle at a time, with objectives, a ranked risk list, work on the top risks, and a review that commits, changes course or stops.

This page as Markdown: https://process-bible.koeda.me/start/spiral-model.md

This kit starts the [spiral model](../processes/spiral-model.md) on one part of a project. The page cites Boehm's article and the 2000 report.

## Before you start

- Someone can commit money, users' time and developers for one more cycle, or refuse.
- Someone on the team has assessed risks before. The page says the model depends on that skill.
- There is a real open question, such as whether users will accept an interface or an architecture will perform.
- **Our reading:** small routine fixes with no open risk do not need a cycle.

## Smallest version

**Our reading:** these steps follow the cycle Boehm describes, plus stakeholders from the 2000 report.

- The people who must commit, named.
- Objectives, alternatives and constraints for the part you are on.
- A ranked risk list, and work on the top risks before the next step is chosen.
- A review that commits one more cycle, changes course or stops.

If the whole model is too much, the page describes Boehm's smaller start: keep about ten top risks, plan how to resolve each, and update the list monthly.

## First day

Step 1 draws on Barry Boehm's 2000 report, and steps 2 to 4 follow the cycle in his 1988 article. Writing down the stopping conditions in step 5, and doing all this on the first day, are our reading.

1. Name the people who can commit money, users' time and developers.
2. Fill in the top of the [cycle sheet](spiral-model.md#file-cycle-sheetmd): objectives, alternatives and constraints.
3. List the risks on the [risk list](spiral-model.md#file-risk-listmd) and rank them.
4. Give each top risk a way to be resolved: a prototype, a measurement or a reference check.
5. Write down what would make you stop.

## First two weeks

**Our reading:** run one short cycle, so that the first review comes soon.

1. Do the work on the top risks first.
2. Re-rank the list with what you learned.
3. Choose the next step from the risks that remain: another prototype, or specify, design, code and test.
4. Hold the review with the people you named. Record the decision on the cycle sheet.
5. Start the next sheet if you go on.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Cycle sheet](spiral-model.md#file-cycle-sheetmd)
- [Risk list](spiral-model.md#file-risk-listmd)

## Signs it is working, signs it is not

**Our reading:** check these after the second cycle.

| Working | Not working |
|---|---|
| Two cycles had different steps because their risks differed | Every cycle has the same phases and the same length of documents |
| A top risk has a result, and the list changed | The risk list is filed and nobody acts on it |
| A review could have said no | The commitment was made before the review |
| Users and maintainers took part | Developers prototype alone until users stop complaining |

## What to add next

- **Rounds drag:** give each a fixed length with a [timebox](timeboxing.md).
- **Later increments force rework:** check early that the architecture can scale before you evolve a prototype.
- **A sponsor wants fixed points:** the 2000 report describes anchor point milestones; read it from the page's sources.

## Hand it to your agent

Save the two templates into `docs/spiral/` in your repository, then paste this to your coding agent.

```text
Prepare the first spiral cycle for this repository. The templates are in
docs/spiral/: cycle-sheet.md and risk-list.md. If one is missing, create it with:
objectives, alternatives, constraints, work on risks and the review decision; and
a ranked list of risks with evidence and a way to resolve each.

1. Read the README, the build and test setup, the source tree and any issue or
   TODO files.
2. In risk-list.md, add up to ten risks that the repository gives evidence for,
   each with the file, and a way to resolve it (prototype, measurement or
   reference check). Mark each "proposed" and rank them, saying why for the top
   three.
3. In cycle-sheet.md, propose alternatives and constraints you can support from
   files. Leave objectives that only people can set, the stopping conditions, the
   people and the decision as TODO.
4. Do not build a prototype or change source code yet. Do not ask me questions.
   End with a list of what a person has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: cycle-sheet.md

```markdown
# Cycle 1

**Part of the product:** TODO
**Can commit money:** TODO
**Can commit users' time:** TODO
**Can commit developers:** TODO

## Objectives

- TODO

## Alternatives

- TODO (build, buy, reuse, or another design)

## Constraints

- TODO

## We stop if

- TODO

## Work on the top risks

| Risk ID | What we do | Result |
|---|---|---|
| R1 | TODO | |

## Next step chosen from the risks left

TODO (prototype, or specify, design, code and test)

## Review

**Date:** TODO
**Decision:** TODO (commit one more cycle, change course, stop)
**Reason:** TODO
```

### File: risk-list.md

```markdown
# Risk list

| Rank | ID | Risk | Evidence | How to resolve it | Owner | State |
|---|---|---|---|---|---|---|
| 1 | R1 | TODO | | prototype, measurement or reference check | | open |

**Last reviewed:** TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
