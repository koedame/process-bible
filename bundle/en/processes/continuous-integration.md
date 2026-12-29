---
type: Process
title: Continuous Integration
description: Each developer merges their work into a shared mainline at least daily, and an automated build with tests checks every integration.
x-pb-id: continuous-integration
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-aliases: [CI]
x-pb-origin:
  by: [Kent Beck]
  year: 1999
  source: abrahamsson-2002
x-pb-relations:
  - to: extreme-programming
    type: part-of
    note: A 2002 review lists it among the practices of Extreme Programming, following Kent Beck.
x-pb-solves:
  - problem: late-integration
    how: Work reaches the mainline at least daily, so a conflict is found while little has changed.
    evidence: field
    source: fowler-ci
  - problem: regressions
    how: Every push to the mainline is built and tested, so a failure points at the latest push.
    evidence: field
    source: fowler-ci
x-pb-does-not-solve:
  - problem: test-coverage-unknown
    how: A green build reports on the tests that exist, and the practice relies on the team to write good ones.
    evidence: field
    source: fowler-ci
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: Fowler says it suits a team that works full-time on a product.
    evidence: field
    source: fowler-ci
  - when: { work-type: maintenance-operations }
    effect: fits
    why: A review of 69 papers reports that continuous practices have been applied to maintenance projects as well as new ones.
    evidence: field
    source: shahin-slr
x-pb-ai-era:
  status: no-change-reported
  summary: Fowler's 2024 revision of the article does not mention AI coding agents.
  source: fowler-ci
x-pb-sources:
  - key: abrahamsson-2002
    title: "Agile Software Development Methods: Review and Analysis"
    author: [Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta]
    year: 2002
    url: https://arxiv.org/abs/1709.08439
    kind: commentary
    accessed: 2026-12-27
  - key: fowler-ci
    title: "Continuous Integration"
    author: Martin Fowler
    year: 2024
    url: https://martinfowler.com/articles/continuousIntegration.html
    kind: field
    accessed: 2026-12-27
  - key: fowler-cd
    title: "Continuous Delivery"
    author: Martin Fowler
    year: 2013
    url: https://martinfowler.com/bliki/ContinuousDelivery.html
    kind: primary
    accessed: 2026-12-27
  - key: humble-ci
    title: "Continuous Integration"
    author: Jez Humble
    year: n.d.
    url: https://continuousdelivery.com/foundations/continuous-integration/
    kind: primary
    accessed: 2026-12-27
  - key: shahin-slr
    title: "Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices"
    author: [Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu]
    year: 2017
    url: https://arxiv.org/abs/1703.07019
    kind: field
    accessed: 2026-12-27
  - key: felidre
    title: "Continuous Integration Theater"
    author: [Wagner Felidré, Leonardo Furtado, Daniel A. da Costa, Bruno Cartaxo, Gustavo Pinto]
    year: 2019
    url: https://arxiv.org/abs/1907.01602
    kind: field
    accessed: 2026-12-27
  - key: elazhary
    title: "Uncovering the Benefits and Challenges of Continuous Integration Practices"
    author: [Omar Elazhary, Colin Werner, Ze Shi Li, Derek Lowlind, Neil A. Ernst, Margaret-Anne Storey]
    year: 2021
    url: https://arxiv.org/abs/2103.04251
    kind: field
    accessed: 2026-12-27
  - key: bernardo
    title: "The Impact of a Continuous Integration Service on the Delivery Time of Merged Pull Requests"
    author: [João Helis Bernardo, Daniel Alencar da Costa, Uirá Kulesza, Christoph Treude]
    year: 2023
    url: https://arxiv.org/abs/2305.16365
    kind: field
    accessed: 2026-12-27
  - key: ehsani
    title: "Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub"
    author: [Ramtin Ehsani, Sakshi Pathak, Shriya Rawal, Abdullah Al Mujahid, Mia Mohammad Imran, Preetha Chatterjee]
    year: 2026
    url: https://arxiv.org/abs/2601.15195
    kind: field
    accessed: 2026-12-27
x-pb-kit: continuous-integration
x-pb-reviewed: 2026-12-27
---
In Continuous Integration, everyone on a team merges their work into one shared codebase at least once a day. A build that runs the tests checks each merge, so a clash between changes shows up soon.[^fowler-ci]

## At a glance

![Two ways of integrating on one time axis: above, two developers fork from the mainline and merge back every day; below, one long branch merges once at the end, followed by a long stretch of integration work](continuous-integration.svg)

Time runs from left to right over the same days in both rows. In the upper row each branch is short: a developer's work returns to the mainline within a day, where a build checks it.[^fowler-ci] In the lower row the work stays apart until the feature is finished, so all of the combining arrives at once.[^humble-ci]

## What people mean by it

The name is used for a daily habit and also for the server that runs the builds. Fowler calls it a common confusion to think that running such a tool is what Continuous Integration is about, and traces it to the name "Continuous Integration Services".[^fowler-ci]

| What "we do CI" can mean | How to tell | What to expect |
|---|---|---|
| Everyone merges into the mainline at least daily | Nobody holds more than about a day of unmerged work | Conflicts show up while they are small.[^fowler-ci] |
| A service builds every feature branch | Branches pull from the mainline and build green, but stay unmerged until the feature is done | Changes are tested, but branches can still drift apart. Fowler calls this semi-integration.[^fowler-ci] |

Humble offers a three-part check: everyone pushes to trunk daily, every commit runs the unit tests, and a broken build is typically fixed within 10 minutes. In his experience, less than 20% of teams that think they do Continuous Integration pass it.[^humble-ci]

**Our reading:** ask how long a finished line of code waits before it is on the mainline. If the answer is a week, the build service is still worth keeping, but the daily merge is the part left to add.

## Words used here

| Word | What it means here |
|---|---|
| Mainline | The one branch that everybody shares, holding the product as it stands now.[^fowler-ci] |
| Trunk | Another name some teams give the mainline branch.[^fowler-ci] Humble's check uses this word.[^humble-ci] |
| Integrate | To combine your work with your colleagues' work in the shared codebase, here at least daily.[^fowler-ci] |
| Build | An automated run that compiles the product and tests it, to detect integration errors.[^fowler-ci] **Our reading:** it is more than compiling. |
| Self-testing code | Code that comes with a test suite comprehensive enough to catch many bugs before each integration.[^fowler-ci] |
| Broken build | **Our reading:** a build in which compiling or a test fails. Fowler asks for a broken mainline build to be fixed immediately.[^fowler-ci] |

## Where it comes from

Fowler writes that Kent Beck developed Continuous Integration as part of Extreme Programming in the 1990s, when integrating just before release was the norm. Some people credit Grady Booch with the term, but he used it in a single sentence and did not treat it as a defined practice.[^fowler-ci] A 2002 review sums up the practice as Beck described it for Extreme Programming: new code is integrated into the code base as soon as it is ready, so the system is built many times a day.[^abrahamsson-2002]

Fowler published his first article on it in 2000 and revised it in 2006 and 2024.[^fowler-ci]

## What it solves

- **Integration that nobody can estimate.** Small, frequent integrations replace a phase at the end whose length nobody knows.[^fowler-ci]
- **Conflicts found weeks late.** When developers commit a few hours apart, a clash shows up hours after it arises, while it is still easy to fix.[^fowler-ci]
- **Hard-to-trace failures.** Each push is built, so a failed build points at the latest push.[^fowler-ci]
- **Refactoring that collides.** Fowler argues that frequent integration lets one person restructure code without leaving others with weeks of merging.[^fowler-ci]

## What it does not solve

- **The quality of the tests.** Fowler calls self-testing code a necessary prerequisite, and says that without a strong test suite a team will run into all sorts of trouble.[^fowler-ci]
- **The path to production.** Continuous Integration usually means integrating, building and testing in the development environment. Continuous Delivery deals with the final stages before production.[^fowler-cd]
- **Faster delivery by itself.** A study looked at 87 GitHub projects that adopted the Travis CI service. Delivery time of merged pull requests changed significantly in 72, and they were delivered more quickly in only 37 of those.[^bernardo] The study measured the adoption of a service, which is not the whole practice.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A team working full-time on one product | fits | Fowler says it suits this better than an open-source project with many part-time contributors.[^fowler-ci] |
| An open-source project with one or two maintainers and many occasional contributors | strains | Fowler says Continuous Integration is not plausible there, though integrating more often can still help.[^fowler-ci] |
| A team without automated tests | strains | Fowler says it will not work without self-testing code.[^fowler-ci] |
| A build that must talk to services outside the pipeline | strains | In a study of three software-as-a-service companies, one of them had some projects where this could lengthen the build considerably.[^elazhary] |

## Strengths and weaknesses

- **Strength:** it lowers the risk that integration delays a release, because little unintegrated work is left at the end.[^fowler-ci]
- **Weakness:** large features have to be broken into small steps, and Humble says they take longer to complete.[^humble-ci]
- **Weakness:** unfinished code reaches the mainline, so the team needs ways to keep it from taking effect, such as adding the interface last or using feature flags.[^fowler-ci]
- **Our reading:** the daily push is the part that is easiest to skip, because a build server can run without it.

## How it goes wrong

- **A server stands in for the practice.** Building feature branches on a CI service leaves work unintegrated. Fowler calls that semi-integration.[^fowler-ci]
- **Commits are rare.** A study of 1,270 open-source projects using Travis CI counted 748, about 60%, with fewer commits per weekday than the average of 2.36.[^felidre]
- **The build stays broken.** In the same study, 85% of the projects had at least one build break that stayed unfixed for over four days.[^felidre]
- **Tests are dropped as unreliable.** One company in the three-company study stopped running end-to-end and smoke tests in its build because of false positives.[^elazhary]

## How to adopt it

1. Keep everything needed to build the product in version control, with one mainline.[^fowler-ci]
2. Make one command build and test it.[^fowler-ci]
3. Run that build on every push to the mainline, and fix or revert a failure at once.[^fowler-ci]
4. Keep the build fast. Fowler cites the Extreme Programming guideline of ten minutes.[^fowler-ci]
5. If branches live for ten days, first cut them to five.[^fowler-ci]

## How it relates

It began as a practice of [Extreme Programming](extreme-programming.md).[^fowler-ci] In general, Fowler sees [Trunk-Based Development](trunk-based-development.md) as a synonym for it.[^fowler-ci] Continuous Delivery builds on it.[^fowler-cd]

## What changes with AI

The 2024 revision of Fowler's article does not mention AI coding agents.[^fowler-ci]

- A study of 33,000 pull requests written by five coding agents found that each additional failed CI check lowered the odds of a merge by about 15%.[^ehsani] This is an association in open-source projects and does not show that the failure caused the rejection.
- **Our reading:** agents can produce changes faster than a slow build can check them. The ten-minute guideline and a mainline that stays green matter more when more changes arrive.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^abrahamsson-2002]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis](https://arxiv.org/abs/1709.08439). Commentary, accessed 2026-12-27.

[^fowler-ci]: Martin Fowler (2024). [Continuous Integration](https://martinfowler.com/articles/continuousIntegration.html). Field study or report, accessed 2026-12-27.

[^fowler-cd]: Martin Fowler (2013). [Continuous Delivery](https://martinfowler.com/bliki/ContinuousDelivery.html). Primary source, accessed 2026-12-27.

[^humble-ci]: Jez Humble (n.d.). [Continuous Integration](https://continuousdelivery.com/foundations/continuous-integration/). Primary source, accessed 2026-12-27.

[^shahin-slr]: Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu (2017). [Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices](https://arxiv.org/abs/1703.07019). Field study or report, accessed 2026-12-27.

[^felidre]: Wagner Felidré, Leonardo Furtado, Daniel A. da Costa, Bruno Cartaxo, Gustavo Pinto (2019). [Continuous Integration Theater](https://arxiv.org/abs/1907.01602). Field study or report, accessed 2026-12-27.

[^elazhary]: Omar Elazhary, Colin Werner, Ze Shi Li, Derek Lowlind, Neil A. Ernst, Margaret-Anne Storey (2021). [Uncovering the Benefits and Challenges of Continuous Integration Practices](https://arxiv.org/abs/2103.04251). Field study or report, accessed 2026-12-27.

[^bernardo]: João Helis Bernardo, Daniel Alencar da Costa, Uirá Kulesza, Christoph Treude (2023). [The Impact of a Continuous Integration Service on the Delivery Time of Merged Pull Requests](https://arxiv.org/abs/2305.16365). Field study or report, accessed 2026-12-27.

[^ehsani]: Ramtin Ehsani, Sakshi Pathak, Shriya Rawal, Abdullah Al Mujahid, Mia Mohammad Imran, Preetha Chatterjee (2026). [Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull Requests in GitHub](https://arxiv.org/abs/2601.15195). Field study or report, accessed 2026-12-27.
