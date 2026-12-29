# Continuous Delivery

`continuous-delivery` · practice · Delivery and operations

Software is kept in a state where it can be released to production at any time, and the business chooses when to release it.

* This page as Markdown: https://process-bible.koeda.me/processes/continuous-delivery.md
* Origin: Jez Humble, Dave Farley, 2010
* Starter kit: [Start Continuous Delivery](../kits/continuous-delivery.md)
* With AI (no-change-reported): The pages by Fowler and Humble cited here do not mention AI coding agents.[^fowler-cd]

## What people mean by it

The name is sometimes used for [Continuous Deployment](continuous-deployment.md), where every change that passes the pipeline goes to production automatically. Continuous Delivery means the team is able to deploy often and may choose not to.[^fowler-cd]

| What "we do continuous delivery" can mean | How to tell | What to expect |
|---|---|---|
| Any good build could go to users, and the business decides when | A sponsor could ask for the current version in production at short notice without alarm | Releases follow the schedule the business chooses[^humble-vs][^fowler-cd] |
| Every change that passes goes to production | Nobody chooses which passing version to release | Many production deployments a day. Fowler calls this Continuous Deployment[^fowler-cd] |

**Our reading:** ask who decides whether the version that passed this morning reaches users, and whether it could go now if they said yes. The answer separates the two, and also shows a pipeline whose builds are not yet releasable.

## Words used here

| Word | What it means here |
|---|---|
| Deploy | To put a build into an environment, which may be a test environment. Humble says deployment does not imply release.[^humble-vs] |
| Release | To give a build to users. Here the business chooses when.[^humble-vs] |
| Deployable | Ready to go to production. The software is kept that way throughout its life, and not only near a release date.[^fowler-cd] |
| Production-like environment | An environment identical to production, within the bounds of reason.[^humble-vs] |
| Done | Working in production. Where not every build is released, a story is at least tested, demonstrated in a production-like environment and deployable.[^humble-vs] |

## What it solves

- **Risky releases.** Smaller changes are deployed, so less can go wrong and a problem is easier to fix.[^fowler-cd]
- **Progress nobody can believe.** A change deployed to a production-like environment is better evidence than a developer declaring it done.[^fowler-cd]
- **A release date set by IT.** Any build could be released by an automated process when the business chooses.[^humble-vs]

## What it does not solve

- **Knowing what users want.** Fowler lists user feedback as a benefit and says it does require continuous deployment, possibly to a subset of users.[^fowler-cd]
- **Our reading:** it does not decide who may release, or when. It removes technical obstacles and leaves that decision with people.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| The business wants to choose its release dates | fits | Every good build could be released at the push of a button.[^humble-vs] |
| Software shipped as a product that customers install | fits | Humble says there may be business reasons not to release every build, and a team could still do regular early access builds.[^humble-vs] |
| Components that must be released together | strains | Humble says such deployments need orchestration, many hand-offs and often scheduled downtime.[^humble-arch] |
| A large monolith | strains | The study interviewed 21 practitioners from 19 organizations, and 15 of them named a monolith as a barrier. The authors conclude that monoliths and continuous delivery are not incompatible by nature.[^shahin-arch] |

## Strengths and weaknesses

- **Strength:** it separates the technical ability to release from the business decision to do so.[^humble-vs]
- **Weakness:** it asks for extensive automation and close work between everyone involved in delivery.[^fowler-cd]
- **Weakness:** a review of 69 papers lists cost, long-running tests and doubt about the benefits among the challenges of adopting continuous practices.[^shahin-slr]

## How to adopt it

1. Integrate with [Continuous Integration](continuous-integration.md) first. Humble calls it the first priority for an organization starting on continuous delivery.[^humble-ci]
2. Model the current delivery process as a [deployment pipeline](deployment-pipeline.md) and look for bottlenecks.[^fowler-dp]
3. Automate deployment, and use the same process for every environment.[^humble-patterns]
4. Test whether a business sponsor could ask for the current version in production at a moment's notice without alarm.[^fowler-cd]

## How it goes wrong

- **Our reading:** releasable in name. If a release still needs a stabilization week, the software was not deployable throughout its life.
- **No production-like environment.** The same review reports difficulty in building one as a challenge.[^shahin-slr]
- **Our reading:** new features win over a broken build or a failed deployment. Fowler's second sign is that the team puts deployability first.

## Problems it addresses

* `releases-rare`: Changes are kept releasable, so a release can be small and made when the business wants it. (a study or report)[^fowler-cd]
* `unfinished-counted-done`: Work is done when it is working in production, or at least tested, demonstrated in a production-like environment and deployable. (the proposer's own material)[^humble-vs]

## Problems it is named as not solving

* `building-unwanted-things`: Feedback from users needs the software to reach users, which being releasable does not do. (a study or report)[^fowler-cd]

## The rows the chooser weighs

* Fits `release-cadence=periodic`: A business may prefer a slower rate of release and still keep every build releasable. (a study or report)[^fowler-cd]
* Fits `work-type=new-product`: A review of 69 papers reports that continuous practices have been applied to new and to maintenance projects. (a study or report)[^shahin-slr]

## Relations

* this derived-from [Continuous Integration](continuous-integration.md): Fowler says it builds on Continuous Integration and adds the final stages needed for production.
* [Blue-green deployment](blue-green-deployment.md) used-with this: Humble used it on the 2005 project that began his work on continuous delivery.
* [Branch by abstraction](branch-by-abstraction.md) used-with this: Keeping the system building and running at all times lets releases continue during the replacement.
* [Continuous Deployment](continuous-deployment.md) confused-with this: Delivery keeps each change releasable and leaves the release to people, while deployment releases every change that passes.
* [Deployment pipeline](deployment-pipeline.md) part-of this: Humble calls it the key pattern introduced in continuous delivery.
* [DevOps](devops.md) used-with this: Many authors closely relate the two, a 2019 survey reports.
* [GitOps](gitops.md) used-with this: The glossary contrasts its reconciliation with the triggers of traditional CI/CD.
* [Lean Software Development](lean-software-development.md) used-with this: A 2019 essay calls the CI/CD pipeline the technical enabler of lean in software engineering.
* [Progressive delivery](progressive-delivery.md) derived-from this: Governor calls continuous integration and delivery the basis of modern development and says some of the ideas were arguably already there.
* [Release train](release-train.md) alternative-to this: Fowler presents trains as a step that a team may later abandon for continuous delivery.

## Comparisons, combinations and tools

* Comparison: [Continuous Delivery and Continuous Deployment](../compare/continuous-delivery-vs-continuous-deployment.md)
* Combination: [Trunk-Based Development with Feature toggles and Continuous Delivery](../combine/releasing-from-the-trunk.md)

## Sources

[^fowler-cd]: Martin Fowler (2013). [Continuous Delivery](https://martinfowler.com/bliki/ContinuousDelivery.html). Commentary, accessed 2026-12-27.

[^fowler-dp]: Martin Fowler (2013). [Deployment Pipeline](https://martinfowler.com/bliki/DeploymentPipeline.html). Primary source, accessed 2026-12-27.

[^humble-ci]: Jez Humble (n.d.). [Continuous Integration](https://continuousdelivery.com/foundations/continuous-integration/). Primary source, accessed 2026-12-27.

[^humble-patterns]: Jez Humble (n.d.). [Patterns](https://continuousdelivery.com/implementing/patterns/). Primary source, accessed 2026-12-27.

[^humble-vs]: Jez Humble (2010). [Continuous Delivery vs Continuous Deployment](https://continuousdelivery.com/2010/08/continuous-delivery-vs-continuous-deployment/). Primary source, accessed 2026-12-27.

[^humble-arch]: Jez Humble (n.d.). [Architecture](https://continuousdelivery.com/implementing/architecture/). Primary source, accessed 2026-12-27.

[^shahin-slr]: Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu (2017). [Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices](https://arxiv.org/abs/1703.07019). Field study or report, accessed 2026-12-27.

[^shahin-arch]: Mojtaba Shahin, Mansooreh Zahedi, Muhammad Ali Babar, Liming Zhu (2018). [An Empirical Study of Architecting for Continuous Delivery and Deployment](https://arxiv.org/abs/1808.08796). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
