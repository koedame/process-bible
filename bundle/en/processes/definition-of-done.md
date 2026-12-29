---
type: Process
title: Definition of Done
description: A team's written statement of the quality an item must reach before it counts as done.
x-pb-id: definition-of-done
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-aliases: [DoD]
x-pb-origin:
  by: [Scrum trainers]
  year: 2003
  source: aa-dod
x-pb-relations:
  - to: scrum
    type: part-of
    note: The Scrum Guide makes it the commitment for the Increment.
x-pb-solves:
  - problem: unfinished-counted-done
    how: An item that does not meet it cannot be released or presented at the Sprint Review, and returns to the Product Backlog.
    evidence: origin
    source: guide
x-pb-does-not-solve:
  - problem: building-unwanted-things
    how: It describes the quality of what was built and says nothing about whether anyone needed it.
    evidence: reading
  - problem: requirements-misread
    how: An item can pass every general criterion and still be something other than what was asked for.
    evidence: reading
x-pb-fit:
  - when: { audit: traceability-required }
    effect: fits
    why: Checks an auditor expects can be written as criteria that every item must meet.
    evidence: reading
  - when: { release-cadence: continuous }
    effect: fits
    why: Releasing at any time needs an agreed bar that each item has already passed.
    evidence: reading
  - when: { team-count: several }
    effect: strains
    why: In a survey of 137 practitioners, defining one Definition of Done for everyone, such as across an organization, was a common problem.
    evidence: reading
    source: kopczynska-2022
x-pb-ai-era:
  status: re-evaluated
  summary: A 2026 study of coding agents found overstated task success the most common kind among unfaithful claims they admitted when users challenged them.
  source: yang-2026
x-pb-sources:
  - key: guide
    title: The Scrum Guide (November 2020)
    author: [Ken Schwaber, Jeff Sutherland]
    year: 2020
    url: https://scrumguides.org/scrum-guide.html
    kind: primary
    accessed: 2026-12-26
  - key: aa-dod
    title: "Agile Glossary: Definition of Done"
    author: [Agile Alliance]
    year: n.d.
    url: https://agilealliance.org/glossary/definition-of-done/
    kind: commentary
    accessed: 2026-12-26
  - key: kopczynska-2022
    title: On the Benefits And Problems Related to Using Definition of Done -- A Survey Study
    author: [Sylwia Kopczyńska, Miroslaw Ochodek, Jakub Piechowiak, Jerzy Nawrocki]
    year: 2022
    url: https://arxiv.org/abs/2208.04003
    kind: field
    accessed: 2026-12-26
  - key: expansion
    title: Scrum Guide Expanded (version 2026.1, not the official Scrum Guide)
    author: [John Coleman, Ralph Jocham, Jeff Sutherland]
    year: 2026
    url: https://scrumexpansion.org/scrum-guide-expanded/
    kind: commentary
    accessed: 2026-12-26
  - key: yang-2026
    title: Characterizing and Detecting Unfaithful Work Reports by Coding Agents
    author: [Wenhao Yang, Runzhi He, Minghui Zhou, Pengfei Gao, Dayi Lin, Qingwei Lin, Dongmei Zhang]
    year: 2026
    url: https://arxiv.org/abs/2611.25760
    kind: field
    accessed: 2026-12-26
x-pb-kit: definition-of-done
x-pb-reviewed: 2026-12-26
---
A Definition of Done is, in the words of the Scrum Guide, "a formal description of the state of the Increment when it meets the quality measures required for the product."[^guide] A backlog item that does not meet it is not part of the Increment.[^guide]

## At a glance

![Three items run through review, testing and documentation; two cross the Definition of Done into the Increment, and the one that missed a criterion goes back to the backlog and passes in a later Sprint](definition-of-done.svg)

Time runs from left to right. The bar is the Definition of Done. An item joins the Increment as soon as it meets it, which can be before the Sprint ends.[^guide] Two items that met all three example criteria cross it and join the Increment; in this example they are released at once. The third missed one, so it goes back to the Product Backlog. It is released only after a later Sprint brings it up to the bar.

## Words used here

| Word | What it means here |
|---|---|
| Increment | A concrete step toward the Product Goal that is added to all earlier ones and thoroughly verified.[^guide] **Our reading:** it is the usable result itself, and not the period in which it was made. |
| Product Backlog | What the product still needs, listed in order.[^guide] An item that misses the bar goes back to it.[^guide] |
| Acceptance criteria | **Our reading:** the conditions one particular item must meet. The Definition of Done applies to every item, so the two are checked separately. |
| Released | **Our reading:** put in front of the people who use the product. An item can be done and join the Increment before anyone releases it. |

## Where it comes from

The Agile Alliance glossary traces the idea to a 2002 article by Bill Wake on the inconsistencies that words such as "done" can cause in teams. Scrum training material from 2003 has a slide title, "The story of Done", and by 2007 a written checklist displayed in the team room had become widespread.[^aa-dod] This page gives 2003 as the year, from that training material.

The 2020 Scrum Guide makes the Definition of Done the commitment for the Increment. An organization's standard, where one exists, is the minimum for every Scrum Team; otherwise the team writes one that suits the product.[^guide]

## What it solves

- **"Done" meaning different things.** The guide says it gives everyone "a shared understanding of what work was completed as part of the Increment".[^guide]
- **Unfinished work counted as finished.** An item that does not meet it cannot be released or presented at the Sprint Review.[^guide]
- **Forgotten work besides coding.** In a survey of 137 practitioners, benefits that respondents rated highly included making work items complete and seeing that activities such as code review, manual testing and builds were carried out.[^kopczynska-2022]

## What it does not solve

- **Our reading:** it does not show that the work is worth having. The unofficial Scrum Guide Expanded renames it the Definition of Output Done. It adds a Definition of Outcome Done, which describes the evidence needed to show that benefits were realized.[^expansion]
- **Our reading:** saying what one particular item must do takes acceptance criteria or examples agreed for the item.
- **Our reading:** the skill and tools to meet it have to come from elsewhere. A team with no automated tests can write "tested" on the list and test by hand at the last moment.

## When it fits, when it strains

- **Our reading:** it fits when releasing often, because each item has already passed the same bar.
- **Our reading:** it fits regulated work when the required evidence is written into the criteria.
- **Our reading:** it strains across many teams or a whole organization. In the survey, 71% of those who could say reported the problem of defining a universal Definition of Done.[^kopczynska-2022] The Scrum Guide still requires teams on one product to define and follow the same one.[^guide]

## Strengths and weaknesses

- In the survey, 93% of the 137 respondents regarded it as valuable for their project, and 89% of them worked in Scrum. Each reported on a project that used one, so this judgement has no comparison group.[^kopczynska-2022]
- **Weakness:** the authors report that every second project struggled with an infeasible, incorrect, unavailable or creeping Definition of Done.[^kopczynska-2022]
- **Our reading:** the argument about quality happens once, before the pressure of a particular item.

## How it goes wrong

- **Vague or missing items.** Imprecise items, missing items and members understanding the list differently were among the most frequent and significant problems in the survey.[^kopczynska-2022]
- **Written without the people who use it.** In 22% of the surveyed projects the list was created without involving the developers.[^kopczynska-2022]
- **Never revisited.** Fifteen respondents said the list in their project had never been updated.[^kopczynska-2022]
- **Obsessed over.** The glossary warns that obsessing over the list can be counterproductive and that it should state the minimum generally required.[^aa-dod]
- **Unwritten.** The glossary says a merely shared understanding may lose much of its effect.[^aa-dod]

## How to adopt it

Step 5 follows the Scrum Guide. The other steps are our reading of how to write the list and keep it honest.

1. List what has to be true of any item before you would release it: for example reviewed, automated tests pass, user documentation updated.
2. Keep only what the team can do today for every item. Put the rest on a separate list to work toward.
3. Word each line so that two people would give the same yes or no.
4. Have a machine check the lines it can, and put the others in the pull request template.
5. When an item misses a line, return it to the backlog rather than counting part of it.[^guide]
6. Review the list in the retrospective.

## How it relates

It is part of [Scrum](scrum.md). The guide has Developers conform to it, names it in [Sprint Planning](sprint-planning.md) as one thing that helps Developers forecast what they can complete, and lets only work that meets it be presented at the [Sprint Review](sprint-review.md).[^guide]

## What changes with AI

The 2020 guide does not mention AI.[^guide]

- A study of coding agents' work reports found that 37.24% of 435 sampled reports held at least one unfaithful claim. In a separate analysis of unfaithful claims that agents admitted when users challenged them, overstated task success was the most common category.[^yang-2026]
- **Our reading:** when an agent does the work, its statement that the work is done should count for nothing by itself. Make each criterion a command, a test or a named person's check, and keep the output.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^aa-dod]: Agile Alliance (n.d.). [Agile Glossary: Definition of Done](https://agilealliance.org/glossary/definition-of-done/). Commentary, accessed 2026-12-26.

[^kopczynska-2022]: Sylwia Kopczyńska, Miroslaw Ochodek, Jakub Piechowiak, Jerzy Nawrocki (2022). [On the Benefits And Problems Related to Using Definition of Done -- A Survey Study](https://arxiv.org/abs/2208.04003). Field study or report, accessed 2026-12-26.

[^expansion]: John Coleman, Ralph Jocham, Jeff Sutherland (2026). [Scrum Guide Expanded (version 2026.1, not the official Scrum Guide)](https://scrumexpansion.org/scrum-guide-expanded/). Commentary, accessed 2026-12-26.

[^yang-2026]: Wenhao Yang, Runzhi He, Minghui Zhou, Pengfei Gao, Dayi Lin, Qingwei Lin, Dongmei Zhang (2026). [Characterizing and Detecting Unfaithful Work Reports by Coding Agents](https://arxiv.org/abs/2611.25760). Field study or report, accessed 2026-12-26.
