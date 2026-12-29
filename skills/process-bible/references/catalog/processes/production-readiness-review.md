# Production Readiness Review

`production-readiness-review` · practice · Delivery and operations · also called PRR, Production Readiness Check

A check of a service's reliability needs before a team accepts it into production or before it receives real traffic.

* This page as Markdown: https://process-bible.koeda.me/processes/production-readiness-review.md
* Origin: Google SRE, 2017
* Starter kit: [Start production readiness reviews](../kits/production-readiness-review.md)
* With AI (no-change-reported): The sources cited here describe no AI-specific change to the review.

## Words used here

| Word | What it means here |
|---|---|
| SRE | Site Reliability Engineering at Google, or a person or team doing it. This team can take over the production side of a service.[^engagement] |
| Engagement | **Our reading:** the working relationship between an SRE team and a service with its developers. |
| Onboarding | **Our reading:** the whole work of SRE taking a service on, of which the review is one part. |
| Pager | **Our reading:** the duty to answer alerts from production. Passing it to SRE means SRE now answers them. |
| SLO | **Our reading:** service level objective, the reliability target of a service. |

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

## How to adopt it

Google's handover version needs an SRE team. A lighter form is shown by Mercari, which publishes a reference version of its checklists.[^mercari]

1. Choose a level for the service; Mercari defines it by the service's SLO.[^mercari]
2. Meet the design checklist before development of the service begins.[^mercari]
3. Meet the pre-production checklist before deploying to production.[^mercari]
4. **Our reading:** record what shows that each item is met, and ask someone outside the owning team to check it.

## How it goes wrong

- **Too late.** The service is already serving at scale when problems surface.[^engagement]
- **Our reading:** boxes are ticked with nothing to show that the item is true.
- **Our reading:** a checklist copied from another company checks for tools you do not use. Mercari says some of its items are specific to Go, Kubernetes and Google Cloud.[^mercari]

## Problems it addresses

* `dev-ops-wall`: It must be passed before an SRE team accepts responsibility for a service in production. (the proposer's own material)[^engagement]
* `bad-release-hits-everyone`: Mercari's pre-production checklist has to be met before a microservice is deployed to production. (a study or report)[^mercari]

## Problems it is named as not solving

* `design-flaws-found-in-code`: A review of a launched service comes too late to change its design cheaply. (the proposer's own material)[^engagement]
* `regressions`: **Our reading:** It looks at a service at one time and does not check each later change.

## The rows the chooser weighs

* Fits `team-count=several`: **Our reading:** A handover from builders to operators needs an agreed bar.
* Strains `cost-of-late-change=high`: A review after launch finds problems when they are costly to change. (the proposer's own material)[^engagement]
* Strains `team-count=one`: **Our reading:** With no second team, the review can become a self-signed form.

## Relations

* this part-of [Site Reliability Engineering](site-reliability-engineering.md): Google's SRE book describes the review as the usual first step of SRE engagement with a service.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^engagement]: Acacio Cruz, Ashish Bhambhani (2017). [The Evolving SRE Engagement Model (Site Reliability Engineering, chapter 32)](https://sre.google/sre-book/evolving-sre-engagement-model/). Primary source, accessed 2026-12-27.

[^mercari]: Mercari (n.d.). [Production Readiness Checklist at Mercari](https://github.com/mercari/production-readiness-checklist). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
