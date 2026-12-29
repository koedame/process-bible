# Scrumban

`scrumban` · framework · How a team runs

A way of moving a Scrum team toward continuous delivery by adding pull and limits on work in progress, one change at a time.

* This page as Markdown: https://process-bible.koeda.me/processes/scrumban.md
* Origin: Corey Ladas, 2008
* Starter kit: [Start Scrumban](../kits/scrumban.md)
* With AI (no-change-reported): The 2021 remarks by Ladas on Scrumban do not discuss coding agents.[^remarks]

## What people mean by it

Two authors describe what the name covers in different ways. Ladas, who coined the method on this page, says Scrumban is not an approach to "doing Kanban".[^remarks] Anderson, who originated the Kanban Method, uses the name for applying Kanban to teams already using Scrum.[^posit]

| What "we do Scrumban" can mean | How to tell | What to expect |
|---|---|---|
| Changing Scrum one practice at a time toward continuous delivery | The team can say which practice it changed last and what it saw | Ladas's loop, which ends in Lean production once delivery is reliably continuous[^remarks] |
| Adding the Kanban Method to Scrum teams | The reason given is stalled improvement, or two-week Sprints that now cause stress | Anderson's two common cases for it[^posit] |

**Our reading:** ask which rule about starting or finishing work changed most recently, and why. A team that can name none may have only renamed its board.

## Words used here

| Word | What it means here |
|---|---|
| Pull | Taking the next item when there is room, in place of loading a whole batch at planning.[^essay] |
| Limit | The most items allowed in progress, first for each person and then for the team.[^essay] |
| Ready queue | A short line of items waiting to be pulled.[^essay] |
| Cycle time | **Our reading:** the time from starting work on an item to finishing it. Ask where a team starts the clock, because usage differs. |
| Expedite | A class of service for urgent work that could exceed the normal limit, one item at a time, at Posit Science.[^posit] |

## What it solves

- **Too much started at once.** A task board alone lets work pile up, so the essay adds limits on items in progress.[^essay]
- **Planning effort that buys little.** With a fixed backlog size, only the average size of items needs estimating.[^essay]
- **Urgent work that breaks Sprints.** At Posit Science, a software maker, urgent work disrupted three-week sprints. After moving to on-demand flow with classes of service, an expedite item could exceed the normal limit, one at a time.[^posit]
- **Change with no rhythm.** The plan-do-study-act loop changes one practice at a time and stabilizes the process before the next change.[^remarks]

## What it does not solve

- **One way of working across teams.** Ladas says there is no canonical reference implementation.[^remarks]
- **Our reading:** it does not improve the code by itself. Ladas has someone other than the designer verify designs,[^remarks] but testing and integration practices have to come from elsewhere.
- **Our reading:** judging which work is worth doing is left open. The essay asks planning to supply the best thing to work on next,[^essay] and a faster flow can still deliver an unwanted feature sooner.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Aiming at continuous delivery | fits | Ladas describes Scrumban as a deployment strategy for it.[^remarks] |
| Priorities shift often | fits | The essay lets events, not only a timer, trigger planning.[^essay] |
| Support and maintenance work | fits | **Our reading:** requests arrive at any time and can be pulled when there is room. |
| Audits of the process | strains | **Our reading:** a way of working that keeps changing must record which rules applied when. |

## Strengths and weaknesses

- **Our reading:** a team that already works in Scrum starts from what it knows. Ladas gives his own reasons for starting there: Scrum is simple and popular, and, done as well as it can be, has a multi-disciplinary team.[^remarks]
- **Our reading:** a team that stops at the first step keeps most of a process that Ladas himself calls not a good one.[^remarks]

A thesis summarizes a paper on a move from Scrum to Scrumban at a Swedish company's office in Hanoi, where the researchers took part in the change. According to the summary, the positive results came not so much from Kanban principles as from a forum for continuous process review and improvement. The forum needed trained, coached and committed stakeholders.[^nikitina-2014]

## How to adopt it

Steps 2, 3 and 5 follow Ladas's essay.[^essay] **Our reading:** steps 1, 4 and 6 are how we would carry them out.

1. Keep your Sprints, and show each item on a board with its state.
2. Set a small limit on items per person, then one for the whole team.[^essay]
3. Add a short ready queue, and let people pull from it.[^essay]
4. Watch cycle time, and change one rule at a time.
5. Once flow is steady, let planning and release happen on separate schedules.[^essay]
6. Drop the Sprint only when something else bounds the work and triggers planning.

## How it goes wrong

- **Only the people are limited.** At Posit Science, a limit of three items per person still let work pile up in the workflow. Anderson says that stage was not yet a Kanban system, and counts such partial systems as stepping stones.[^posit]
- **The change is not prepared.** The thesis's summary of the Hanoi study lists readiness, training, coaching and stakeholder participation among its lessons.[^nikitina-2014]
- **People resist giving up Scrum.** At Posit Science, the team first rejected the proposed move to Kanban.[^posit]
- **Our reading:** Sprints are dropped before any limit works, and nothing is left to bound the work.

**Our reading:** a better flow does not by itself save a business. Anderson reports that Posit Science later retrenched after failing to raise its cash flow fast enough, then survived on a smaller cost base and recovered some years later.[^posit]

## Problems it addresses

* `too-much-wip`: Limits on items in progress, first per person and then per team, stop new work from piling up. (the proposer's own material)[^essay]
* `work-waits-in-queues`: The essay expects attention to move from burndown to cycle time and lead time as production becomes level. (the proposer's own material)[^essay]
* `unplanned-work-interrupts`: At one company an expedite class with a limit of one gave urgent work its own lane. (a study or report)[^posit]
* `no-regular-improvement`: One practice is changed at a time in a plan-do-study-act loop. (the proposer's own material)[^remarks]

## Problems it is named as not solving

* `process-inconsistent`: Its author says there is no canonical reference implementation. (the proposer's own material)[^remarks]
* `code-health-declines`: **Our reading:** It changes how work is scheduled and pulled, and prescribes no testing or integration practice.
* `building-unwanted-things`: **Our reading:** It gives timing rules for choosing the next item and no method for judging whether that item is worth building.

## The rows the chooser weighs

* Fits `release-cadence=continuous`: Its author describes it as a deployment strategy for continuous delivery. (the proposer's own material)[^remarks]
* Fits `requirements=evolving`: Its later steps let the backlog be refilled as circumstances change, not only on a timer. (the proposer's own material)[^essay]
* Fits `work-type=maintenance-operations`: **Our reading:** Requests that arrive at any time can be pulled when capacity opens.
* Strains `audit=traceability-required`: **Our reading:** A process that keeps changing has to keep showing what was done under which rules.

## Relations

* this derived-from [Scrum](scrum.md): Ladas takes Scrum as the starting point and changes it step by step.
* this confused-with [Kanban Method](kanban-method.md): Anderson uses the name for applying Kanban to Scrum teams, while Ladas says Scrumban is not an approach to doing Kanban.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^essay]: Corey Ladas (2008). [Scrumban (excerpt from the 2008 book, reprinted by Agile Alliance)](https://agilealliance.org/scrumban/). Primary source, accessed 2026-12-26.

[^remarks]: Corey Ladas (2021). [Remarks on the Original Scrumban Essay](https://agilealliance.org/remarks-on-the-original-scrumban-essay/). Primary source, accessed 2026-12-26.

[^posit]: David J. Anderson (2021). [The Posit Science Story: An Experience Report](https://kanban.university/wp-content/uploads/2022/01/Posit-Science_Layout_A4.pdf). Field study or report, accessed 2026-12-26.

[^nikitina-2014]: Natalja Nikitina (2014). [Doctoral dissertation including "From Scrum to Scrumban: A Case Study of a Process Transition"](https://kth.diva-portal.org/smash/get/diva2:696087/FULLTEXT02.pdf). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
