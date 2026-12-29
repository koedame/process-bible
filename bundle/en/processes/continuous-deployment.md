---
type: Process
title: Continuous Deployment
description: Every change that passes the automated tests is deployed to production without anyone deciding to release it.
x-pb-id: continuous-deployment
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-origin:
  by: [Timothy Fitz]
  year: 2009
  source: fitz-cd
x-pb-relations:
  - to: continuous-delivery
    type: confused-with
    note: Delivery keeps each change releasable and leaves the release to people, while deployment releases every change that passes.
x-pb-solves:
  - problem: releases-rare
    how: Each commit that passes the tests goes to production, so changes do not pile up.
    evidence: origin
    source: fitz-cd
  - problem: stakeholder-feedback-late
    how: Users see each change soon after it is written, which Fowler says user feedback requires.
    evidence: field
    source: fowler-cd
x-pb-does-not-solve:
  - problem: bad-release-hits-everyone
    how: Deploying every change does not by itself limit who receives it.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: Each build that proves good is released to users.
    evidence: field
    source: humble-vs
  - when: { release-cadence: periodic }
    effect: strains
    why: A team that must hold releases for business reasons cannot release each good build.
    evidence: field
    source: humble-vs
x-pb-ai-era:
  status: no-change-reported
  summary: The sources that define it, from 2009 to 2013, predate AI coding agents.
  source: fowler-cd
x-pb-sources:
  - key: fowler-cd
    title: "Continuous Delivery"
    author: Martin Fowler
    year: 2013
    url: https://martinfowler.com/bliki/ContinuousDelivery.html
    kind: commentary
    accessed: 2026-12-27
  - key: humble-vs
    title: "Continuous Delivery vs Continuous Deployment"
    author: Jez Humble
    year: 2010
    url: https://continuousdelivery.com/2010/08/continuous-delivery-vs-continuous-deployment/
    kind: commentary
    accessed: 2026-12-27
  - key: fitz-cd
    title: "Continuous Deployment"
    author: Timothy Fitz
    year: 2009
    url: https://timothyfitz.com/2009/02/08/continuous-deployment/
    kind: primary
    accessed: 2026-12-27
  - key: fitz-imvu
    title: "Continuous Deployment at IMVU: Doing the impossible fifty times a day."
    author: Timothy Fitz
    year: 2009
    url: https://timothyfitz.com/2009/02/10/continuous-deployment-at-imvu-doing-the-impossible-fifty-times-a-day/
    kind: primary
    accessed: 2026-12-27
  - key: shahin-slr
    title: "Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices"
    author: [Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu]
    year: 2017
    url: https://arxiv.org/abs/1703.07019
    kind: field
    accessed: 2026-12-27
x-pb-kit: continuous-deployment
x-pb-reviewed: 2026-12-27
---
In Continuous Deployment, each change that gets through the pipeline reaches production without a further step by a person.[^fowler-cd] Timothy Fitz put it this way in 2009: "Every commit should be instantly deployed to production."[^fitz-cd]

## At a glance

![The same four changes on one time axis. In the upper row, continuous delivery, all passing changes are ready and people release two of them; in the lower, continuous deployment, each passing change is released at once; one change fails its tests in both rows and goes nowhere](continuous-deployment.svg)

Time runs from left to right. Both rows receive the same changes and run the same automated tests. In the upper row people choose which ready versions to release. In the lower row nobody chooses which to release: each change that passes is released, at most after a short quality check.[^humble-vs] The failed change stops at the tests in both.[^fowler-cd]

## Words used here

| Word | What it means here |
|---|---|
| Deploy | Here, to production, so that users get each passing change.[^humble-vs] **Our reading:** elsewhere the word can mean installing into a test environment, or shipping code that users cannot yet see. |
| Release | To give a build to users. Humble says "continuous release" might have been a more accurate name for the practice.[^humble-vs] |
| Commit | One change saved to version control. Fitz asks for each one to be deployed to production instantly.[^fitz-cd] |
| Pipeline | The automated path of checks that every change goes through on its way to production.[^fowler-cd] |
| Feature flags | **Our reading:** switches that keep unfinished work from users although its code is in production. |

## Where it comes from

In February 2009 Fitz argued on his blog for deploying every commit, against the habit of shipping less often after an outage.[^fitz-cd] Two days later he described the system at IMVU, which he said the company had used for years, longer than he had worked there. It deployed fifty times a day on average.[^fitz-imvu] So the post explained a way of working that was already running; these sources do not show who used the term first.

Humble wrote in 2010 that a more accurate name might have been "continuous release", since what sets it apart is releasing every good build to users.[^humble-vs]

## What it solves

- **Failures found long after their cause.** Fitz argues that the closer a failure is to the change that caused it, the more information there is to correct it.[^fitz-cd]
- **Big releases.** Fitz grants that shipping less often may reduce downtime. He argues that it costs much development time in work and rework, and that teams then tend to ship less often still.[^fitz-cd]
- **Late user feedback.** Software reaches real users quickly, so the team learns how valuable it is.[^fowler-cd]

## What it does not solve

- **Defects the tests miss.** Fitz says no amount of automated testing ensures that a feature will survive real users.[^fitz-cd] At IMVU the push script watched error and load figures and rolled a revision back automatically.[^fitz-imvu]
- **Our reading:** it does not hide unfinished work. A team needs another way, such as feature flags, to keep it from users.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A web service the team deploys itself | fits | IMVU pushed code to its web cluster about fifty times a day.[^fitz-imvu] |
| Embedded products whose software and hardware change together | strains | Humble says releasing every good build is usually impossible there.[^humble-vs] |
| Customers who do not want frequent releases | strains | A review of 69 papers reports this among the challenges of adoption.[^shahin-slr] |
| Flaky tests | strains | Fitz says the tests must be reliable, since a rare intermittent failure shows up daily when thousands of tests run many times a day.[^fitz-imvu] |

## Strengths and weaknesses

- **Strength:** IMVU had no manual quality assurance step in its deploy process and relied on the scale and thoroughness of its tests.[^fitz-imvu]
- **Our reading:** that reliance has a price. IMVU's tests took 4.4 machine hours, run across 30 to 40 machines in nine minutes.[^fitz-imvu]
- **Our reading:** the evidence here is one company's own account and arguments from its author. It shows that the practice can work. It says nothing about how often it does.

## How it goes wrong

- **Intermittent test failures.** Fitz writes that at IMVU "We've made a science out of debugging and fixing intermittently failing tests."[^fitz-imvu]
- **Our reading:** a change that damages data is live before anyone looks. Reverting the code does not restore the data.
- **Our reading:** an approval step added by habit after the tests turns it back into continuous delivery without anyone saying so.

## How to adopt it

1. Reach [Continuous Delivery](continuous-delivery.md) first. Fowler says it is a prerequisite.[^fowler-cd]
2. Make the automated tests reliable enough to decide on their own.[^fitz-imvu]
3. Send each push to a small part of production first, compare error and load figures, and roll back automatically if they are worse.[^fitz-imvu]
4. Build the system up in response to new demands and to post-mortems of failures. Fitz says IMVU's evolved that way.[^fitz-imvu]

## How it relates

It is often confused with [Continuous Delivery](continuous-delivery.md). Continuous deployment implies continuous delivery, but not the reverse.[^humble-vs] A [deployment pipeline](deployment-pipeline.md) carries each change to production.[^fowler-cd]

## What changes with AI

The sources that define the practice, written from 2009 to 2013, do not mention AI coding agents.[^fitz-cd][^fowler-cd]

**Our reading:** if agents write changes and every passing change is released, the tests are the only judge of what users get. Review of the tests and of the rollback rules then matters as much as review of the code.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^fowler-cd]: Martin Fowler (2013). [Continuous Delivery](https://martinfowler.com/bliki/ContinuousDelivery.html). Commentary, accessed 2026-12-27.

[^humble-vs]: Jez Humble (2010). [Continuous Delivery vs Continuous Deployment](https://continuousdelivery.com/2010/08/continuous-delivery-vs-continuous-deployment/). Commentary, accessed 2026-12-27.

[^fitz-cd]: Timothy Fitz (2009). [Continuous Deployment](https://timothyfitz.com/2009/02/08/continuous-deployment/). Primary source, accessed 2026-12-27.

[^fitz-imvu]: Timothy Fitz (2009). [Continuous Deployment at IMVU: Doing the impossible fifty times a day.](https://timothyfitz.com/2009/02/10/continuous-deployment-at-imvu-doing-the-impossible-fifty-times-a-day/). Primary source, accessed 2026-12-27.

[^shahin-slr]: Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu (2017). [Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices](https://arxiv.org/abs/1703.07019). Field study or report, accessed 2026-12-27.
