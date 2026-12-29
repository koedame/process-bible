---
type: Process
title: Release train
description: Releases leave on a fixed schedule, and a feature that is not ready waits for the next one.
x-pb-id: release-train
x-pb-kind: workflow
x-pb-layer: delivery-operations
x-pb-aliases: [train model]
x-pb-origin:
  by: [Software teams]
  year: 2014
  source: rfc507
x-pb-relations:
  - to: continuous-delivery
    type: alternative-to
    note: Fowler presents trains as a step that a team may later abandon for continuous delivery.
  - to: release-branching
    type: used-with
    note: In Fowler's description each departing train becomes a release branch that accepts only fixes.
  - to: scaled-agile-framework
    type: confused-with
    note: The Agile Release Train of SAFe is a team of teams that shares a release schedule.
x-pb-solves:
  - problem: unfinished-blocks-release
    how: The date does not move for a late feature, which takes the next train.
    evidence: origin
    source: rust-book
  - problem: dates-slip
    how: Departure dates are known in advance, which helps predict when a feature will ship.
    evidence: field
    source: fowler-branching
x-pb-does-not-solve:
  - problem: releases-rare
    how: A train with a long period still releases rarely, and early features wait for it.
    evidence: field
    source: fowler-branching
x-pb-fit:
  - when: { release-cadence: periodic }
    effect: fits
    why: Where friction in releasing cannot be removed, such as app store verification, a train tuned to it may make the best of it.
    evidence: field
    source: fowler-branching
  - when: { release-cadence: continuous }
    effect: strains
    why: A team that can release from its mainline at any time gains nothing from waiting.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The descriptions of the model cited here do not mention AI coding agents.
  source: fowler-branching
x-pb-sources:
  - key: fowler-branching
    title: "Patterns for Managing Source Code Branches"
    author: Martin Fowler
    year: 2020
    url: https://martinfowler.com/articles/branching-patterns.html
    kind: commentary
    accessed: 2026-12-27
  - key: rust-book
    title: "Appendix G - How Rust is Made and “Nightly Rust”"
    author: The Rust project
    year: n.d.
    url: https://doc.rust-lang.org/book/appendix-07-nightly-rust.html
    kind: primary
    accessed: 2026-12-27
  - key: rfc507
    title: "Rust RFC 507, release channels"
    author: The Rust project
    year: 2014
    url: https://rust-lang.github.io/rfcs/0507-release-channels.html
    kind: primary
    accessed: 2026-12-27
  - key: chromium-cycle
    title: "Chrome Release Cycle"
    author: The Chromium project
    year: n.d.
    url: https://chromium.googlesource.com/chromium/src/+/main/docs/process/release_cycle.md
    kind: primary
    accessed: 2026-12-27
  - key: castelluccio
    title: "Is It Safe to Uplift This Patch? An Empirical Study on Mozilla Firefox"
    author: [Marco Castelluccio, Le An, Foutse Khomh]
    year: 2017
    url: https://arxiv.org/abs/1709.08852
    kind: field
    accessed: 2026-12-27
x-pb-kit: release-train
x-pb-reviewed: 2026-12-27
---
A team on a release train releases at fixed intervals, with the dates known in advance. When a feature is done, its developer picks the departure that will carry it.[^fowler-branching] The Rust project says its releases follow this model, with a release every six weeks.[^rust-book]

## At a glance

![A time axis with three departures at equal intervals: feature A is finished early and waits for the first train, feature B misses the first departure and leaves on the second, and each train is stabilized before it reaches users](release-train.svg)

Time runs from left to right, and the departures are equally spaced. A feature boards the next train after it is finished, so one finished early waits and one that misses a departure takes the next.[^fowler-branching] After departure a train accepts only fixes while it is stabilized.[^fowler-branching]

## Words used here

| Word | What it means here |
|---|---|
| Departure | The set date on which the team cuts a release branch for a train.[^fowler-branching] |
| Release branch | The branch that a train becomes when it departs. It accepts only fixes.[^fowler-branching] |
| Stabilization | Work on that branch before users get the release, while it accepts only fixes.[^fowler-branching] |
| Mainline | The one branch that everybody shares, holding the product as it stands now.[^fowler-branching] Teams that use Git mostly call it main, and some call it trunk.[^fowler-branching] |

## Where it comes from

These sources do not say who first used the name. The year given for this page, 2014, is that of the earliest dated source used here, not of the first use. The Rust Book says Cisco IOS is among the software projects that have used the model.[^rust-book] A Rust proposal of 2014 adopted it, naming Firefox and Chrome as examples.[^rfc507] Fowler wrote it up as a branching pattern in 2020.[^fowler-branching]

Two current examples show the shape. In Rust, development happens on the main branch; every six weeks a beta branch is cut, and six weeks later it becomes the stable release.[^rust-book] Chromium ships a new major version every two weeks, after two weeks of development and three weeks of stabilization on its branch.[^chromium-cycle]

## What it solves

- **Pressure to squeeze in unfinished work.** Another train comes soon, so a missed one matters less.[^rust-book]
- **Unpredictable release dates.** Knowing one Rust release date gives the next.[^rust-book]
- **A costly release process.** When verification or approval takes weeks, a train period can be tuned to it.[^fowler-branching]

## What it does not solve

- **Waiting.** A feature finished early sits on the train until departure, for weeks or months.[^fowler-branching]
- **The cause of release friction.** Fowler says it is often wiser to remove the friction and release more often.[^fowler-branching]
- **Urgent fixes.** Firefox moved some patches past stabilization channels without waiting for the next train.[^castelluccio] **Our reading:** a train needs a second route for fixes that cannot wait, and rules for who may use it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Releases need long external testing or a release board | fits | Trains help most where releasing has significant friction.[^fowler-branching] |
| A team that cannot yet make stable releases | fits | Fowler calls a train a possible first step, with the period shortened as skill grows.[^fowler-branching] |
| App store verification | fits | Fowler says such friction may be nearly impossible to remove, and trains may make the best of it.[^fowler-branching] |
| Mainline is always releasable | strains | Fowler says a release can then be cut from mainline on a schedule, without separate branches for coming trains.[^fowler-branching] |

## Strengths and weaknesses

- **Strength:** the schedule concentrates attention on which features appear when.[^fowler-branching]
- **Weakness:** several branches taking new work at once add complexity.[^fowler-branching]
- **Our reading:** a short period costs more release work per year, and a long one costs more waiting.

## How it goes wrong

- **Patches that skip stabilization bring regressions.** In 17 versions of Firefox over two years, 8.8%, 8.3% and 7.9% of patches moved early into the Aurora, Beta and Release channels introduced regressions.[^castelluccio] Larger patches were more often faulty.[^castelluccio]
- **A fix stays on the release branch only.** Fowler warns that it is easy to neglect copying it to mainline, and the regression that follows is embarrassing.[^fowler-branching]
- **Late additions after a soft freeze.** Fowler describes a soft freeze that starts a few days before departure. A feature added after that, if it shows a bug, is reverted rather than fixed on the train.[^fowler-branching]
- **Our reading:** a departure date that moves for one feature ends the model, because the others can no longer plan on it.

## How to adopt it

1. Pick a period that is hard but plausible for the team.[^fowler-branching]
2. Publish the departure dates, and cut a release branch on each.[^fowler-branching]
3. After departure, accept only fixes on that branch, and copy each fix to the next one.[^fowler-branching]
4. Let a feature that is not ready wait for the next train.[^fowler-branching]

## How it relates

Fowler presents trains as a stage on the way to [Continuous Delivery](continuous-delivery.md).[^fowler-branching] A departing train becomes a release branch, as in [release branching](release-branching.md).[^fowler-branching] The Agile Release Train in the [Scaled Agile Framework](scaled-agile-framework.md) is a team of teams that uses the pattern and is not the same thing.[^fowler-branching]

## What changes with AI

The descriptions of the model cited here do not mention AI coding agents.[^fowler-branching][^rust-book]

**Our reading:** if agents raise the number of changes per period, each train carries more to stabilize. Shortening the period is one answer, if the release work is automated.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^fowler-branching]: Martin Fowler (2020). [Patterns for Managing Source Code Branches](https://martinfowler.com/articles/branching-patterns.html). Commentary, accessed 2026-12-27.

[^rust-book]: The Rust project (n.d.). [Appendix G - How Rust is Made and “Nightly Rust”](https://doc.rust-lang.org/book/appendix-07-nightly-rust.html). Primary source, accessed 2026-12-27.

[^rfc507]: The Rust project (2014). [Rust RFC 507, release channels](https://rust-lang.github.io/rfcs/0507-release-channels.html). Primary source, accessed 2026-12-27.

[^chromium-cycle]: The Chromium project (n.d.). [Chrome Release Cycle](https://chromium.googlesource.com/chromium/src/+/main/docs/process/release_cycle.md). Primary source, accessed 2026-12-27.

[^castelluccio]: Marco Castelluccio, Le An, Foutse Khomh (2017). [Is It Safe to Uplift This Patch? An Empirical Study on Mozilla Firefox](https://arxiv.org/abs/1709.08852). Field study or report, accessed 2026-12-27.
