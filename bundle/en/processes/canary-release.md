---
type: Process
title: Canary release
description: A new version goes to a small part of production first, is compared with the old one, and then spreads or is rolled back.
x-pb-id: canary-release
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-aliases: [canary releasing, canarying, phased rollout, incremental rollout]
x-pb-origin:
  by: [Danilo Sato (documenter)]
  year: 2014
  source: sato
x-pb-relations:
  - to: blue-green-deployment
    type: confused-with
    note: Both can start the new version beside the old one with no users on it. A canary then moves users over in steps.
x-pb-solves:
  - problem: bad-release-hits-everyone
    how: Only a small part of the users or traffic meets the new version until it has been checked.
    evidence: origin
    source: sato
  - problem: rollback-hard
    how: While the old version still runs, rolling back means routing users to it again.
    evidence: origin
    source: sato
x-pb-does-not-solve:
  - problem: regressions
    how: A canary limits how far a regression spreads. It does not remove it, and only what the team watches can reveal it.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: The Google SRE Workbook says canarying can give confidence in frequent releases, with shorter canaries the more often you deploy.
    evidence: field
    source: sre-canary
  - when: { release-cadence: single-delivery }
    effect: strains
    why: With one delivery there is no running service to move over in steps.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The chapter on canarying in the Google SRE Workbook does not discuss AI agents.
  source: sre-canary
x-pb-sources:
  - key: sato
    title: Canary Release
    author: Danilo Sato
    year: 2014
    url: https://martinfowler.com/bliki/CanaryRelease.html
    kind: primary
    accessed: 2026-12-27
  - key: sre-canary
    title: Canarying Releases (Site Reliability Workbook, chapter 16)
    author: [Alec Warner, Štěpán Davidovič]
    year: 2018
    url: https://sre.google/workbook/canarying-releases/
    kind: field
    accessed: 2026-12-27
  - key: schermann
    title: "We're Doing It Live: A Multi-Method Empirical Study on Continuous Experimentation"
    author: [Gerald Schermann, Jürgen Cito, Philipp Leitner, Uwe Zdun, Harald C. Gall]
    year: 2018
    url: https://eprints.cs.univie.ac.at/5953/1/paper-1.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: canary-release
x-pb-reviewed: 2026-12-27
---
A canary release introduces a new version in production by rolling it out to a small subset of users first, before everyone gets it. Its aim is to reduce the risk of the change.[^sato]

## At a glance

![The new version's share of traffic rises in steps, each step passing a check against the old version, with a way back to zero from any step](canary-release.svg)

Time runs from left to right and the height of a bar is the share of traffic on the new version. Each step is held and compared with the part still on the old version before the next one. A failed check sends all traffic back to the old version.[^sato][^sre-canary]

## Words used here

| Word | What it means here |
|---|---|
| Canary | The part of the service that receives the change.[^sre-canary] |
| Control | The rest of the service, which does not receive the change and serves as the comparison.[^sre-canary] |
| Deployment | Putting the new version onto servers. Sato's first step deploys it to part of the infrastructure that no users are routed to yet.[^sato] |
| Rollout | Moving more users or servers to the new version in steps.[^sato] |
| A/B test | A way to test a hypothesis with variants, which can take days. A canary looks for problems and regressions.[^sato] |
| Service level indicator | **Our reading:** a measure of how well the service treats its users, such as the share of failed requests. |

## Where it comes from

The name refers to miners who took canaries into coal mines, because the birds react to dangerous gas before people do.[^sre-canary] Neither the workbook nor Danilo Sato names who first used it for software.[^sre-canary][^sato] Danilo Sato's note of 25 June 2014 says the practice had been in use for some time, also under the names phased rollout and incremental rollout.[^sato]

The Google SRE Workbook says, "We define canarying as a partial and time-limited deployment of a change in a service and its evaluation." The part that receives the change is the canary and the rest is the control.[^sre-canary]

## What it solves

- **Limiting who is hit.** In the workbook's example, a fault that fails 20% of requests and reaches a canary with 5% of traffic gives an overall error rate of 1%.[^sre-canary]
- **A way back.** If the new version has problems, users are routed to the old version again until the problem is fixed.[^sato]
- **Finding what tests miss.** Real production traffic can show problems that might not be visible in unit or load tests, which are often more artificial.[^sre-canary]
- **Testing capacity in production.** Load on the new version can be raised slowly while its effect on the production environment is measured.[^sato]

## What it does not solve

- **Our reading:** it does not make a faulty change safe. The users in the canary still meet the fault.
- **It does not isolate the two versions completely.** They may share backends, networks and data stores, so a bad canary can also harm the control.[^sre-canary]
- **It does not replace testing.** The workbook presents canarying as a way to supplement testing.[^sre-canary]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Users or traffic can be split between two versions | fits | The method needs a way to deploy the change to a subset of the service.[^sre-canary] |
| Monitoring cannot tell the canary from the control | strains | An overall figure can hide a canary's errors, so metrics have to be broken down by population.[^sre-canary] |
| The software is installed on users' own machines | strains | Sato says canary releases are hard there, because the team has less control over when an upgrade happens.[^sato] |
| A database change comes with the release | strains | The database has to support both versions for a while, which Sato suggests mitigating with parallel change.[^sato] |

## Strengths and weaknesses

- **Strength:** the team learns about the new version at a much lower cost to the system than with a deployment to everyone at once.[^sre-canary]
- **Weakness:** several versions run in production at once, and Sato advises keeping their number to a minimum.[^sato]
- **Weakness:** choosing what counts as acceptable behavior takes analysis. Limits that are too strict raise false alarms and limits that are too loose let bad versions pass.[^sre-canary]

A 2018 preprint reports interviews with 31 developers and release engineers and a survey with 187 complete responses. It found that 63% of respondents used no variant of experiments aimed at catching regressions, the group that includes canary releases.[^schermann] Among interviewees who used canary releases, limiting them to especially critical changes was more common than using them for every change.[^schermann]

## How it goes wrong

- **Too little traffic to judge.** A canary ended after a handful of requests gives no useful signal for a system with diverse requests.[^sre-canary]
- **Overlapping canaries.** Several canaries at once are harder to reason about and can contaminate each other's signals. The workbook strongly advises running one at a time.[^sre-canary]
- **Poorly chosen metrics.** Flaky or noisy checks can lead operators to disable or ignore the canary process.[^sre-canary]
- **Mixing it up with an A/B test.** Sato warns that an A/B test may take days to reach a significant result, while a canary rollout should finish in minutes or hours.[^sato]

## How to adopt it

1. Find a way to send part of the traffic to the new version, for example with load balancer weights.[^sre-canary]
2. Pick a few metrics that show user-visible problems. Service level indicators are a suggested starting point.[^sre-canary]
3. Compare the canary with the control at the same time, rather than the system before and after.[^sre-canary]
4. Start with a small stage and widen it after it passes.[^sre-canary]
5. Decide in advance that a failed comparison stops the rollout and rolls it back, or calls in a person.[^sre-canary]

## How it relates

[Blue-green deployment](blue-green-deployment.md) also prepares the new version beside the old one. The workbook calls a plain blue-green switch a before-and-after canary, and one that splits traffic resembles a normal canary.[^sre-canary] A [rolling deployment](rolling-deployment.md) replaces instances in batches, and a [dark launch](dark-launching.md) calls new code without showing its result. [Feature toggles](feature-toggles.md) can choose which users see a change, and [progressive delivery](progressive-delivery.md) counts canarying among its techniques.

## What changes with AI

The workbook chapter cited here does not discuss AI agents.[^sre-canary]

**Our reading:** if agents produce changes faster, more releases wait for the same canary slot. The advice to run one canary at a time then limits how fast changes reach everyone.[^sre-canary]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^sato]: Danilo Sato (2014). [Canary Release](https://martinfowler.com/bliki/CanaryRelease.html). Primary source, accessed 2026-12-27.

[^sre-canary]: Alec Warner, Štěpán Davidovič (2018). [Canarying Releases (Site Reliability Workbook, chapter 16)](https://sre.google/workbook/canarying-releases/). Field study or report, accessed 2026-12-27.

[^schermann]: Gerald Schermann, Jürgen Cito, Philipp Leitner, Uwe Zdun, Harald C. Gall (2018). [We're Doing It Live: A Multi-Method Empirical Study on Continuous Experimentation](https://eprints.cs.univie.ac.at/5953/1/paper-1.pdf). Field study or report, accessed 2026-12-27.
