---
type: Process
title: Continuous Delivery
description: Software is kept in a state where it can be released to production at any time, and the business chooses when to release it.
x-pb-id: continuous-delivery
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-origin:
  by: [Jez Humble, Dave Farley]
  year: 2010
  source: humble-vs
x-pb-relations:
  - to: continuous-integration
    type: derived-from
    note: Fowler says it builds on Continuous Integration and adds the final stages needed for production.
x-pb-solves:
  - problem: releases-rare
    how: Changes are kept releasable, so a release can be small and made when the business wants it.
    evidence: field
    source: fowler-cd
  - problem: unfinished-counted-done
    how: Work is done when it is working in production, or at least tested, demonstrated in a production-like environment and deployable.
    evidence: origin
    source: humble-vs
x-pb-does-not-solve:
  - problem: building-unwanted-things
    how: Feedback from users needs the software to reach users, which being releasable does not do.
    evidence: field
    source: fowler-cd
x-pb-fit:
  - when: { release-cadence: periodic }
    effect: fits
    why: A business may prefer a slower rate of release and still keep every build releasable.
    evidence: field
    source: fowler-cd
  - when: { work-type: new-product }
    effect: fits
    why: A review of 69 papers reports that continuous practices have been applied to new and to maintenance projects.
    evidence: field
    source: shahin-slr
x-pb-ai-era:
  status: no-change-reported
  summary: The pages by Fowler and Humble cited here do not mention AI coding agents.
  source: fowler-cd
x-pb-sources:
  - key: fowler-ci
    title: "Continuous Integration"
    author: Martin Fowler
    year: 2024
    url: https://martinfowler.com/articles/continuousIntegration.html
    kind: primary
    accessed: 2026-12-27
  - key: fowler-cd
    title: "Continuous Delivery"
    author: Martin Fowler
    year: 2013
    url: https://martinfowler.com/bliki/ContinuousDelivery.html
    kind: commentary
    accessed: 2026-12-27
  - key: fowler-dp
    title: "Deployment Pipeline"
    author: Martin Fowler
    year: 2013
    url: https://martinfowler.com/bliki/DeploymentPipeline.html
    kind: primary
    accessed: 2026-12-27
  - key: humble-ci
    title: "Continuous Integration"
    author: Jez Humble
    year: n.d.
    url: https://continuousdelivery.com/foundations/continuous-integration/
    kind: primary
    accessed: 2026-12-27
  - key: humble-principles
    title: "Principles"
    author: Jez Humble
    year: n.d.
    url: https://continuousdelivery.com/principles/
    kind: primary
    accessed: 2026-12-27
  - key: humble-patterns
    title: "Patterns"
    author: Jez Humble
    year: n.d.
    url: https://continuousdelivery.com/implementing/patterns/
    kind: primary
    accessed: 2026-12-27
  - key: humble-vs
    title: "Continuous Delivery vs Continuous Deployment"
    author: Jez Humble
    year: 2010
    url: https://continuousdelivery.com/2010/08/continuous-delivery-vs-continuous-deployment/
    kind: primary
    accessed: 2026-12-27
  - key: humble-arch
    title: "Architecture"
    author: Jez Humble
    year: n.d.
    url: https://continuousdelivery.com/implementing/architecture/
    kind: primary
    accessed: 2026-12-27
  - key: shahin-slr
    title: "Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices"
    author: [Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu]
    year: 2017
    url: https://arxiv.org/abs/1703.07019
    kind: field
    accessed: 2026-12-27
  - key: shahin-arch
    title: "An Empirical Study of Architecting for Continuous Delivery and Deployment"
    author: [Mojtaba Shahin, Mansooreh Zahedi, Muhammad Ali Babar, Liming Zhu]
    year: 2018
    url: https://arxiv.org/abs/1808.08796
    kind: field
    accessed: 2026-12-27
x-pb-kit: continuous-delivery
x-pb-reviewed: 2026-12-27
---
Fowler defines Continuous Delivery as "a software development discipline where you build software in such a way that the software can be released to production at any time."[^fowler-cd] For Humble, it puts "the release schedule in the hands of the business, not in the hands of IT."[^humble-vs]

## At a glance

![Changes move along a time axis from a commit through tests and a production-like environment, where every passing version waits ready; a person opens a gate to production for only some of them](continuous-delivery.svg)

Time runs from left to right, and height shows how close a version is to users. Every change is built, tested and pushed into environments increasingly like production.[^fowler-cd] A version that gets through is ready to release. The vertical bar is a decision by people: they release some ready versions and not others, and any of them could have gone.[^humble-vs]

## What people mean by it

The name is sometimes used for [Continuous Deployment](continuous-deployment.md), where every change that passes the pipeline goes to production automatically. Continuous Delivery means the team is able to deploy often and may choose not to.[^fowler-cd]

| What "we do continuous delivery" can mean | How to tell | What to expect |
|---|---|---|
| Any good build could go to users, and the business decides when | A sponsor could ask for the current version in production at short notice without alarm | Releases follow the schedule the business chooses[^humble-vs][^fowler-cd] |
| Every change that passes goes to production | Nobody chooses which passing version to release | Many production deployments a day. Fowler calls this Continuous Deployment[^fowler-cd] |

**Our reading:** ask who decides whether the version that passed this morning reaches users, and whether it could go now if they said yes. The answer separates the two, and also shows a pipeline whose builds are not yet releasable.

## Words used here

| Word | What it means here |
|---|---|
| Deploy | To put a build into an environment, which may be a test environment. Humble says deployment does not imply release.[^humble-vs] |
| Release | To give a build to users. Here the business chooses when.[^humble-vs] |
| Deployable | Ready to go to production. The software is kept that way throughout its life, and not only near a release date.[^fowler-cd] |
| Production-like environment | An environment identical to production, within the bounds of reason.[^humble-vs] |
| Done | Working in production. Where not every build is released, a story is at least tested, demonstrated in a production-like environment and deployable.[^humble-vs] |

## Where it comes from

Jez Humble and Dave Farley wrote the book *Continuous Delivery*, published in 2010.[^fowler-ci] Humble wrote that year that Timothy Fitz's post on continuous deployment came out over a year before their book. They chose another name partly because deploying does not imply releasing.[^humble-vs]

Fowler lists four signs, developed by a Thoughtworks working group. The software stays deployable, and the team puts that ahead of new features. Anyone gets fast feedback on production readiness, and any version can be deployed to any environment by pushing a button.[^fowler-cd]

Humble states five principles: build quality in, work in small batches, let computers do repetitive tasks, pursue continuous improvement, and make everyone responsible.[^humble-principles]

## What it solves

- **Risky releases.** Smaller changes are deployed, so less can go wrong and a problem is easier to fix.[^fowler-cd]
- **Progress nobody can believe.** A change deployed to a production-like environment is better evidence than a developer declaring it done.[^fowler-cd]
- **A release date set by IT.** Any build could be released by an automated process when the business chooses.[^humble-vs]

## What it does not solve

- **Knowing what users want.** Fowler lists user feedback as a benefit and says it does require continuous deployment, possibly to a subset of users.[^fowler-cd]
- **Our reading:** it does not decide who may release, or when. It removes technical obstacles and leaves that decision with people.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| The business wants to choose its release dates | fits | Every good build could be released at the push of a button.[^humble-vs] |
| Software shipped as a product that customers install | fits | Humble says there may be business reasons not to release every build, and a team could still do regular early access builds.[^humble-vs] |
| Components that must be released together | strains | Humble says such deployments need orchestration, many hand-offs and often scheduled downtime.[^humble-arch] |
| A large monolith | strains | The study interviewed 21 practitioners from 19 organizations, and 15 of them named a monolith as a barrier. The authors conclude that monoliths and continuous delivery are not incompatible by nature.[^shahin-arch] |

## Strengths and weaknesses

- **Strength:** it separates the technical ability to release from the business decision to do so.[^humble-vs]
- **Weakness:** it asks for extensive automation and close work between everyone involved in delivery.[^fowler-cd]
- **Weakness:** a review of 69 papers lists cost, long-running tests and doubt about the benefits among the challenges of adopting continuous practices.[^shahin-slr]

## How it goes wrong

- **Our reading:** releasable in name. If a release still needs a stabilization week, the software was not deployable throughout its life.
- **No production-like environment.** The same review reports difficulty in building one as a challenge.[^shahin-slr]
- **Our reading:** new features win over a broken build or a failed deployment. Fowler's second sign is that the team puts deployability first.

## How to adopt it

1. Integrate with [Continuous Integration](continuous-integration.md) first. Humble calls it the first priority for an organization starting on continuous delivery.[^humble-ci]
2. Model the current delivery process as a [deployment pipeline](deployment-pipeline.md) and look for bottlenecks.[^fowler-dp]
3. Automate deployment, and use the same process for every environment.[^humble-patterns]
4. Test whether a business sponsor could ask for the current version in production at a moment's notice without alarm.[^fowler-cd]

## How it relates

It builds on [Continuous Integration](continuous-integration.md) and covers the last stages before production.[^fowler-cd] The [deployment pipeline](deployment-pipeline.md) is its central pattern.[^humble-patterns]

## What changes with AI

The pages by Fowler and Humble cited here say nothing about AI coding agents.[^fowler-cd][^humble-vs]

**Our reading:** when agents write more changes, keeping each one releasable depends on automated checks that a person trusts. The release decision stays a place where a person can stop.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^fowler-ci]: Martin Fowler (2024). [Continuous Integration](https://martinfowler.com/articles/continuousIntegration.html). Primary source, accessed 2026-12-27.

[^fowler-cd]: Martin Fowler (2013). [Continuous Delivery](https://martinfowler.com/bliki/ContinuousDelivery.html). Commentary, accessed 2026-12-27.

[^fowler-dp]: Martin Fowler (2013). [Deployment Pipeline](https://martinfowler.com/bliki/DeploymentPipeline.html). Primary source, accessed 2026-12-27.

[^humble-ci]: Jez Humble (n.d.). [Continuous Integration](https://continuousdelivery.com/foundations/continuous-integration/). Primary source, accessed 2026-12-27.

[^humble-principles]: Jez Humble (n.d.). [Principles](https://continuousdelivery.com/principles/). Primary source, accessed 2026-12-27.

[^humble-patterns]: Jez Humble (n.d.). [Patterns](https://continuousdelivery.com/implementing/patterns/). Primary source, accessed 2026-12-27.

[^humble-vs]: Jez Humble (2010). [Continuous Delivery vs Continuous Deployment](https://continuousdelivery.com/2010/08/continuous-delivery-vs-continuous-deployment/). Primary source, accessed 2026-12-27.

[^humble-arch]: Jez Humble (n.d.). [Architecture](https://continuousdelivery.com/implementing/architecture/). Primary source, accessed 2026-12-27.

[^shahin-slr]: Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu (2017). [Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices](https://arxiv.org/abs/1703.07019). Field study or report, accessed 2026-12-27.

[^shahin-arch]: Mojtaba Shahin, Mansooreh Zahedi, Muhammad Ali Babar, Liming Zhu (2018). [An Empirical Study of Architecting for Continuous Delivery and Deployment](https://arxiv.org/abs/1808.08796). Field study or report, accessed 2026-12-27.
