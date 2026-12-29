# Blue-green deployment

`blue-green-deployment` · practice · Delivery and operations

A new version is prepared in a second production environment, and a router switch sends all requests to it.

* This page as Markdown: https://process-bible.koeda.me/processes/blue-green-deployment.md
* Origin: Daniel Terhorst-North, Jez Humble, 2005
* Starter kit: [Start blue-green deployment](../kits/blue-green-deployment.md)
* With AI (no-change-reported): The descriptions of the technique cited here do not mention AI coding agents.[^fowler-bg]

## Words used here

| Word | What it means here |
|---|---|
| Live | Said of the one environment that takes the requests now.[^fowler-bg] |
| Idle | Said of the other environment, which takes no requests. The next release is tested there.[^fowler-bg] |
| Cut-over | The step in which a tested version starts to serve live users.[^fowler-bg] Here it is the router switch. |
| Rollback | Switching the router back to the previous environment.[^fowler-bg] **Our reading:** it returns the old software and leaves the data as it is now. |
| Hot standby | **Our reading:** a second running system that can take over at once. Fowler says this technique uses the same basic mechanism.[^fowler-bg] |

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

## How to adopt it

1. Prepare two environments that are as identical as possible, with a switch in front of them.[^fowler-bg]
2. Deploy to the idle one and test there.[^fowler-bg]
3. Switch, and keep the old one ready until the new one has proved stable.[^fowler-bg]
4. Decide how to treat the database. One option is a read-only period around the cut-over.[^fowler-bg]

One variation shares a single database and switches only the web and domain layers.[^fowler-bg]

## How it goes wrong

- **Our reading:** the environments drift apart, so a test in the idle one stops predicting the live one. Fowler asks that they be as identical as possible.
- **Our reading:** a schema change that only the new version understands removes the way back. Fowler's answer is to deploy the schema change first.
- **Our reading:** nobody has decided what happens to transactions made after the switch, and the team finds out while rolling back.

## Problems it addresses

* `rollback-hard`: The previous environment keeps running, so switching the router back returns to the old version. (a study or report)[^fowler-bg]
* `recovery-untested`: Every release performs the same switch that a hot standby needs. (a study or report)[^fowler-bg]

## Problems it is named as not solving

* `bad-release-hits-everyone`: The router switch moves all incoming requests at once. (a study or report)[^fowler-bg]

## The rows the chooser weighs

* Fits `release-cadence=continuous`: The cut-over is quick and each release reuses the two environments in turn. (a study or report)[^fowler-bg]
* Fits `cost-of-late-change=high`: **Our reading:** A fast way back limits how long a faulty release stays live.

## Relations

* this used-with [Continuous Delivery](continuous-delivery.md): Humble used it on the 2005 project that began his work on continuous delivery.
* [Canary release](canary-release.md) confused-with this: Both can start the new version beside the old one with no users on it. A canary then moves users over in steps.
* [Immutable infrastructure](immutable-infrastructure.md) used-with this: Both bring up new instances beside the old ones before moving traffic.
* [Rolling deployment](rolling-deployment.md) alternative-to this: Blue-green keeps a full second copy and switches traffic to it instead of replacing instances in place.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^fowler-bg]: Martin Fowler (2010). [Blue Green Deployment](https://martinfowler.com/bliki/BlueGreenDeployment.html). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
