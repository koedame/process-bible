# Definition of Done

`definition-of-done` · practice · How a team runs · also called DoD

A team's written statement of the quality an item must reach before it counts as done.

* This page as Markdown: https://process-bible.koeda.me/processes/definition-of-done.md
* Origin: Scrum trainers, 2003
* Starter kit: [Start a Definition of Done](../kits/definition-of-done.md)
* With AI (re-evaluated): A 2026 study of coding agents found overstated task success the most common kind among unfaithful claims they admitted when users challenged them.[^yang-2026]

## Words used here

| Word | What it means here |
|---|---|
| Increment | A concrete step toward the Product Goal that is added to all earlier ones and thoroughly verified.[^guide] **Our reading:** it is the usable result itself, and not the period in which it was made. |
| Product Backlog | What the product still needs, listed in order.[^guide] An item that misses the bar goes back to it.[^guide] |
| Acceptance criteria | **Our reading:** the conditions one particular item must meet. The Definition of Done applies to every item, so the two are checked separately. |
| Released | **Our reading:** put in front of the people who use the product. An item can be done and join the Increment before anyone releases it. |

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

## How to adopt it

Step 5 follows the Scrum Guide. The other steps are our reading of how to write the list and keep it honest.

1. List what has to be true of any item before you would release it: for example reviewed, automated tests pass, user documentation updated.
2. Keep only what the team can do today for every item. Put the rest on a separate list to work toward.
3. Word each line so that two people would give the same yes or no.
4. Have a machine check the lines it can, and put the others in the pull request template.
5. When an item misses a line, return it to the backlog rather than counting part of it.[^guide]
6. Review the list in the retrospective.

## How it goes wrong

- **Vague or missing items.** Imprecise items, missing items and members understanding the list differently were among the most frequent and significant problems in the survey.[^kopczynska-2022]
- **Written without the people who use it.** In 22% of the surveyed projects the list was created without involving the developers.[^kopczynska-2022]
- **Never revisited.** Fifteen respondents said the list in their project had never been updated.[^kopczynska-2022]
- **Obsessed over.** The glossary warns that obsessing over the list can be counterproductive and that it should state the minimum generally required.[^aa-dod]
- **Unwritten.** The glossary says a merely shared understanding may lose much of its effect.[^aa-dod]

## Problems it addresses

* `unfinished-counted-done`: An item that does not meet it cannot be released or presented at the Sprint Review, and returns to the Product Backlog. (the proposer's own material)[^guide]

## Problems it is named as not solving

* `building-unwanted-things`: **Our reading:** It describes the quality of what was built and says nothing about whether anyone needed it.
* `requirements-misread`: **Our reading:** An item can pass every general criterion and still be something other than what was asked for.

## The rows the chooser weighs

* Fits `audit=traceability-required`: **Our reading:** Checks an auditor expects can be written as criteria that every item must meet.
* Fits `release-cadence=continuous`: **Our reading:** Releasing at any time needs an agreed bar that each item has already passed.
* Strains `team-count=several`: **Our reading:** In a survey of 137 practitioners, defining one Definition of Done for everyone, such as across an organization, was a common problem.[^kopczynska-2022]

## Relations

* this part-of [Scrum](scrum.md): The Scrum Guide makes it the commitment for the Increment.
* [Definition of Ready](definition-of-ready.md) derived-from this: The Agile Alliance glossary describes it as an addition to the slightly older Definition of Done.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^aa-dod]: Agile Alliance (n.d.). [Agile Glossary: Definition of Done](https://agilealliance.org/glossary/definition-of-done/). Commentary, accessed 2026-12-26.

[^kopczynska-2022]: Sylwia Kopczyńska, Miroslaw Ochodek, Jakub Piechowiak, Jerzy Nawrocki (2022). [On the Benefits And Problems Related to Using Definition of Done -- A Survey Study](https://arxiv.org/abs/2208.04003). Field study or report, accessed 2026-12-26.

[^expansion]: John Coleman, Ralph Jocham, Jeff Sutherland (2026). [Scrum Guide Expanded (version 2026.1, not the official Scrum Guide)](https://scrumexpansion.org/scrum-guide-expanded/). Commentary, accessed 2026-12-26.

[^yang-2026]: Wenhao Yang, Runzhi He, Minghui Zhou, Pengfei Gao, Dayi Lin, Qingwei Lin, Dongmei Zhang (2026). [Characterizing and Detecting Unfaithful Work Reports by Coding Agents](https://arxiv.org/abs/2611.25760). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
