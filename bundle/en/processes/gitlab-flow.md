---
type: Process
title: GitLab Flow
description: GitLab's Git practices from 2014, with feature branches tied to issues and optional production, environment or release branches.
x-pb-id: gitlab-flow
x-pb-kind: workflow
x-pb-layer: code-flow
x-pb-origin:
  by: [GitLab]
  year: 2014
  source: gitlab-tag-74
x-pb-relations:
  - to: git-flow
    type: reaction-to
    note: GitLab's 2014 text calls git-flow too complex for most uses.
  - to: github-flow
    type: reaction-to
    note: It adds guidance on deployments, environments, releases and issues that the text found missing from GitHub flow.
  - to: release-branching
    type: implements
    note: Its release-branch variant keeps a stable branch for each minor version.
x-pb-solves:
  - problem: multiple-versions
    how: Each minor version has a stable branch, and fixes go to the main branch first where possible and are then cherry-picked.
    evidence: origin
    source: gitlab-2014
  - problem: main-branch-breaks
    how: Each merge request must be tested before it is accepted, though this tests the feature branch and not the merged result.
    evidence: origin
    source: gitlab-2014
x-pb-does-not-solve:
  - problem: releases-rare
    how: A production branch records what was deployed, and nothing in it makes you deploy more often.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: periodic }
    effect: fits
    why: A production branch covers teams that do not control the release moment or can deploy only in set windows.
    evidence: origin
    source: gitlab-2014
  - when: { release-cadence: continuous }
    effect: strains
    why: When every merge can be deployed, each extra long-lived branch adds a merge with little to gain.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The version of the document shipped with GitLab 15.11 in 2023 does not mention AI.
  source: gitlab-15
x-pb-sources:
  - key: gitlab-2014
    title: GitLab Flow (doc/workflow/gitlab_flow.md as shipped in GitLab 7.4.0)
    author: GitLab
    year: 2014
    url: https://github.com/gitlabhq/gitlabhq/blob/v7.4.0/doc/workflow/gitlab_flow.md
    kind: primary
    accessed: 2026-12-26
  - key: gitlab-tag-74
    title: GitLab 7.4.0 release tag
    author: GitLab
    year: 2014
    url: https://github.com/gitlabhq/gitlabhq/releases/tag/v7.4.0
    kind: primary
    accessed: 2026-12-26
  - key: gitlab-15
    title: Introduction to Git workflows (doc/topics/gitlab_flow.md as shipped in GitLab 15.11.0)
    author: GitLab
    year: 2023
    url: https://github.com/gitlabhq/gitlabhq/blob/v15.11.0/doc/topics/gitlab_flow.md
    kind: primary
    accessed: 2026-12-26
  - key: gitlab-16
    title: The redirect that replaced the GitLab Flow document (GitLab 16.11.0)
    author: GitLab
    year: 2024
    url: https://github.com/gitlabhq/gitlabhq/blob/v16.11.0/doc/topics/gitlab_flow.md
    kind: primary
    accessed: 2026-12-26
  - key: gitlab-strategies
    title: Branching strategies
    author: GitLab
    year: n.d.
    url: https://github.com/gitlabhq/gitlabhq/blob/master/doc/user/project/repository/branches/strategies/_index.md
    kind: primary
    accessed: 2026-12-26
  - key: localgov
    title: "LocalGov Drupal: Development and contribution processes and standards"
    author: LocalGov Drupal
    year: n.d.
    url: https://github.com/localgovdrupal/localgov/blob/1.x/CONTRIBUTING.md
    kind: field
    accessed: 2026-12-26
  - key: ai-dial
    title: AI DIAL contributing guide
    author: EPAM
    year: n.d.
    url: https://github.com/epam/ai-dial/blob/main/CONTRIBUTING.md
    kind: field
    accessed: 2026-12-26
x-pb-kit: gitlab-flow
x-pb-reviewed: 2026-12-26
---
GitLab Flow is a set of Git practices that combines feature-driven development and feature branches with issue tracking.[^gitlab-2014] Work starts from an issue, happens on a branch from the main line and returns through a merge request. Teams add long-lived branches after the main line when they cannot deploy each merge, test in several environments or release software to the outside world.[^gitlab-2014]

## At a glance

![Two timelines: changes move from main to pre-production and production, and a bug fix is copied from main to an older release branch](gitlab-flow.svg)

Time runs from left to right, and each lane is a branch. In the upper part, commits reach production by way of pre-production, and work merged after a promotion waits for the next one. In the lower part, release branches leave main one after another, and a fix lands on main, where possible, before it is copied to the older branch.[^gitlab-2014]

The record of use outside GitLab found for this page is small: two projects' contributing guides. LocalGov Drupal names the model and keeps a production branch,[^localgov] and AI DIAL follows what it calls the old GitLab flow with release branches.[^ai-dial]

## Words used here

| Word | What it means here |
|---|---|
| Merge request | A request to merge one branch into another. Work returns to the main line through one.[^gitlab-2014] **Our reading:** GitHub calls the same thing a pull request. |
| Downstream | The direction from the main branch toward production. In the environment variant, commits flow only that way.[^gitlab-2014] |
| Environment | A place where the software runs, such as pre-production or production, which in one variant has its own branch.[^gitlab-2014] |
| Release branch | A branch for one minor version of released software, such as `2-3-stable`, which stays open to take serious fixes.[^gitlab-2014] **Our reading:** unlike in Git Flow, it does not merge back and disappear after the release. |
| Cherry-pick | To copy one commit onto another branch. In the release variant, a fix goes into `master` first where possible and is then copied to the release branch.[^gitlab-2014] |

## Where it comes from

GitLab published it in 2014. The text used here shipped with GitLab 7.4.0,[^gitlab-2014] tagged on 22 October 2014.[^gitlab-tag-74]

The text answers two earlier models. It says git-flow makes developers work on `develop` instead of the default branch, and that its release and hotfix branches are too much for most organizations. It calls GitHub flow very simple and clean, but open on deployments, environments, releases and issue tracking.[^gitlab-2014]

The 2014 text gives three variants and calls the main branch `master`.[^gitlab-2014]

| Variant | Branches after the main one | How a change gets there | For |
|---|---|---|---|
| Production branch | `production` | merge the main branch into it | no control of the release moment, or deployment windows |
| Environment branches | `pre-production`, `production` | merge requests, downstream only | testing on each environment in turn |
| Release branches | `2-3-stable`, `2-4-stable` | cherry-pick from the main branch, fixing there first if possible | software released to the outside world |

The route for a hotfix in the environment variant changed between versions. The 2014 version says it is common to merge the feature branch into `master` first, and into the other branches when `master` is good to go.[^gitlab-2014] The version in GitLab 15.11 says it is common to merge it into `production` first, and into the other branches once `production` passes automatic testing.[^gitlab-15] When more manual testing is needed, both allow merge requests from the feature branch to the downstream branches.[^gitlab-2014][^gitlab-15]

The document is gone. In GitLab 16.11 it is a redirect to a 2023 post on GitLab's blog, marked for removal on 27 July 2024.[^gitlab-16] GitLab's page on branching strategies, read in December 2026, does not use the name. It gives three major categories: web services, long-lived release branches and a branch per environment. For a single web service it says git-flow probably works.[^gitlab-strategies]

## What it solves

- **Knowing what is in production.** You check out the production branch, and its merge commits show when each deployment happened, fairly accurately if the branch deploys automatically.[^gitlab-2014]
- **Releasing at a time you do not set.** Work keeps merging into the main branch while the production branch waits.[^gitlab-2014]
- **Testing on each environment.** Because commits only flow downstream, a change has been through each environment before production.[^gitlab-2014]
- **Patching released versions.** Stable branches take serious bug fixes, and each fix raises the patch version with a new tag.[^gitlab-2014]
- **Code with no stated reason.** A significant change should start with an issue that describes the goal.[^gitlab-2014]

## What it does not solve

- The 2014 text admits one gap in testing: the CI server tests the feature branch, not the result of merging it.[^gitlab-2014] It suggests testing the merged result as an improvement. It calls the risk acceptable when feature branches are short-lived and have no merge conflicts.[^gitlab-2014]
- **Our reading:** it does not shorten any wait between environments. A change moves down when someone makes the merge.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| App store approval or fixed deployment windows | fits | A production branch holds what is deployed while work goes on.[^gitlab-2014] |
| Several released versions to patch | fits | Release branches are meant for software released to the outside world.[^gitlab-2014] |
| Every merge can go to production | strains | **Our reading:** the extra branches add merges. The text itself says GitHub flow assumes this case, which SaaS applications can meet.[^gitlab-2014] |

GitLab's page on branching strategies advises against a strategy more complex than the product needs.[^gitlab-strategies]

## Strengths and weaknesses

- **Our reading:** each variant answers its own need, so a team can add only the branch it has a use for. The text claims that the production branch prevents the release, tag and merge overhead common to git-flow.[^gitlab-2014]
- **Our reading:** the name does not tell you which version is meant. The hotfix route differs between the 2014 and 15.11 texts,[^gitlab-2014][^gitlab-15] and AI DIAL's guide speaks of the "old" GitLab flow.[^ai-dial] Say which one you mean.

**Our reading:** no study that measures GitLab Flow turned up in the search for this page, so its effect on speed or quality is unknown.

- **Our reading:** a weakness is the extra branches. Each one needs merges, and a fix can be lost when it goes to a release branch first.

## How it goes wrong

- **A fix goes to the release branch first.** The text warns that you might then forget to cherry-pick it into the main branch, and the next release has the bug again.[^gitlab-2014]
- **Release branches are cut early.** The longer they live, the longer fixes have to be applied to several branches.[^gitlab-2014]
- **Feature branches run long.** The text says most should take less than a day, and to split the work or use feature toggles if they often take more.[^gitlab-2014]
- **Shared commits are rebased.** The text warns against rebasing anything already pushed, because commit identifiers change.[^gitlab-2014]
- **Our reading:** environment branches collect their own commits and stop matching the main branch. The sign is a merge request down that has conflicts.

## How to adopt it

Step 2 is our reading. The others take the 2014 text's starting practice and variants, in an order a team could add them.

1. Start with the main branch and feature branches: one issue, one branch, one merge request.[^gitlab-2014]
2. Test each merge request before it is accepted, and protect the main branch.
3. Add a `production` branch only if you cannot deploy each merge.[^gitlab-2014]
4. Add environment branches only if someone tests in each environment, and merge downstream only.[^gitlab-2014]
5. Add a `stable` branch per version only if you patch old releases. Fix the main branch first where you can.[^gitlab-2014]

## How it relates

[Git Flow](git-flow.md) is the model it simplifies, and [GitHub Flow](github-flow.md) is the shape it starts from. Its release variant is a form of [release branching](release-branching.md). AI DIAL's guide shows that variant in use, with `development` as the upstream branch and no environment branches.[^ai-dial]

## What changes with AI

The 2014 text does not mention AI,[^gitlab-2014] and neither does the version shipped with GitLab 15.11 in 2023.[^gitlab-15] The redirect in GitLab 16.11 points to a blog post, which was not read for this page.[^gitlab-16]

**Our reading:** AI help with writing or reviewing a merge request leaves the branch variants as they are. Choosing one is still a question about how you release.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^gitlab-2014]: GitLab (2014). [GitLab Flow (doc/workflow/gitlab_flow.md as shipped in GitLab 7.4.0)](https://github.com/gitlabhq/gitlabhq/blob/v7.4.0/doc/workflow/gitlab_flow.md). Primary source, accessed 2026-12-26.

[^gitlab-tag-74]: GitLab (2014). [GitLab 7.4.0 release tag](https://github.com/gitlabhq/gitlabhq/releases/tag/v7.4.0). Primary source, accessed 2026-12-26.

[^gitlab-15]: GitLab (2023). [Introduction to Git workflows (doc/topics/gitlab_flow.md as shipped in GitLab 15.11.0)](https://github.com/gitlabhq/gitlabhq/blob/v15.11.0/doc/topics/gitlab_flow.md). Primary source, accessed 2026-12-26.

[^gitlab-16]: GitLab (2024). [The redirect that replaced the GitLab Flow document (GitLab 16.11.0)](https://github.com/gitlabhq/gitlabhq/blob/v16.11.0/doc/topics/gitlab_flow.md). Primary source, accessed 2026-12-26.

[^gitlab-strategies]: GitLab (n.d.). [Branching strategies](https://github.com/gitlabhq/gitlabhq/blob/master/doc/user/project/repository/branches/strategies/_index.md). Primary source, accessed 2026-12-26.

[^localgov]: LocalGov Drupal (n.d.). [LocalGov Drupal: Development and contribution processes and standards](https://github.com/localgovdrupal/localgov/blob/1.x/CONTRIBUTING.md). Field study or report, accessed 2026-12-26.

[^ai-dial]: EPAM (n.d.). [AI DIAL contributing guide](https://github.com/epam/ai-dial/blob/main/CONTRIBUTING.md). Field study or report, accessed 2026-12-26.
