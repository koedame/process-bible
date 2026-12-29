---
type: Process
title: Critical Chain Project Management
description: A way to schedule projects that puts safety time into shared buffers and counts the limits of people and equipment.
x-pb-id: critical-chain-project-management
x-pb-kind: framework
x-pb-layer: steering-improving
x-pb-aliases: [CCPM, Critical Chain]
x-pb-origin:
  by: [Eliyahu M. Goldratt]
  year: 1997
  source: martins
x-pb-relations:
  - to: theory-of-constraints
    type: derived-from
    note: The method was proposed on the foundations of the Theory of Constraints.
  - to: critical-path-method
    type: alternative-to
    note: The chain also counts resource limits, which the usual critical path adds only afterwards.
x-pb-solves:
  - problem: dates-slip
    how: Safety time leaves the individual tasks and becomes a buffer that protects the end date.
    evidence: reading
  - problem: cross-team-dependencies
    how: The chain includes waits for a shared person or machine as well as the order of tasks.
    evidence: reading
x-pb-does-not-solve:
  - problem: estimates-unreliable
    how: A review concludes that the method has valuable ideas but is not a complete answer, and warns against dropping conventional techniques.
    evidence: reading
    source: raz
x-pb-fit:
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: A known set of tasks with one end date gives the buffers something to protect.
    evidence: reading
  - when: { requirements: evolving }
    effect: strains
    why: The chain and the buffers are computed from a task network that changing requirements keep redrawing.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2025 review lists studies that use machine learning to size or predict buffers, mostly in models and simulations.
  source: martins
x-pb-sources:
  - key: publisher
    title: Critical Chain (publisher's page for Goldratt's book)
    author: North River Press
    year: n.d.
    url: https://northriverpress.com/critical-chain-eliyahu-m-goldratt/
    kind: primary
    accessed: 2026-12-27
  - key: martins
    title: "Systematic Review on the Use of CCPM in Project Management: Empirical Applications and Trends"
    author: [Adriano de Oliveira Martins, Vanderlei Giovani Benetti, Fernando Elemar Vicente dos Anjos, Débora Oliveira da Silva, Charles Jefferson Rodrigues Alves]
    year: 2025
    url: https://www.mdpi.com/2076-3417/15/15/8147
    kind: field
    accessed: 2026-12-27
  - key: raz
    title: "A Critical Look at Critical Chain Project Management (abstract)"
    author: [Tzvi Raz, Robert Barnes, Dov Dvir]
    year: 2003
    url: https://api.crossref.org/works/10.1177/875697280303400404
    kind: field
    accessed: 2026-12-27
  - key: alcaraz
    title: "Lean Project Management: Assessment of project risk management processes (master's thesis, KTH)"
    author: Neus Alcaraz Boscà
    year: 2012
    url: https://www.diva-portal.org/smash/get/diva2:534029/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: critical-chain-project-management
x-pb-reviewed: 2026-12-27
---
Critical Chain Project Management (CCPM) schedules a project around the longest chain of tasks once resource limits are counted.[^alcaraz] It cuts the safety time hidden inside task estimates and collects some of it into buffers.[^alcaraz]

## At a glance

![A time axis comparing tasks that each carry their own safety time with shortened tasks on the critical chain followed by a project buffer, and a side chain that joins it through a feeding buffer](critical-chain-project-management.svg)

The figure is schematic. In the upper row, each task carries its own safety time. In the lower rows, tasks are shorter, one project buffer follows the critical chain, and a feeding buffer sits where a side chain joins it.[^alcaraz] The lengths are invented.

## Words used here

| Word | What it means here |
|---|---|
| Resource | **Our reading:** a person or a machine that a task needs, and that cannot serve two tasks at once on the chain. |
| Safety time | The margin added to a task estimate so that the person can be fairly sure to finish within it.[^alcaraz] |
| Project buffer | Time placed at the end of the critical chain to protect the due date.[^alcaraz] |
| Feeding buffer | Time placed at the end of a non-critical chain, so that its delays do not hold up the critical chain.[^alcaraz] |
| Resource buffer | An advance warning to a critical resource that a critical task will need it soon.[^alcaraz] **Our reading:** despite the name, it is not slack for doing the work. |
| Even-odds estimates | **Our reading:** estimates that a task has about an equal chance of beating or missing. A missed one is expected about half the time. |

## Where it comes from

Eliyahu M. Goldratt proposed the method in 1997, building on the [Theory of Constraints](theory-of-constraints.md).[^martins] The publisher lists his book *Critical Chain* under business novels.[^publisher] Its page says the book teaches companies how to cut project development times drastically, which is the publisher's claim.[^publisher]

## What it solves

- **Safety that is used up anyway.** A master's thesis explains that time added to each task is lost when work starts late, or is not handed on when it ends early.[^alcaraz]
- **A date with no visible margin.** The difference between cautious and even-odds estimates becomes a project buffer at the end of the critical chain.[^alcaraz]
- **Side work that delays the main line.** A feeding buffer sits at the end of each non-critical chain.[^alcaraz]
- **Waiting for a shared person.** The chain follows both task order and resource limits.[^alcaraz]

## What it does not solve

- **Everything about scheduling.** A 2003 review of the method's ideas concludes that it is not a complete solution. It says organizations should be very careful about dropping conventional techniques.[^raz]
- **Our reading:** it does not decide which work matters, and it does not repair a task list that is wrong.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Fixed scope with one end date | fits | **Our reading:** the buffers have something definite to protect. |
| Several projects share the same people | fits | A 2025 review of multi-project use reports one company delivering in a total time 17.1% less than planned.[^martins] |
| Requirements keep changing | strains | **Our reading:** the chain must be rebuilt each time. |
| People are pulled into parallel tasks | strains | The method expects a resource on the critical chain to do one task at a time.[^alcaraz] |

## Strengths and weaknesses

A 2025 review of CCPM in multi-project environments examined 62 studies from 2014 to 2025.[^martins] It found most to be modeling or simulation, and a significant lack of empirical work.[^martins] It reports a Spanish manufacturer where task durations fell by up to 20 percent, with peaks of 50 percent, without more staff.[^martins] About 45 percent of the studies do not name an application context.[^martins]

- **Our reading:** buffer consumption gives one early signal for the whole project.
- **Our reading:** shorter estimates only work if people trust that missing one is normal.

## How it goes wrong

- **Our reading:** estimates are cut but not trusted when people add the safety back once a half-odds estimate is treated as a promise.
- **Our reading:** a buffer that nobody watches is only a later deadline.
- **Task switching.** The method assumes one task at a time on the critical chain.[^alcaraz] **Our reading:** an organization that keeps interrupting it loses the gain.
- **Sizing by rule of thumb.** A thesis cites a 1999 rule that sizes the project buffer at half the chain's duration.[^alcaraz] **Our reading:** treat the number as a starting point.

## How to adopt it

1. List the tasks, their order and who must do them.[^alcaraz]
2. Find the critical chain with resource limits included.[^alcaraz]
3. Shorten estimates to even odds, and place the project buffer and feeding buffers.[^alcaraz]
4. Warn each critical resource shortly before its task with a resource buffer.[^alcaraz]
5. Watch how much of the project buffer and each feeding buffer is used, and act when the use is out of proportion, for example by thirds of the buffer.[^alcaraz]

## How it relates

It is derived from the [Theory of Constraints](theory-of-constraints.md) and competes with the [Critical Path Method](critical-path-method.md), which finds the longest path before looking at resources.[^alcaraz]

## What changes with AI

- A 2025 review lists studies that predict or size buffers with support vector regression and other methods, mostly tested in simulation.[^martins]
- **Our reading:** a model can suggest estimates, but it cannot take away the need for people to report honestly on progress.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^publisher]: North River Press (n.d.). [Critical Chain (publisher's page for Goldratt's book)](https://northriverpress.com/critical-chain-eliyahu-m-goldratt/). Primary source, accessed 2026-12-27.

[^martins]: Adriano de Oliveira Martins, Vanderlei Giovani Benetti, Fernando Elemar Vicente dos Anjos, Débora Oliveira da Silva, Charles Jefferson Rodrigues Alves (2025). [Systematic Review on the Use of CCPM in Project Management: Empirical Applications and Trends](https://www.mdpi.com/2076-3417/15/15/8147). Field study or report, accessed 2026-12-27.

[^raz]: Tzvi Raz, Robert Barnes, Dov Dvir (2003). [A Critical Look at Critical Chain Project Management (abstract)](https://api.crossref.org/works/10.1177/875697280303400404). Field study or report, accessed 2026-12-27.

[^alcaraz]: Neus Alcaraz Boscà (2012). [Lean Project Management: Assessment of project risk management processes (master's thesis, KTH)](https://www.diva-portal.org/smash/get/diva2:534029/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.
