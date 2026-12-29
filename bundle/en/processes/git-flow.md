---
type: Process
title: Git Flow
description: A Git branching model with two permanent branches and three kinds of short-lived ones, built around releases.
x-pb-id: git-flow
x-pb-kind: workflow
x-pb-layer: code-flow
x-pb-aliases: [git-flow, GitFlow]
x-pb-origin:
  by: [Vincent Driessen]
  year: 2010
  source: driessen
x-pb-relations:
  - to: github-flow
    type: alternative-to
    note: GitHub Flow keeps one long-lived branch and deploys each change once it is merged.
  - to: trunk-based-development
    type: alternative-to
    note: Trunk-based development merges small changes into one line at least daily.
  - to: release-branching
    type: implements
    note: Git Flow stabilizes each release on a branch of its own.
x-pb-solves:
  - problem: multiple-versions
    how: A hotfix branches from the tagged release in production, leaving unfinished work behind.
    evidence: origin
    source: driessen
  - problem: unfinished-blocks-release
    how: A release branch takes only bug fixes while features for later releases wait.
    evidence: origin
    source: driessen
x-pb-does-not-solve:
  - problem: releases-rare
    how: Finished work waits on develop until a release branch carries it out.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: periodic }
    effect: fits
    why: Explicitly versioned software gets a branch to stabilize each release.
    evidence: origin
    source: driessen
  - when: { release-cadence: continuous }
    effect: strains
    why: The author advises a much simpler workflow for software delivered continuously.
    evidence: origin
    source: driessen
x-pb-ai-era:
  status: no-change-reported
  summary: Neither the original article nor its 2020 note mentions AI agents.
  source: driessen
x-pb-sources:
  - key: driessen
    title: A successful Git branching model (January 2010, with a note added in March 2020)
    author: Vincent Driessen
    year: 2010
    url: https://nvie.com/posts/a-successful-git-branching-model/
    kind: primary
    accessed: 2026-12-26
  - key: chacon-2011
    title: GitHub Flow
    author: Scott Chacon
    year: 2011
    url: https://scottchacon.com/2011/08/31/github-flow/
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
x-pb-kit: git-flow
x-pb-reviewed: 2026-12-26
---
Git Flow is a branching model for Git: rules for which branches exist, where each one starts and where it is merged. Two branches live as long as the project, and feature, release and hotfix branches come and go around them.[^driessen]

## At a glance

![Git branches on one time axis: hotfix, release and feature branches fork from two permanent lines and merge back](git-flow.svg)

Time runs from left to right, and each lane is a branch. The master branch moves only when something is released. Features leave develop and return to it, a release branch takes the finished ones to master, and a hotfix goes from master to both permanent lines. Feature A is merged well before it reaches users, and feature B misses the release branch and waits for a later one.

## Words used here

| Word | What it means here |
|---|---|
| `master` | The permanent branch that holds released states only, each tagged.[^driessen] **Our reading:** in trunk-based work, the main branch takes new work directly, before any release. |
| `develop` | The permanent branch with the latest finished work for the next release.[^driessen] |
| Release branch | A branch cut from `develop` to finish one release, taking only fixes and version details.[^driessen] |
| Hotfix | An urgent fix to what is released, started from `master`.[^driessen] |
| Release | A version that goes out, recorded as a tagged commit on `master`.[^driessen] |

## Where it comes from

Vincent Driessen published the model on 5 January 2010, about a year after introducing it in work and private projects.[^driessen] In March 2020 Driessen added a note at the top of the article: the model had come to be treated as a standard, and teams delivering software continuously should look at a much simpler workflow instead.[^driessen]

The rules are these:[^driessen]

| Branch | Starts from | Merges into | Holds |
|---|---|---|---|
| `master` | permanent | | released states only, each one tagged |
| `develop` | permanent | | the latest finished work for the next release |
| `feature/*` | `develop` | `develop` | one feature, often only in developers' own repositories |
| `release-*` | `develop` | `master` and `develop` | bug fixes and version metadata for one release |
| `hotfix-*` | `master` | `master` and `develop` | an urgent fix to what is released |

While a release branch is open, a hotfix is merged into it instead of into `develop`. Merges use `--no-ff`, so the history keeps a record that a feature branch existed.[^driessen]

## What it solves

- **Fixing what is out while new work goes on.** A hotfix starts from the released state, so unfinished features do not go out with the fix.[^driessen]
- **Stabilizing a release without stopping development.** Once a release branch is cut, only fixes go into it, and work on later releases continues on `develop`.[^driessen]
- **Knowing what was released.** Every commit on `master` is a release with a tag.[^driessen]

## What it does not solve

- **Our reading:** it does not shorten the wait between finishing a change and users getting it. The wait is built in: work collects on `develop` until someone cuts a release.
- **Our reading:** painful merges can still happen. A feature branch that lives for weeks still meets everyone else's changes at the end.
- **Our reading:** testing and review have no rules here, and deployment gets a single remark about a Git hook on `master`.[^driessen] A branch can be merged while the code in it is broken.
- **Our reading:** patching an older release has no kind of branch. Hotfixes start from the version now in production, so a team with several versions in the field has to add its own.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Formal releases, weeks or months apart | fits | Each release gets a branch to stabilize it.[^driessen] Chacon advises Git Flow for this case.[^chacon-2011] |
| Several versions in use at once | fits | The author says Git Flow may still suit such software.[^driessen] See the gap for older releases above. |
| Web service deployed continuously | strains | The author advises a much simpler workflow.[^driessen] |

Scott Chacon made the same point from GitHub's side in 2011. GitHub deployed several times a day, so it kept one deployable main line with a branch for each change, and called that GitHub Flow.[^chacon-2011]

## Strengths and weaknesses

- **Strength:** every supporting branch has a stated branch to start from and branches to merge into.[^driessen]
- **Strength:** developers in a 2025 study valued branch-based workflows, a group that includes Git Flow and GitHub Flow, for isolating work, keeping code organized and maintaining released versions.[^lopes-2025]
- **Weakness:** Chacon found it more complicated than most teams need. The helper script that enforces it works on the command line and not in a Git GUI.[^chacon-2011]
- **Weakness:** respondents in the same 2025 study said that more branches, above all long-lived ones, are harder to manage and keep up to date.[^lopes-2025]

The study had 50 usable survey answers and 22 interviews, all from Brazilian developers, and only six answers came from users of trunk-based development.[^lopes-2025] **Our reading:** it cannot rank Git Flow against that way of working.

## How it goes wrong

- **Adopted as the default.** Its author warns against treating it, or any model, as a cure for every project.[^driessen]
- **Feature branches live too long.** DORA reports that long-lived branches need larger and more complex merges, stabilization periods and code freezes.[^dora-tbd]
- **Our reading:** a hotfix is merged into `master` and never carried back, and the next release brings the bug back.
- **Our reading:** the release branch turns into a second development branch because features keep being added to it.

## How to adopt it

Step 1 applies the author's 2020 advice, and the branch rules in steps 2 to 6 are Driessen's.[^driessen] **Our reading:** protecting the two lines and keeping feature branches to a few days are additions of this page.

1. Check that you ship versions. If every merge goes to production, use [GitHub Flow](github-flow.md) or [trunk-based development](trunk-based-development.md).
2. Create `develop` from `master` and protect both.
3. Branch each feature from `develop` and merge it back with `--no-ff`, keeping branches to a few days.
4. Cut `release-<version>` when the features for that version are in, and allow only fixes on it.
5. Merge the release into `master`, tag it, and merge it back into `develop`.
6. For an urgent fix, branch from the tag on `master` and merge into both lines. While a release branch is open, merge into it in place of `develop`.

## How it relates

It is one way to do [release branching](release-branching.md). [GitHub Flow](github-flow.md) and [trunk-based development](trunk-based-development.md) answer the same question with fewer and shorter branches.

## What changes with AI

Neither the article nor its 2020 note mentions AI agents.[^driessen]

**Our reading:** agents that open many changes a day put more branches in flight at once. The long wait on `develop` and the merge work of long-lived branches grow with that number.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^driessen]: Vincent Driessen (2010). [A successful Git branching model (January 2010, with a note added in March 2020)](https://nvie.com/posts/a-successful-git-branching-model/). Primary source, accessed 2026-12-26.

[^chacon-2011]: Scott Chacon (2011). [GitHub Flow](https://scottchacon.com/2011/08/31/github-flow/). Commentary, accessed 2026-12-26.

[^dora-tbd]: DORA (n.d.). [DORA capabilities: Trunk-based development](https://dora.dev/capabilities/trunk-based-development/). Field study or report, accessed 2026-12-26.

[^lopes-2025]: Pedro Lopes, Paola Accioly, Paulo Borba, Vitor Menezes (2025). [Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches](https://arxiv.org/abs/2507.08943). Field study or report, accessed 2026-12-26.
