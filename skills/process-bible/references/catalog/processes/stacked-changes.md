# Stacked changes

`stacked-changes` · workflow · How code flows · also called stacked pull requests, stacked diffs

A large change split into a chain of small dependent ones, each reviewed on its own while the author keeps building on top.

* This page as Markdown: https://process-bible.koeda.me/processes/stacked-changes.md
* Origin: Software practitioners, 2018
* Starter kit: [Start stacking changes](../kits/stacked-changes.md)
* With AI (re-evaluated): GitHub's documentation presents stacks as a fit for high-volume development, often with AI agents.[^github-stacked]

## Words used here

| Word | What it means here |
|---|---|
| Layer | One change in a stack, with its own branch and its own diff to review.[^github-stacked] |
| Restack | To rebase the layers above after a lower layer has changed.[^stacking-dev] |
| Diff | In the "stacked diff" workflow that Gabbard describes, a Diff is Phabricator's equivalent of a pull request, and each commit gets one.[^gabbard-2018] |
| Relation chain | Gerrit's name for a series of changes that depend on one another.[^belhouchette-2026] |

## What it solves

- **Waiting to start the next step.** When the next change depends on one still open, the author builds on it instead of waiting for the merge.[^github-stacked]
- **Diffs too large to read well.** Each layer holds one focused change. GitHub's documentation says smaller pull requests are faster to review and less likely to be skimmed.[^github-stacked]

## What it does not solve

- **Our reading:** it does not make anyone review sooner. A stack lets the author keep working, and the bottom layer still waits for its reviewer.
- **Waiting at the merge.** Layers merge from the bottom up, and a layer can merge only when every layer below it meets the requirements too.[^github-stacked][^github-rules]
- **Our reading:** where to cut a change is up to the team. Splitting work into layers that each make sense is still a design decision.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| One task depends on the one before, such as a schema, then an API, then a screen | fits | Foundations go in lower layers and the code that needs them goes higher.[^github-stacked] |
| Agents producing a series of dependent tasks | fits | One pull request per task, each based on the one below.[^github-stacked] |
| Contributors working from forks on GitHub | strains | All branches of a GitHub stack must be in the same repository.[^github-rules] |
| CI that runs a test pipeline on every revision | strains | In OpenStack, which did this, chain members ran many more CI jobs than single changes.[^belhouchette-2026] |

## Strengths and weaknesses

- GitHub reports that since the public preview, repositories using stacks have seen a 9% increase in merged code compared to peers.[^github-ga-2026] The announcement gives no method.[^github-ga-2026] **Our reading:** this vendor figure does not show that stacks caused the increase.
- **Weakness:** a preprint studied 29,580 relation chains in 15 projects across OpenStack, Wikimedia and ONAP. Its abstract says chain members took a median of 2.6 times longer to merge than single changes of comparable size.[^belhouchette-2026] Its tables measure review time up to merge or abandonment. Median chain times there are shorter in Wikimedia's two smallest size groups and in three of ONAP's five.[^belhouchette-2026]
- **Weakness:** in the same study, changes in the middle of a chain had the longest median review time in all three ecosystems. Their median revision and rebase counts equaled those of the first change.[^belhouchette-2026]

The study is observational and covers Gerrit only. The authors could not rule out that chained work was harder to begin with.[^belhouchette-2026]

## How to adopt it

Merging from the bottom is how GitHub stacks work.[^github-stacked] **Our reading:** asking reviewers to start at the bottom too, in step 5, is our advice.

1. Pick one feature that needs two changes, one depending on the other. Google's guide treats 100 lines as usually a reasonable size for a change and 1,000 as usually too large.[^google-small-cls]
2. Think through the layers before writing them; Google's guide says this is often useful.[^google-small-cls]
3. Send the first for review, and start the second on top of it straight away.[^google-small-cls]
4. Use a tool to restack, such as `gh stack rebase` on GitHub.[^github-rules] ghstack, Sapling and Graphite are others.[^stacking-dev]
5. Ask reviewers to take the bottom layer first, and merge from the bottom.

## How it goes wrong

- **Restacking by hand.** When a lower layer changes, every layer above needs a rebase, which takes much time and brings cascading conflicts when done by hand.[^stacking-dev]
- **A layer breaks the build alone.** Google's guide warns that dependent changes must each leave the system working once submitted.[^google-small-cls]
- **A heavily reviewed base.** The Gerrit study found that bases with much review activity had descendants with much review activity.[^belhouchette-2026] **Our reading:** get the bottom layer reviewed first, because a change of direction there moves everything above it.
- **Our reading:** the stack keeps growing because nobody reviews the bottom. The sign is an author with many open layers and none merged.

## Problems it addresses

* `review-queues`: The author starts the next change on top of one still open, and reviewers read a small diff for each layer. (a study or report)[^github-stacked]

## Problems it is named as not solving

* `slow-pipeline`: In OpenStack, which tests every patchset, changes in a Gerrit chain ran more CI jobs than single changes. (a study or report)[^belhouchette-2026]

## The rows the chooser weighs

* Fits `who-writes-code=mostly-agents`: GitHub's documentation says an agent that finishes one task and starts the next on it maps directly onto a stack. (a study or report)[^github-stacked]
* Fits `who-writes-code=people`: Google's review guide suggests starting a second change on the first while a person reviews it. (a study or report)[^google-small-cls]

## Relations

* this used-with [Pull request review](pull-request-review.md): On GitHub each layer of a stack is a pull request that reviewers approve on its own.
* this used-with [Merge queue](merge-queue.md): GitHub's merge queue takes a stack's pull requests in order.
* this used-with [Trunk-Based Development](trunk-based-development.md): Paul Hammant's site says Jujutsu and Sapling make stacks of small commits easy, which suits the small-commit habit of trunk-based development.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^github-stacked]: GitHub (n.d.). [About stacked pull requests](https://docs.github.com/en/pull-requests/get-started/about-stacked-prs). Primary source, accessed 2026-12-27.

[^github-rules]: GitHub (n.d.). [Stacked pull requests (reference)](https://docs.github.com/en/pull-requests/reference/stacked-pull-requests). Primary source, accessed 2026-12-27.

[^github-ga-2026]: GitHub (2026). [Stacked pull requests generally available](https://blog.github.com/changelog/2026-10-06-stacked-pull-requests-generally-available/). Primary source, accessed 2026-12-27.

[^stacking-dev]: stacking.dev (n.d.). [The stacking workflow](https://www.stacking.dev/). Commentary, accessed 2026-12-27.

[^gabbard-2018]: Jackson Gabbard (2018). [Stacked Diffs Versus Pull Requests](https://jg.gg/2018/09/29/stacked-diffs-versus-pull-requests/). Commentary, accessed 2026-12-27.

[^google-small-cls]: Google (n.d.). [Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html). Field study or report, accessed 2026-12-27.

[^belhouchette-2026]: Ahmed Belhouchette, Moataz Chouchen, Marouene Chaieb, Mohammad Hamdaqa, Abdelwahab Hamou-Lhadj (2026). [How Developers Use Relation Chains in Gerrit-Based Review Ecosystems: An Empirical Study Across Three Open-Source Ecosystems (preprint)](https://arxiv.org/abs/2607.20189). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
