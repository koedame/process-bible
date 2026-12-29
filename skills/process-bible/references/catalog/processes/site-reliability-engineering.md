# Site Reliability Engineering

`site-reliability-engineering` · framework · Delivery and operations · also called SRE

A way of running production services with software engineers, a numeric reliability target and a cap on operations work, described by Google.

* This page as Markdown: https://process-bible.koeda.me/processes/site-reliability-engineering.md
* Origin: Benjamin Treynor Sloss, 2003
* Starter kit: [Start Site Reliability Engineering](../kits/site-reliability-engineering.md)
* With AI (re-evaluated): DORA's 2024 report estimates that rising AI adoption goes with lower delivery stability.[^dora-2024]

## Words used here

| Word | What it means here |
|---|---|
| Operations work | Tickets, on-call and manual tasks.[^intro] |
| Error budget | One minus the availability target. It can be spent, for example on launches, as long as it is not overspent.[^intro] |
| Availability target | **Our reading:** how available the product side decides the service should be, short of 100%.[^intro] |
| Pager rotation | **Our reading:** the turns people take to answer alerts from production. |
| Postmortem | **Our reading:** a written review of an incident and the actions that follow from it. |

## What it solves

- **Arguments about speed and stability.** The product side sets an availability target. One minus that target is the error budget, which can be spent on anything, including launches, as long as it is not overspent.[^intro]
- **Operations work that swallows the week.** Google caps tickets, on-call and manual tasks at 50% of SREs' time and measures it.[^intro]
- **Software thrown over a wall.** Excess operations load is redirected to developers, including by putting them back into the pager rotation.[^intro]
- **Lessons lost after an outage.** Significant incidents get a postmortem, whether or not anyone was paged, in a blame-free culture.[^intro]

## What it does not solve

- **Our reading:** it does not say what the product should do. An availability target protects a service that may still be the wrong one.
- **Perfect reliability.** The book argues that 100% is the wrong target for almost everything, with pacemakers and anti-lock brakes as exceptions.[^intro]
- **Every service.** Google's SRE teams do not give close support to all of its services; others get documentation or consultation instead.[^engagement]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A service that runs for years | fits | **Our reading:** quarterly targets and engineering work on operations pay off over time. |
| Releases go out continuously | fits | The budget controls how fast releases go.[^risk] |
| Fixed-scope contract work | strains | **Our reading:** after handover there may be no standing team to hold the target. |
| One small team does everything | strains | **Our reading:** there is no one to hand excess operations work back to. |

## Strengths and weaknesses

- **Strength:** the two groups negotiate over release risk with a measured number that both agreed on.[^risk]
- **Strength:** the cap protects time for automation, which reduces later manual work.[^intro]
- **Weakness:** the book names hiring as a continuing challenge, because the bar for coding and system skills is high and the pool is small.[^intro]
- **Weakness:** stopping releases for the rest of a quarter needs management support. The book says a product team might not accept it unless it is mandated.[^intro]

## How to adopt it

**Our reading:** these five steps try SRE on one service first and widen only when that works.

1. Choose one service and agree on an availability target with the people who own the product.
2. Measure how the people who run it spend their time.
3. Agree on what happens when operations work passes half of the time, and when the budget is spent.
4. Write a postmortem for each significant incident and finish its actions.
5. Start the next service only when the first one has a target that people act on.

## How it goes wrong

- **No authority to stop a launch.** The book's account of self-policing developers depends on the SRE team being able to stop launches when the target is broken.[^risk]
- **Half-way adoption judged too early.** DORA's 2022 survey found that SRE practices did not predict better reliability until a team reached a certain level of adoption. It describes this as a J-curve.[^dora-2022]
- **Our reading:** a team renames its operations group to SRE and keeps the queue of manual work. Without the measurement and the cap, nothing changes.

## Problems it addresses

* `reliability-vs-features`: An agreed availability target leaves an error budget that releases may spend. (the proposer's own material)[^intro]
* `manual-chores-crowd-out-work`: Operations work is capped at 50% of SREs' time, and the excess goes back to the product developers. (the proposer's own material)[^intro]
* `dev-ops-wall`: Developers and the SRE team share one budget, and excess operations load flows back to developers. (the proposer's own material)[^intro]
* `failures-repeat`: Significant incidents get a blame-free written postmortem with actions. (the proposer's own material)[^intro]

## Problems it is named as not solving

* `building-unwanted-things`: **Our reading:** It sets how reliable a service should be and gives no method for choosing what the service should do.
* `legacy-rewrite-risk`: **Our reading:** It describes how to run a service and offers no plan for replacing an old system.

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: **Our reading:** Quarterly targets and project work pay off on a service that keeps running.
* Fits `release-cadence=continuous`: The error budget is a control on how fast releases go out. (the proposer's own material)[^risk]
* Strains `work-type=fixed-scope-contract`: **Our reading:** After handover there may be no standing team to hold an availability target.
* Strains `team-count=one`: **Our reading:** One team cannot give excess operations work back to anyone else.

## Relations

* this implements [DevOps](devops.md): Google's book says SRE can be seen as one particular way of doing DevOps, with some extensions of its own.
* [Blameless postmortem](blameless-postmortem.md) part-of this: Google's SRE book treats blame-free postmortems as part of how SRE works.
* [Error budget policy](error-budget-policy.md) part-of this: Google's SRE book introduces the error budget as the way SRE settles the conflict between release speed and stability.
* [Incident Command System for software incidents](incident-command-system-for-software-incidents.md) part-of this: Google describes its incident management in the SRE books and bases it on the Incident Command System.
* [On-call rotation](on-call-rotation.md) part-of this: Google's SRE book describes on-call as part of an SRE team's work, within limits on operations time.
* [Production Readiness Review](production-readiness-review.md) part-of this: Google's SRE book describes the review as the usual first step of SRE engagement with a service.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^intro]: Benjamin Treynor Sloss (2017). [Introduction (Site Reliability Engineering, chapter 1)](https://sre.google/sre-book/introduction/). Primary source, accessed 2026-12-27.

[^risk]: Marc Alvidrez (2017). [Embracing Risk (Site Reliability Engineering, chapter 3)](https://sre.google/sre-book/embracing-risk/). Primary source, accessed 2026-12-27.

[^engagement]: Acacio Cruz, Ashish Bhambhani (2017). [The Evolving SRE Engagement Model (Site Reliability Engineering, chapter 32)](https://sre.google/sre-book/evolving-sre-engagement-model/). Primary source, accessed 2026-12-27.

[^dora-2022]: DORA (2022). [Accelerate State of DevOps Report 2022](https://dora.dev/research/2022/dora-report/2022-dora-accelerate-state-of-devops-report.pdf). Field study or report, accessed 2026-12-27.

[^dora-2024]: DORA (2024). [Accelerate State of DevOps Report 2024](https://dora.dev/research/2024/dora-report/2024-dora-accelerate-state-of-devops-report.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
