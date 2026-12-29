---
type: Process
title: Value stream mapping
description: A method that draws every step and wait from a request to its delivery, then draws how the flow should look instead.
x-pb-id: value-stream-mapping
x-pb-kind: practice
x-pb-layer: steering-improving
x-pb-aliases: [VSM, value stream map]
x-pb-origin:
  by: [Mike Rother, John Shook]
  year: 1999
  source: ali-2015
x-pb-relations:
  - to: lean
    type: part-of
    note: The US EPA toolkit calls it a Lean process-mapping method.
  - to: kaizen
    type: used-with
    note: An EPA case study used the maps to pick improvement activities and then ran week-long kaizen events.
  - to: lean-software-development
    type: used-with
    note: A 2015 thesis says Mary and Tom Poppendieck give a brief three-step process for it in software.
x-pb-solves:
  - problem: work-waits-in-queues
    how: It notes the time taken by each step and between steps, so the time a request spends waiting becomes visible.
    evidence: field
    source: poppendieck-2005
  - problem: slow-pipeline
    how: It lays out each step from committed code to production and marks where work piles up.
    evidence: reading
x-pb-does-not-solve:
  - problem: no-regular-improvement
    how: The map changes nothing until the changes are planned and carried out.
    evidence: reading
  - problem: progress-invisible
    how: A map is a snapshot of one period, so it does not follow today's work.
    evidence: reading
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: A repeated flow gives past items to time and a future state to return to.
    evidence: reading
  - when: { team-count: many }
    effect: fits
    why: The map follows work across team boundaries, where waits between steps tend to sit.
    evidence: reading
  - when: { work-type: new-product }
    effect: strains
    why: A first-time effort has no stable sequence of steps to measure.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The DORA guide and the EPA toolkit describe the method without an AI step.
  source: dora
x-pb-sources:
  - key: dora
    title: How to use value stream mapping to improve software delivery
    author: [Andrew Davis, Rob Edwards]
    year: 2024
    url: https://dora.dev/guides/value-stream-management/
    kind: commentary
    accessed: 2026-12-27
  - key: epa
    title: The Lean and Environment Toolkit
    author: [US Environmental Protection Agency]
    year: 2007
    url: https://www.epa.gov/sites/default/files/2013-10/documents/leanenvirotoolkit.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: poppendieck-2005
    title: Breaking The Quality–Speed Compromise
    author: [Mary Poppendieck]
    year: 2005
    url: https://www.leanessays.com/2005/04/breaking-qualityspeed-compromise.html
    kind: primary
    accessed: 2026-12-27
  - key: ali-2015
    title: "Operationalization of Lean Thinking through Value Stream Mapping with Simulation and FLOW (doctoral thesis)"
    author: [Nauman bin Ali]
    year: 2015
    url: https://www.diva-portal.org/smash/get/diva2:833808/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: value-stream-mapping
x-pb-reviewed: 2026-12-27
---
Value stream mapping draws the sequence of activities and information flows that produce a product or deliver a service. It is used to find time that adds no value, picture a less wasteful future and plan the changes.[^epa]

## At a glance

![Value stream mapping: a current state map in which most of the lead time is waiting with cards stacked before each step, and a future state map on the same scale with shorter waits](value-stream-mapping.svg)

Time runs from left to right. Amber stretches are waiting, drawn with the items that queue there, and blue stretches are work. The upper map is how things happen now. The lower map is a drawing of how they should happen and measures nothing. The durations are invented. The evidence read here for its use in software is thin: a study of two products at Ericsson in a research thesis, a teacher's account of her classes, and guidance from DORA.

## Words used here

| Word | What it means here |
|---|---|
| Value stream | The activities and information flows that produce a product or deliver a service.[^epa] |
| Current state | How the work flows now, as drawn on the first map.[^epa] **Our reading:** draw what happens, not what the procedure says. |
| Future state | The less wasteful flow that the team wants, drawn before the changes are planned.[^epa] |
| Lead time | **Our reading:** the whole time from the start of the flow, often a request, to delivery, waiting included. |
| Handoffs | **Our reading:** the points where work passes from one person or team to another. The page also says handovers. |

## Where it comes from

The EPA toolkit says the Lean methods it discusses were pioneered in the Toyota Production System. It lists Mike Rother and John Shook's book Learning to See as further reading.[^epa] A 2015 thesis credits Rother and Shook with guidelines for manufacturing, which map both material and information flow, and H. L. McManus with adapting the method to product development.[^ali-2015] The year 1999 and the two names given as origin follow the thesis's citation of that book, which was not opened for this page. The EPA toolkit cites a 2003 edition.[^epa]

In software, Mary Poppendieck wrote in 2005 that her classes on Lean Software Development begin by drawing value stream maps of the existing process, from a customer request to deployed software.[^poppendieck-2005]

The method has three steps: draw the current state, draw the future state, and make and carry out a work plan.[^epa]

## What it solves

- **Waiting that nobody sees.** Poppendieck reports that in her classes, typically less than 20% of the time from request to deployment is spent working on the request.[^poppendieck-2005]
- **Queues with no number.** For one product studied at Ericsson, the data showed work packages waiting in backlogs almost half of the time.[^ali-2015]
- **Fixing the wrong thing.** The same study found that the problems practitioners named as most important could not explain the long waits in the data.[^ali-2015]
- **Local optimisation.** The map shows how one step fits into the whole, instead of fixing one broken part.[^epa]
- **No shared picture of delivery.** DORA's guide maps each step from committing code to deploying it, including handoffs and wait times.[^dora]

## What it does not solve

- **Carrying the change through.** The EPA toolkit says the method by itself will not produce the desired change; implementation is what gets results.[^epa]
- **Behaviour over time.** The map is a snapshot and cannot show how the process behaves over time, such as iterations, feedback and rework. The thesis adds simulation to make up for this.[^ali-2015]
- **Missing information.** The thesis found the usual software versions weak on information flow and added a second notation for it.[^ali-2015]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A product delivered again and again | fits | **Our reading:** there are past items to time and a future state to return to. |
| Work crosses several teams | fits | **Our reading:** waits tend to sit at the handovers, which a map of the whole flow shows. |
| A one-off effort with no settled steps | strains | **Our reading:** there is no stable flow to measure. |

## Strengths and weaknesses

**Our reading:** the items below come from a study that combined the maps with simulation, so they are not results of mapping alone.

- **Strength:** at a follow-up six months later, the two Ericsson teams had made significant progress on their action items.[^ali-2015]
- **Weakness:** at that follow-up, lead time and its variation had improved only slightly.[^ali-2015]
- **Weakness:** the thesis reports that the workshops took about fifteen hours for each product, not counting data work.[^ali-2015]

These results come from researchers working with one company, on products they were new to.[^ali-2015]

## How it goes wrong

- **The team chases exact numbers.** DORA notes that rough data is usually enough, and that the pursuit of precise metrics can distract from the point.[^dora]
- **There is no target outcome.** DORA advises agreeing on the outcome before mapping, and ignoring friction that does not affect it.[^dora]
- **Too many changes start at once.** DORA advises starting with one improvement, run as an experiment, then repeating.[^dora]
- **Our reading:** a map drawn from how the process should work, not from walking through real items, hides the waits it was meant to find.

## How to adopt it

1. Agree on the outcome you want, with no more than about ten stakeholders.[^dora]
2. Pick one flow, such as a change from commit to production, or recovery from an incident.[^dora]
3. Map the real steps, then add waits and handoffs, using rough figures.[^dora]
4. Draw the future state you want.[^epa]
5. Choose one constraint, change it, measure and repeat.[^dora]
6. Draw a new map once the future state has become the current one.[^epa]

## How it relates

It is a [Lean](lean.md) process-mapping method.[^epa] One EPA case study used value stream mapping to choose improvement activities and then ran three week-long [Kaizen](kaizen.md) events.[^epa] A thesis says Mary and Tom Poppendieck give a brief three-step version for software; see [Lean Software Development](lean-software-development.md).[^ali-2015]

## What changes with AI

The DORA guide of 2024 and the EPA toolkit describe no AI step.[^dora][^epa]

- **Our reading:** faster writing of code by agents would not shorten a wait for review or release. A map drawn after adopting agents would show whether the queue moved.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^dora]: Andrew Davis, Rob Edwards (2024). [How to use value stream mapping to improve software delivery](https://dora.dev/guides/value-stream-management/). Commentary, accessed 2026-12-27.

[^epa]: US Environmental Protection Agency (2007). [The Lean and Environment Toolkit](https://www.epa.gov/sites/default/files/2013-10/documents/leanenvirotoolkit.pdf). Commentary, accessed 2026-12-27.

[^poppendieck-2005]: Mary Poppendieck (2005). [Breaking The Quality–Speed Compromise](https://www.leanessays.com/2005/04/breaking-qualityspeed-compromise.html). Primary source, accessed 2026-12-27.

[^ali-2015]: Nauman bin Ali (2015). [Operationalization of Lean Thinking through Value Stream Mapping with Simulation and FLOW (doctoral thesis)](https://www.diva-portal.org/smash/get/diva2:833808/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.
