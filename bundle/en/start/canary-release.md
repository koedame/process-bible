---
type: Starter Kit
title: Start canary releases
description: Split traffic, pick a few user-facing metrics, write the stages and the pass rule, and keep a way back from every step.
x-pb-id: canary-release
x-pb-process: canary-release
x-pb-reviewed: 2026-12-27
---
This kit adds a [canary release](../processes/canary-release.md) to one service. The process page cites the sources.

## Before you start

- A way to give a new version to only part of the service, such as load balancer weights.
- Metrics that can be read separately for the canary and for the rest. The Google SRE Workbook warns that an overall figure can hide a canary's errors.
- **Our reading:** enough traffic that a small share still produces a judgment in minutes or hours.
- Old and new versions that can run at the same time, including against the database.

## Smallest version

One small first stage, a comparison with the old version over the same period, and a decision rule written before the release: continue, roll back or call a person.

## First day

**Our reading:** this order settles the judgment before any traffic moves.

1. Pick a few metrics that show problems users would see. The workbook suggests starting from service level indicators.
2. For each, write the limit in the [canary plan](canary-release/canary-plan.md). Use the last few weeks to see how much it varies without any release.
3. Choose the stages: a small first share, then wider ones, and how long to hold each.
4. Write the way back and try it: route everyone to the old version.
5. Decide who is called when the result is unclear.

## First two weeks

1. Run a canary with no code change and see whether the comparison passes. **Our reading:** if it fails, the metrics or the split need work.
2. Release one small change through the stages and record each result in [the canary log](canary-release/canary-log.csv).
3. Run one canary at a time, as the workbook strongly advises.
4. Automate the comparison once the team agrees with its verdicts.

## Templates

- [Canary plan](canary-release/canary-plan.md): split, metrics, stages and rules.
- [Canary log](canary-release/canary-log.csv): one line per stage.

## Signs it is working, signs it is not

**Our reading:** read the log after a few releases.

| Working | Not working |
|---|---|
| A stage has stopped or rolled back a release for a stated reason | Every stage passes and incidents still follow releases |
| People act on a failed check | Checks are noisy and someone overrides them |
| Rollouts finish in minutes or hours | A change sits at a small share for days |
| The first stage sees enough requests | The canary ends after a handful of requests |

Danilo Sato warns against mixing a canary with an A/B test, which may take days to reach a significant result.

## What to add next

- **A database change in a release:** keep the schema working for both versions, for example with parallel change, as Sato suggests.
- **Choosing who goes first:** [feature toggles](../processes/feature-toggles.md) or [progressive delivery](../processes/progressive-delivery.md).

## Hand it to your agent

Save the two templates into `docs/canary/`, then paste this to your coding agent. Traffic weights and limits are decisions for you.

```text
Prepare canary releases for this repository. Templates may be in docs/canary/:
canary-plan.md and canary-log.csv. If one is missing, create it. The plan has: how
traffic is split, metrics with limits, stages with share and hold time, the rule for
continue, roll back or ask a person, and the way back. The log is CSV with the
header date,version,stage,share_percent,requests,metric,canary,control,limit,result,action.

1. Read the README, deployment and CI files, and any monitoring or logging setup.
2. In the plan, propose up to four user-facing metrics from what the service already
   records, each with the file that shows it. Mark them "proposed". If it records
   none, say so and name what would have to be added.
3. Describe how traffic could be split only from what the repository shows.
   Otherwise write TODO. Leave limits, shares and hold times as TODO.
4. Change no deployment file and do not deploy.
5. Do not ask me questions. End with a list of what a person has to decide or set up.
```
