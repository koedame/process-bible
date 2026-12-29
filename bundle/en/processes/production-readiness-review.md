---
type: Process
title: Production Readiness Review
description: A check of a service's reliability needs before a team accepts it into production or before it receives real traffic.
x-pb-id: production-readiness-review
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-aliases: [PRR, Production Readiness Check]
x-pb-origin:
  by: [Google SRE]
  year: 2017
  source: engagement
x-pb-relations:
  - to: site-reliability-engineering
    type: part-of
    note: Google's SRE book describes the review as the usual first step of SRE engagement with a service.
x-pb-solves:
  - problem: dev-ops-wall
    how: It must be passed before an SRE team accepts responsibility for a service in production.
    evidence: origin
    source: engagement
  - problem: bad-release-hits-everyone
    how: Mercari's pre-production checklist has to be met before a microservice is deployed to production.
    evidence: field
    source: mercari
x-pb-does-not-solve:
  - problem: design-flaws-found-in-code
    how: A review of a launched service comes too late to change its design cheaply.
    evidence: origin
    source: engagement
  - problem: regressions
    how: It looks at a service at one time and does not check each later change.
    evidence: reading
x-pb-fit:
  - when: { team-count: several }
    effect: fits
    why: A handover from builders to operators needs an agreed bar.
    evidence: reading
  - when: { cost-of-late-change: high }
    effect: strains
    why: A review after launch finds problems when they are costly to change.
    evidence: origin
    source: engagement
  - when: { team-count: one }
    effect: strains
    why: With no second team, the review can become a self-signed form.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources cited here describe no AI-specific change to the review.
x-pb-sources:
  - key: engagement
    title: "The Evolving SRE Engagement Model (Site Reliability Engineering, chapter 32)"
    author: [Acacio Cruz, Ashish Bhambhani]
    year: 2017
    url: https://sre.google/sre-book/evolving-sre-engagement-model/
    kind: primary
    accessed: 2026-12-27
  - key: mercari
    title: "Production Readiness Checklist at Mercari"
    author: [Mercari]
    year: n.d.
    url: https://github.com/mercari/production-readiness-checklist
    kind: field
    accessed: 2026-12-27
x-pb-kit: production-readiness-review
x-pb-reviewed: 2026-12-27
---
A Production Readiness Review (PRR) finds out what a service needs in order to run reliably. At Google it is the condition for an SRE team to take over the production side of a service.[^engagement]

## At a glance

![Two timelines: in the simple model the review comes after launch and ends with the pager passing to SRE, and in early engagement SRE joins at design, before launch](production-readiness-review.svg)

Time runs from left to right. In the upper lane, developers build and launch the service, then the review happens, and the pager passes to SRE through a gate. In the lower lane SRE takes part from design, so that problems are found while they can still be changed.[^engagement]

## Words used here

| Word | What it means here |
|---|---|
| SRE | Site Reliability Engineering at Google, or a person or team doing it. This team can take over the production side of a service.[^engagement] |
| Engagement | **Our reading:** the working relationship between an SRE team and a service with its developers. |
| Onboarding | **Our reading:** the whole work of SRE taking a service on, of which the review is one part. |
| Pager | **Our reading:** the duty to answer alerts from production. Passing it to SRE means SRE now answers them. |
| SLO | **Our reading:** service level objective, the reliability target of a service. |

## Where it comes from

Google's SRE book describes the review as the most typical first step of engaging SRE with a service.[^engagement] No first date for the practice is given by the sources cited here. This page dates it to 2017, when that book appeared.

The chapter lists three models. The Simple PRR Model reviews a service that has already launched. Early Engagement brings SRE in from design. A third model builds reliable frameworks and platforms, so that review effort per service falls.[^engagement]

## What it solves

- **Handover without a standard.** The review checks the service's production setup against accepted standards, and whether its owners are ready to work with SRE.[^engagement]
- **Unknown weak points.** One to three SREs usually run it, looking at architecture, monitoring, emergency response, capacity, change management and performance, with a checklist specific to the service.[^engagement]
- **A team that cannot take the service.** The reviewers then train the SRE team, and responsibility passes gradually.[^engagement]

## What it does not solve

- **Design choices already made.** Google names late engagement as the main limitation of the simple model.[^engagement]
- **Services that nobody takes on.** Not every Google service gets SRE support; others get documentation and consultation.[^engagement]
- **Our reading:** a passed review does not stay true. Later changes need their own checks.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Builders hand a service to operators | fits | **Our reading:** both sides see the same bar. |
| Changing the design later is expensive | strains | A review after launch comes late.[^engagement] |
| One team builds and runs | strains | **Our reading:** nobody outside the team challenges the answers. |

## Strengths and weaknesses

- **Strength:** the checklist collects experience from earlier services and applies it to this one.[^engagement]
- **Weakness:** it is slow and costs people. Google says an onboarding took two or three SREs and two or three quarters, and lead times ran to quarters.[^engagement] With frameworks, it says, one SRE usually does it within one quarter.[^engagement]

## How it goes wrong

- **Too late.** The service is already serving at scale when problems surface.[^engagement]
- **Our reading:** boxes are ticked with nothing to show that the item is true.
- **Our reading:** a checklist copied from another company checks for tools you do not use. Mercari says some of its items are specific to Go, Kubernetes and Google Cloud.[^mercari]

## How to adopt it

Google's handover version needs an SRE team. A lighter form is shown by Mercari, which publishes a reference version of its checklists.[^mercari]

1. Choose a level for the service; Mercari defines it by the service's SLO.[^mercari]
2. Meet the design checklist before development of the service begins.[^mercari]
3. Meet the pre-production checklist before deploying to production.[^mercari]
4. **Our reading:** record what shows that each item is met, and ask someone outside the owning team to check it.

## How it relates

It is the way into [Site Reliability Engineering](site-reliability-engineering.md) for a service.[^engagement]

**Our reading:** an [error budget policy](error-budget-policy.md) governs the service afterwards, and the [on-call rotation](on-call-rotation.md) takes its pages.

## What changes with AI

**Our reading:** the sources cited here describe no change for AI. If a team lets agents write much of a service, the review is a place to ask who can explain and repair it.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^engagement]: Acacio Cruz, Ashish Bhambhani (2017). [The Evolving SRE Engagement Model (Site Reliability Engineering, chapter 32)](https://sre.google/sre-book/evolving-sre-engagement-model/). Primary source, accessed 2026-12-27.

[^mercari]: Mercari (n.d.). [Production Readiness Checklist at Mercari](https://github.com/mercari/production-readiness-checklist). Field study or report, accessed 2026-12-27.
