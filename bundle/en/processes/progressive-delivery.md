---
type: Process
title: Progressive delivery
description: A change reaches users in widening groups, chosen by policy, with observation at each step deciding whether to widen further.
x-pb-id: progressive-delivery
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-origin:
  by: [James Governor]
  year: 2018
  source: governor
x-pb-relations:
  - to: continuous-delivery
    type: derived-from
    note: Governor calls continuous integration and delivery the basis of modern development and says some of the ideas were arguably already there.
  - to: canary-release
    type: used-with
    note: Canarying is one of the skills Governor names when he introduces the term.
  - to: feature-toggles
    type: used-with
    note: Feature flags are another of the skills he names.
x-pb-solves:
  - problem: bad-release-hits-everyone
    how: A change reaches a chosen group of users first, and the number it affects widens gradually.
    evidence: origin
    source: governor
x-pb-does-not-solve:
  - problem: releases-rare
    how: It shapes how a release spreads and leaves how often a team can release unchanged.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: Governor calls continuous integration and delivery the basis of modern development and adds new practices to it.
    evidence: origin
    source: governor
  - when: { release-cadence: single-delivery }
    effect: strains
    why: With one delivery there are no successive audiences to widen to.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The 2018 post that introduced the term does not mention AI agents.
  source: governor
x-pb-sources:
  - key: governor
    title: Towards Progressive Delivery
    author: James Governor
    year: 2018
    url: https://redmonk.com/jgovernor/towards-progressive-delivery/
    kind: primary
    accessed: 2026-12-27
  - key: argo
    title: Concepts
    author: Argo Rollouts documentation
    year: n.d.
    url: https://argo-rollouts.readthedocs.io/en/stable/concepts/
    kind: primary
    accessed: 2026-12-27
  - key: sre-canary
    title: Canarying Releases (Site Reliability Workbook, chapter 16)
    author: [Alec Warner, Štěpán Davidovič]
    year: 2018
    url: https://sre.google/workbook/canarying-releases/
    kind: field
    accessed: 2026-12-27
x-pb-kit: progressive-delivery
x-pb-reviewed: 2026-12-27
---
Progressive delivery is releasing an update in a controlled and gradual way to lower its risk. The Argo Rollouts documentation adds that it typically couples automation with analysis of metrics to promote or roll back the update.[^argo] James Governor proposed the name in 2018.[^governor]

## At a glance

![A change moves through widening audiences, from internal users to one region to everyone, with a check between each and a way back](progressive-delivery.svg)

Time runs from left to right and each block is a larger audience. A check stands before every widening. A poor result stops the spread and returns users to the old version.[^governor][^argo]

## Words used here

| Word | What it means here |
|---|---|
| Blast radius | How many users a change would affect, and in what ways.[^governor] |
| Promote | **Our reading:** to accept the new version at one step and widen its reach. Argo Rollouts can do this from metric results.[^argo] |
| Rollback | **Our reading:** returning users to the old version. |
| Canarying | **Our reading:** giving a change to a small part first and checking it before going further. |
| Feature flags | **Our reading:** switches that show a feature to chosen users without a new deployment. |

## Where it comes from

In a post of 6 August 2018, Governor wrote that he had been waiting for a term for a new basket of skills and technologies. He named canarying, feature flags, A/B testing at scale and advances in observability.[^governor]

He credits a talk with Sam Guckenheimer of Microsoft about "blast radius": how many users a change would affect, and in what ways. Canaries there were set by policy, for example internal users in one region first, before the circle widened.[^governor]

Governor also wrote that arguably some of these ideas had long been part of continuous delivery thinking, and that some readers might say he had just described it.[^governor]

## What it solves

- **Containing the effect of a change.** A rollout can start with a chosen group and widen the blast radius step by step until everyone has the new version.[^governor]
- **Deciding on evidence.** Metric analysis can drive automated promotion or rollback.[^argo]
- **Releasing by rule.** Governor notes that business policy or compliance may require a feature to reach only one geography.[^governor]

## What it does not solve

- **Our reading:** it does not build the pipeline. A team that deploys by hand once a quarter has to fix that first.
- **Its canary form does not work for every application.** Some cannot have different versions running in parallel.[^argo]
- **Our reading:** a team still has to say which signals stop a rollout.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A team already has continuous integration and delivery | fits | Governor calls them the basis of everything good in modern software development.[^governor] |
| Targets differ, such as many clusters or stores | fits | Governor gives examples of choosing which targets get a change first.[^governor] |
| Old and new versions cannot run together | strains | A canary needs both versions to run at once.[^argo] |
| Work is done by queue workers or holds locks on shared resources | strains | The Argo Rollouts comparison says its canary strategy does not work with these.[^argo] |

## Strengths and weaknesses

- **Strength:** Governor notes that LaunchDarkly, a feature flagging service, lets organisations give functionality to some users, gather feedback and then deliver it more widely.[^governor]
- **Our reading:** the machinery has a cost. Routing, flags and monitoring all have to exist and be kept working.
- **Our reading:** the term names a basket of skills rather than a fixed procedure, so two teams can mean different things by it.

**Our reading:** the evidence on this page does not measure progressive delivery as a whole. The Google SRE Workbook covers one part of it, canarying.[^sre-canary]

## How it goes wrong

- **Checks that nobody trusts.** Noisy canary checks can end up disabled or ignored, which the Google SRE Workbook says can defeat the point.[^sre-canary]
- **Our reading:** the rollout widens on a timer. Each step then passes because time passed, and nobody looked.
- **Our reading:** a change sits at a small share for weeks, and the team keeps two versions alive without deciding.

## How to adopt it

1. Pick one group to receive changes first, such as internal users.[^governor]
2. Choose a few metrics that show harm to users.[^sre-canary]
3. Widen in stages, and name the result that sends users back.[^governor][^sre-canary]
4. **Our reading:** automate promotion and rollback once you trust your metrics. Argo Rollouts can do both from metric results.[^argo]

## How it relates

Governor calls [continuous delivery](continuous-delivery.md), with continuous integration, the basis of everything good in modern software development, and adds new practices to it.[^governor] [Canary releases](canary-release.md) and [feature toggles](feature-toggles.md) are two of its techniques.[^governor] A [dark launch](dark-launching.md) calls new code without showing it. Argo Rollouts, a Kubernetes controller for progressive delivery, offers blue-green and canary strategies.[^argo]

## What changes with AI

Governor's post does not mention AI agents.[^governor]

**Our reading:** when agents write more of the changes, a limit on how many users meet each one matters more. The checks between stages have to be ones the author of the change did not write.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^governor]: James Governor (2018). [Towards Progressive Delivery](https://redmonk.com/jgovernor/towards-progressive-delivery/). Primary source, accessed 2026-12-27.

[^argo]: Argo Rollouts documentation (n.d.). [Concepts](https://argo-rollouts.readthedocs.io/en/stable/concepts/). Primary source, accessed 2026-12-27.

[^sre-canary]: Alec Warner, Štěpán Davidovič (2018). [Canarying Releases (Site Reliability Workbook, chapter 16)](https://sre.google/workbook/canarying-releases/). Field study or report, accessed 2026-12-27.
