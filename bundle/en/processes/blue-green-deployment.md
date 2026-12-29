---
type: Process
title: Blue-green deployment
description: A new version is prepared in a second production environment, and a router switch sends all requests to it.
x-pb-id: blue-green-deployment
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-origin:
  by: [Daniel Terhorst-North, Jez Humble]
  year: 2005
  source: fowler-bg
  note: The year 2005 comes from Jez Humble's patterns page, which reports a project that used the technique then.
x-pb-relations:
  - to: continuous-delivery
    type: used-with
    note: Humble used it on the 2005 project that began his work on continuous delivery.
x-pb-solves:
  - problem: rollback-hard
    how: The previous environment keeps running, so switching the router back returns to the old version.
    evidence: field
    source: fowler-bg
  - problem: recovery-untested
    how: Every release performs the same switch that a hot standby needs.
    evidence: field
    source: fowler-bg
x-pb-does-not-solve:
  - problem: bad-release-hits-everyone
    how: The router switch moves all incoming requests at once.
    evidence: field
    source: fowler-bg
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: The cut-over is quick and each release reuses the two environments in turn.
    evidence: field
    source: fowler-bg
  - when: { cost-of-late-change: high }
    effect: fits
    why: A fast way back limits how long a faulty release stays live.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The descriptions of the technique cited here do not mention AI coding agents.
  source: fowler-bg
x-pb-sources:
  - key: fowler-bg
    title: "Blue Green Deployment"
    author: Martin Fowler
    year: 2010
    url: https://martinfowler.com/bliki/BlueGreenDeployment.html
    kind: commentary
    accessed: 2026-12-27
  - key: humble-patterns
    title: "Patterns"
    author: Jez Humble
    year: n.d.
    url: https://continuousdelivery.com/implementing/patterns/
    kind: primary
    accessed: 2026-12-27
x-pb-kit: blue-green-deployment
x-pb-reviewed: 2026-12-27
---
Blue-green deployment keeps two production environments, as identical as possible, with one of them live at any time. The next release is tested in the idle one, and then the router is switched so that all requests go there.[^fowler-bg]

## At a glance

![Two environments on one time axis: blue serves requests while green is deployed and tested, a router switch moves all requests to green, blue stays available for switching back, and later becomes the place where the next version is tested](blue-green-deployment.svg)

Time runs from left to right, one row per environment. The thick line shows which one is taking requests. The switch is a single moment. After it, the old environment still holds the previous version, so the team can switch back, and later uses it to stage the next release.[^fowler-bg]

## Words used here

| Word | What it means here |
|---|---|
| Live | Said of the one environment that takes the requests now.[^fowler-bg] |
| Idle | Said of the other environment, which takes no requests. The next release is tested there.[^fowler-bg] |
| Cut-over | The step in which a tested version starts to serve live users.[^fowler-bg] Here it is the router switch. |
| Rollback | Switching the router back to the previous environment.[^fowler-bg] **Our reading:** it returns the old software and leaves the data as it is now. |
| Hot standby | **Our reading:** a second running system that can take over at once. Fowler says this technique uses the same basic mechanism.[^fowler-bg] |

## Where it comes from

Fowler described it in 2010, pointing to the section on it in the book that Dave Farley and Jez Humble were finishing. He writes that the technique had been around for ages, and that "Some foggy combination of Daniel Terhorst-North and Jez Humble came up with the name".[^fowler-bg] Humble writes that a 2005 project used it to get sub-second downtime and rollback, although a deployment took tens of minutes.[^humble-patterns] The year given for this page, 2005, is that of the first use these sources record.

## What it solves

- **Downtime at cut-over.** Testing happens beforehand in the idle environment, and going live is a router switch.[^fowler-bg]
- **A slow way back.** If something goes wrong, switching the router back returns to the previous environment.[^fowler-bg]
- **A recovery plan nobody has tried.** It is the same basic mechanism as a hot standby, so each release tests it.[^fowler-bg]

## What it does not solve

- **Transactions made after the switch.** Switching back leaves the problem of transactions that happened while the new environment was live.[^fowler-bg]
- **Database schema changes.** These need separate handling: first change the schema to support both versions, then deploy the application, and later remove the old support.[^fowler-bg]
- **Limiting who sees a defect.** All incoming requests move to the new environment.[^fowler-bg] **Our reading:** testing in the idle environment does not expose the release to real traffic first.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A service behind a router the team controls | fits | The switch is made at the router.[^fowler-bg] |
| Both environments on the same hardware | fits | They can be virtual machines or separate zones with their own IP addresses.[^fowler-bg] |
| Frequent schema changes | strains | Each needs a change that serves both versions before the application is deployed.[^fowler-bg] |
| No budget for a second environment | strains | **Our reading:** the technique needs two environments that can each carry production. |

## Strengths and weaknesses

- **Strength:** rollback is rapid and is the same action as release.[^fowler-bg]
- **Strength:** the two environments cycle between live, previous version and staging, so each is used.[^fowler-bg]
- **Our reading:** shared state is the hard part. Two environments are easy to switch; one set of data is not.

## How it goes wrong

- **Our reading:** the environments drift apart, so a test in the idle one stops predicting the live one. Fowler asks that they be as identical as possible.
- **Our reading:** a schema change that only the new version understands removes the way back. Fowler's answer is to deploy the schema change first.
- **Our reading:** nobody has decided what happens to transactions made after the switch, and the team finds out while rolling back.

## How to adopt it

1. Prepare two environments that are as identical as possible, with a switch in front of them.[^fowler-bg]
2. Deploy to the idle one and test there.[^fowler-bg]
3. Switch, and keep the old one ready until the new one has proved stable.[^fowler-bg]
4. Decide how to treat the database. One option is a read-only period around the cut-over.[^fowler-bg]

One variation shares a single database and switches only the web and domain layers.[^fowler-bg]

## How it relates

It is one of the patterns Humble lists for low-risk releases in [Continuous Delivery](continuous-delivery.md), beside dark launching and feature toggles.[^humble-patterns]

## What changes with AI

The descriptions of the technique cited here do not mention AI coding agents.[^fowler-bg][^humble-patterns]

**Our reading:** a fast way back is worth more when code arrives that no person has read closely. It does not undo what that code wrote to the database.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^fowler-bg]: Martin Fowler (2010). [Blue Green Deployment](https://martinfowler.com/bliki/BlueGreenDeployment.html). Commentary, accessed 2026-12-27.

[^humble-patterns]: Jez Humble (n.d.). [Patterns](https://continuousdelivery.com/implementing/patterns/). Primary source, accessed 2026-12-27.
