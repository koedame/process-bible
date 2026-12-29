---
type: Starter Kit
title: Start progressive delivery
description: A written rollout policy with named audiences, the signals that widen or stop a release and a way back from each stage.
x-pb-id: progressive-delivery
x-pb-process: progressive-delivery
x-pb-reviewed: 2026-12-27
---
This kit gives one product a written rollout policy for [progressive delivery](../processes/progressive-delivery.md). The process page cites the sources.

## Before you start

- A working pipeline that integrates and deploys. James Governor calls continuous integration and delivery the basis; **our reading:** a team deploying by hand once a quarter should fix that first.
- A way to choose who gets a change: [feature toggles](../processes/feature-toggles.md), traffic routing or separate targets such as clusters or stores.
- Monitoring that can be read for each audience.

## Smallest version

One group that receives changes first, a few signals of harm to users, a stated result that sends them back, and a wider group after that.

## First day

**Our reading:** this order produces a policy you can follow by hand.

1. Name the audiences in order in the [rollout policy](progressive-delivery/rollout-policy.md), for example internal users, one region, everyone. Governor's canary example starts with internal users in one region.
2. Note any audience that rules require or forbid, such as one geography.
3. Choose a few signals that show harm to users, and the value that stops the rollout.
4. Write how to return each stage to the old version.
5. Name who decides to widen.

## First two weeks

1. Take one change through every stage and record each decision in the [rollout record](progressive-delivery/rollout-record.md).
2. Hold a stage until you have looked at the signals. **Our reading:** elapsed time alone is not a pass.
3. Try the way back once on the first group.
4. Automate promotion and rollback after the team trusts the signals. Argo Rollouts, for Kubernetes, can do both from metric results.

## Templates

- [Rollout policy](progressive-delivery/rollout-policy.md): audiences, signals, limits and who decides.
- [Rollout record](progressive-delivery/rollout-record.md): one per change.

## Signs it is working, signs it is not

**Our reading:** review the records monthly.

| Working | Not working |
|---|---|
| Each widening cites what was seen | Stages pass because a timer ran out |
| A bad change stopped at an early group | Everyone met it first |
| Changes reach everyone or are withdrawn | Two versions live on for weeks |
| People believe the checks | Noisy checks are switched off |

## What to add next

- **Learn about load before anyone sees a feature:** a [dark launch](../processes/dark-launching.md).
- **Versions cannot run side by side:** a canary will not work; look at [blue-green deployment](../processes/blue-green-deployment.md).

## Hand it to your agent

Save the two templates into `docs/rollout/`, then paste this to your coding agent. Audiences and limits are yours to set.

```text
Prepare a progressive delivery policy for this repository. Templates may be in
docs/rollout/: rollout-policy.md and rollout-record.md. If one is missing, create it.
The policy has: audiences in order, how each is selected, signals with the value that
stops the rollout, who decides, and the way back. The record has one row per stage:
date, audience, signals seen, decision, who.

1. Read the README, deployment and CI files, feature flag use and monitoring setup.
2. In the policy, write how this repository could select an audience today, with the
   file that shows it. If it cannot, say what is missing.
3. Propose up to four signals from what the service already records, marked
   "proposed". Leave audiences, limits and deciders as TODO.
4. Change no code or deployment file and do not deploy.
5. Do not ask me questions. End with a list of what a person has to decide or build.
```
