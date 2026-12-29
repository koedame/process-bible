---
type: Process
title: Critical Path Method
description: A network technique that finds the longest chain of dependent tasks, which sets the earliest end date of a project.
x-pb-id: critical-path-method
x-pb-kind: tool-method
x-pb-layer: steering-improving
x-pb-aliases: [CPM, critical path analysis]
x-pb-origin:
  by: [James E. Kelley, Morgan R. Walker]
  year: 1957
  source: nasa-readings
x-pb-relations:
  - to: pert
    type: alternative-to
    note: Both model a project as a network; PERT uses probabilistic durations and CPM usually does not.
x-pb-solves:
  - problem: dates-slip
    how: The model holds the order, duration and cost of each part of the work and is used to study the effects of delays.
    evidence: origin
    source: kelley
  - problem: cross-team-dependencies
    how: The order of activities is written down and used to answer questions about delays and communication difficulties.
    evidence: origin
    source: kelley
x-pb-does-not-solve:
  - problem: estimates-unreliable
    how: Durations are inputs. A path computed from poor durations and missing links is wrong.
    evidence: field
    source: nasa-smh
x-pb-fit:
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: A defined set of tasks with known order can be modeled once and updated.
    evidence: reading
  - when: { requirements: unknown }
    effect: strains
    why: The network cannot be drawn for work that has not been identified.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page report no change to the calculation because of AI.
  source: nasa-smh
x-pb-sources:
  - key: kelley
    title: "Critical-Path Planning and Scheduling: Mathematical Basis (abstract)"
    author: James E. Kelley
    year: 1961
    url: https://api.crossref.org/works/10.1287/opre.9.3.296
    kind: primary
    accessed: 2026-12-27
  - key: kelley-walker
    title: "Critical-path planning and scheduling (bibliographic record)"
    author: [James E. Kelley, Morgan R. Walker]
    year: 1959
    url: https://api.crossref.org/works/10.1145/1460299.1460318
    kind: primary
    accessed: 2026-12-27
  - key: nasa-readings
    title: "Readings in Program Control (scheduling chapter)"
    author: Defense Systems Management College (reprinted by NASA)
    year: n.d.
    url: https://ntrs.nasa.gov/api/citations/19950014331/downloads/19950014331.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: nasa-smh
    title: NASA Schedule Management Handbook (NASA/SP-2010-3403)
    author: NASA
    year: 2011
    url: https://ntrs.nasa.gov/api/citations/20110012668/downloads/20110012668.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: critical-path-method
x-pb-reviewed: 2026-12-27
---
The Critical Path Method (CPM) models a project as activities and the order they must follow. The critical path is the connected sequence with the longest overall duration from now to completion.[^nasa-smh]

## At a glance

![A time axis with two paths of dependent tasks from a shared start to a shared finish; the longer path is the critical path and the shorter one has float before the finish](critical-path-method.svg)

The figure is schematic. Two paths run from start to finish. The longer one decides the end date. The shorter one can slip by its float without moving that date.[^nasa-smh]

## Words used here

| Word | What it means here |
|---|---|
| Activity | **Our reading:** one piece of work in the network that takes time. The page also says task. |
| Network | **Our reading:** the activities together with the links that say which must come before which. |
| Float | How long a task or milestone can slip before it moves the project end date. The handbook calls this total float and notes that tools also say slack.[^nasa-smh] |
| Crash estimate | The time an activity would take if a special effort cut it to a minimum, with the cost of doing so.[^nasa-readings] |
| Resource leveling | Moving scheduled tasks, without breaking the network logic or constraints, so that the demand for resources is more even.[^nasa-smh] |

## Where it comes from

A guide by the Defense Systems Management College, reprinted by NASA, says the technique was developed in 1957 by J. E. Kelley of Remington Rand and M. R. Walker of DuPont, to schedule maintenance shutdowns in chemical plants.[^nasa-readings] Kelley and Walker described it at a computing conference in 1959.[^kelley-walker] Kelley's 1961 paper calls it a new tool for planning, scheduling and coordinating complex engineering projects. Its model holds the sequence, duration and cost of each component.[^kelley]

## What it solves

- **Not knowing what drives the date.** Total float is how long a task can slip before it moves the end date.[^nasa-smh]
- **Guessing what a delay does.** Kelley's abstract lists the effects of delays among the questions the model answers.[^kelley]
- **Planning labor and purchases.** It also lists labor needs, budget requirements, and procurement and design limitations.[^kelley]
- **Trading time against money.** A common version takes a normal and a crash estimate of time and cost for each activity.[^nasa-readings]

## What it does not solve

- **Bad input.** The NASA handbook says accurate float needs a complete and validated network.[^nasa-smh]
- **Limited people.** Resource leveling is a separate step, which the handbook recommends so that the planned end date can be checked against the resources available.[^nasa-smh]
- **Our reading:** it does not show how uncertain a date is; a single duration per task hides the spread.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Time and cost are well understood early | fits | The college's guide prefers it then to PERT.[^nasa-readings] |
| Large uncertainty about durations | strains | The same guide says PERT serves better when uncertainty is high and time matters more than cost.[^nasa-readings] |
| Short iterative work | strains | **Our reading:** keeping a network current costs more than a board for a few days of work. |

## Strengths and weaknesses

The NASA handbook calls CPM scheduling a standard industry “best practice.”[^nasa-smh] The college's guide says CPM had more use than other network techniques.[^nasa-readings]

- **Our reading:** the reason for a date is visible, so people can argue about it.
- **Our reading:** the network needs upkeep. One that lags the project by a month misleads.

## How it goes wrong

- **Critical is not the critical path.** The handbook warns that tasks managers call critical may not lie on the path.[^nasa-smh]
- **Hard date constraints.** A fixed constraint on the final milestone can give the path positive or negative float instead of zero.[^nasa-smh]
- **Stale network.** The handbook asks for the path to be found again after each update and compared with the last one.[^nasa-smh]
- **Our reading:** the team builds the chart for the contract and never updates it.

## How to adopt it

1. List the activities and what each one depends on.[^nasa-smh]
2. Estimate the duration of each.[^nasa-readings]
3. Compute the longest path and the float of every other task.[^nasa-smh]
4. Level resources, then check that the date still holds.[^nasa-smh]
5. Recompute after each update and explain what changed.[^nasa-smh]

## How it relates

[PERT](pert.md) is the close relative that treats durations as uncertain. [Critical Chain Project Management](critical-chain-project-management.md) is an alternative that counts resource limits from the start.

## What changes with AI

**Our reading:** a model can draft a task list and links from a description, but someone who knows the work must check them, since a missing link changes the path.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^kelley]: James E. Kelley (1961). [Critical-Path Planning and Scheduling: Mathematical Basis (abstract)](https://api.crossref.org/works/10.1287/opre.9.3.296). Primary source, accessed 2026-12-27.

[^kelley-walker]: James E. Kelley, Morgan R. Walker (1959). [Critical-path planning and scheduling (bibliographic record)](https://api.crossref.org/works/10.1145/1460299.1460318). Primary source, accessed 2026-12-27.

[^nasa-readings]: Defense Systems Management College (reprinted by NASA) (n.d.). [Readings in Program Control (scheduling chapter)](https://ntrs.nasa.gov/api/citations/19950014331/downloads/19950014331.pdf). Commentary, accessed 2026-12-27.

[^nasa-smh]: NASA (2011). [NASA Schedule Management Handbook (NASA/SP-2010-3403)](https://ntrs.nasa.gov/api/citations/20110012668/downloads/20110012668.pdf). Field study or report, accessed 2026-12-27.
