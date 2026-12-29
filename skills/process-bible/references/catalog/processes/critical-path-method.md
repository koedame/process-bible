# Critical Path Method

`critical-path-method` · tool-method · Steering and improving · also called CPM, critical path analysis

A network technique that finds the longest chain of dependent tasks, which sets the earliest end date of a project.

* This page as Markdown: https://process-bible.koeda.me/processes/critical-path-method.md
* Origin: James E. Kelley, Morgan R. Walker, 1957
* Starter kit: [Start the Critical Path Method](../kits/critical-path-method.md)
* With AI (no-change-reported): The sources read for this page report no change to the calculation because of AI.[^nasa-smh]

## Words used here

| Word | What it means here |
|---|---|
| Activity | **Our reading:** one piece of work in the network that takes time. The page also says task. |
| Network | **Our reading:** the activities together with the links that say which must come before which. |
| Float | How long a task or milestone can slip before it moves the project end date. The handbook calls this total float and notes that tools also say slack.[^nasa-smh] |
| Crash estimate | The time an activity would take if a special effort cut it to a minimum, with the cost of doing so.[^nasa-readings] |
| Resource leveling | Moving scheduled tasks, without breaking the network logic or constraints, so that the demand for resources is more even.[^nasa-smh] |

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

## How to adopt it

1. List the activities and what each one depends on.[^nasa-smh]
2. Estimate the duration of each.[^nasa-readings]
3. Compute the longest path and the float of every other task.[^nasa-smh]
4. Level resources, then check that the date still holds.[^nasa-smh]
5. Recompute after each update and explain what changed.[^nasa-smh]

## How it goes wrong

- **Critical is not the critical path.** The handbook warns that tasks managers call critical may not lie on the path.[^nasa-smh]
- **Hard date constraints.** A fixed constraint on the final milestone can give the path positive or negative float instead of zero.[^nasa-smh]
- **Stale network.** The handbook asks for the path to be found again after each update and compared with the last one.[^nasa-smh]
- **Our reading:** the team builds the chart for the contract and never updates it.

## Problems it addresses

* `dates-slip`: The model holds the order, duration and cost of each part of the work and is used to study the effects of delays. (the proposer's own material)[^kelley]
* `cross-team-dependencies`: The order of activities is written down and used to answer questions about delays and communication difficulties. (the proposer's own material)[^kelley]

## Problems it is named as not solving

* `estimates-unreliable`: Durations are inputs. A path computed from poor durations and missing links is wrong. (a study or report)[^nasa-smh]

## The rows the chooser weighs

* Fits `work-type=fixed-scope-contract`: **Our reading:** A defined set of tasks with known order can be modeled once and updated.
* Strains `requirements=unknown`: **Our reading:** The network cannot be drawn for work that has not been identified.

## Relations

* this alternative-to [PERT](pert.md): Both model a project as a network; PERT uses probabilistic durations and CPM usually does not.
* [Critical Chain Project Management](critical-chain-project-management.md) alternative-to this: The chain also counts resource limits, which the usual critical path adds only afterwards.
* [Earned Value Management](earned-value-management.md) used-with this: EVM measures schedule in money, so the network of activities is analysed separately.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^kelley]: James E. Kelley (1961). [Critical-Path Planning and Scheduling: Mathematical Basis (abstract)](https://api.crossref.org/works/10.1287/opre.9.3.296). Primary source, accessed 2026-12-27.

[^nasa-readings]: Defense Systems Management College (reprinted by NASA) (n.d.). [Readings in Program Control (scheduling chapter)](https://ntrs.nasa.gov/api/citations/19950014331/downloads/19950014331.pdf). Commentary, accessed 2026-12-27.

[^nasa-smh]: NASA (2011). [NASA Schedule Management Handbook (NASA/SP-2010-3403)](https://ntrs.nasa.gov/api/citations/20110012668/downloads/20110012668.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
