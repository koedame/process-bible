---
type: Process
title: Feature toggles
description: A switch in the code decides at build or run time whether a feature is used, so it can ship before it is released.
x-pb-id: feature-toggles
x-pb-kind: practice
x-pb-layer: code-flow
x-pb-aliases: [feature flags, feature bits, feature flippers]
x-pb-origin:
  by: [Flickr]
  year: 2009
  source: mahdavi
x-pb-relations:
  - to: continuous-integration
    type: used-with
    note: A flag keeps a half-built feature hidden while the team keeps integrating it into the main line.
  - to: canary-release
    type: used-with
    note: The same switch can turn a change on for a small group of users first.
x-pb-solves:
  - problem: unfinished-blocks-release
    how: Unfinished work ships switched off, so a release does not wait for it.
    evidence: field
    source: hodgson
  - problem: late-integration
    how: Long work goes into the shared branch in pieces behind a switch instead of waiting on a branch of its own.
    evidence: field
    source: hodgson
  - problem: bad-release-hits-everyone
    how: A new code path can be turned on for a small share of users while the rest stay on the old one.
    evidence: field
    source: hodgson
  - problem: rollback-hard
    how: An operator can switch a new feature off in production, given a flag that changes without a new release.
    evidence: field
    source: hodgson
x-pb-does-not-solve:
  - problem: regressions
    how: A switch hides a code path and does not test it, so both the old and the new path still need tests.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: Release flags let work in progress sit on the shared branch while that branch stays deployable.
    evidence: field
    source: hodgson
  - when: { release-cadence: single-delivery }
    effect: strains
    why: With one delivery there is no running system to switch on later, while each flag still adds paths to test.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: Pete Hodgson's article on feature toggles does not mention AI agents.
  source: hodgson
x-pb-sources:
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
    kind: field
    accessed: 2026-12-26
  - key: tbd-flags
    title: "Trunk Based Development: Feature flags"
    author: [Paul Hammant]
    year: n.d.
    url: https://trunkbaseddevelopment.com/feature-flags/
    kind: commentary
    accessed: 2026-12-26
  - key: mahdavi
    title: "Software Development with Feature Toggles: Practices used by Practitioners"
    author: [Rezvan Mahdavi-Hezaveh, Jacob Dremann, Laurie Williams]
    year: 2020
    url: https://arxiv.org/abs/1907.06157
    kind: field
    accessed: 2026-12-26
x-pb-kit: feature-toggles
x-pb-reviewed: 2026-12-26
---
A feature toggle, or feature flag, is a switch that lets a team change what a system does without changing its code.[^hodgson] A common use is to hide a feature that is not finished, so that the code can be deployed before users see it.[^fowler-flag][^hodgson]

## At a glance

![A feature's code is deployed many times while switched off, then turned on for a few users, then for all, then the switch is removed](feature-toggles.svg)

Time runs from left to right. Both the old and the new code path are in the same codebase. The new one is deployed again and again while the switch is off. Deploying and releasing are then two separate events. At the end the old path and the switch are deleted.[^hodgson][^fowler-flag]

## Words used here

| Word | What it means here |
|---|---|
| Deploy | To put code into an environment such as production, where it may stay switched off.[^hodgson] |
| Release | To let users see a feature. A toggle separates this from deploying.[^hodgson] **Our reading:** elsewhere a release is often a numbered version that ships. |
| Dark | **Our reading:** deployed but not yet visible to users. Hodgson calls such code latent.[^hodgson] |
| Toggle router | The part of the code that decides, for a given toggle, which path runs.[^hodgson] |
| Entry point | The place that leads users to a feature, such as a control in the user interface.[^fowler-flag] |

## Where it comes from

Switching behavior from outside the code is older than the name. Command-line arguments and environment variables were used for it well before anyone called it feature toggling.[^hodgson] A 2020 preprint dates the first use of this code construct to support continuous integration and delivery to Flickr in 2009.[^mahdavi]

The oldest description under this name opened for this page is Martin Fowler's note, first dated 29 October 2010 and revised since. It presents flags as a way to keep everyone on the main line while a feature takes longer than a release cycle.[^fowler-flag]

Pete Hodgson's longer article, published in early 2016, sorts toggles into four kinds, by how long they live and how dynamic the on-or-off decision is.[^hodgson]

| Kind | For | Expected life |
|---|---|---|
| Release | keeping unfinished work dark | a week or two, longer for some product reasons |
| Experiment | comparing two behaviors with real users | hours or weeks |
| Ops | turning a costly or risky part down in production | mostly short, a few kept as kill switches |
| Permissioning | giving some users features others do not get | can be years |

The table summarizes Hodgson.[^hodgson]

## What it solves

- **Deploying without releasing.** Unfinished code can reach production as dormant code that may never be turned on.[^hodgson]
- **Working on one shared branch.** Release toggles let a team that practices continuous delivery check in work in progress and still deploy that branch at any time.[^hodgson]
- **Exposing a change gradually.** A toggle router can turn a feature on for a random one percent of users. The team monitors business measures for both groups before turning it on for everyone.[^hodgson]
- **Switching off in a hurry.** An ops toggle lets operators disable or degrade a feature quickly in production.[^hodgson]

## What it does not solve

- **Our reading:** it does not remove the work of testing. It adds paths, and a flag that hides a feature says nothing about whether the feature works.
- **Testing is added.** Each toggle can double part of the testing, and many toggles multiply the possible states. Testing every combination is usually not needed.[^hodgson]
- **Removing flags is added work.** Once the feature has bedded down in production, someone has to delete the flag's definition and the code that uses it.[^fowler-flag]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A feature takes longer than the time between releases | fits | A flag hides it while everyone keeps working on the main line.[^fowler-flag] |
| A team that keeps its shared branch deployable | fits | Release toggles are built for that case.[^hodgson] |
| The feature can be split into parts that are safe to release | strains | Fowler puts that first and release flags last.[^fowler-flag] |
| The feature can be built completely before its entry point is added | strains | Fowler prefers adding the entry point last to using a flag.[^fowler-flag] |

## Strengths and weaknesses

- **Strength:** deploying code and releasing a feature can happen at different times. Hodgson calls release toggles the most common way to do that.[^hodgson]
- **Strength:** where a flag can be static, its setting can live in version control and pass through the same pipeline as a code change. Hodgson says this gives repeatable builds.[^hodgson]
- **Weakness:** flags multiply, and each one adds conditional logic or an abstraction and a testing burden. Hodgson says savvy teams treat them as inventory with a carrying cost.[^hodgson]
- **Weakness:** forgetting to wrap an entry point in the user interface in the flag exposes the feature, and that is awkward to test for.[^fowler-flag]

A 2020 preprint identified 17 toggle practices from 99 items such as blog posts and videos, plus 10 peer-reviewed papers. It also surveyed practitioners and got 20 responses from at least 17 companies.[^mahdavi] All 20 respondents used a dedicated tool to create and manage toggles. The clean-up practices, which include removing toggles, were the least used group. That held in the survey and in material published about 38 companies. Material that omits a practice does not show that a company skips it.[^mahdavi] The study describes what companies do and does not measure the effect of using toggles.[^mahdavi]

## How it goes wrong

- **Flags are never removed.** Fowler warns of a pile of toggles that nobody can remember how to use.[^fowler-flag] **Our reading:** one sign is a flag whose owner and removal date nobody can name.
- **An old flag gets a new meaning.** In 2012 an update at Knight Capital reused a toggle by mistake and switched on code that had been unused for eight years. The preprint puts the loss at nearly 400 million dollars.[^mahdavi] Hodgson calls it a 460 million dollar mistake, with flag management as one fault among others.[^hodgson]
- **Our reading:** only the new path is tested, and turning the flag off in an incident breaks the system.
- **Our reading:** flags replace smaller releases. A team that could have shipped the parts one by one carries a switch for months instead.

## How to adopt it

1. First try to release the feature in small safe parts, or add its entry point last.[^fowler-flag]
2. If you still need a flag, put the test only at the entry points that lead users to the feature.[^fowler-flag]
3. Keep the off state as the old behavior, and test the configuration you expect to run, plus the fallback with the new flags off.[^hodgson]
4. Keep static flags in version control next to the code, and let the running system show their current state.[^hodgson]
5. Create the task to remove a release flag when you create the flag, or set a date on it.[^hodgson]

## How it relates

[Trunk-based development](trunk-based-development.md) and [Release Flow](release-flow.md) use flags to keep unfinished work on the shared line harmless. [Branch by abstraction](branch-by-abstraction.md) replaces a part of the code behind an interface, and a flag can choose between the two implementations. [Ship / Show / Ask](ship-show-ask.md) leans on flags to keep merged work safe to release. A [feature branch](feature-branch-workflow.md) hides unfinished work by keeping it off the main line.

## What changes with AI

The pages on feature flags cited here do not mention AI agents.[^hodgson][^fowler-flag][^tbd-flags]

**Our reading:** agents can write the branch in the code and its tests quickly, so flags may be created faster than anyone removes them. A limit on the number of live flags, which Hodgson mentions as one option, caps that number.[^hodgson]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^fowler-flag]: Martin Fowler (2010). [Feature Flag](https://martinfowler.com/bliki/FeatureFlag.html). Primary source, accessed 2026-12-26.

[^hodgson]: Pete Hodgson (2016). [Feature Toggles (aka Feature Flags)](https://martinfowler.com/articles/feature-toggles.html). Field study or report, accessed 2026-12-26.

[^tbd-flags]: Paul Hammant (n.d.). [Trunk Based Development: Feature flags](https://trunkbaseddevelopment.com/feature-flags/). Commentary, accessed 2026-12-26.

[^mahdavi]: Rezvan Mahdavi-Hezaveh, Jacob Dremann, Laurie Williams (2020). [Software Development with Feature Toggles: Practices used by Practitioners](https://arxiv.org/abs/1907.06157). Field study or report, accessed 2026-12-26.
