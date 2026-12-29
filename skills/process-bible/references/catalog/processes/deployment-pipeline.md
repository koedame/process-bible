# Deployment pipeline

`deployment-pipeline` · practice · Delivery and operations · also called build pipeline, staged build

Each change in version control is built once and then passes through automated and manual stages toward production.

* This page as Markdown: https://process-bible.koeda.me/processes/deployment-pipeline.md
* Origin: Jez Humble, Chris Read, Dan North, 2006
* Starter kit: [Start a deployment pipeline](../kits/deployment-pipeline.md)
* With AI (no-change-reported): The pages that define it do not mention AI coding agents.[^fowler-dp]

## Words used here

| Word | What it means here |
|---|---|
| Build | Here, the whole automated run that the pipeline breaks into stages.[^fowler-dp] **Our reading:** it is more than compiling. |
| Stage | One step of that run, automatic or waiting for a person to approve. Each stage gives more confidence.[^fowler-dp] |
| Commit stage | The first stage, which creates deployable packages and runs unit tests and other checks in a few minutes.[^humble-patterns] |
| Package | The deployable file that is built once and then used in every environment.[^humble-patterns] |
| Smoke test | A script run with a deployment to check that the application is running and its dependencies are available.[^humble-patterns] |
| Test double | A stand-in for a slow service while the fast tests run.[^fowler-ci] |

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

## How to adopt it

1. Model the current delivery process as a pipeline and look for bottlenecks and chances to automate.[^fowler-dp]
2. A simple version has two stages. The first compiles and runs fast tests with slow services replaced by test doubles. The second tests against a real database.[^fowler-ci]
3. Build once, deploy the same way to every environment, and smoke test each deployment.[^humble-patterns]
4. Keep the environments similar, with the same operating system and middleware versions.[^humble-patterns]

## How it goes wrong

- **A package rebuilt per environment.** Then what reaches production is not what was tested. Humble advises building packages only once.[^humble-patterns]
- **A first stage that is slow.** Fowler says the commit build has to be done quickly, and has to be stable enough for others to work on.[^fowler-ci]
- **A later failure that teaches nothing.** When a later stage finds a bug, Fowler advises adding a test to the commit build where possible.[^fowler-ci]
- **A broken commit stage that people build on.** Humble says it must be fixed immediately.[^humble-patterns]

## Problems it addresses

* `slow-pipeline`: A short first stage gives fast feedback, and slower checks run in later stages. (a study or report)[^fowler-dp]
* `environments-drift`: Environments are configured from files in version control and deployed to in the same way. (the proposer's own material)[^humble-patterns]

## Problems it is named as not solving

* `test-coverage-unknown`: **Our reading:** A stage is only as good as the checks put into it.

## The rows the chooser weighs

* Fits `release-cadence=continuous`: Every passing commit stage triggers the next step, so changes keep moving. (the proposer's own material)[^humble-patterns]
* Fits `audit=traceability-required`: Fowler says a pipeline should give visibility of the flow of changes with a thorough audit trail. (a study or report)[^fowler-dp]

## Relations

* this part-of [Continuous Delivery](continuous-delivery.md): Humble calls it the key pattern introduced in continuous delivery.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^fowler-ci]: Martin Fowler (2024). [Continuous Integration](https://martinfowler.com/articles/continuousIntegration.html). Primary source, accessed 2026-12-27.

[^fowler-dp]: Martin Fowler (2013). [Deployment Pipeline](https://martinfowler.com/bliki/DeploymentPipeline.html). Commentary, accessed 2026-12-27.

[^humble-patterns]: Jez Humble (n.d.). [Patterns](https://continuousdelivery.com/implementing/patterns/). Primary source, accessed 2026-12-27.

[^shahin-slr]: Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu (2017). [Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices](https://arxiv.org/abs/1703.07019). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
