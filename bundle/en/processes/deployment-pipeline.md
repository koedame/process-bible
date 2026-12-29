---
type: Process
title: Deployment pipeline
description: Each change in version control is built once and then passes through automated and manual stages toward production.
x-pb-id: deployment-pipeline
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-aliases: [build pipeline, staged build]
x-pb-origin:
  by: [Jez Humble, Chris Read, Dan North]
  year: 2006
  source: humble-patterns
x-pb-relations:
  - to: continuous-delivery
    type: part-of
    note: Humble calls it the key pattern introduced in continuous delivery.
x-pb-solves:
  - problem: slow-pipeline
    how: A short first stage gives fast feedback, and slower checks run in later stages.
    evidence: field
    source: fowler-dp
  - problem: environments-drift
    how: Environments are configured from files in version control and deployed to in the same way.
    evidence: origin
    source: humble-patterns
x-pb-does-not-solve:
  - problem: test-coverage-unknown
    how: A stage is only as good as the checks put into it.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: Every passing commit stage triggers the next step, so changes keep moving.
    evidence: origin
    source: humble-patterns
  - when: { audit: traceability-required }
    effect: fits
    why: Fowler says a pipeline should give visibility of the flow of changes with a thorough audit trail.
    evidence: field
    source: fowler-dp
x-pb-ai-era:
  status: no-change-reported
  summary: The pages that define it do not mention AI coding agents.
  source: fowler-dp
x-pb-sources:
  - key: fowler-ci
    title: "Continuous Integration"
    author: Martin Fowler
    year: 2024
    url: https://martinfowler.com/articles/continuousIntegration.html
    kind: primary
    accessed: 2026-12-27
  - key: fowler-dp
    title: "Deployment Pipeline"
    author: Martin Fowler
    year: 2013
    url: https://martinfowler.com/bliki/DeploymentPipeline.html
    kind: commentary
    accessed: 2026-12-27
  - key: humble-patterns
    title: "Patterns"
    author: Jez Humble
    year: n.d.
    url: https://continuousdelivery.com/implementing/patterns/
    kind: primary
    accessed: 2026-12-27
  - key: shahin-slr
    title: "Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices"
    author: [Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu]
    year: 2017
    url: https://arxiv.org/abs/1703.07019
    kind: field
    accessed: 2026-12-27
  - key: ghaleb
    title: "When AI Agents Touch CI/CD Configurations: Frequency and Success"
    author: Taher A. Ghaleb
    year: 2026
    url: https://arxiv.org/abs/2601.17413
    kind: field
    accessed: 2026-12-27
x-pb-kit: deployment-pipeline
x-pb-reviewed: 2026-12-27
---
A deployment pipeline breaks the build into stages, each giving more confidence, usually at the cost of more time.[^fowler-dp] Every change in version control starts a run that creates deployable packages and tests them on the way to production.[^humble-patterns]

## At a glance

![Three builds enter a row of stages on a time axis: a short commit stage, a longer automated test stage, a manual check and production; one build is rejected at the commit stage, one at the automated tests, and one is released](deployment-pipeline.svg)

Time runs from left to right, and each box is a stage as wide as it is slow. The first stage usually compiles, and the early stages can find most problems. Later stages are slower and probe further.[^fowler-dp] A build that fails stops where it failed. Only what passes every stage is deployed to production, and it is the same package that was built at the start.[^humble-patterns]

## Words used here

| Word | What it means here |
|---|---|
| Build | Here, the whole automated run that the pipeline breaks into stages.[^fowler-dp] **Our reading:** it is more than compiling. |
| Stage | One step of that run, automatic or waiting for a person to approve. Each stage gives more confidence.[^fowler-dp] |
| Commit stage | The first stage, which creates deployable packages and runs unit tests and other checks in a few minutes.[^humble-patterns] |
| Package | The deployable file that is built once and then used in every environment.[^humble-patterns] |
| Smoke test | A script run with a deployment to check that the application is running and its dependencies are available.[^humble-patterns] |
| Test double | A stand-in for a slow service while the fast tests run.[^fowler-ci] |

## Where it comes from

Humble writes that the pattern emerged from several ThoughtWorks projects that struggled with fragile, manual processes for preparing environments and deploying to them. On one, the first deployment to production took an entire weekend. Dan North, Chris Read and Humble described it in a paper for the Agile 2006 conference.[^humble-patterns]

Humble and Dave Farley describe it at length in chapter 5 of *Continuous Delivery*.[^humble-patterns] This page draws on web pages by Fowler and Humble, not on the book.

## What it solves

- **Slow feedback from a complete test run.** Splitting the build into stages lets fast checks report first.[^fowler-dp]
- **Manual, fragile deployment.** The aim is a scripted deployment to any environment, performed on demand in minutes.[^humble-patterns]
- **No view of where a change is.** A pipeline should show everyone the flow of changes and leave an audit trail.[^fowler-dp]

## What it does not solve

- **Problems no stage looks for.** The pipeline's job is to detect changes that would cause trouble in production, which can include performance, security and usability problems.[^fowler-dp] **Our reading:** it detects only what its stages check.
- **Our reading:** it does not make components independent. A system that must be released as one still moves through the pipeline as one.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A slow, comprehensive test suite | fits | Stages keep the first answer fast while the slow tests still run.[^fowler-dp] |
| Installed software, firmware or mainframes | fits | Humble says the pattern has been applied there too.[^humble-patterns] |
| Checks that cannot be automated | fits | Later stages may include manual checks, and a stage may wait for a person to approve.[^fowler-dp] |
| Tools that are vulnerable or unreliable | strains | A review of 69 papers reports both among the obstacles in build and deployment tools.[^shahin-slr] |

## Strengths and weaknesses

- **Strength:** it ties configuration management, integration, testing and deployment automation into one path.[^humble-patterns]
- **Weakness:** the same review lists upgrading infrastructure and training among the costs of adoption.[^shahin-slr]
- **Our reading:** the pipeline becomes a system of its own, with failures of its own, and someone has to look after it.

## How it goes wrong

- **A package rebuilt per environment.** Then what reaches production is not what was tested. Humble advises building packages only once.[^humble-patterns]
- **A first stage that is slow.** Fowler says the commit build has to be done quickly, and has to be stable enough for others to work on.[^fowler-ci]
- **A later failure that teaches nothing.** When a later stage finds a bug, Fowler advises adding a test to the commit build where possible.[^fowler-ci]
- **A broken commit stage that people build on.** Humble says it must be fixed immediately.[^humble-patterns]

## How to adopt it

1. Model the current delivery process as a pipeline and look for bottlenecks and chances to automate.[^fowler-dp]
2. A simple version has two stages. The first compiles and runs fast tests with slow services replaced by test doubles. The second tests against a real database.[^fowler-ci]
3. Build once, deploy the same way to every environment, and smoke test each deployment.[^humble-patterns]
4. Keep the environments similar, with the same operating system and middleware versions.[^humble-patterns]

## How it relates

It is the central pattern of [Continuous Delivery](continuous-delivery.md).[^humble-patterns] Its first stage can be the commit build of [Continuous Integration](continuous-integration.md).[^fowler-ci]

## What changes with AI

The pages that define the pipeline do not mention AI coding agents.[^fowler-dp][^humble-patterns]

- A study of 8,031 pull requests by coding agents that changed YAML files found that YAML made up 3.25% of their file changes, and about a third of the YAML changes concerned CI/CD configuration. Pull requests that changed CI/CD files were merged slightly less often, 67.77% against 71.80%, except for Copilot. Build success rates were comparable.[^ghaleb]
- **Our reading:** a change to the pipeline changes what every later change is checked against. Review it as such, whoever wrote it.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^fowler-ci]: Martin Fowler (2024). [Continuous Integration](https://martinfowler.com/articles/continuousIntegration.html). Primary source, accessed 2026-12-27.

[^fowler-dp]: Martin Fowler (2013). [Deployment Pipeline](https://martinfowler.com/bliki/DeploymentPipeline.html). Commentary, accessed 2026-12-27.

[^humble-patterns]: Jez Humble (n.d.). [Patterns](https://continuousdelivery.com/implementing/patterns/). Primary source, accessed 2026-12-27.

[^shahin-slr]: Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu (2017). [Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices](https://arxiv.org/abs/1703.07019). Field study or report, accessed 2026-12-27.

[^ghaleb]: Taher A. Ghaleb (2026). [When AI Agents Touch CI/CD Configurations: Frequency and Success](https://arxiv.org/abs/2601.17413). Field study or report, accessed 2026-12-27.
