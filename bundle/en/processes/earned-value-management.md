---
type: Process
title: Earned Value Management
description: Compare the budgeted value of the work done with the work planned and with the money spent.
x-pb-id: earned-value-management
x-pb-kind: tool-method
x-pb-layer: steering-improving
x-pb-aliases: [EVM, EVMS]
x-pb-origin:
  by: [A. Ernest Fitzgerald]
  year: 1965
  source: morin
x-pb-relations:
  - to: critical-path-method
    type: used-with
    note: EVM measures schedule in money, so the network of activities is analysed separately.
x-pb-solves:
  - problem: progress-invisible
    how: Planned value, earned value and actual cost are compared, which shows how much work is done and what it cost.
    evidence: field
    source: nasa-evm
  - problem: investment-unchecked
    how: An estimate at completion adds the actual cost to date to the estimated cost of the remaining work.
    evidence: field
    source: nasa-evm
x-pb-does-not-solve:
  - problem: dates-slip
    how: At the end of a late project the schedule variance is zero and the schedule index is one, so the indicators report on-time performance.
    evidence: field
    source: es-home
x-pb-fit:
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: The method needs an authorized scope that is scheduled and budgeted over time, which such a contract has.
    evidence: reading
  - when: { requirements: unknown }
    effect: strains
    why: Without a stable baseline, the planned value has nothing solid to stand on.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page do not discuss AI.
  source: nasa-evm
x-pb-sources:
  - key: morin
    title: "How It All Began: The Creation of Earned Value and the Evolution of C/SPCS and C/SCSC (The Measurable News)"
    author: James B. Morin
    year: 2016
    url: https://www.earnedschedule.com/Docs/How%20It%20All%20Began.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: nasa-evm
    title: NASA Earned Value Management Implementation Handbook (NASA/SP-2018-599)
    author: NASA
    year: 2018
    url: https://ntrs.nasa.gov/api/citations/20180001499/downloads/20180001499.pdf
    kind: primary
    accessed: 2026-12-27
  - key: es-home
    title: The official site for Earned Schedule information
    author: Earned Schedule
    year: n.d.
    url: https://www.earnedschedule.com/
    kind: field
    accessed: 2026-12-27
  - key: nasa-schedule
    title: NASA Schedule Management Handbook (NASA/SP-2010-3403)
    author: NASA
    year: 2010
    url: https://www.nasa.gov/wp-content/uploads/2020/07/420297main_nasa-sp-2010-3403.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: earned-value-management
x-pb-reviewed: 2026-12-27
---
Earned value management (EVM) measures a project's progress in money. It compares the budgeted value of the work actually done with the value of the work planned and with what was spent. NASA describes it as integrating scope with cost, schedule and performance for planning and control.[^nasa-evm]

## At a glance

![A chart of money against time. A planned value curve rises, an actual cost curve runs above it, and an earned value curve runs below it. At today's date, the gap from earned value up to actual cost is the cost variance and the gap up to planned value is the schedule variance](earned-value-management.svg)

The curves are schematic and their values are invented. NASA's handbook names three quantities. Budgeted cost for work scheduled is the planned value. Budgeted cost for work performed is the earned value. Actual cost of work performed is what was spent.[^nasa-evm] Cost variance is earned value minus actual cost, and schedule variance is earned value minus planned value.[^nasa-evm]

## Words used here

| Word | What it means here |
|---|---|
| Baseline | The whole authorized scope, scheduled and budgeted over time, against which progress is measured. NASA calls it the performance measurement baseline.[^nasa-evm] |
| Variance | A difference between earned value and either actual cost or planned value.[^nasa-evm] **Our reading:** it is a signed gap in money, not the statistical variance. |
| Work package | A detailed, short piece of work at the level where the work is performed.[^nasa-evm] |
| Planning package | Far-term work inside a control account that is identified and budgeted but not yet split into work packages.[^nasa-evm] |
| Control accounts | The points where planned value is set, earned value assessed and actual cost collected, each under one responsible manager.[^nasa-evm] |
| Management reserve | Budget held back for unplanned work inside the scope.[^nasa-evm] **Our reading:** it is not money for adding scope. |

## Where it comes from

A 2016 account by James B. Morin credits A. Ernest Fitzgerald, an industrial engineer, with creating Earned Value. His firm submitted a draft Earned Value Summary Guide to the US Air Force in February 1965 and the final version in April.[^morin] This page takes 1965 as the year.

The account says the idea grew from work measurement and was used on the Minuteman missile programme. Its criteria later became the Air Force's specification and then the Cost/Schedule Control Systems Criteria of the US Department of Defense.[^morin] NASA's 2018 handbook says the agency's procedural requirements make projects that meet the criteria for EVM use a system that complies with the EIA-748 guidelines.[^nasa-evm]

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

## How it goes wrong

- **A rushed baseline.** NASA reports a lesson from other projects. Tying award fee to the initial baseline review can produce a hastily made, inaccurate baseline that needs significant replanning.[^nasa-evm]
- **Our reading:** a single index on a slide reads well and hides which parts of the work are in trouble. Look at the control accounts behind it.
- **Our reading:** if partly done items are credited by guesswork, earned value follows hope. Agree on the crediting rule before the work starts.

## How to adopt it

1. Define the whole authorized scope and break it into a work breakdown structure.[^nasa-evm]
2. Schedule and budget it over time to form the performance measurement baseline.[^nasa-evm]
3. Break near work into work packages and keep far work in planning packages.[^nasa-evm]
4. Each period, record the earned value and the actual cost, then study the variances.[^nasa-evm]
5. Hold a management reserve for unplanned work inside the scope.[^nasa-evm]
6. **Our reading:** ask first whether anyone will act on the variances. If not, track something cheaper.

## How it relates

NASA's schedule handbook says planning packages are divided into discrete work packages as they reach the near-term window, which ties EVM to [rolling-wave planning](rolling-wave-planning.md).[^nasa-schedule] Schedule indicators in money do not replace a look at the network of activities. The Earned Schedule site offers itself as a bridge between EVM and schedule analysis.[^es-home]

## What changes with AI

The handbook and the Earned Schedule site read for this page do not discuss AI.[^nasa-evm][^es-home]

- **Our reading:** code produced quickly by assistants can fill a work package before it is verified. Credit value on acceptance, not on output.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^morin]: James B. Morin (2016). [How It All Began: The Creation of Earned Value and the Evolution of C/SPCS and C/SCSC (The Measurable News)](https://www.earnedschedule.com/Docs/How%20It%20All%20Began.pdf). Commentary, accessed 2026-12-27.

[^nasa-evm]: NASA (2018). [NASA Earned Value Management Implementation Handbook (NASA/SP-2018-599)](https://ntrs.nasa.gov/api/citations/20180001499/downloads/20180001499.pdf). Primary source, accessed 2026-12-27.

[^es-home]: Earned Schedule (n.d.). [The official site for Earned Schedule information](https://www.earnedschedule.com/). Field study or report, accessed 2026-12-27.

[^nasa-schedule]: NASA (2010). [NASA Schedule Management Handbook (NASA/SP-2010-3403)](https://www.nasa.gov/wp-content/uploads/2020/07/420297main_nasa-sp-2010-3403.pdf). Field study or report, accessed 2026-12-27.
