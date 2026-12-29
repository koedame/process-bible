# Release train

`release-train` · workflow · Delivery and operations · also called train model

Releases leave on a fixed schedule, and a feature that is not ready waits for the next one.

* This page as Markdown: https://process-bible.koeda.me/processes/release-train.md
* Origin: Software teams, 2014
* Starter kit: [Start a release train](../kits/release-train.md)
* With AI (no-change-reported): The descriptions of the model cited here do not mention AI coding agents.[^fowler-branching]

## Words used here

| Word | What it means here |
|---|---|
| Departure | The set date on which the team cuts a release branch for a train.[^fowler-branching] |
| Release branch | The branch that a train becomes when it departs. It accepts only fixes.[^fowler-branching] |
| Stabilization | Work on that branch before users get the release, while it accepts only fixes.[^fowler-branching] |
| Mainline | The one branch that everybody shares, holding the product as it stands now.[^fowler-branching] Teams that use Git mostly call it main, and some call it trunk.[^fowler-branching] |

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

## How to adopt it

1. Pick a period that is hard but plausible for the team.[^fowler-branching]
2. Publish the departure dates, and cut a release branch on each.[^fowler-branching]
3. After departure, accept only fixes on that branch, and copy each fix to the next one.[^fowler-branching]
4. Let a feature that is not ready wait for the next train.[^fowler-branching]

## How it goes wrong

- **Patches that skip stabilization bring regressions.** In 17 versions of Firefox over two years, 8.8%, 8.3% and 7.9% of patches moved early into the Aurora, Beta and Release channels introduced regressions.[^castelluccio] Larger patches were more often faulty.[^castelluccio]
- **A fix stays on the release branch only.** Fowler warns that it is easy to neglect copying it to mainline, and the regression that follows is embarrassing.[^fowler-branching]
- **Late additions after a soft freeze.** Fowler describes a soft freeze that starts a few days before departure. A feature added after that, if it shows a bug, is reverted rather than fixed on the train.[^fowler-branching]
- **Our reading:** a departure date that moves for one feature ends the model, because the others can no longer plan on it.

## Problems it addresses

* `unfinished-blocks-release`: The date does not move for a late feature, which takes the next train. (the proposer's own material)[^rust-book]
* `dates-slip`: Departure dates are known in advance, which helps predict when a feature will ship. (a study or report)[^fowler-branching]

## Problems it is named as not solving

* `releases-rare`: A train with a long period still releases rarely, and early features wait for it. (a study or report)[^fowler-branching]

## The rows the chooser weighs

* Fits `release-cadence=periodic`: Where friction in releasing cannot be removed, such as app store verification, a train tuned to it may make the best of it. (a study or report)[^fowler-branching]
* Strains `release-cadence=continuous`: **Our reading:** A team that can release from its mainline at any time gains nothing from waiting.

## Relations

* this alternative-to [Continuous Delivery](continuous-delivery.md): Fowler presents trains as a step that a team may later abandon for continuous delivery.
* this used-with [Release branching](release-branching.md): In Fowler's description each departing train becomes a release branch that accepts only fixes.
* this confused-with [Scaled Agile Framework](scaled-agile-framework.md): The Agile Release Train of SAFe is a team of teams that shares a release schedule.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^fowler-branching]: Martin Fowler (2020). [Patterns for Managing Source Code Branches](https://martinfowler.com/articles/branching-patterns.html). Commentary, accessed 2026-12-27.

[^rust-book]: The Rust project (n.d.). [Appendix G - How Rust is Made and “Nightly Rust”](https://doc.rust-lang.org/book/appendix-07-nightly-rust.html). Primary source, accessed 2026-12-27.

[^castelluccio]: Marco Castelluccio, Le An, Foutse Khomh (2017). [Is It Safe to Uplift This Patch? An Empirical Study on Mozilla Firefox](https://arxiv.org/abs/1709.08852). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
