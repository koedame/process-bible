---
type: Process
title: Site Reliability Engineering
description: A way of running production services with software engineers, a numeric reliability target and a cap on operations work, described by Google.
x-pb-id: site-reliability-engineering
x-pb-kind: framework
x-pb-layer: delivery-operations
x-pb-aliases: [SRE]
x-pb-origin:
  by: [Benjamin Treynor Sloss]
  year: 2003
  source: intro
x-pb-relations:
  - to: devops
    type: implements
    note: Google's book says SRE can be seen as one particular way of doing DevOps, with some extensions of its own.
x-pb-solves:
  - problem: reliability-vs-features
    how: An agreed availability target leaves an error budget that releases may spend.
    evidence: origin
    source: intro
  - problem: manual-chores-crowd-out-work
    how: Operations work is capped at 50% of SREs' time, and the excess goes back to the product developers.
    evidence: origin
    source: intro
  - problem: dev-ops-wall
    how: Developers and the SRE team share one budget, and excess operations load flows back to developers.
    evidence: origin
    source: intro
  - problem: failures-repeat
    how: Significant incidents get a blame-free written postmortem with actions.
    evidence: origin
    source: intro
x-pb-does-not-solve:
  - problem: building-unwanted-things
    how: It sets how reliable a service should be and gives no method for choosing what the service should do.
    evidence: reading
  - problem: legacy-rewrite-risk
    how: It describes how to run a service and offers no plan for replacing an old system.
    evidence: reading
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: Quarterly targets and project work pay off on a service that keeps running.
    evidence: reading
  - when: { release-cadence: continuous }
    effect: fits
    why: The error budget is a control on how fast releases go out.
    evidence: origin
    source: risk
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: After handover there may be no standing team to hold an availability target.
    evidence: reading
  - when: { team-count: one }
    effect: strains
    why: One team cannot give excess operations work back to anyone else.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: DORA's 2024 report estimates that rising AI adoption goes with lower delivery stability.
  source: dora-2024
x-pb-sources:
  - key: intro
    title: "Introduction (Site Reliability Engineering, chapter 1)"
    author: [Benjamin Treynor Sloss]
    year: 2017
    url: https://sre.google/sre-book/introduction/
    kind: primary
    accessed: 2026-12-27
  - key: risk
    title: "Embracing Risk (Site Reliability Engineering, chapter 3)"
    author: [Marc Alvidrez]
    year: 2017
    url: https://sre.google/sre-book/embracing-risk/
    kind: primary
    accessed: 2026-12-27
  - key: engagement
    title: "The Evolving SRE Engagement Model (Site Reliability Engineering, chapter 32)"
    author: [Acacio Cruz, Ashish Bhambhani]
    year: 2017
    url: https://sre.google/sre-book/evolving-sre-engagement-model/
    kind: primary
    accessed: 2026-12-27
  - key: dora-2022
    title: Accelerate State of DevOps Report 2022
    author: [DORA]
    year: 2022
    url: https://dora.dev/research/2022/dora-report/2022-dora-accelerate-state-of-devops-report.pdf
    kind: field
    accessed: 2026-12-27
  - key: dora-2024
    title: Accelerate State of DevOps Report 2024
    author: [DORA]
    year: 2024
    url: https://dora.dev/research/2024/dora-report/2024-dora-accelerate-state-of-devops-report.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: site-reliability-engineering
x-pb-reviewed: 2026-12-27
---
Site Reliability Engineering (SRE) is Google's way of running production services. Benjamin Treynor Sloss, who started it there, describes it as "what happens when you ask a software engineer to design an operations team".[^intro]

## At a glance

![An SRE team's time over four periods: operations work is held under a line at half of the time, and the part above the line in the third period moves back to the product developers](site-reliability-engineering.svg)

Time runs from left to right. Each column is the time of one SRE team, and the dashed line marks half of it. Operations work such as tickets, on-call and manual tasks may fill the space below the line. When it rises above the line, the excess goes back to the product developers, so that the SRE team keeps time to write software.[^intro]

## Words used here

| Word | What it means here |
|---|---|
| Operations work | Tickets, on-call and manual tasks.[^intro] |
| Error budget | One minus the availability target. It can be spent, for example on launches, as long as it is not overspent.[^intro] |
| Availability target | **Our reading:** how available the product side decides the service should be, short of 100%.[^intro] |
| Pager rotation | **Our reading:** the turns people take to answer alerts from production. |
| Postmortem | **Our reading:** a written review of an incident and the actions that follow from it. |

## Where it comes from

Treynor Sloss joined Google in 2003 to run a "Production Team" of seven engineers, having spent his life until then in software engineering. He designed the group the way he would want to work in it, and it grew into the SRE team.[^intro]

The book sets SRE against the usual split between developers and system administrators. In that split, staff grows with load. The two groups also conflict over release speed, because most outages come from some kind of change.[^intro]

Google hires 50 to 60% of its SREs through its ordinary software engineering process. The rest come close to that bar and bring skills such as UNIX internals or networking.[^intro]

## What it solves

- **Arguments about speed and stability.** The product side sets an availability target. One minus that target is the error budget, which can be spent on anything, including launches, as long as it is not overspent.[^intro]
- **Operations work that swallows the week.** Google caps tickets, on-call and manual tasks at 50% of SREs' time and measures it.[^intro]
- **Software thrown over a wall.** Excess operations load is redirected to developers, including by putting them back into the pager rotation.[^intro]
- **Lessons lost after an outage.** Significant incidents get a postmortem, whether or not anyone was paged, in a blame-free culture.[^intro]

## What it does not solve

- **Our reading:** it does not say what the product should do. An availability target protects a service that may still be the wrong one.
- **Perfect reliability.** The book argues that 100% is the wrong target for almost everything, with pacemakers and anti-lock brakes as exceptions.[^intro]
- **Every service.** Google's SRE teams do not give close support to all of its services; others get documentation or consultation instead.[^engagement]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A service that runs for years | fits | **Our reading:** quarterly targets and engineering work on operations pay off over time. |
| Releases go out continuously | fits | The budget controls how fast releases go.[^risk] |
| Fixed-scope contract work | strains | **Our reading:** after handover there may be no standing team to hold the target. |
| One small team does everything | strains | **Our reading:** there is no one to hand excess operations work back to. |

## Strengths and weaknesses

- **Strength:** the two groups negotiate over release risk with a measured number that both agreed on.[^risk]
- **Strength:** the cap protects time for automation, which reduces later manual work.[^intro]
- **Weakness:** the book names hiring as a continuing challenge, because the bar for coding and system skills is high and the pool is small.[^intro]
- **Weakness:** stopping releases for the rest of a quarter needs management support. The book says a product team might not accept it unless it is mandated.[^intro]

## How it goes wrong

- **No authority to stop a launch.** The book's account of self-policing developers depends on the SRE team being able to stop launches when the target is broken.[^risk]
- **Half-way adoption judged too early.** DORA's 2022 survey found that SRE practices did not predict better reliability until a team reached a certain level of adoption. It describes this as a J-curve.[^dora-2022]
- **Our reading:** a team renames its operations group to SRE and keeps the queue of manual work. Without the measurement and the cap, nothing changes.

## How to adopt it

**Our reading:** these five steps try SRE on one service first and widen only when that works.

1. Choose one service and agree on an availability target with the people who own the product.
2. Measure how the people who run it spend their time.
3. Agree on what happens when operations work passes half of the time, and when the budget is spent.
4. Write a postmortem for each significant incident and finish its actions.
5. Start the next service only when the first one has a target that people act on.

## How it relates

The book says "One could view DevOps as a generalization of several core SRE principles to a wider range of organizations, management structures, and personnel", and that SRE could equally be seen as a specific form of DevOps.[^intro] The [error budget policy](error-budget-policy.md), the [on-call rotation](on-call-rotation.md), the [Production Readiness Review](production-readiness-review.md), the [blameless postmortem](blameless-postmortem.md) and the [Incident Command System for software incidents](incident-command-system-for-software-incidents.md) each have their own page.

## What changes with AI

**Our reading:** the book chapters cited here predate today's coding agents and do not discuss them.

- DORA's 2024 report estimates that a 25% increase in AI adoption goes with a 7.2% fall in delivery stability. It suggests larger changes as a possible cause.[^dora-2024]
- **Our reading:** if changes arrive larger and faster, the budget runs out sooner, and the rule for what happens then matters more.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^intro]: Benjamin Treynor Sloss (2017). [Introduction (Site Reliability Engineering, chapter 1)](https://sre.google/sre-book/introduction/). Primary source, accessed 2026-12-27.

[^risk]: Marc Alvidrez (2017). [Embracing Risk (Site Reliability Engineering, chapter 3)](https://sre.google/sre-book/embracing-risk/). Primary source, accessed 2026-12-27.

[^engagement]: Acacio Cruz, Ashish Bhambhani (2017). [The Evolving SRE Engagement Model (Site Reliability Engineering, chapter 32)](https://sre.google/sre-book/evolving-sre-engagement-model/). Primary source, accessed 2026-12-27.

[^dora-2022]: DORA (2022). [Accelerate State of DevOps Report 2022](https://dora.dev/research/2022/dora-report/2022-dora-accelerate-state-of-devops-report.pdf). Field study or report, accessed 2026-12-27.

[^dora-2024]: DORA (2024). [Accelerate State of DevOps Report 2024](https://dora.dev/research/2024/dora-report/2024-dora-accelerate-state-of-devops-report.pdf). Field study or report, accessed 2026-12-27.
