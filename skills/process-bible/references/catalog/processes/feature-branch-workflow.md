# Feature branch workflow

`feature-branch-workflow` · workflow · How code flows · also called feature branching, topic branches

Each feature is built on its own branch and joins the shared line only when it is done.

* This page as Markdown: https://process-bible.koeda.me/processes/feature-branch-workflow.md
* Origin: Brad Appleton, Stephen Berczuk, Ralph Cabrera, Robert Orenstein, 1998
* Starter kit: [Start the feature branch workflow](../kits/feature-branch-workflow.md)
* With AI (re-evaluated): A trunk-based development site now counts coding agents as writers when judging the point to move to short branches.[^tbd-short-lived]

## Words used here

| Word | What it means here |
|---|---|
| Main line | The shared line that each branch starts from and merges back into.[^fowler-branching] **Our reading:** it is often named `main`, `master` or trunk. |
| Integrate | To put your work into the shared code, where others get it. Pulling the main line into your own branch does not do this.[^fowler-branching] |
| Long-lived branch | A branch that stays apart for a long time, so that its merge grows larger.[^dora-tbd] **Our reading:** the sources give no single limit; here, think of weeks as against a day or two. |

## What it solves

- **Half-done work stays apart.** The 1998 paper says not to merge incomplete changes into a shared line, and to merge a branch once its changes are completed and tested.[^streamed-lines]
- **Choosing late what ships.** Because the commits of a feature stay together, a team can decide late whether to include it in a release.[^fowler-branching]
- **Work from people you do not know.** An open-source maintainer may not know when, or whether, a contributor will finish a feature. Fowler says it then makes sense to wait until it is done, and that review matters more.[^fowler-branching]
- **A place for review.** Fowler sees pull requests as a way to combine feature branches with review before the merge.[^fowler-branching]

## What it does not solve

- **Integration is delayed.** Merging the main line into your branch does not put your work into anyone else's code, so two branches meet only when the second merges.[^fowler-feature-branch][^fowler-branching]
- **Refactoring is discouraged.** Refactoring brings conflicts with other branches, and people also avoid changes that are not part of their feature.[^fowler-branching]
- **Clashes of meaning.** Two changes can merge without a text conflict and still break the program together.[^fowler-branching]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Features take a day or two | fits | Fowler says such teams integrate often enough to avoid the problems of delayed integration.[^fowler-feature-branch] |
| Releases where the content is chosen late | fits | A finished feature can be merged, and an unfinished one left out.[^fowler-branching] |
| Contributors the maintainer does not know | fits | The change is judged when it is complete.[^fowler-branching] |
| Features take weeks | strains | Fowler says teams that take weeks or months run into more of those problems.[^fowler-feature-branch] |
| Frequent delivery | strains | DORA's 2016 and 2017 data show higher delivery and operational performance for teams with three or fewer active branches, daily merges to trunk, and no code freezes or integration phases.[^dora-tbd] |

## Strengths and weaknesses

- **Strength:** in a 2025 survey of 50 developers, the most common reasons in favor of branch-based workflows were code organization (6 mentions) and the self-containment of each feature (4).[^lopes-2025]
- **Weakness:** in the same survey, one theme was that long-lived branches become outdated and cause conflicts (4 mentions).[^lopes-2025]
- **Weakness:** the isolation that keeps unfinished features off the shared codebase also prevents early detection of problems.[^fowler-feature-branch]

The 2025 study covered branch-based workflows as a group, with Brazilian developers, and only 6 of the 50 survey respondents used a trunk-based one.[^lopes-2025]

A study of Windows Vista and Windows 7 found that components with more branching activity had more failures after release.[^shihab-2012] It measured the branches that Windows teams used, not feature branches as such, at one company, and it reports an association.[^shihab-2012]

## How to adopt it

1. Open one branch for each feature.[^fowler-feature-branch]
2. Make features small, so that a branch lasts days, not weeks.[^fowler-branching] Fowler says a team that finishes features in a day or two avoids the problems of delayed integration.[^fowler-feature-branch]
3. Merge the main line into the branch at intervals, and remember that this does not integrate your work for others.[^fowler-branching]
4. Make review a priority, because time spent waiting for it counts toward the branch's short life.[^tbd-short-lived]
5. Merge the branch as soon as the work is completed and tested.[^streamed-lines] Then delete it.[^tbd-short-lived]

## How it goes wrong

- **A branch lives for weeks.** DORA says that, compared with trunk-based development, long-lived branches need bigger and more complex merges, plus stabilizing work and code freezes.[^dora-tbd]
- **Pulling is taken for integrating.** A developer keeps merging the main line in and believes the work is integrated, while it has reached nobody else's code.[^fowler-branching]
- **Refactoring is put off.** After bad merges, a team may resist refactoring for fear of making integration harder.[^fowler-branching]
- **Our reading:** a finished branch waits for review, drifts from the main line and has to be redone. A sign is a queue of open pull requests whose age keeps rising.

## Problems it addresses

* `main-branch-breaks`: Half-done changes stay on their own branch until they are complete and tested. (the proposer's own material)[^streamed-lines]
* `unfinished-blocks-release`: A feature that is not ready is left unmerged, and the team decides late what a release includes. (a study or report)[^fowler-branching]
* `outside-contributions`: A maintainer can wait to see a finished, reviewable change from someone they do not know. (a study or report)[^fowler-branching]

## Problems it is named as not solving

* `late-integration`: Work on two branches is not integrated until the second one is merged into the shared line. (a study or report)[^fowler-feature-branch]
* `code-health-declines`: Long-held branches make refactoring likely to conflict, which discourages it. (a study or report)[^fowler-branching]

## The rows the chooser weighs

* Fits `release-cadence=periodic`: A release can take the features that are finished and leave the rest on their branches. (a study or report)[^fowler-branching]
* Strains `release-cadence=continuous`: DORA reports higher delivery performance with three or fewer active branches, daily merges and no code freezes, and says feature branches typically take days or weeks. (a study or report)[^dora-tbd]
* Fits `audit=traceability-required`: **Our reading:** The commits for one feature stay together and join through one merge, which gives a place to record approval.

## Relations

* this alternative-to [Trunk-Based Development](trunk-based-development.md): Trunk-based development has people merge into one shared branch at least daily instead of holding a feature apart.
* this alternative-to [Continuous Integration](continuous-integration.md): Continuous integration puts unfinished work into the main line often, not at the end of a feature.
* this alternative-to [Feature toggles](feature-toggles.md): A branch keeps unfinished work off the main line, and a toggle keeps it in the main line but switched off.
* this used-with [Pull request review](pull-request-review.md): A pull request lets the branch be reviewed before it is merged.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^streamed-lines]: Brad Appleton, Stephen Berczuk, Ralph Cabrera, Robert Orenstein (1998). [Streamed Lines: Branching Patterns for Parallel Software Development](https://bradapp.com/acme/branching/). Primary source, accessed 2026-12-27.

[^fowler-feature-branch]: Martin Fowler (2020). [Feature Branch](https://martinfowler.com/bliki/FeatureBranch.html). Commentary, accessed 2026-12-26.

[^fowler-branching]: Martin Fowler (2020). [Patterns for Managing Source Code Branches](https://martinfowler.com/articles/branching-patterns.html). Commentary, accessed 2026-12-26.

[^dora-tbd]: DORA (n.d.). [DORA capabilities: Trunk-based development](https://dora.dev/capabilities/trunk-based-development/). Field study or report, accessed 2026-12-26.

[^lopes-2025]: Pedro Lopes, Paola Accioly, Paulo Borba, Vitor Menezes (2025). [Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches](https://arxiv.org/abs/2507.08943). Field study or report, accessed 2026-12-26.

[^shihab-2012]: Emad Shihab, Christian Bird, Thomas Zimmermann (2012). [The Effect of Branching Strategies on Software Quality](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/shihab-esem-2012.pdf). Field study or report, accessed 2026-12-26.

[^tbd-short-lived]: Paul Hammant (n.d.). [Trunk Based Development: Short-Lived Feature Branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/). Commentary, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
