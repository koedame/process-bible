---
type: Comparison
title: Continuous Delivery and Continuous Deployment
description: Delivery keeps every change ready and lets people choose when to release it, while deployment releases each change that passes the tests.
x-pb-id: continuous-delivery-vs-continuous-deployment
x-pb-items: [continuous-delivery, continuous-deployment]
x-pb-sources:
  - key: fowler-cd
    title: "Continuous Delivery"
    author: Martin Fowler
    year: 2013
    url: https://martinfowler.com/bliki/ContinuousDelivery.html
    kind: primary
    accessed: 2026-12-27
  - key: humble-vs
    title: "Continuous Delivery vs Continuous Deployment"
    author: Jez Humble
    year: 2010
    url: https://continuousdelivery.com/2010/08/continuous-delivery-vs-continuous-deployment/
    kind: primary
    accessed: 2026-12-27
  - key: fitz-cd
    title: "Continuous Deployment"
    author: Timothy Fitz
    year: 2009
    url: https://timothyfitz.com/2009/02/08/continuous-deployment/
    kind: primary
    accessed: 2026-12-27
  - key: fitz-imvu
    title: "Continuous Deployment at IMVU: Doing the impossible fifty times a day."
    author: Timothy Fitz
    year: 2009
    url: https://timothyfitz.com/2009/02/10/continuous-deployment-at-imvu-doing-the-impossible-fifty-times-a-day/
    kind: primary
    accessed: 2026-12-27
  - key: shahin-slr
    title: "Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices"
    author: [Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu]
    year: 2017
    url: https://arxiv.org/abs/1703.07019
    kind: field
    accessed: 2026-12-27
x-pb-reviewed: 2026-12-27
---
[Continuous Delivery](../processes/continuous-delivery.md) keeps software in a state where it could go to production at any moment.[^fowler-cd] In [Continuous Deployment](../processes/continuous-deployment.md), each change that gets through the pipeline reaches production without a further step by a person.[^fowler-cd] **Our reading:** the question is who says "now". Keep delivery if the business or the customer has a say in the release date. Move to deployment if nobody would use that say, and the tests are good enough to decide alone.

## At a glance

![Five changes on one time axis, twice. Under delivery, changes that passed the tests wait until a person releases them, two at a time. Under deployment, each goes to users as soon as it passes. One change fails the tests in both.](continuous-delivery-vs-continuous-deployment.svg)

**Our reading:** both rows get the same changes and the same tests, with invented day numbers. The third change fails the tests and stops in both. In the upper row, people release the ready changes on day 3 and day 6.5, two at a time.[^humble-vs] In the lower row, each change goes on as soon as it passes.[^fowler-cd] One change carries a defect that the tests miss. Delivery holds it for two and a half days, where someone may still find it, and then ships it with another change. Deployment ships it on day 4 and alone, so there is one suspect.

## Words used here

| Word or thing | Continuous Delivery | Continuous Deployment |
|---|---|---|
| Deploy | To put a build into an environment, which may be one for testing.[^humble-vs] | To put each passing change into production, where users get it.[^humble-vs] |
| Release | To give a build to users, when the business chooses.[^humble-vs] | **Our reading:** the same moment as the deployment, unless a flag keeps the feature hidden. |

## Side by side

| Question | Continuous Delivery | Continuous Deployment |
|---|---|---|
| Who decides that a change goes to users? | The business, when it chooses.[^humble-vs] | No person. A change that passes goes on.[^fowler-cd] |
| What has to be true at every moment? | The software is deployable, and the team puts that ahead of new features.[^fowler-cd] | The tests are reliable enough to decide, since a rare intermittent failure shows up daily at this rate.[^fitz-imvu] |
| How much arrives at once? | **Our reading:** everything that has become ready since the last release. | Each commit, as Fitz put it in 2009.[^fitz-cd] |
| When do users react to a change? | After the release. User feedback needs the software to reach users, which Fowler says requires continuous deployment, possibly to a subset.[^fowler-cd] | Soon after it is written.[^fowler-cd] |
| What does it cost? | Extensive automation and close work between everyone involved in delivery.[^fowler-cd] | At IMVU, 4.4 machine hours of tests, run on 30 to 40 machines in nine minutes, with automatic rollback.[^fitz-imvu] |
| How does it go hollow? | **Our reading:** a release still needs a stabilization week, so the software was not ready all along. | **Our reading:** someone adds an approval step by habit, and it is delivery again without anyone saying so. |

## Which one to pick

- **Our reading:** pick deployment for a web service that your team deploys itself and can roll back.
- **Our reading:** pick delivery when customers install the software or do not want frequent releases. Humble says a team may then still make regular early access builds.[^humble-vs]
- **Our reading:** pick delivery for embedded products. Humble says releasing every good build is usually impossible where software and hardware change together.[^humble-vs]
- **Our reading:** pick delivery first if your tests fail at random. Deployment would let a random result decide what users get.
- **Our reading:** do not pick delivery only so that a person catches defects. A person who releases without looking adds a wait and no check.

## How they relate

Deployment includes delivery, and delivery does not include deployment.[^humble-vs] Fowler calls delivery a prerequisite for deployment.[^fowler-cd] Humble wrote in 2010 that "continuous release" might have been a more accurate name for deployment, since what sets it apart is releasing every good build to users.[^humble-vs]

**Our reading:** so the choice is not between two roads. Build delivery, then decide whether the last step still needs a person. A team can give different answers for different services.

## What the choice leaves open

- **Our reading:** neither hides unfinished work. That takes something such as [feature toggles](../processes/feature-toggles.md).
- **Our reading:** neither limits who gets a bad change. That takes something such as a [canary release](../processes/canary-release.md).
- **Our reading:** reverting code does not repair data that a change has already damaged.
- The evidence for deployment here is one company's own account and its author's argument.[^fitz-imvu][^fitz-cd] A review of 69 papers lists cost, long-running tests and doubt about the benefits among the challenges of adopting continuous practices.[^shahin-slr] **Our reading:** nothing cited here measures one against the other.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^fowler-cd]: Martin Fowler (2013). [Continuous Delivery](https://martinfowler.com/bliki/ContinuousDelivery.html). Primary source, accessed 2026-12-27.

[^humble-vs]: Jez Humble (2010). [Continuous Delivery vs Continuous Deployment](https://continuousdelivery.com/2010/08/continuous-delivery-vs-continuous-deployment/). Primary source, accessed 2026-12-27.

[^fitz-cd]: Timothy Fitz (2009). [Continuous Deployment](https://timothyfitz.com/2009/02/08/continuous-deployment/). Primary source, accessed 2026-12-27.

[^fitz-imvu]: Timothy Fitz (2009). [Continuous Deployment at IMVU: Doing the impossible fifty times a day.](https://timothyfitz.com/2009/02/10/continuous-deployment-at-imvu-doing-the-impossible-fifty-times-a-day/). Primary source, accessed 2026-12-27.

[^shahin-slr]: Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu (2017). [Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices](https://arxiv.org/abs/1703.07019). Field study or report, accessed 2026-12-27.
