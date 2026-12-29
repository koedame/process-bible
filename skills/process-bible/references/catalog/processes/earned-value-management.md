# Earned Value Management

`earned-value-management` · tool-method · Steering and improving · also called EVM, EVMS

Compare the budgeted value of the work done with the work planned and with the money spent.

* This page as Markdown: https://process-bible.koeda.me/processes/earned-value-management.md
* Origin: A. Ernest Fitzgerald, 1965
* Starter kit: [Start earned value management](../kits/earned-value-management.md)
* With AI (no-change-reported): The sources read for this page do not discuss AI.[^nasa-evm]

## Words used here

| Word | What it means here |
|---|---|
| Baseline | The whole authorized scope, scheduled and budgeted over time, against which progress is measured. NASA calls it the performance measurement baseline.[^nasa-evm] |
| Variance | A difference between earned value and either actual cost or planned value.[^nasa-evm] **Our reading:** it is a signed gap in money, not the statistical variance. |
| Work package | A detailed, short piece of work at the level where the work is performed.[^nasa-evm] |
| Planning package | Far-term work inside a control account that is identified and budgeted but not yet split into work packages.[^nasa-evm] |
| Control accounts | The points where planned value is set, earned value assessed and actual cost collected, each under one responsible manager.[^nasa-evm] |
| Management reserve | Budget held back for unplanned work inside the scope.[^nasa-evm] **Our reading:** it is not money for adding scope. |

## What it solves

- **"Half the money is gone, so are we half done?"** Comparing earned value with actual cost shows whether the finished work cost more or less than budgeted.[^nasa-evm]
- **Late news.** NASA says the goal is timely, accurate measurement of progress that allows early visibility into the nature and size of problems.[^nasa-evm]
- **No forecast of the total.** The estimate at completion is the actual cost to date plus the estimated cost of the remaining work, based on current and expected performance.[^nasa-evm]

## What it does not solve

- **Lateness at the end.** The Earned Schedule site says that when a late project completes, schedule variance is zero and the schedule performance index is one.[^es-home]
- **Schedule in time units.** The same site says EVM measures schedule performance in cost, not in time.[^es-home]
- **Our reading:** it does not tell you whether the work was worth doing. A project can earn all its value and deliver something nobody uses.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Fixed scope with a priced schedule | fits | NASA says the whole authorized scope should be scheduled and budgeted over time when the baseline is set.[^nasa-evm] |
| Scope that changes every few weeks | strains | **Our reading:** each change moves the baseline, and a moving baseline cannot show whether work is behind. |
| Small teams with fixed staff and short cycles | strains | **Our reading:** cost is almost the same each week, so a simple count of finished items says as much. |
| A large NASA development contract | fits | NASA requires a compliant system on cost or fixed price incentive fee contracts that include development and are worth $20 million or more.[^nasa-evm] |

## Strengths and weaknesses

In NASA's definition, a schedule performance index above one means work is ahead of schedule, and below one means behind.[^nasa-evm] NASA also advises against basing award-fee criteria on one EVM measure alone, the cost performance index for example.[^nasa-evm]

NASA's glossary says two things are essential to successful EVM: integrity of the data and carefully targeted monthly analyses.[^nasa-evm]

The Earned Schedule site proposes schedule indicators in units of time as an extension, and says ISO 21508:2018 includes it.[^es-home]

- **Our reading:** scope, cost and schedule share one unit, so you can read them together.
- **Our reading:** the baseline takes effort. Every work item needs a budget before any of it can be earned.

## How to adopt it

1. Define the whole authorized scope and break it into a work breakdown structure.[^nasa-evm]
2. Schedule and budget it over time to form the performance measurement baseline.[^nasa-evm]
3. Break near work into work packages and keep far work in planning packages.[^nasa-evm]
4. Each period, record the earned value and the actual cost, then study the variances.[^nasa-evm]
5. Hold a management reserve for unplanned work inside the scope.[^nasa-evm]
6. **Our reading:** ask first whether anyone will act on the variances. If not, track something cheaper.

## How it goes wrong

- **A rushed baseline.** NASA reports a lesson from other projects. Tying award fee to the initial baseline review can produce a hastily made, inaccurate baseline that needs significant replanning.[^nasa-evm]
- **Our reading:** a single index on a slide reads well and hides which parts of the work are in trouble. Look at the control accounts behind it.
- **Our reading:** if partly done items are credited by guesswork, earned value follows hope. Agree on the crediting rule before the work starts.

## Problems it addresses

* `progress-invisible`: Planned value, earned value and actual cost are compared, which shows how much work is done and what it cost. (a study or report)[^nasa-evm]
* `investment-unchecked`: An estimate at completion adds the actual cost to date to the estimated cost of the remaining work. (a study or report)[^nasa-evm]

## Problems it is named as not solving

* `dates-slip`: At the end of a late project the schedule variance is zero and the schedule index is one, so the indicators report on-time performance. (a study or report)[^es-home]

## The rows the chooser weighs

* Fits `work-type=fixed-scope-contract`: **Our reading:** The method needs an authorized scope that is scheduled and budgeted over time, which such a contract has.
* Strains `requirements=unknown`: **Our reading:** Without a stable baseline, the planned value has nothing solid to stand on.

## Relations

* this used-with [Critical Path Method](critical-path-method.md): EVM measures schedule in money, so the network of activities is analysed separately.
* [NASA program/project life cycle](nasa-program-project-life-cycle.md) used-with this: NASA's handbook has a Mission Directorate hold an integrated baseline review before KDP C for projects that require earned value management.
* [Rolling-wave planning](rolling-wave-planning.md) used-with this: NASA's handbook keeps far-term work that is measured with earned value in planning packages until it is detailed.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^nasa-evm]: NASA (2018). [NASA Earned Value Management Implementation Handbook (NASA/SP-2018-599)](https://ntrs.nasa.gov/api/citations/20180001499/downloads/20180001499.pdf). Primary source, accessed 2026-12-27.

[^es-home]: Earned Schedule (n.d.). [The official site for Earned Schedule information](https://www.earnedschedule.com/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
