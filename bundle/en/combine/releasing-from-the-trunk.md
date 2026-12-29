---
type: Combination
title: Trunk-Based Development with Feature toggles and Continuous Delivery
description: Trunk-Based Development keeps one shared line, Continuous Delivery keeps that line releasable, and Feature toggles hide work that is merged but not finished.
x-pb-id: releasing-from-the-trunk
x-pb-items: [trunk-based-development, feature-toggles, continuous-delivery]
x-pb-verdict: works-together
x-pb-sources:
  - key: tbd-home
    title: "Trunk Based Development: Introduction"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-5min
    title: "Trunk Based Development: Five-minute overview"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/5-min-overview/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-slfb
    title: "Trunk Based Development: Short-Lived Feature Branches"
    author: [Paul Hammant]
    year: n.d.
    url: https://trunkbaseddevelopment.com/short-lived-feature-branches/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-observed
    title: "Trunk Based Development: Observed habits"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/observed-habits/
    kind: primary
    accessed: 2026-12-26
  - key: dora-tbd
    title: "DORA capabilities: Trunk-based development"
    author: DORA
    year: n.d.
    url: https://dora.dev/capabilities/trunk-based-development/
    kind: field
    accessed: 2026-12-26
  - key: hewlett-2019
    title: Moving teams to Trunk Based Development (an example)
    author: Rich Hewlett
    year: 2019
    url: https://richhewlett.com/2019/06/20/moving-teams-to-trunk-based-development/
    kind: field
    accessed: 2026-12-26
  - key: fowler-flag
    title: Feature Flag
    author: Martin Fowler
    year: 2010
    url: https://martinfowler.com/bliki/FeatureFlag.html
    kind: primary
    accessed: 2026-12-26
  - key: hodgson
    title: Feature Toggles (aka Feature Flags)
    author: Pete Hodgson
    year: 2016
    url: https://martinfowler.com/articles/feature-toggles.html
    kind: primary
    accessed: 2026-12-26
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
  - key: humble-vs
    title: "Continuous Delivery vs Continuous Deployment"
    author: Jez Humble
    year: 2010
    url: https://continuousdelivery.com/2010/08/continuous-delivery-vs-continuous-deployment/
    kind: primary
    accessed: 2026-12-27
x-pb-reviewed: 2026-12-26
---
[Trunk-Based Development](../processes/trunk-based-development.md) has developers collaborate on one branch, the trunk.[^tbd-home] [Feature toggles](../processes/feature-toggles.md) are switches that change what a system does without changing its code.[^hodgson] [Continuous Delivery](../processes/continuous-delivery.md) keeps software in a state where it can be released at any time.[^fowler-cd] **Our reading:** they work together. The trunk gives one line to keep releasable, delivery keeps it that way, and a toggle covers a feature that is only half built. The price is more paths to test and flags to remove.

## At a glance

![Two timelines with the same work: without a switch a half-built feature on the trunk holds back a fix until the feature is done; with a feature toggle the fix ships on day 5 and the feature is switched on later](releasing-from-the-trunk.svg)

Time runs from left to right, and the days are invented. A big feature reaches the trunk in three pieces, and a fix arrives while it is half built. In the upper row, the half feature would be visible to users, so the fix cannot ship until the last piece is in. In the lower row, the unfinished code is deployed switched off.[^hodgson] The fix ships when the business wants it,[^humble-vs] and the feature is switched on later. **Our reading:** the upper row is what happens when the pieces are not safe to show. Where they are safe, or the entry point can be added last, no flag is needed.[^fowler-flag]

## Words used here

| Word or thing | Trunk-Based Development | Feature toggles | Continuous Delivery |
|---|---|---|---|
| Release | A version that goes out, from the trunk or from a branch cut for it.[^tbd-5min] | Letting users see a feature, at a time apart from deploying its code.[^hodgson] | Giving a build to users, when the business chooses.[^humble-vs] |
| Deploy | **Our reading:** putting the released version into production. | Putting code into an environment, where it may stay switched off.[^hodgson] | Putting a build into an environment, which need not be production.[^humble-vs] |

## Who covers what

| Question | Trunk-Based Development | Feature toggles | Continuous Delivery |
|---|---|---|---|
| How does code reach the shared line? | Each developer merges into the trunk at least once a day, in DORA's description.[^dora-tbd] | Long work goes in as pieces behind a switch.[^hodgson] | **Our reading:** it sets no branching model. |
| What keeps unfinished work from users? | Feature flags, or building behind an abstraction.[^tbd-home] | The code ships dormant, with the switch off.[^hodgson] | **Our reading:** it names the goal of staying releasable, and the two others supply the means. |
| What shows that a version can be released? | The trunk is kept ready to release.[^tbd-5min] | Nothing by itself: each toggle can double part of the testing.[^hodgson] | Each change passes through environments increasingly like production.[^fowler-cd] |
| Who decides when users get it? | **Our reading:** the branching model does not say. | Whoever can change the switch, such as an operator during an incident.[^hodgson] | The business chooses when to release.[^humble-vs] |

## Where they overlap

- **Two ways to release.** Delivery lets the business choose when a version goes to production.[^humble-vs] A toggle lets a feature appear later than its code.[^hodgson] **Our reading:** release versions for everything, and use a switch only for a feature that needs its own date.
- **Hiding unfinished work.** The trunk model offers flags or an abstraction.[^tbd-home] Fowler puts small safe parts first, then adding the entry point last, and release flags after those.[^fowler-flag] **Our reading:** follow Fowler's order. Each flag avoided is one less to remove.
- **A release branch or the trunk.** The trunk model allows a branch cut just for a release.[^tbd-5min] DORA says teams that release often deploy from the trunk.[^dora-tbd] **Our reading:** with delivery in place, release from the trunk and drop the release branch.

## Where they pull apart

- **One line of code, several behaviors.** Each toggle adds states to test. Hodgson advises testing the configuration you expect to run, plus the fallback with the new flags off.[^hodgson] **Our reading:** a passing build proves a version releasable only for the flag settings it was run with.
- **Flags outlive their feature.** Fowler warns of a pile of toggles that nobody remembers how to use.[^fowler-flag] One team that moved to a single trunk found that getting old flags removed was harder than expected.[^hewlett-2019]
- **A broken trunk.** The site on Trunk-Based Development says the trunk will still be found broken occasionally.[^tbd-observed] Delivery asks a team to put deployability ahead of new features.[^fowler-cd] **Our reading:** agree that a broken trunk is fixed or reverted before anyone starts new work.
- **Slow review.** DORA says that when review takes hours or days, developers batch up changes.[^dora-tbd] **Our reading:** large batches undo both the single line and the small release.

## How to start

1. This week, name one trunk and keep every new branch to a day or two.[^tbd-slfb]
2. Make an automated build and test run on each change. Humble calls continuous integration the first priority on the way to continuous delivery.[^humble-ci]
3. Split the next feature into parts that are safe to release, or add its entry point last.[^fowler-flag]
4. If that fails, add one release flag, and create the task to remove it at the same time.[^hodgson]
5. Ask whether a business sponsor could have the current version in production at a moment's notice without alarm.[^fowler-cd] Fix what stands in the way, one item at a time.

Steps 1 to 4 and the question in step 5 come from the sources cited. The order of the steps, and fixing one item at a time, are our reading.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^tbd-home]: Paul Hammant (n.d.). [Trunk Based Development: Introduction](https://trunkbaseddevelopment.com/). Primary source, accessed 2026-12-26.

[^tbd-5min]: Paul Hammant (n.d.). [Trunk Based Development: Five-minute overview](https://trunkbaseddevelopment.com/5-min-overview/). Primary source, accessed 2026-12-26.

[^tbd-slfb]: Paul Hammant (n.d.). [Trunk Based Development: Short-Lived Feature Branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/). Primary source, accessed 2026-12-26.

[^tbd-observed]: Paul Hammant (n.d.). [Trunk Based Development: Observed habits](https://trunkbaseddevelopment.com/observed-habits/). Primary source, accessed 2026-12-26.

[^dora-tbd]: DORA (n.d.). [DORA capabilities: Trunk-based development](https://dora.dev/capabilities/trunk-based-development/). Field study or report, accessed 2026-12-26.

[^hewlett-2019]: Rich Hewlett (2019). [Moving teams to Trunk Based Development (an example)](https://richhewlett.com/2019/06/20/moving-teams-to-trunk-based-development/). Field study or report, accessed 2026-12-26.

[^fowler-flag]: Martin Fowler (2010). [Feature Flag](https://martinfowler.com/bliki/FeatureFlag.html). Primary source, accessed 2026-12-26.

[^hodgson]: Pete Hodgson (2016). [Feature Toggles (aka Feature Flags)](https://martinfowler.com/articles/feature-toggles.html). Primary source, accessed 2026-12-26.

[^fowler-cd]: Martin Fowler (2013). [Continuous Delivery](https://martinfowler.com/bliki/ContinuousDelivery.html). Primary source, accessed 2026-12-27.

[^humble-ci]: Jez Humble (n.d.). [Continuous Integration](https://continuousdelivery.com/foundations/continuous-integration/). Primary source, accessed 2026-12-27.

[^humble-vs]: Jez Humble (2010). [Continuous Delivery vs Continuous Deployment](https://continuousdelivery.com/2010/08/continuous-delivery-vs-continuous-deployment/). Primary source, accessed 2026-12-27.
