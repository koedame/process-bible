---
type: Process
title: Feature branch workflow
description: Each feature is built on its own branch and joins the shared line only when it is done.
x-pb-id: feature-branch-workflow
x-pb-kind: workflow
x-pb-layer: code-flow
x-pb-aliases: [feature branching, topic branches]
x-pb-origin:
  by: [Brad Appleton, Stephen Berczuk, Ralph Cabrera, Robert Orenstein]
  year: 1998
  source: streamed-lines
x-pb-relations:
  - to: trunk-based-development
    type: alternative-to
    note: Trunk-based development has people merge into one shared branch at least daily instead of holding a feature apart.
  - to: continuous-integration
    type: alternative-to
    note: Continuous integration puts unfinished work into the main line often, not at the end of a feature.
  - to: feature-toggles
    type: alternative-to
    note: A branch keeps unfinished work off the main line, and a toggle keeps it in the main line but switched off.
  - to: pull-request-review
    type: used-with
    note: A pull request lets the branch be reviewed before it is merged.
x-pb-solves:
  - problem: main-branch-breaks
    how: Half-done changes stay on their own branch until they are complete and tested.
    evidence: origin
    source: streamed-lines
  - problem: unfinished-blocks-release
    how: A feature that is not ready is left unmerged, and the team decides late what a release includes.
    evidence: field
    source: fowler-branching
  - problem: outside-contributions
    how: A maintainer can wait to see a finished, reviewable change from someone they do not know.
    evidence: field
    source: fowler-branching
x-pb-does-not-solve:
  - problem: late-integration
    how: Work on two branches is not integrated until the second one is merged into the shared line.
    evidence: field
    source: fowler-feature-branch
  - problem: code-health-declines
    how: Long-held branches make refactoring likely to conflict, which discourages it.
    evidence: field
    source: fowler-branching
x-pb-fit:
  - when: { release-cadence: periodic }
    effect: fits
    why: A release can take the features that are finished and leave the rest on their branches.
    evidence: field
    source: fowler-branching
  - when: { release-cadence: continuous }
    effect: strains
    why: DORA reports higher delivery performance with three or fewer active branches, daily merges and no code freezes, and says feature branches typically take days or weeks.
    evidence: field
    source: dora-tbd
  - when: { audit: traceability-required }
    effect: fits
    why: The commits for one feature stay together and join through one merge, which gives a place to record approval.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A trunk-based development site now counts coding agents as writers when judging the point to move to short branches.
  source: tbd-short-lived
x-pb-sources:
  - key: streamed-lines
    title: "Streamed Lines: Branching Patterns for Parallel Software Development"
    author: [Brad Appleton, Stephen Berczuk, Ralph Cabrera, Robert Orenstein]
    year: 1998
    url: https://bradapp.com/acme/branching/
    kind: primary
    accessed: 2026-12-27
  - key: fowler-feature-branch
    title: Feature Branch
    author: Martin Fowler
    year: 2020
    url: https://martinfowler.com/bliki/FeatureBranch.html
    kind: commentary
    accessed: 2026-12-26
  - key: fowler-branching
    title: Patterns for Managing Source Code Branches
    author: Martin Fowler
    year: 2020
    url: https://martinfowler.com/articles/branching-patterns.html
    kind: commentary
    accessed: 2026-12-26
  - key: dora-tbd
    title: "DORA capabilities: Trunk-based development"
    author: DORA
    year: n.d.
    url: https://dora.dev/capabilities/trunk-based-development/
    kind: field
    accessed: 2026-12-26
  - key: lopes-2025
    title: "Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches"
    author: [Pedro Lopes, Paola Accioly, Paulo Borba, Vitor Menezes]
    year: 2025
    url: https://arxiv.org/abs/2507.08943
    kind: field
    accessed: 2026-12-26
  - key: shihab-2012
    title: The Effect of Branching Strategies on Software Quality
    author: [Emad Shihab, Christian Bird, Thomas Zimmermann]
    year: 2012
    url: https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/shihab-esem-2012.pdf
    kind: field
    accessed: 2026-12-26
  - key: tbd-short-lived
    title: "Trunk Based Development: Short-Lived Feature Branches"
    author: [Paul Hammant]
    year: n.d.
    url: https://trunkbaseddevelopment.com/short-lived-feature-branches/
    kind: commentary
    accessed: 2026-12-26
x-pb-kit: feature-branch-workflow
x-pb-reviewed: 2026-12-26
---
In the feature branch workflow, a developer starts a branch for each new feature, does the whole of it there, and brings it together with everyone else's work only once it is finished.[^fowler-feature-branch]

## At a glance

![Two short branches merge soon after they start, while a long branch pulls from the main line twice and reaches it only at the end](feature-branch-workflow.svg)

Time runs from left to right. Each branch leaves the main line, gets commits and merges back. A long branch can copy the others' work into itself along the way. Its work is not part of the shared code until the final merge.[^fowler-feature-branch]

In 2020, Martin Fowler wrote that "Feature Branching appears to be the most common branching strategy in the industry at the moment".[^fowler-branching] This catalog found little study of it on its own. The research cited here does not isolate it. One study groups branch-based workflows, another measures the branches of Windows teams, and DORA counts active branches.

## Words used here

| Word | What it means here |
|---|---|
| Main line | The shared line that each branch starts from and merges back into.[^fowler-branching] **Our reading:** it is often named `main`, `master` or trunk. |
| Integrate | To put your work into the shared code, where others get it. Pulling the main line into your own branch does not do this.[^fowler-branching] |
| Long-lived branch | A branch that stays apart for a long time, so that its merge grows larger.[^dora-tbd] **Our reading:** the sources give no single limit; here, think of weeks as against a day or two. |

## Where it comes from

A 1998 paper by Brad Appleton, Stephen Berczuk, Ralph Cabrera and Robert Orenstein collects recurring solutions for when development should branch and merge.[^streamed-lines] It lists a "functional branch" for work on an individual feature or function, and a "Branch per Task" pattern, in which each change task gets its own branch.[^streamed-lines]

Fowler's note on the term describes it as popular and particularly well suited to open-source development.[^fowler-feature-branch]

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

## How it goes wrong

- **A branch lives for weeks.** DORA says that, compared with trunk-based development, long-lived branches need bigger and more complex merges, plus stabilizing work and code freezes.[^dora-tbd]
- **Pulling is taken for integrating.** A developer keeps merging the main line in and believes the work is integrated, while it has reached nobody else's code.[^fowler-branching]
- **Refactoring is put off.** After bad merges, a team may resist refactoring for fear of making integration harder.[^fowler-branching]
- **Our reading:** a finished branch waits for review, drifts from the main line and has to be redone. A sign is a queue of open pull requests whose age keeps rising.

## How to adopt it

1. Open one branch for each feature.[^fowler-feature-branch]
2. Make features small, so that a branch lasts days, not weeks.[^fowler-branching] Fowler says a team that finishes features in a day or two avoids the problems of delayed integration.[^fowler-feature-branch]
3. Merge the main line into the branch at intervals, and remember that this does not integrate your work for others.[^fowler-branching]
4. Make review a priority, because time spent waiting for it counts toward the branch's short life.[^tbd-short-lived]
5. Merge the branch as soon as the work is completed and tested.[^streamed-lines] Then delete it.[^tbd-short-lived]

## How it relates

DORA names two main patterns of version control, feature branches and [trunk-based development](trunk-based-development.md).[^dora-tbd] [Feature toggles](feature-toggles.md) hide unfinished work inside the main line instead.[^fowler-branching] Continuous integration also has people integrate unfinished work into the main line often.[^fowler-branching] [GitHub flow](github-flow.md) and [Git Flow](git-flow.md) use feature branching.[^fowler-branching] In the [forking workflow](forking-workflow.md), a contributor's branch sits in their own copy of the repository. [Pull request review](pull-request-review.md) is one way to check a branch before merging.

## What changes with AI

A trunk-based development site says that with coding agents, team size is a poor measure of how often commits arrive. It advises counting the people and agents writing at once, and the peak commit frequency. By that count, the move to short-lived branches can come with far fewer people.[^tbd-short-lived] It also says that pull requests then move the limit to human review, unless the review is led by AI.[^tbd-short-lived] It treats one developer with their agents as one unit on a branch.[^tbd-short-lived]

**Our reading:** an agent can open several branches at once, and each one still has to be integrated. Decide how many may be open before you add agents.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^streamed-lines]: Brad Appleton, Stephen Berczuk, Ralph Cabrera, Robert Orenstein (1998). [Streamed Lines: Branching Patterns for Parallel Software Development](https://bradapp.com/acme/branching/). Primary source, accessed 2026-12-27.

[^fowler-feature-branch]: Martin Fowler (2020). [Feature Branch](https://martinfowler.com/bliki/FeatureBranch.html). Commentary, accessed 2026-12-26.

[^fowler-branching]: Martin Fowler (2020). [Patterns for Managing Source Code Branches](https://martinfowler.com/articles/branching-patterns.html). Commentary, accessed 2026-12-26.

[^dora-tbd]: DORA (n.d.). [DORA capabilities: Trunk-based development](https://dora.dev/capabilities/trunk-based-development/). Field study or report, accessed 2026-12-26.

[^lopes-2025]: Pedro Lopes, Paola Accioly, Paulo Borba, Vitor Menezes (2025). [Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches](https://arxiv.org/abs/2507.08943). Field study or report, accessed 2026-12-26.

[^shihab-2012]: Emad Shihab, Christian Bird, Thomas Zimmermann (2012). [The Effect of Branching Strategies on Software Quality](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/shihab-esem-2012.pdf). Field study or report, accessed 2026-12-26.

[^tbd-short-lived]: Paul Hammant (n.d.). [Trunk Based Development: Short-Lived Feature Branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/). Commentary, accessed 2026-12-26.
