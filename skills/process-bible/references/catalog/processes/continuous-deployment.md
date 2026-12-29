# Continuous Deployment

`continuous-deployment` · practice · Delivery and operations

Every change that passes the automated tests is deployed to production without anyone deciding to release it.

* This page as Markdown: https://process-bible.koeda.me/processes/continuous-deployment.md
* Origin: Timothy Fitz, 2009
* Starter kit: [Start Continuous Deployment](../kits/continuous-deployment.md)
* With AI (no-change-reported): The sources that define it, from 2009 to 2013, predate AI coding agents.[^fowler-cd]

## Words used here

| Word | What it means here |
|---|---|
| Deploy | Here, to production, so that users get each passing change.[^humble-vs] **Our reading:** elsewhere the word can mean installing into a test environment, or shipping code that users cannot yet see. |
| Release | To give a build to users. Humble says "continuous release" might have been a more accurate name for the practice.[^humble-vs] |
| Commit | One change saved to version control. Fitz asks for each one to be deployed to production instantly.[^fitz-cd] |
| Pipeline | The automated path of checks that every change goes through on its way to production.[^fowler-cd] |
| Feature flags | **Our reading:** switches that keep unfinished work from users although its code is in production. |

## What it solves

- **Failures found long after their cause.** Fitz argues that the closer a failure is to the change that caused it, the more information there is to correct it.[^fitz-cd]
- **Big releases.** Fitz grants that shipping less often may reduce downtime. He argues that it costs much development time in work and rework, and that teams then tend to ship less often still.[^fitz-cd]
- **Late user feedback.** Software reaches real users quickly, so the team learns how valuable it is.[^fowler-cd]

## What it does not solve

- **Defects the tests miss.** Fitz says no amount of automated testing ensures that a feature will survive real users.[^fitz-cd] At IMVU the push script watched error and load figures and rolled a revision back automatically.[^fitz-imvu]
- **Our reading:** it does not hide unfinished work. A team needs another way, such as feature flags, to keep it from users.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A web service the team deploys itself | fits | IMVU pushed code to its web cluster about fifty times a day.[^fitz-imvu] |
| Embedded products whose software and hardware change together | strains | Humble says releasing every good build is usually impossible there.[^humble-vs] |
| Customers who do not want frequent releases | strains | A review of 69 papers reports this among the challenges of adoption.[^shahin-slr] |
| Flaky tests | strains | Fitz says the tests must be reliable, since a rare intermittent failure shows up daily when thousands of tests run many times a day.[^fitz-imvu] |

## Strengths and weaknesses

- **Strength:** IMVU had no manual quality assurance step in its deploy process and relied on the scale and thoroughness of its tests.[^fitz-imvu]
- **Our reading:** that reliance has a price. IMVU's tests took 4.4 machine hours, run across 30 to 40 machines in nine minutes.[^fitz-imvu]
- **Our reading:** the evidence here is one company's own account and arguments from its author. It shows that the practice can work. It says nothing about how often it does.

## How to adopt it

1. Reach [Continuous Delivery](continuous-delivery.md) first. Fowler says it is a prerequisite.[^fowler-cd]
2. Make the automated tests reliable enough to decide on their own.[^fitz-imvu]
3. Send each push to a small part of production first, compare error and load figures, and roll back automatically if they are worse.[^fitz-imvu]
4. Build the system up in response to new demands and to post-mortems of failures. Fitz says IMVU's evolved that way.[^fitz-imvu]

## How it goes wrong

- **Intermittent test failures.** Fitz writes that at IMVU "We've made a science out of debugging and fixing intermittently failing tests."[^fitz-imvu]
- **Our reading:** a change that damages data is live before anyone looks. Reverting the code does not restore the data.
- **Our reading:** an approval step added by habit after the tests turns it back into continuous delivery without anyone saying so.

## Problems it addresses

* `releases-rare`: Each commit that passes the tests goes to production, so changes do not pile up. (the proposer's own material)[^fitz-cd]
* `stakeholder-feedback-late`: Users see each change soon after it is written, which Fowler says user feedback requires. (a study or report)[^fowler-cd]

## Problems it is named as not solving

* `bad-release-hits-everyone`: **Our reading:** Deploying every change does not by itself limit who receives it.

## The rows the chooser weighs

* Fits `release-cadence=continuous`: Each build that proves good is released to users. (a study or report)[^humble-vs]
* Strains `release-cadence=periodic`: A team that must hold releases for business reasons cannot release each good build. (a study or report)[^humble-vs]

## Relations

* this confused-with [Continuous Delivery](continuous-delivery.md): Delivery keeps each change releasable and leaves the release to people, while deployment releases every change that passes.
* [Release branching](release-branching.md) alternative-to this: A team that deploys each change can add a fix and redeploy without a release branch.

## Comparisons, combinations and tools

* Comparison: [Continuous Delivery and Continuous Deployment](../compare/continuous-delivery-vs-continuous-deployment.md)

## Sources

[^fowler-cd]: Martin Fowler (2013). [Continuous Delivery](https://martinfowler.com/bliki/ContinuousDelivery.html). Commentary, accessed 2026-12-27.

[^humble-vs]: Jez Humble (2010). [Continuous Delivery vs Continuous Deployment](https://continuousdelivery.com/2010/08/continuous-delivery-vs-continuous-deployment/). Commentary, accessed 2026-12-27.

[^fitz-cd]: Timothy Fitz (2009). [Continuous Deployment](https://timothyfitz.com/2009/02/08/continuous-deployment/). Primary source, accessed 2026-12-27.

[^fitz-imvu]: Timothy Fitz (2009). [Continuous Deployment at IMVU: Doing the impossible fifty times a day.](https://timothyfitz.com/2009/02/10/continuous-deployment-at-imvu-doing-the-impossible-fifty-times-a-day/). Primary source, accessed 2026-12-27.

[^shahin-slr]: Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu (2017). [Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices](https://arxiv.org/abs/1703.07019). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
