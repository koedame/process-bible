---
type: Process
title: Trunk-Based Development
description: A branching model in which developers integrate small changes into one shared trunk and avoid long-lived development branches.
x-pb-id: trunk-based-development
x-pb-kind: workflow
x-pb-layer: code-flow
x-pb-aliases: [TBD]
x-pb-origin:
  by: [Software teams, Paul Hammant (documenter)]
  year: 1995
  source: tbd-home
x-pb-relations:
  - to: continuous-integration
    type: used-with
    note: The documenting site says the two overlap widely, and DORA calls trunk-based development a required practice for continuous integration.
  - to: feature-toggles
    type: used-with
    note: A flag keeps unfinished work on the trunk from taking effect in a release.
  - to: release-branching
    type: used-with
    note: Teams that release less often may cut a release branch from the trunk just before a release.
  - to: branch-by-abstraction
    type: used-with
    note: It lets a long replacement proceed on the trunk without a long-lived branch.
x-pb-solves:
  - problem: late-integration
    how: Small merges at least daily replace the large, complex merges of long-lived branches.
    evidence: field
    source: dora-tbd
  - problem: unfinished-blocks-release
    how: Unfinished work can sit behind a feature flag, so a release is cut without waiting for it.
    evidence: origin
    source: tbd-release
x-pb-does-not-solve:
  - problem: review-queues
    how: It needs quick review and does not supply it, and reviews that are laborious and take hours or days push developers back to large batches.
    evidence: field
    source: dora-tbd
  - problem: main-branch-breaks
    how: The site that documents it says the trunk will still be found broken occasionally.
    evidence: origin
    source: tbd-observed
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: Teams with a higher release cadence release directly from the trunk.
    evidence: origin
    source: tbd-5min
  - when: { release-cadence: periodic }
    effect: fits
    why: A release branch cut just before the release gives a stable place while work on the trunk goes on.
    evidence: origin
    source: tbd-release
  - when: { team-count: many }
    effect: fits
    why: The site reports that Google keeps 35,000 developers and QA automators in one trunk.
    evidence: origin
    source: tbd-home
  - when: { who-writes-code: mostly-agents }
    effect: strains
    why: At agent commit rates, the site says, committing straight to the trunk needs a commit queue, a fast local build and agents that talk before touching shared code.
    evidence: origin
    source: tbd-direct
x-pb-ai-era:
  status: changed
  summary: The documenting site says coding agents change the scale and not the principle, with commit queues and AI-led review to keep up.
  source: tbd-5min
x-pb-sources:
  - key: tbd-home
    title: "Trunk Based Development: Introduction"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-context
    title: "Trunk Based Development: Context"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/context/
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
  - key: tbd-release
    title: "Trunk Based Development: Branch for release"
    author: [Paul Hammant]
    year: n.d.
    url: https://trunkbaseddevelopment.com/branch-for-release/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-direct
    title: "Trunk Based Development: Committing straight to the trunk"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-factors
    title: "Trunk Based Development: Deciding factors"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/deciding-factors/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-observed
    title: "Trunk Based Development: Observed habits"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/observed-habits/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-wrong
    title: "Trunk Based Development: You're doing it wrong"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/youre-doing-it-wrong/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-flags
    title: "Trunk Based Development: Feature flags"
    author: [Paul Hammant]
    year: n.d.
    url: https://trunkbaseddevelopment.com/feature-flags/
    kind: primary
    accessed: 2026-12-26
  - key: dora-tbd
    title: "DORA capabilities: Trunk-based development"
    author: DORA
    year: n.d.
    url: https://dora.dev/capabilities/trunk-based-development/
    kind: field
    accessed: 2026-12-26
  - key: dora-batches
    title: "DORA capabilities: Working in small batches"
    author: DORA
    year: 2025
    url: https://dora.dev/capabilities/working-in-small-batches/
    kind: field
    accessed: 2026-12-26
  - key: fowler-2020
    title: Patterns for Managing Source Code Branches
    author: Martin Fowler
    year: 2020
    url: https://martinfowler.com/articles/branching-patterns.html
    kind: commentary
    accessed: 2026-12-26
  - key: lopes-2025
    title: "Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches"
    author: [Pedro Lopes, Paola Accioly, Paulo Borba, Vitor Menezes]
    year: 2025
    url: https://arxiv.org/abs/2507.08943
    kind: field
    accessed: 2026-12-26
  - key: deboer-2021
    title: "From Trunk-Based to Merge Requests: A Field Study at Adyen (master's thesis)"
    author: T. de Boer
    year: 2021
    url: https://repository.tudelft.nl/record/uuid:8852d755-5ece-4c3e-98ca-70a0782a31cc
    kind: field
    accessed: 2026-12-26
  - key: hewlett-2019
    title: Moving teams to Trunk Based Development (an example)
    author: Rich Hewlett
    year: 2019
    url: https://richhewlett.com/2019/06/20/moving-teams-to-trunk-based-development/
    kind: field
    accessed: 2026-12-26
  - key: ms-devops
    title: How Microsoft develops with DevOps
    author: Microsoft
    year: 2022
    url: https://learn.microsoft.com/en-us/devops/develop/how-microsoft-develops-devops
    kind: field
    accessed: 2026-12-26
x-pb-kit: trunk-based-development
x-pb-reviewed: 2026-12-26
---
Trunk-Based Development is a source-control branching model. Developers collaborate on code in a single branch called the trunk, often named `main`, and resist creating other long-lived development branches.[^tbd-home] Branches that last a day or two, used for review and build checks, are part of the model.[^tbd-slfb]

## At a glance

![Short branches from two developers leave the trunk and return within two days; a fix made on the trunk is cherry-picked to a late release branch](trunk-based-development.svg)

Time runs from left to right over two working weeks. Each developer's branch leaves the trunk, returns within two days and ends there, so the trunk collects changes all the time.[^tbd-slfb] A release branch is cut late, only because this team does not release straight from the trunk.[^tbd-5min] A bug found on it is fixed on the trunk first and then copied across.[^tbd-release]

## What people mean by it

The name overlaps with continuous integration. Martin Fowler writes that tools used on feature branches blurred the meaning of "Continuous Integration", so some people started to say "Trunk-Based Development" instead. He notes that some make subtle distinctions between the two without a consistent usage, and he keeps the older name.[^fowler-2020] The site trunkbaseddevelopment.com says the two overlap widely: the branching model concentrates on source control and the developer's obligations, while continuous integration gives equal weight to machines that warn early.[^tbd-context]

| What "we do trunk-based development" can mean | How to tell | What to expect |
|---|---|---|
| Branches of a couple of days at most, as the site describes | Each branch has one developer or pair and is deleted after the merge | The model this page describes[^tbd-slfb] |
| Merging at least once a day, as DORA describes it | Branches typically last no more than a few hours | A stricter limit than the site's[^dora-tbd] |
| A branch called trunk that takes merges often | Several developers share side branches, or branches outlive a couple of days | The site says this is not the model, however often they merge.[^tbd-wrong] |

**Our reading:** ask how old the oldest unmerged branch is today, and how many people have committed to it.

## Words used here

| Word | What it means here |
|---|---|
| Trunk | The one branch that developers collaborate on, often named `main`.[^tbd-home] Fowler calls it a common synonym for mainline.[^fowler-2020] |
| Release branch | A branch cut just for one release, which takes fixes copied from the trunk.[^tbd-5min][^tbd-release] **Our reading:** unlike in Git Flow, it is not merged back. |
| Cherry-pick | To copy one commit onto another branch.[^tbd-release] |
| Build | **Our reading:** compiling and testing the code, usually run by a script or a server. A broken build means that this fails. |
| Build cop | A person who deals with a broken trunk.[^tbd-observed] |
| Feature flag | A switch that controls what an application can do.[^tbd-flags] **Our reading:** here it keeps unfinished work out of sight while its code is already on the trunk. |

## Where it comes from

The site trunkbaseddevelopment.com, by Paul Hammant and contributors, says the model is not new. It has been a lesser known model of choice since the mid-1990s and was considered tactically since the 1980s. The site names Google and Facebook as practicing it at scale.[^tbd-home]

The rules are these:

| Part | Rule |
|---|---|
| Trunk | the one branch developers develop on; it is kept ready to release[^tbd-5min] |
| Short-lived branch | optional; a couple of days at most, for one developer, a pair, or one developer with their coding agents[^tbd-slfb] |
| Release | straight from the trunk, or from a branch cut just for that release[^tbd-5min] |
| Bug in a release | fixed on the trunk, then cherry-picked to the release branch; the other way round only when the bug cannot be reproduced on the trunk[^tbd-release] |
| Unfinished work | hidden with feature flags or built behind an abstraction[^tbd-home] |

## What it solves

- **Large merges.** DORA says fewer lines of development and small, frequent merges make merging less complex. Long-lived branches need bigger merges, stabilization and code freezes.[^dora-tbd]
- **Changes hidden from each other.** The site says code outside the shared branch may duplicate work, or be incompatible with it, without anyone seeing until the merge.[^tbd-5min]
- **Waiting to be releasable.** The aim is a trunk that could go live at short notice.[^tbd-5min]

## What it does not solve

- **A trunk that never breaks.** The site says the trunk will be found broken occasionally, and describes automatic rollback and a build cop for that.[^tbd-observed]
- **Changes that conflict in meaning.** Two changes can merge with no textual conflict and still break each other. The site says only the build can catch this.[^tbd-direct]
- **Slow review.** DORA lists a heavy review process as a common obstacle: when review is laborious and takes hours or days, developers batch up changes.[^dora-tbd]
- **Our reading:** switching branch models adds no tests. A team without a fast, trustworthy build has to build one first.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Releases many times a day | fits | No release branch is needed; changes are deployed from the trunk.[^dora-tbd] |
| Monthly releases | fits | A branch cut a few days before the release gives a stable place while the trunk moves on.[^tbd-release] |
| Tasks that take more than a couple of days | strains | The site expects pressure to group developers on a side branch and merge later.[^tbd-factors] |
| A build of 30 minutes or more | strains | The site says developers then manage only a couple of commits a day.[^tbd-factors] |
| Work run as waterfall | strains | The site says such a team is not close to the "do not break the build" habit the model needs.[^tbd-factors] |
| A team that does not keep its mainline healthy | strains | Fowler, writing about continuous integration, says feature branching is better for teams that do not and that need release branches to stabilize.[^fowler-2020] |

A 2025 study of Brazilian developers reports that trunk-based work favors projects that move fast, with experienced and smaller teams, and says the link to experience and team size needs further investigation.[^lopes-2025] Only 6 of its 50 analyzed survey responses came from trunk-based users, and the authors avoid drawing conclusions from their statistical tests.[^lopes-2025] The site, in contrast, reports very large teams in one trunk.[^tbd-home] **Our reading:** team size alone does not decide it.

## Strengths and weaknesses

- **Strength:** DORA's analysis of its 2016 and 2017 data found higher delivery and operational performance in teams with three or fewer active branches, daily merges to the trunk, and no code freezes or integration phases.[^dora-tbd] We read this page, not the two reports it links.
- **Strength:** Microsoft, describing its own teams, says working out of a single main branch virtually eliminates merge debt. It names repositories with several hundred developers. This is its own account, with no comparison.[^ms-devops]
- **Strength:** Rich Hewlett reports that moving five sprint teams from separate branches to one trunk ended the merging at the end of each sprint and improved cycle time.[^hewlett-2019] It is a single account and gives no figure for the gain.
- **Weakness:** Hewlett also says feature flags added complexity and technical debt, and that getting teams to remove old flags proved harder than expected.[^hewlett-2019]
- **Weakness:** in the 2025 study's survey, seven mentions raised the concern that it could perform worse when a project has many contributors, features and tasks.[^lopes-2025]

A master's thesis followed a large company, Adyen, as it began moving from trunk-based development to merge requests. Its trunk-based setup had no separate branches, and review came after a change reached the trunk. With merge requests, the median time to close a review fell from about five days to 16 hours, and comments per review rose. Most of the eight developers interviewed afterwards also said development had slowed.[^deboer-2021] **Our reading:** review moved before the merge and the review tool changed too, so this does not rank the two models. Review is still the part to watch.

## How it goes wrong

- **Fixing on the release branch.** A fix made there may never reach the trunk, and the next release can then bring the bug back.[^tbd-wrong]
- **Code freezes.** The site treats a freeze, or backing unready commits out before a release, as a sign the model is not working.[^tbd-wrong]
- **Review left in a queue.** A change is submitted and its author starts something else. DORA advises reviewing at the moment the code is ready.[^dora-tbd]
- **Merging without tests.** DORA says tests must run against changes before they are committed, to keep the trunk working.[^dora-tbd]
- **Flags that stay.** The site warns that flags are often forgotten once the team moves to new work.[^tbd-flags]

## How to adopt it

The steps with footnotes rest on those sources. **Our reading:** step 2 is how to get the build ready for them.

1. Pick one trunk and stop creating long-lived development branches.[^tbd-home]
2. Make the build and tests fast enough to run before every push, and run them again on the trunk.
3. Keep any branch to a day or two and to one developer or pair, and delete it after the merge.[^tbd-slfb]
4. Split tasks so that each change can go live on its own. Hide the unfinished ones behind a flag.[^tbd-home]
5. Agree that review happens as soon as a change is ready.[^dora-tbd]
6. Release from the trunk. If releases are far apart, cut a branch just before each one, fix bugs on the trunk and cherry-pick them across.[^tbd-5min][^tbd-release]

## How it relates

[Git Flow](git-flow.md) keeps a second permanent branch and branches for releases and features. The site says [GitHub Flow](github-flow.md) is quite similar, with one small difference about where to release from.[^tbd-home] [Continuous integration](continuous-integration.md) is the practice of merging often and checking each merge. [Feature toggles](feature-toggles.md) and [branch by abstraction](branch-by-abstraction.md) keep unfinished work on the trunk harmless, and [release branching](release-branching.md) is the option for teams that stabilize before shipping.

## What changes with AI

The site says coding agents change the scale and not the principle: each agent's working copy drifts from the trunk, so small changes, frequent integration and a fast build matter as before.[^tbd-5min]

It also says the team size at which short-lived branches pay off counted people, and that concurrent writers, human and agent, and the peak commit rate should be counted instead.[^tbd-slfb] For heavy agent use it describes commit queues and review led by AI with humans above it.[^tbd-direct] These are the site's proposals; it gives no study for them there.

DORA's page on small batches, a related capability, says AI adoption often increases delivery instability and that small batches counter that risk.[^dora-batches]

**Our reading:** with more agents, review is likely to back up first. Measure how long a ready change waits before you add more agents.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^tbd-home]: Paul Hammant (n.d.). [Trunk Based Development: Introduction](https://trunkbaseddevelopment.com/). Primary source, accessed 2026-12-26.

[^tbd-context]: Paul Hammant (n.d.). [Trunk Based Development: Context](https://trunkbaseddevelopment.com/context/). Primary source, accessed 2026-12-26.

[^tbd-5min]: Paul Hammant (n.d.). [Trunk Based Development: Five-minute overview](https://trunkbaseddevelopment.com/5-min-overview/). Primary source, accessed 2026-12-26.

[^tbd-slfb]: Paul Hammant (n.d.). [Trunk Based Development: Short-Lived Feature Branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/). Primary source, accessed 2026-12-26.

[^tbd-release]: Paul Hammant (n.d.). [Trunk Based Development: Branch for release](https://trunkbaseddevelopment.com/branch-for-release/). Primary source, accessed 2026-12-26.

[^tbd-direct]: Paul Hammant (n.d.). [Trunk Based Development: Committing straight to the trunk](https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/). Primary source, accessed 2026-12-26.

[^tbd-factors]: Paul Hammant (n.d.). [Trunk Based Development: Deciding factors](https://trunkbaseddevelopment.com/deciding-factors/). Primary source, accessed 2026-12-26.

[^tbd-observed]: Paul Hammant (n.d.). [Trunk Based Development: Observed habits](https://trunkbaseddevelopment.com/observed-habits/). Primary source, accessed 2026-12-26.

[^tbd-wrong]: Paul Hammant (n.d.). [Trunk Based Development: You're doing it wrong](https://trunkbaseddevelopment.com/youre-doing-it-wrong/). Primary source, accessed 2026-12-26.

[^tbd-flags]: Paul Hammant (n.d.). [Trunk Based Development: Feature flags](https://trunkbaseddevelopment.com/feature-flags/). Primary source, accessed 2026-12-26.

[^dora-tbd]: DORA (n.d.). [DORA capabilities: Trunk-based development](https://dora.dev/capabilities/trunk-based-development/). Field study or report, accessed 2026-12-26.

[^dora-batches]: DORA (2025). [DORA capabilities: Working in small batches](https://dora.dev/capabilities/working-in-small-batches/). Field study or report, accessed 2026-12-26.

[^fowler-2020]: Martin Fowler (2020). [Patterns for Managing Source Code Branches](https://martinfowler.com/articles/branching-patterns.html). Commentary, accessed 2026-12-26.

[^lopes-2025]: Pedro Lopes, Paola Accioly, Paulo Borba, Vitor Menezes (2025). [Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches](https://arxiv.org/abs/2507.08943). Field study or report, accessed 2026-12-26.

[^deboer-2021]: T. de Boer (2021). [From Trunk-Based to Merge Requests: A Field Study at Adyen (master's thesis)](https://repository.tudelft.nl/record/uuid:8852d755-5ece-4c3e-98ca-70a0782a31cc). Field study or report, accessed 2026-12-26.

[^hewlett-2019]: Rich Hewlett (2019). [Moving teams to Trunk Based Development (an example)](https://richhewlett.com/2019/06/20/moving-teams-to-trunk-based-development/). Field study or report, accessed 2026-12-26.

[^ms-devops]: Microsoft (2022). [How Microsoft develops with DevOps](https://learn.microsoft.com/en-us/devops/develop/how-microsoft-develops-devops). Field study or report, accessed 2026-12-26.
