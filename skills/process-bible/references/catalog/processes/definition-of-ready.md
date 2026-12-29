# Definition of Ready

`definition-of-ready` · practice · How a team runs · also called DoR

A team's explicit criteria that an item must meet before the team accepts it into an iteration.

* This page as Markdown: https://process-bible.koeda.me/processes/definition-of-ready.md
* Origin: Scrum practitioners, 2008
* Starter kit: [Start a Definition of Ready](../kits/definition-of-ready.md)
* With AI (no-change-reported): The glossary entry for the term says nothing about AI agents.

## Words used here

| Word | What it means here |
|---|---|
| User stories | **Our reading:** short descriptions of something a customer needs, with details left to later talk. The glossary writes its criteria for these.[^aa-dor] |
| Iteration | A fixed stretch of work that a story is accepted into.[^aa-dor] **Our reading:** Scrum calls its iteration a Sprint. |
| Ready | Fit to be taken into the next stretch of work. The Scrum Guide deems items ready for selection when the team can finish them within one Sprint.[^guide] |
| Refinement | Breaking items down and defining them further, which is how they usually become ready.[^guide] |

## What it solves

- **Starting on an item with no way to tell when it is complete.** The glossary expects it to prevent that, and the back-and-forth or rework that usually follows.[^aa-dor]
- **No ground for saying no.** It gives the team an explicit agreement that lets it push back on ill-defined features.[^aa-dor]
- **Unclear quality terms between buyer and supplier.** UK government guidance on agile contracts says a contract should state when a user story is ready to enter sprint planning through a Definition of Ready.[^govuk]

## What it does not solve

- **Our reading:** it does not answer the questions. It only shows which items still have them, and someone has to get the answers.
- **Our reading:** whether the finished work is good enough to release is a separate question.
- **Our reading:** some answers appear only after people have used a first version, and this list cannot help there.

## When it fits, when it strains

- **Our reading:** it fits when answers come slowly, from a regulator, a customer or another team, because asking early costs less than stopping midway.
- **Our reading:** it strains for exploratory work. Give it a time limit and a question to answer instead.
- **Our reading:** it strains in a continuous flow of small items, where the person who can answer sits with the team.

## Strengths and weaknesses

- The abstract of a master's thesis about one Scrum team reports that interviews showed it can mitigate some departures from Scrum. The abstract describes no comparison, so it does not show that a team with the definition does better than one without.[^meer-2024]
- The same abstract reports that teams are inclined to use it to improve how they refine requirements, by applying it to a template for them.[^meer-2024]
- **Our reading:** it is cheap to write and easy to drop. The cost comes when people treat it as a contract and stop talking about the item.

## How to adopt it

**Our reading:** build the list from your own stalled items, and keep it small enough to drop.

1. Look at the last few items that stalled and write down what was missing from each.
2. Turn those gaps into three to five questions, such as who needs this, and how we will know it works.
3. Ask them during refinement, a few days before the items could be selected.
4. Let the team decide to start an item that fails a question, and note the risk on it.
5. After a month, remove the questions that never caught anything.

## How it goes wrong

- **Updated only after trouble.** The thesis abstract reports that a definition was usually maintained only when something went wrong during a Sprint.[^meer-2024]
- **Our reading:** it turns into a handover. A Product Owner is sent away to complete a form alone, and the team stops discussing items.
- **Our reading:** nothing qualifies, so the team starts items anyway and the list is ignored.
- **Our reading:** every item must pass every line, although a one-line text fix needs none of the analysis a new feature needs.

## Problems it addresses

* `work-starts-unready`: **Our reading:** It gives the team an explicit agreement for pushing back on an ill-defined item before it enters an iteration.[^aa-dor]

## Problems it is named as not solving

* `requirements-unstatable`: **Our reading:** Some questions can only be answered by building something and showing it, so no checklist settles them in advance.
* `estimates-unreliable`: **Our reading:** An item that passes every criterion can still hold surprises that appear only in the work.

## The rows the chooser weighs

* Fits `customer-access=milestones-only`: **Our reading:** Questions have to be collected and asked early when the person who can answer them is rarely there.
* Strains `requirements=unknown`: **Our reading:** Work meant to find out what is needed cannot meet criteria that assume it is already known.
* Strains `release-cadence=continuous`: **Our reading:** A gate in front of every item adds waiting where small items could be clarified while they are built.

## Relations

* this derived-from [Definition of Done](definition-of-done.md): The Agile Alliance glossary describes it as an addition to the slightly older Definition of Done.
* this used-with [Scrum](scrum.md): Some Scrum teams add it; the Scrum Guide does not define it.
* this used-with [Product Backlog Refinement](product-backlog-refinement.md): The Scrum Guide says items usually become ready for selection through refinement.
* this used-with [Sprint Planning](sprint-planning.md): The criteria are applied to items before they are selected for the Sprint.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^aa-dor]: Agile Alliance (n.d.). [Agile Glossary: Definition of Ready](https://agilealliance.org/glossary/definition-of-ready/). Commentary, accessed 2026-12-26.

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^meer-2024]: Mark van der Meer (2024). [Definition of ready in practice (master's thesis, Utrecht University)](https://studenttheses.uu.nl/handle/20.500.12932/46489). Field study or report, accessed 2026-12-26.

[^govuk]: UK Government (2023). [Contracting for Agile guidance note](https://www.gov.uk/government/publications/the-digital-data-and-technology-playbook/contracting-for-agile-guidance-note-html). Commentary, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
