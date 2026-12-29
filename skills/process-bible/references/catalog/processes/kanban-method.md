# Kanban Method

`kanban-method` · framework · How a team runs · also called Kanban

A method for managing knowledge work by making it visible and limiting how much is in progress at once.

* This page as Markdown: https://process-bible.koeda.me/processes/kanban-method.md
* Origin: David J. Anderson, 2010
* Starter kit: [Start the Kanban Method](../kits/kanban-method.md)
* With AI (no-change-reported): The web edition of the official guide, version 2.1, does not mention AI agents.[^guide]

## What people mean by it

The method takes its name from the kanban system, one popular form of a pull system with limited work in progress.[^anderson-principles] Practice can stop short of the method. A superficial implementation was the only pitfall that all five experts in one interview study reported.[^anttila-2014]

| What "we do Kanban" can mean | How to tell | What to expect |
|---|---|---|
| A board with cards | Cards move across columns, and nothing stops a new one from starting | The work is visible. The guide treats a board as the most common way to visualize a kanban system, which also holds policies, metrics and regular meetings.[^guide] |
| Visible work with limits | The board has limits, and the written rules rarely change | One expert described teams that visualize and limit work but value explicit policies and improving together less[^anttila-2014] |
| The Kanban Method | Limits, explicit policies and measures, and changes made in small steps | What this page describes[^guide] |

**Our reading:** ask what happened the last time a column reached its limit.

## Words used here

| Word | What it means here |
|---|---|
| Work in progress | How many work items are in the system at one time.[^guide] |
| Commitment point | Where the team decides that it will deliver a work item.[^guide] Work before it is an option.[^guide] |
| Lead time | How long one work item takes from the commitment point to completion.[^guide] **Our reading:** others may count from the day of the request, so say which start you use. |
| Pull | Starting new work only when there is capacity for it.[^guide] |

## What it solves

- **Too much in progress.** A limit sets the most items allowed at one time, so new work is drawn in only when there is room.[^guide]
- **Work that waits.** Lead time is measured from the point of commitment to completion, and limiting the work that enters reduces delay and context switching.[^guide]
- **Hidden work.** Putting the work and its flow on a board gives everyone involved the same picture.[^guide]

A doctoral study of software projects reports that the method helped prevent waste such as partly done work and task switching, and that seeing progress motivated team members.[^ikonen-2011]

**Our reading:** the study's Kanban projects were few and ran in a university software lab with Master's-level student teams, so the size of the effect elsewhere is unknown.

A study of one distributed software team reports that the board, explicit policies and some other elements, when used properly, can help ease some problems of communication and collaboration.[^tanner-2017]

## What it does not solve

- **The process itself.** The method is added to a workflow that already exists and prescribes no roles or steps of its own.[^guide]
- **Everything a software project needs.** The doctoral study concludes that the board helps find problems early, and that other practices are needed to solve them.[^ikonen-2011]
- **Our reading:** a team that does not know what to build, or cannot change its code safely, needs another practice for that. The board only shows the work waiting.

## When it fits, when it strains

- **Fits** when priorities move: work that has not been committed is an option, and options can be reordered or discarded.[^guide]
- **Our reading:** it fits support and maintenance work, where requests arrive one at a time and there is no batch to plan.
- **Strains** without agreement to change in small steps. Anderson writes that without it there will not be the right environment or management support.[^anderson-principles]
- **Our reading:** it strains when every requirement must be traced, because the method asks for no records of that kind.
- **Our reading:** it strains under a fixed scope and date, because the method defines no baseline of scope.

## Strengths and weaknesses

- **Strength:** nobody has to change role or job title to begin, which Anderson gives as a way to remove early fears.[^anderson-principles]
- **Strength:** it applies from one team's board to sets of related boards for a whole department.[^guide]
- **Weakness:** the doctoral study notes that with a simple board alone, the whole of a large, complex system project may still be hard to see.[^ikonen-2011]
- **Our reading:** because the method prescribes no process or roles, a team can draw a board and change nothing else.

## How to adopt it

Steps 4 and 6 are our reading. The others draw on the official guide.

1. Draw the workflow as it is today, before changing anything, with a clear commitment point and delivery point.[^guide]
2. Put every item of work on the board.[^guide]
3. Agree on a limit for each column or for the whole board, and on what to do when it is reached.[^guide]
4. Write the rules for moving an item next to the board.
5. Record lead time, delivery rate and work in progress, and look at them together at a regular meeting.[^guide]
6. Change one rule at a time as an experiment, and keep it only if the measures improve.

For a whole service, the guide describes STATIK: six steps for designing the system, applied repeatedly, typically taking between four hours and four days.[^guide]

## How it goes wrong

- **Limits set too high.** In the doctoral study, large limits led to task switching and partly done work.[^ikonen-2011]
- **No change of mindset.** The interview study concluded that the method fails when an organization cannot change its mindset to support it.[^anttila-2014]
- **Everyone fully busy.** With no slack left, flow becomes very poor.[^guide]
- **Our reading:** the interview study is a master's thesis with five experts, four from one company. It cannot say how common this is.

## Problems it addresses

* `too-much-wip`: A limit on work in progress stops new items from starting until there is room. (the proposer's own material)[^guide]
* `work-waits-in-queues`: Work and its flow are made visible, lead time is measured, and limits reduce delay. (the proposer's own material)[^guide]

## Problems it is named as not solving

* `process-inconsistent`: **Our reading:** It starts from whatever each team does today and prescribes no process of its own.

## The rows the chooser weighs

* Fits `requirements=evolving`: An item that is not yet committed can be reordered or dropped. (the proposer's own material)[^guide]
* Fits `work-type=maintenance-operations`: **Our reading:** Requests arrive one at a time and can be pulled when there is room.
* Strains `audit=traceability-required`: **Our reading:** The method asks for no tracing records, so tracing has to come from the process underneath.
* Strains `work-type=fixed-scope-contract`: **Our reading:** Flow measures help forecast, but the method defines no baseline of scope.

## Relations

* this derived-from [Lean](lean.md): The official guide places the roots of the method in Lean manufacturing.
* this used-with [Scrum](scrum.md): Kanban is added to a way of working already in place, and Scrum can be that way of working.
* [Dual-track agile](dual-track-agile.md) used-with this: Cagan wrote in 2012 that many teams were finding that Kanban tends to fit continuous discovery and delivery better than Scrum.
* [Lean Software Development](lean-software-development.md) used-with this: The 2015 essay says Kanban gave teams a way to increase flow efficiency.
* [#NoEstimates](noestimates.md) used-with this: Counting finished items over time needs work that flows and is visibly finished.
* [Scrumban](scrumban.md) confused-with this: Anderson uses the name for applying Kanban to Scrum teams, while Ladas says Scrumban is not an approach to doing Kanban.
* [Spotify Model](spotify-model.md) used-with this: Each squad chose its own way of working, and some used Kanban or a mix.
* [Theory of Constraints (Five Focusing Steps)](theory-of-constraints.md) alternative-to this: The Kanban Method also limits work in progress, with a different starting point.

## Comparisons, combinations and tools

* Comparison: [Scrum and the Kanban Method](../compare/scrum-vs-kanban-method.md)
* Combination: [Scrum with the Kanban Method](../combine/scrum-with-kanban-method.md)

## Sources

[^guide]: Kanban University (2026). [The Official Guide to the Kanban Method (web edition, version 2.1)](https://kanban.university/kanban-guide/). Primary source, accessed 2026-12-26.

[^anderson-principles]: David J. Anderson (2021). [Revisiting the Principles and General Practices of the Kanban Method](https://djaa.com/revisiting-the-principles-and-general-practices-of-the-kanban-method/). Primary source, accessed 2026-12-26.

[^ikonen-2011]: Marko Ikonen (2011). [Lean Thinking in Software Development: Impacts of Kanban on Projects (doctoral thesis, University of Helsinki)](https://helda.helsinki.fi/server/api/core/bitstreams/b7173711-3c53-4044-bf2a-8dba58f719b5/content). Field study or report, accessed 2026-12-26.

[^tanner-2017]: Maureen Tanner, Marcelo Dauane (2017). [The use of Kanban to alleviate collaboration and communication challenges of global software development](https://iisit.org/Vol14/IISITv14p177-197Tanner3404.pdf). Field study or report, accessed 2026-12-26.

[^anttila-2014]: Satu Anttila (2014). [The Hidden Pitfalls of Kanban in Software Development (master's thesis, Aalto University)](https://aaltodoc.aalto.fi/bitstreams/801d025d-b0f6-4c85-b49d-bd1d76772f61/download). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
