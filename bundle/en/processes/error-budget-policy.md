---
type: Process
title: Error budget policy
description: A written agreement on what a team does when a service has used up the unreliability its reliability target allows.
x-pb-id: error-budget-policy
x-pb-kind: management-cycle
x-pb-layer: delivery-operations
x-pb-aliases: [Error budget]
x-pb-origin:
  by: [Google SRE]
  year: 2015
  source: risk
x-pb-relations:
  - to: site-reliability-engineering
    type: part-of
    note: Google's SRE book introduces the error budget as the way SRE settles the conflict between release speed and stability.
x-pb-solves:
  - problem: reliability-vs-features
    how: It says in advance when releases stop and reliability work starts.
    evidence: origin
    source: example
  - problem: scope-priority-fights
    how: It names who decides when people disagree about the budget or what the policy requires.
    evidence: origin
    source: example
x-pb-does-not-solve:
  - problem: regressions
    how: It says what to do after failures have used the budget and does not by itself stop defects from being written.
    evidence: reading
  - problem: user-needs-unknown
    how: It depends on a target for what users need and gives no method for finding that out.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: Frequent releases give the team something to slow down or stop.
    evidence: reading
  - when: { work-type: ongoing-product }
    effect: fits
    why: A service in use produces the measurements the budget is computed from.
    evidence: reading
  - when: { release-cadence: single-delivery }
    effect: strains
    why: There are no later releases to hold back.
    evidence: reading
  - when: { work-type: new-product }
    effect: strains
    why: A service with little traffic gives a weak measure of its own reliability.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: DORA's 2024 report estimates lower delivery stability as AI adoption rises.
  source: dora-2024
x-pb-sources:
  - key: risk
    title: "Embracing Risk (Site Reliability Engineering, chapter 3)"
    author: [Marc Alvidrez]
    year: 2017
    url: https://sre.google/sre-book/embracing-risk/
    kind: primary
    accessed: 2026-12-27
  - key: example
    title: "Example Error Budget Policy (The Site Reliability Workbook, appendix B)"
    author: [Steven Thurgood]
    year: 2018
    url: https://sre.google/workbook/error-budget-policy/
    kind: primary
    accessed: 2026-12-27
  - key: slos
    title: "Implementing SLOs (The Site Reliability Workbook, chapter 2)"
    author: [Steven Thurgood, David Ferguson]
    year: 2018
    url: https://sre.google/workbook/implementing-slos/
    kind: primary
    accessed: 2026-12-27
  - key: cases
    title: "SLO Engineering Case Studies (The Site Reliability Workbook, chapter 3)"
    author: [Ben McCormack, William Bonnell]
    year: 2018
    url: https://sre.google/workbook/slo-engineering-case-studies/
    kind: field
    accessed: 2026-12-27
  - key: dora-2024
    title: Accelerate State of DevOps Report 2024
    author: [DORA]
    year: 2024
    url: https://dora.dev/research/2024/dora-report/2024-dora-accelerate-state-of-devops-report.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: error-budget-policy
x-pb-reviewed: 2026-12-27
---
An error budget is the amount of unreliability that a service level objective (SLO) still allows. A 99.9% success target over a million requests allows 1,000 failed requests. The policy says what the team does when that allowance runs out.[^example]

## At a glance

![A budget line over time that falls with each incident, crosses zero, holds releases back while the team works on reliability, and lets them resume once the service is back within its target](error-budget-policy.svg)

Time runs from left to right. The line is the budget that remains, and each drop is an incident or a bad release. While the line is above zero, releases continue. Once the budget has been overspent, ordinary changes stop until the service is back within its target.[^example]

## Words used here

| Word | What it means here |
|---|---|
| SLO | Service level objective: the reliability target for a service. In Google's account, Product Management sets one for each quarter.[^risk] |
| Indicator | **Our reading:** a measurement of what users experience, on which a target is set. |
| Halt | In the example policy, to stop all changes and releases apart from the most urgent issues and security fixes.[^example] |
| Postmortem | **Our reading:** a written review of an incident and the actions that follow from it. |

## Where it comes from

Google's SRE book gives the motive. Product developers are largely judged on how fast they ship and SRE teams on reliability, so the two disagree about testing, release frequency and canaries. The budget gives both a number that they agreed on.[^risk]

In the book's account, Product Management sets an SLO for each quarter and a monitoring system measures the service. The difference is the remaining budget, and releases are pushed while some remains.[^risk] A footnote says an early version of that text appeared in August 2015.[^risk] This page dates the practice to that year, the earliest date its sources give.

The written policy is shown in the workbook's example, dated February 2018, for an invented game service.[^example]

## What it solves

- **No rule for when to stop shipping.** The example policy halts all changes and releases, apart from the most urgent issues and security fixes, when the budget for the last four weeks is exceeded.[^example]
- **Endless argument after each outage.** The example escalates disagreements about the budget or the required actions to the chief technology officer.[^example]
- **One large incident hidden in the average.** In the example, an incident that uses more than 20% of the four-week budget needs a postmortem with at least one top-priority action.[^example]

## What it does not solve

- **Our reading:** it does not prevent the defects that spend the budget. It reacts to them.
- **Agreement.** The workbook lists approval of the SLO by all stakeholders, and an organization-wide commitment to use the budget, as preconditions. The policy records the commitment; the people still have to make it.[^slos]
- **Punishment or blame.** The example states that the policy is not meant as a punishment for missing targets.[^example]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Releases go out continuously | fits | **Our reading:** there is a stream of changes to slow or stop. |
| A service with steady use | fits | **Our reading:** the measurements exist to compute the budget. |
| One delivery, then nothing | strains | **Our reading:** there are no later releases to hold back. |
| A new product with little traffic | strains | **Our reading:** a few failures swing the percentage widely. |

## Strengths and weaknesses

- **Strength:** developers manage their own risk, because a spent budget would stall their launch.[^risk]
- **Strength:** the rule can be written with exceptions. The example lets a team keep working on features after a company-wide network problem or a failure of another team's service that is already frozen.[^example]
- **Weakness:** outages outside the team's control still use the budget. The book says the number of releases may then fall for the rest of the quarter.[^risk]
- **Weakness:** a simple on/off rule is blunt. The book says that slowing releases, or rolling them back, as the budget nears zero is more subtle and effective.[^risk]

## How it goes wrong

- **Nobody can enforce it.** The book's mechanism depends on the SRE team having the authority to stop launches.[^risk]
- **Approval without agreement.** If the parties will not all agree to enforce the policy, the workbook says to iterate on the indicators and objectives until they do.[^slos]
- **Our reading:** the policy is waived each time it applies, until nobody expects it to hold.

## How to adopt it

Steps 2 to 4 draw on the Site Reliability Workbook. Steps 1 and 5, on setting and revisiting the target, are our reading.

1. Define one indicator of what users experience, and a target for it.
2. Get the product owner, the developers and the people who run the service to accept the target.[^slos]
3. Write down what happens when the budget is spent, which changes are exempt, and who decides disputes.[^example]
4. Name the authors, reviewers, approvers, approval date and next review date in the document.[^slos]
5. Review the target when it stops matching what users need.

Measuring can start before releases are tied to the result. The Home Depot described regular reviews of its objectives across hundreds of services, with a budget that stops features named as its next step.[^cases]

Evernote uses the budget to allocate work: a month that misses the SLO helps set which fixes come first. Teams from Evernote and Google also review SLO performance every month.[^cases]

## How it relates

The policy is the part of [Site Reliability Engineering](site-reliability-engineering.md) that turns the target into an action. It tells a team when to hold releases, while a [Production Readiness Review](production-readiness-review.md) asks whether a service is ready to be run at all.

## What changes with AI

**Our reading:** the sources on the policy itself do not discuss AI.

- DORA's 2024 report estimates that each 25% increase in AI adoption goes with a 7.2% fall in delivery stability.[^dora-2024]
- **Our reading:** a team that ships more AI-written changes should expect to reach the end of its budget sooner, and should decide beforehand what stops then.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^risk]: Marc Alvidrez (2017). [Embracing Risk (Site Reliability Engineering, chapter 3)](https://sre.google/sre-book/embracing-risk/). Primary source, accessed 2026-12-27.

[^example]: Steven Thurgood (2018). [Example Error Budget Policy (The Site Reliability Workbook, appendix B)](https://sre.google/workbook/error-budget-policy/). Primary source, accessed 2026-12-27.

[^slos]: Steven Thurgood, David Ferguson (2018). [Implementing SLOs (The Site Reliability Workbook, chapter 2)](https://sre.google/workbook/implementing-slos/). Primary source, accessed 2026-12-27.

[^cases]: Ben McCormack, William Bonnell (2018). [SLO Engineering Case Studies (The Site Reliability Workbook, chapter 3)](https://sre.google/workbook/slo-engineering-case-studies/). Field study or report, accessed 2026-12-27.

[^dora-2024]: DORA (2024). [Accelerate State of DevOps Report 2024](https://dora.dev/research/2024/dora-report/2024-dora-accelerate-state-of-devops-report.pdf). Field study or report, accessed 2026-12-27.
