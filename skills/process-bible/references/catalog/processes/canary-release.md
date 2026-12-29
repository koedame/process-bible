# Canary release

`canary-release` · practice · Delivery and operations · also called canary releasing, canarying, phased rollout, incremental rollout

A new version goes to a small part of production first, is compared with the old one, and then spreads or is rolled back.

* This page as Markdown: https://process-bible.koeda.me/processes/canary-release.md
* Origin: Danilo Sato (documenter), 2014
* Starter kit: [Start canary releases](../kits/canary-release.md)
* With AI (no-change-reported): The chapter on canarying in the Google SRE Workbook does not discuss AI agents.[^sre-canary]

## Words used here

| Word | What it means here |
|---|---|
| Canary | The part of the service that receives the change.[^sre-canary] |
| Control | The rest of the service, which does not receive the change and serves as the comparison.[^sre-canary] |
| Deployment | Putting the new version onto servers. Sato's first step deploys it to part of the infrastructure that no users are routed to yet.[^sato] |
| Rollout | Moving more users or servers to the new version in steps.[^sato] |
| A/B test | A way to test a hypothesis with variants, which can take days. A canary looks for problems and regressions.[^sato] |
| Service level indicator | **Our reading:** a measure of how well the service treats its users, such as the share of failed requests. |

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

## How to adopt it

1. Find a way to send part of the traffic to the new version, for example with load balancer weights.[^sre-canary]
2. Pick a few metrics that show user-visible problems. Service level indicators are a suggested starting point.[^sre-canary]
3. Compare the canary with the control at the same time, rather than the system before and after.[^sre-canary]
4. Start with a small stage and widen it after it passes.[^sre-canary]
5. Decide in advance that a failed comparison stops the rollout and rolls it back, or calls in a person.[^sre-canary]

## How it goes wrong

- **Too little traffic to judge.** A canary ended after a handful of requests gives no useful signal for a system with diverse requests.[^sre-canary]
- **Overlapping canaries.** Several canaries at once are harder to reason about and can contaminate each other's signals. The workbook strongly advises running one at a time.[^sre-canary]
- **Poorly chosen metrics.** Flaky or noisy checks can lead operators to disable or ignore the canary process.[^sre-canary]
- **Mixing it up with an A/B test.** Sato warns that an A/B test may take days to reach a significant result, while a canary rollout should finish in minutes or hours.[^sato]

## Problems it addresses

* `bad-release-hits-everyone`: Only a small part of the users or traffic meets the new version until it has been checked. (the proposer's own material)[^sato]
* `rollback-hard`: While the old version still runs, rolling back means routing users to it again. (the proposer's own material)[^sato]

## Problems it is named as not solving

* `regressions`: **Our reading:** A canary limits how far a regression spreads. It does not remove it, and only what the team watches can reveal it.

## The rows the chooser weighs

* Fits `release-cadence=continuous`: The Google SRE Workbook says canarying can give confidence in frequent releases, with shorter canaries the more often you deploy. (a study or report)[^sre-canary]
* Strains `release-cadence=single-delivery`: **Our reading:** With one delivery there is no running service to move over in steps.

## Relations

* this confused-with [Blue-green deployment](blue-green-deployment.md): Both can start the new version beside the old one with no users on it. A canary then moves users over in steps.
* [Chaos engineering](chaos-engineering.md) confused-with this: Both use a share of live traffic. Netflix engineers note that canary analysis of new code is not guaranteed to exercise the paths that handle failures in non-critical services.
* [Dark launching](dark-launching.md) confused-with this: Some people say dark launch when they mean a canary, which shows the change to a few users.
* [Feature toggles](feature-toggles.md) used-with this: The same switch can turn a change on for a small group of users first.
* [Progressive delivery](progressive-delivery.md) used-with this: Canarying is one of the skills Governor names when he introduces the term.
* [Rolling deployment](rolling-deployment.md) confused-with this: Both change a service in parts. A canary holds a part back to compare it with the rest before going on.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^sato]: Danilo Sato (2014). [Canary Release](https://martinfowler.com/bliki/CanaryRelease.html). Primary source, accessed 2026-12-27.

[^sre-canary]: Alec Warner, Štěpán Davidovič (2018). [Canarying Releases (Site Reliability Workbook, chapter 16)](https://sre.google/workbook/canarying-releases/). Field study or report, accessed 2026-12-27.

[^schermann]: Gerald Schermann, Jürgen Cito, Philipp Leitner, Uwe Zdun, Harald C. Gall (2018). [We're Doing It Live: A Multi-Method Empirical Study on Continuous Experimentation](https://eprints.cs.univie.ac.at/5953/1/paper-1.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
