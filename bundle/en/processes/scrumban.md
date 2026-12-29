---
type: Process
title: Scrumban
description: A way of moving a Scrum team toward continuous delivery by adding pull and limits on work in progress, one change at a time.
x-pb-id: scrumban
x-pb-kind: framework
x-pb-layer: team-cadence
x-pb-origin:
  by: [Corey Ladas]
  year: 2008
  source: essay
x-pb-relations:
  - to: scrum
    type: derived-from
    note: Ladas takes Scrum as the starting point and changes it step by step.
  - to: kanban-method
    type: confused-with
    note: Anderson uses the name for applying Kanban to Scrum teams, while Ladas says Scrumban is not an approach to doing Kanban.
x-pb-solves:
  - problem: too-much-wip
    how: Limits on items in progress, first per person and then per team, stop new work from piling up.
    evidence: origin
    source: essay
  - problem: work-waits-in-queues
    how: The essay expects attention to move from burndown to cycle time and lead time as production becomes level.
    evidence: origin
    source: essay
  - problem: unplanned-work-interrupts
    how: At one company an expedite class with a limit of one gave urgent work its own lane.
    evidence: field
    source: posit
  - problem: no-regular-improvement
    how: One practice is changed at a time in a plan-do-study-act loop.
    evidence: origin
    source: remarks
x-pb-does-not-solve:
  - problem: process-inconsistent
    how: Its author says there is no canonical reference implementation.
    evidence: origin
    source: remarks
  - problem: code-health-declines
    how: It changes how work is scheduled and pulled, and prescribes no testing or integration practice.
    evidence: reading
  - problem: building-unwanted-things
    how: It gives timing rules for choosing the next item and no method for judging whether that item is worth building.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: Its author describes it as a deployment strategy for continuous delivery.
    evidence: origin
    source: remarks
  - when: { requirements: evolving }
    effect: fits
    why: Its later steps let the backlog be refilled as circumstances change, not only on a timer.
    evidence: origin
    source: essay
  - when: { work-type: maintenance-operations }
    effect: fits
    why: Requests that arrive at any time can be pulled when capacity opens.
    evidence: reading
  - when: { audit: traceability-required }
    effect: strains
    why: A process that keeps changing has to keep showing what was done under which rules.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The 2021 remarks by Ladas on Scrumban do not discuss coding agents.
  source: remarks
x-pb-sources:
  - key: essay
    title: Scrumban (excerpt from the 2008 book, reprinted by Agile Alliance)
    author: [Corey Ladas]
    year: 2008
    url: https://agilealliance.org/scrumban/
    kind: primary
    accessed: 2026-12-26
  - key: remarks
    title: Remarks on the Original Scrumban Essay
    author: [Corey Ladas]
    year: 2021
    url: https://agilealliance.org/remarks-on-the-original-scrumban-essay/
    kind: primary
    accessed: 2026-12-26
  - key: posit
    title: "The Posit Science Story: An Experience Report"
    author: [David J. Anderson]
    year: 2021
    url: https://kanban.university/wp-content/uploads/2022/01/Posit-Science_Layout_A4.pdf
    kind: field
    accessed: 2026-12-26
  - key: nikitina-2014
    title: 'Doctoral dissertation including "From Scrum to Scrumban: A Case Study of a Process Transition"'
    author: [Natalja Nikitina]
    year: 2014
    url: https://kth.diva-portal.org/smash/get/diva2:696087/FULLTEXT02.pdf
    kind: field
    accessed: 2026-12-26
x-pb-kit: scrumban
x-pb-reviewed: 2026-12-26
---
Scrumban starts from a team that works in Scrum and changes its way of working step by step, toward work that is pulled when there is room. Its author, Corey Ladas, calls it neither a set of practices nor a prescribed process.[^remarks]

## At a glance

![Scrumban on a time axis in three stages: work in progress is high and uneven under plain Scrum, stays under a team limit while Sprints remain, then keeps to the limit with no Sprints while planning and releases happen at their own times](scrumban.svg)

Time runs from left to right over the life of one team. The first stage is Scrum, where planning loads a batch that drains over each Sprint. In the second, a limit caps the items in progress while the Sprints stay. In the third, the Sprints are gone: planning happens when the queue runs low, and releases follow their own rhythm. The picture follows the order of steps in Ladas's essay.[^essay] Public accounts of its use that were read for this page are few: one company's story and one thesis.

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

## Where it comes from

Ladas says that in spring 2004 he proposed to his team Scrum roles with a scaled-down form of the scheduling of Microsoft's Feature Crews, and calls this the original Scrumban. He generalized it in 2005 and helped roll out a second Scrumban project in 2007.[^remarks] His essay, reprinted from his book, shows how a Scrum team can add pull features bit by bit. The reprint dates the book to 2008, and the 2021 remarks call it the 2009 book.[^essay][^remarks]

The essay's steps begin with a limit on each person's items, then a limit for the team and a small ready queue. Later come a fixed-size backlog, separate timing for planning and release, and planning triggered when the backlog falls below a set level.[^essay]

In the 2021 remarks, Ladas frames it as a plan-do-study-act loop. Start with a standard Scrum team, change one practice, stabilize, and repeat indefinitely. Once delivery is reliably continuous, he says, the team has left Scrumban and is practicing Lean production.[^remarks]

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

## How it goes wrong

- **Only the people are limited.** At Posit Science, a limit of three items per person still let work pile up in the workflow. Anderson says that stage was not yet a Kanban system, and counts such partial systems as stepping stones.[^posit]
- **The change is not prepared.** The thesis's summary of the Hanoi study lists readiness, training, coaching and stakeholder participation among its lessons.[^nikitina-2014]
- **People resist giving up Scrum.** At Posit Science, the team first rejected the proposed move to Kanban.[^posit]
- **Our reading:** Sprints are dropped before any limit works, and nothing is left to bound the work.

**Our reading:** a better flow does not by itself save a business. Anderson reports that Posit Science later retrenched after failing to raise its cash flow fast enough, then survived on a smaller cost base and recovered some years later.[^posit]

## How to adopt it

Steps 2, 3 and 5 follow Ladas's essay.[^essay] **Our reading:** steps 1, 4 and 6 are how we would carry them out.

1. Keep your Sprints, and show each item on a board with its state.
2. Set a small limit on items per person, then one for the whole team.[^essay]
3. Add a short ready queue, and let people pull from it.[^essay]
4. Watch cycle time, and change one rule at a time.
5. Once flow is steady, let planning and release happen on separate schedules.[^essay]
6. Drop the Sprint only when something else bounds the work and triggers planning.

## How it relates

Scrumban starts as [Scrum](scrum.md) and borrows limits and pull from kanban systems.[^essay][^remarks] **Our reading:** those systems are the ground the [Kanban Method](kanban-method.md) also builds on.

## What changes with AI

- The two texts by Ladas were written in 2008 and 2021, and neither discusses coding agents.[^essay][^remarks]
- **Our reading:** when agents finish code quickly, review and acceptance are the likely queues. A limit on those states is the Scrumban move to try.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^essay]: Corey Ladas (2008). [Scrumban (excerpt from the 2008 book, reprinted by Agile Alliance)](https://agilealliance.org/scrumban/). Primary source, accessed 2026-12-26.

[^remarks]: Corey Ladas (2021). [Remarks on the Original Scrumban Essay](https://agilealliance.org/remarks-on-the-original-scrumban-essay/). Primary source, accessed 2026-12-26.

[^posit]: David J. Anderson (2021). [The Posit Science Story: An Experience Report](https://kanban.university/wp-content/uploads/2022/01/Posit-Science_Layout_A4.pdf). Field study or report, accessed 2026-12-26.

[^nikitina-2014]: Natalja Nikitina (2014). [Doctoral dissertation including "From Scrum to Scrumban: A Case Study of a Process Transition"](https://kth.diva-portal.org/smash/get/diva2:696087/FULLTEXT02.pdf). Field study or report, accessed 2026-12-26.
