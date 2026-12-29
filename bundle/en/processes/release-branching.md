---
type: Process
title: Release branching
description: A branch is cut for a release, so that it can be stabilized and patched while new work goes on elsewhere.
x-pb-id: release-branching
x-pb-kind: practice
x-pb-layer: code-flow
x-pb-aliases: [release branch, release line, stabilization branch]
x-pb-origin:
  by: [Brad Appleton, Stephen Berczuk, Ralph Cabrera, Robert Orenstein]
  year: 1998
  source: streamed-lines
x-pb-relations:
  - to: continuous-deployment
    type: alternative-to
    note: A team that deploys each change can add a fix and redeploy without a release branch.
x-pb-solves:
  - problem: unfinished-blocks-release
    how: The release is stabilized on its own line, so development can continue elsewhere instead of freezing.
    evidence: origin
    source: streamed-lines
  - problem: multiple-versions
    how: Each release has its own line, which after shipping is where its maintenance fixes are made.
    evidence: origin
    source: streamed-lines
x-pb-does-not-solve:
  - problem: releases-rare
    how: A release branch helps to finish a release and leaves how often releases happen unchanged.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: periodic }
    effect: fits
    why: Work is organized around delivery dates, and each planned release can have a line of its own.
    evidence: origin
    source: streamed-lines
  - when: { release-cadence: continuous }
    effect: strains
    why: Where software is deployed from trunk many times a day, adding a fix and redeploying is easier, so release branches are likely left out.
    evidence: field
    source: swe-at-google
x-pb-ai-era:
  status: no-change-reported
  summary: The descriptions of release branching cited here do not mention AI agents.
  source: fowler-branching
x-pb-sources:
  - key: streamed-lines
    title: "Streamed Lines: Branching Patterns for Parallel Software Development"
    author: [Brad Appleton, Stephen Berczuk, Ralph Cabrera, Robert Orenstein]
    year: 1998
    url: https://bradapp.com/acme/branching/
    kind: primary
    accessed: 2026-12-27
  - key: fowler-branching
    title: Patterns for Managing Source Code Branches
    author: Martin Fowler
    year: 2020
    url: https://martinfowler.com/articles/branching-patterns.html
    kind: primary
    accessed: 2026-12-26
  - key: tbd-release
    title: "Trunk Based Development: Branch for release"
    author: [Paul Hammant]
    year: n.d.
    url: https://trunkbaseddevelopment.com/branch-for-release/
    kind: commentary
    accessed: 2026-12-26
  - key: swe-at-google
    title: "Software Engineering at Google, chapter 16: Version Control and Branch Management"
    author: Titus Winters
    year: 2020
    url: https://abseil.io/resources/swe-book/html/ch16.html
    kind: field
    accessed: 2026-12-26
  - key: ms-branching
    title: Adopt a Git branching strategy
    author: Microsoft
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/devops/repos/git/git-branching-guidance
    kind: commentary
    accessed: 2026-12-26
x-pb-kit: release-branching
x-pb-reviewed: 2026-12-26
---
Release branching means cutting a branch for a release and accepting on it only the changes that release needs. Development of later work goes on elsewhere, and the release branch is expected to be abandoned in the end.[^fowler-branching][^swe-at-google]

## At a glance

![Two release branches leave a main line and take fixes copied from it, and the first is retired while the second goes on](release-branching.svg)

Time runs from left to right. The main line takes new work all the time. Each release branch leaves it, takes only fixes, and ships one version and its patches.[^fowler-branching] A trunk-based development site advises making a fix on the main line first and copying it to the branch.[^tbd-release] For a while both versions are in use, so one fix may have to reach two branches.[^fowler-branching]

## Words used here

| Word | What it means here |
|---|---|
| Main line | The shared line where later work goes on while a release branch is finished.[^fowler-branching] A trunk-based development site calls it trunk.[^tbd-release] |
| Freeze | A stop to new changes while a release is made stable. Branching lets the rest of the team carry on.[^streamed-lines] |
| Codeline | The 1998 paper's word for a line of development, such as one for each planned release.[^streamed-lines] |
| Tag | **Our reading:** a fixed name on one commit, used to record what was released. Unlike a branch, it does not move. |

## Where it comes from

This page found no single proposer and does not say when the practice started. The oldest description opened for this page is a 1998 paper on branching patterns by Brad Appleton, Stephen Berczuk, Ralph Cabrera and Robert Orenstein. Its "Codeline per Release" pattern gives each planned release its own line of development, created early or only when changes special to that release begin.[^streamed-lines]

The same paper describes branching before a release so that development does not have to freeze, and says the extra line is sometimes called an anti-freeze line.[^streamed-lines] A trunk-based development site quotes advice from a 1998 Perforce paper by Laura Wingerd and Christopher Seiwald: "Branch: only when necessary, on incompatible policy, late, and instead of freeze".[^tbd-release]

In the usual form, the branch is copied from the main line, takes no new features, and is ready for release once its defects are gone.[^fowler-branching]

## What it solves

- **Stabilizing without a freeze.** The people working on the release remove defects, while the rest of the team keeps adding features to the main line.[^fowler-branching][^streamed-lines]
- **Patching an old version.** Software that runs on customers' machines is upgraded when each customer chooses. A team keeps a branch open for each release still in use and applies fixes there.[^fowler-branching]
- **Holding a version through a slow release step.** A branch may be handy when a committee must approve a release or an app store sits in between, though a tag is often enough.[^fowler-branching]

## What it does not solve

- **Our reading:** it does not make the main line healthy. Fowler calls release branches valuable when a team cannot keep its main line healthy, so the defects are still arriving there.[^fowler-branching]
- **Our reading:** releases do not get more frequent. The branch helps to finish one release, and each open branch is one more thing to watch.
- **Carrying changes between versions.** Fixes needed by several release lines have to be propagated from earlier to later ones. The 1998 paper warns that a propagation chain three or more levels deep can bring extremely noticeable integration work. Creating release lines later, or keeping one line per major release, lowers this risk without removing it.[^streamed-lines]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Customers run several versions | fits | Fowler calls the pattern essential when teams must manage several versions in production.[^fowler-branching] |
| Monthly releases with fixes in between | fits | A branch cut a few days before the release gives it somewhere stable while new commits go on flowing into trunk.[^tbd-release] |
| A web service deployed many times a day | strains | Adding the fix and deploying again is simpler there, so release branches are likely left out.[^swe-at-google] |
| One version in production and a main line that is always healthy | strains | Any commit on the main line can be released, and a tag records which one.[^fowler-branching] |

## Strengths and weaknesses

- **Strength:** developers keep committing to trunk at full speed while the release is prepared.[^tbd-release]
- **Strength:** the branch represents the exact code that went into the release build.[^swe-at-google]
- **Weakness:** merging fixes from the release branch back to the main line gets harder as the two diverge.[^fowler-branching]
- **Weakness:** each active release branch is another version of the code to support.[^ms-branching]

Google's book on its own engineering calls release branches generally benign compared with development branches. The main difference it gives is that a release branch is expected to be abandoned, while a development branch is expected to merge back.[^swe-at-google]

## How it goes wrong

- **The fix stays on the branch.** The site warns that someone who fixes a bug on the release branch may forget to copy it to trunk. Forgetting, it says, means a regression in production some weeks later.[^tbd-release]
- **The copy does not apply.** A commit copied from the main line may depend on changes made there after the branch was cut.[^fowler-branching]
- **Our reading:** features keep arriving on the release branch, which makes it a second development line. A sign is a release date that moves each time something is added.
- **Our reading:** nobody retires old branches, and every security fix then has to be considered for each of them.

## How to adopt it

1. Decide whether you need a branch at all. You can release from a tag on the main line and create the branch from that tag only when a released version needs a fix.[^tbd-release]
2. If you do branch ahead of a release, cut late, a few days before. You may cut from an earlier commit to leave unwanted work out.[^tbd-release]
3. Run on the release branch the same automated checks that guard the main line.[^tbd-release]
4. Fix each bug on the main line first, then copy the commit to the branch. Fix on the branch first only when you cannot reproduce a bug on the main line, and accept the risk that it returns.[^tbd-release]
5. Once a release is no longer in production, delete the branch. In Git, tag the released commit first.[^tbd-release]

## How it relates

[Git Flow](git-flow.md) passes work from its development branch through a release branch to `master`.[^fowler-branching] Microsoft's Azure DevOps team makes changes on the main line and ports them to the release branch, in the strategy it calls [Release Flow](release-flow.md).[^ms-branching] **Our reading:** [GitLab Flow](gitlab-flow.md), in its variant with release branches, is another form of the same practice.

A [trunk-based development](trunk-based-development.md) site says it is common for its teams to cut a release branch when they release monthly, and that high-throughput continuous delivery teams do not.[^tbd-release] Google's book says organizations that have reached continuous deployment likely tend to skip release branches.[^swe-at-google]

## What changes with AI

The passages about release branching cited on this page do not mention AI agents.[^fowler-branching][^tbd-release][^swe-at-google]

**Our reading:** when agents raise the rate of change on the main line, more unrelated work can land between the decision to release and the cut. Choosing the commit to branch from, rather than taking the newest one, matters more.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^streamed-lines]: Brad Appleton, Stephen Berczuk, Ralph Cabrera, Robert Orenstein (1998). [Streamed Lines: Branching Patterns for Parallel Software Development](https://bradapp.com/acme/branching/). Primary source, accessed 2026-12-27.

[^fowler-branching]: Martin Fowler (2020). [Patterns for Managing Source Code Branches](https://martinfowler.com/articles/branching-patterns.html). Primary source, accessed 2026-12-26.

[^tbd-release]: Paul Hammant (n.d.). [Trunk Based Development: Branch for release](https://trunkbaseddevelopment.com/branch-for-release/). Commentary, accessed 2026-12-26.

[^swe-at-google]: Titus Winters (2020). [Software Engineering at Google, chapter 16: Version Control and Branch Management](https://abseil.io/resources/swe-book/html/ch16.html). Field study or report, accessed 2026-12-26.

[^ms-branching]: Microsoft (2026). [Adopt a Git branching strategy](https://learn.microsoft.com/en-us/azure/devops/repos/git/git-branching-guidance). Commentary, accessed 2026-12-26.
