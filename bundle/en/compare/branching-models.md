---
type: Comparison
title: Trunk-Based Development, GitHub Flow, GitLab Flow and Git Flow
description: The four differ in how many branches live on and how many places a finished change passes before users get it.
x-pb-id: branching-models
x-pb-items: [trunk-based-development, github-flow, gitlab-flow, git-flow]
x-pb-sources:
  - key: tbd-home
    title: "Trunk Based Development: Introduction"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-slfb
    title: "Trunk Based Development: Short-Lived Feature Branches"
    author: [Paul Hammant]
    year: n.d.
    url: https://trunkbaseddevelopment.com/short-lived-feature-branches/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-5min
    title: "Trunk Based Development: Five-minute overview"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/5-min-overview/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-release
    title: "Trunk Based Development: Branch for release"
    author: [Paul Hammant]
    year: n.d.
    url: https://trunkbaseddevelopment.com/branch-for-release/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-factors
    title: "Trunk Based Development: Deciding factors"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/deciding-factors/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-wrong
    title: "Trunk Based Development: You're doing it wrong"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/youre-doing-it-wrong/
    kind: primary
    accessed: 2026-12-26
  - key: chacon-2011
    title: GitHub Flow
    author: Scott Chacon
    year: 2011
    url: https://scottchacon.com/2011/08/31/github-flow/
    kind: primary
    accessed: 2026-12-26
  - key: gupta-2015
    title: Deploying branches to GitHub.com
    author: Aman Gupta
    year: 2015
    url: https://github.blog/2015-06-02-deploying-branches-to-github-com/
    kind: primary
    accessed: 2026-12-26
  - key: tbd-alternatives
    title: Alternative branching models
    author: trunkbaseddevelopment.com
    year: n.d.
    url: https://trunkbaseddevelopment.com/alternative-branching-models/
    kind: commentary
    accessed: 2026-12-26
  - key: fowler-2020
    title: Patterns for Managing Source Code Branches
    author: Martin Fowler
    year: 2020
    url: https://martinfowler.com/articles/branching-patterns.html
    kind: commentary
    accessed: 2026-12-26
  - key: gitlab-2014
    title: GitLab Flow (doc/workflow/gitlab_flow.md as shipped in GitLab 7.4.0)
    author: GitLab
    year: 2014
    url: https://github.com/gitlabhq/gitlabhq/blob/v7.4.0/doc/workflow/gitlab_flow.md
    kind: primary
    accessed: 2026-12-26
  - key: driessen
    title: A successful Git branching model (January 2010, with a note added in March 2020)
    author: Vincent Driessen
    year: 2010
    url: https://nvie.com/posts/a-successful-git-branching-model/
    kind: primary
    accessed: 2026-12-26
  - key: thomson-2018
    title: "Release Flow: How We Do Branching on the VSTS Team"
    author: Edward Thomson
    year: 2018
    url: https://devblogs.microsoft.com/devops/release-flow-how-we-do-branching-on-the-vsts-team/
    kind: field
    accessed: 2026-12-26
  - key: ms-learn
    title: How Microsoft develops with DevOps
    author: Microsoft
    year: 2022
    url: https://learn.microsoft.com/en-us/devops/develop/how-microsoft-develops-devops
    kind: field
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
x-pb-reviewed: 2026-12-26
---
[Trunk-Based Development](../processes/trunk-based-development.md) has developers work in one branch, the trunk, and resist other long-lived development branches.[^tbd-home] [GitHub Flow](../processes/github-flow.md) gives each change a branch off one main line and merges it back after review.[^chacon-2011] [GitLab Flow](../processes/gitlab-flow.md) adds production, environment or release branches after the main line when a team needs them.[^gitlab-2014] [Git Flow](../processes/git-flow.md) keeps two permanent branches with feature, release and hotfix branches around them.[^driessen] **Our reading:** first ask whether a change may reach users on the day it is merged. If it may, use one main line. If it may not, pick by what has to hold the waiting work and how many released versions you must patch.

## At a glance

![Three changes and two release days under four models. Trunk-Based Development releases from a branch cut before each release day. GitHub Flow deploys at each merge. GitLab Flow merges main into production. Git Flow goes through develop, a release branch and master.](branching-models.svg)

**Our reading:** all four rows get the same three changes, with invented day numbers, and a team that plans to release on days 5 and 10. Follow change B, ready on day 3. GitHub Flow sends it to users at once, because Chacon's 2011 rules deploy as soon as a change is merged.[^chacon-2011] The other three hold it until day 5, on the trunk and then a release branch, on the main branch, or on `develop` and then a release branch.[^tbd-release][^gitlab-2014][^driessen] The branch model does not set the release days. It sets where finished work waits and how many places it passes.

The rows show one choice in each model. Trunk-Based Development can also release straight from the trunk.[^tbd-5min] GitLab Flow is drawn with its production branch, one of three variants.[^gitlab-2014] GitHub's own practice in 2015 deployed the branch before merging it.[^gupta-2015]

## Words used here

| Word or thing | Trunk-Based Development | GitHub Flow | GitLab Flow | Git Flow |
|---|---|---|---|---|
| The line that takes everyone's work | The trunk, often named `main`.[^tbd-home] | `main`, or `master` in the 2011 account.[^chacon-2011] | The main branch.[^gitlab-2014] | `develop`. Its `master` holds only released states.[^driessen] |
| Release branch | Cut for one release. It takes fixes copied from the trunk.[^tbd-release] | **Our reading:** there is none. | One for each released version, kept open for serious fixes.[^gitlab-2014] | Cut from `develop` to finish one release, then merged into `master` and `develop`.[^driessen] |
| Feature branch | Lasts a day or two.[^tbd-slfb] | Any branch off the main line, for a feature or a fix.[^chacon-2011] | Goes back to the main branch through a merge request.[^gitlab-2014] | Starts from `develop` and returns there.[^driessen] |

## Side by side

| Question | Trunk-Based Development | GitHub Flow | GitLab Flow | Git Flow |
|---|---|---|---|---|
| Which branches live on? | The trunk. Other branches last a day or two.[^tbd-slfb] | One main line.[^chacon-2011] | The main branch, plus production, environment or release branches as needed.[^gitlab-2014] | `master` and `develop`.[^driessen] |
| How does a change reach users? | From the trunk, or from a branch cut for that release.[^tbd-5min] | Merged after review, then deployed at once, in the 2011 account.[^chacon-2011] | Merged into the main branch, then into the branches downstream of it.[^gitlab-2014] | From `develop` to a release branch, then `master`, tagged.[^driessen] |
| Where does finished work wait? | On the trunk. Unfinished work is hidden behind flags or an abstraction.[^tbd-home] | **Our reading:** in the pull request, until the reviewer comes. | **Our reading:** on the main branch, until someone merges it down. | **Our reading:** on `develop`, until a release branch takes it. |
| How is a released bug fixed? | On the trunk, then cherry-picked to the release branch.[^tbd-release] | The same branch and review as any change.[^chacon-2011] | In release branches, on the main branch first where possible, then cherry-picked.[^gitlab-2014] | On a hotfix branch from `master`, merged into `master` and `develop`.[^driessen] |
| Can it patch an older release? | **Our reading:** yes, while its release branch exists. | No. Fowler writes that it assumes one version in production.[^fowler-2020] | Yes, with a stable branch for each minor version.[^gitlab-2014] | **Our reading:** it has no branch kind for one. The author says it may still suit software with several versions in use.[^driessen] |
| How does it go hollow? | Developers share side branches, or branches outlive a couple of days.[^tbd-wrong] | Pull requests wait for days and become long-lived feature branches.[^tbd-alternatives] | A fix goes to a release branch first and is never brought back, which the text warns against.[^gitlab-2014] | It is taken as the default. The author warns that no model is right for every project.[^driessen] |

## Which one to pick

- **Our reading:** pick Trunk-Based Development when every change can be merged small and the build is quick. The documenting site says that with a build of 30 minutes or more, developers manage only a couple of commits a day.[^tbd-factors]
- **Our reading:** pick GitHub Flow when you run one version of a service and want a pull request as the gate for each change.
- **Our reading:** pick GitLab Flow with a production branch when someone else sets the release moment, such as an app store or a deployment window.[^gitlab-2014]
- **Our reading:** pick Git Flow or release branches in GitLab Flow when you ship versions weeks apart and patch them. Chacon says git-flow makes sense for formal releases weeks or months apart.[^chacon-2011]
- **Our reading:** do not pick Git Flow because it looks the most thorough. Its author advises a much simpler workflow for software delivered continuously.[^driessen]

## How they relate

GitHub Flow was Chacon's answer to git-flow, which he found more complicated than most teams need.[^chacon-2011] GitLab's 2014 text answers both. It calls git-flow too much for most organizations and GitHub flow open on deployments, environments, releases and issues.[^gitlab-2014]

The line between GitHub Flow and Trunk-Based Development is thin. The trunk-based site calls them quite similar, with a difference about where to release from.[^tbd-home] Thomson and Microsoft's documentation count GitHub Flow as trunk-based,[^thomson-2018][^ms-learn] and a 2025 study files it under branch-based workflows.[^lopes-2025] **Our reading:** argue about branch age and where you release from, not about the name.

Two neighbors have their own pages. [Release Flow](../processes/release-flow.md) is how a Microsoft team branches and releases.[^thomson-2018] **Our reading:** the [feature branch workflow](../processes/feature-branch-workflow.md) is the branch-per-change habit that several of these four share.

## What the choice leaves open

- **Our reading:** none of the four adds tests. A main line or trunk that cannot be released is broken under any of them.
- **Our reading:** none makes review quick. DORA says slow, laborious review pushes developers to batch changes.[^dora-tbd]
- What has been measured is closer to branch habits than to names. DORA's analysis of 2016 and 2017 data found higher delivery and operational performance with three or fewer active branches, daily merges to the trunk and no code freezes.[^dora-tbd] We read DORA's page, not the reports it links.
- The 2025 study had 50 usable survey answers and 22 interviews, all from Brazilian developers, and only six survey answers from users of trunk-based development.[^lopes-2025] **Our reading:** it cannot rank these four.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^tbd-home]: Paul Hammant (n.d.). [Trunk Based Development: Introduction](https://trunkbaseddevelopment.com/). Primary source, accessed 2026-12-26.

[^tbd-slfb]: Paul Hammant (n.d.). [Trunk Based Development: Short-Lived Feature Branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/). Primary source, accessed 2026-12-26.

[^tbd-5min]: Paul Hammant (n.d.). [Trunk Based Development: Five-minute overview](https://trunkbaseddevelopment.com/5-min-overview/). Primary source, accessed 2026-12-26.

[^tbd-release]: Paul Hammant (n.d.). [Trunk Based Development: Branch for release](https://trunkbaseddevelopment.com/branch-for-release/). Primary source, accessed 2026-12-26.

[^tbd-factors]: Paul Hammant (n.d.). [Trunk Based Development: Deciding factors](https://trunkbaseddevelopment.com/deciding-factors/). Primary source, accessed 2026-12-26.

[^tbd-wrong]: Paul Hammant (n.d.). [Trunk Based Development: You're doing it wrong](https://trunkbaseddevelopment.com/youre-doing-it-wrong/). Primary source, accessed 2026-12-26.

[^chacon-2011]: Scott Chacon (2011). [GitHub Flow](https://scottchacon.com/2011/08/31/github-flow/). Primary source, accessed 2026-12-26.

[^gupta-2015]: Aman Gupta (2015). [Deploying branches to GitHub.com](https://github.blog/2015-06-02-deploying-branches-to-github-com/). Primary source, accessed 2026-12-26.

[^tbd-alternatives]: trunkbaseddevelopment.com (n.d.). [Alternative branching models](https://trunkbaseddevelopment.com/alternative-branching-models/). Commentary, accessed 2026-12-26.

[^fowler-2020]: Martin Fowler (2020). [Patterns for Managing Source Code Branches](https://martinfowler.com/articles/branching-patterns.html). Commentary, accessed 2026-12-26.

[^gitlab-2014]: GitLab (2014). [GitLab Flow (doc/workflow/gitlab_flow.md as shipped in GitLab 7.4.0)](https://github.com/gitlabhq/gitlabhq/blob/v7.4.0/doc/workflow/gitlab_flow.md). Primary source, accessed 2026-12-26.

[^driessen]: Vincent Driessen (2010). [A successful Git branching model (January 2010, with a note added in March 2020)](https://nvie.com/posts/a-successful-git-branching-model/). Primary source, accessed 2026-12-26.

[^thomson-2018]: Edward Thomson (2018). [Release Flow: How We Do Branching on the VSTS Team](https://devblogs.microsoft.com/devops/release-flow-how-we-do-branching-on-the-vsts-team/). Field study or report, accessed 2026-12-26.

[^ms-learn]: Microsoft (2022). [How Microsoft develops with DevOps](https://learn.microsoft.com/en-us/devops/develop/how-microsoft-develops-devops). Field study or report, accessed 2026-12-26.

[^dora-tbd]: DORA (n.d.). [DORA capabilities: Trunk-based development](https://dora.dev/capabilities/trunk-based-development/). Field study or report, accessed 2026-12-26.

[^lopes-2025]: Pedro Lopes, Paola Accioly, Paulo Borba, Vitor Menezes (2025). [Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches](https://arxiv.org/abs/2507.08943). Field study or report, accessed 2026-12-26.
