# GitLab Flow

`gitlab-flow` · workflow · How code flows

GitLab's Git practices from 2014, with feature branches tied to issues and optional production, environment or release branches.

* This page as Markdown: https://process-bible.koeda.me/processes/gitlab-flow.md
* Origin: GitLab, 2014
* Starter kit: [Start GitLab Flow](../kits/gitlab-flow.md)
* With AI (no-change-reported): The version of the document shipped with GitLab 15.11 in 2023 does not mention AI.[^gitlab-15]

## Words used here

| Word | What it means here |
|---|---|
| Merge request | A request to merge one branch into another. Work returns to the main line through one.[^gitlab-2014] **Our reading:** GitHub calls the same thing a pull request. |
| Downstream | The direction from the main branch toward production. In the environment variant, commits flow only that way.[^gitlab-2014] |
| Environment | A place where the software runs, such as pre-production or production, which in one variant has its own branch.[^gitlab-2014] |
| Release branch | A branch for one minor version of released software, such as `2-3-stable`, which stays open to take serious fixes.[^gitlab-2014] **Our reading:** unlike in Git Flow, it does not merge back and disappear after the release. |
| Cherry-pick | To copy one commit onto another branch. In the release variant, a fix goes into `master` first where possible and is then copied to the release branch.[^gitlab-2014] |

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

## How to adopt it

Step 2 is our reading. The others take the 2014 text's starting practice and variants, in an order a team could add them.

1. Start with the main branch and feature branches: one issue, one branch, one merge request.[^gitlab-2014]
2. Test each merge request before it is accepted, and protect the main branch.
3. Add a `production` branch only if you cannot deploy each merge.[^gitlab-2014]
4. Add environment branches only if someone tests in each environment, and merge downstream only.[^gitlab-2014]
5. Add a `stable` branch per version only if you patch old releases. Fix the main branch first where you can.[^gitlab-2014]

## How it goes wrong

- **A fix goes to the release branch first.** The text warns that you might then forget to cherry-pick it into the main branch, and the next release has the bug again.[^gitlab-2014]
- **Release branches are cut early.** The longer they live, the longer fixes have to be applied to several branches.[^gitlab-2014]
- **Feature branches run long.** The text says most should take less than a day, and to split the work or use feature toggles if they often take more.[^gitlab-2014]
- **Shared commits are rebased.** The text warns against rebasing anything already pushed, because commit identifiers change.[^gitlab-2014]
- **Our reading:** environment branches collect their own commits and stop matching the main branch. The sign is a merge request down that has conflicts.

## Problems it addresses

* `multiple-versions`: Each minor version has a stable branch, and fixes go to the main branch first where possible and are then cherry-picked. (the proposer's own material)[^gitlab-2014]
* `main-branch-breaks`: Each merge request must be tested before it is accepted, though this tests the feature branch and not the merged result. (the proposer's own material)[^gitlab-2014]

## Problems it is named as not solving

* `releases-rare`: **Our reading:** A production branch records what was deployed, and nothing in it makes you deploy more often.

## The rows the chooser weighs

* Fits `release-cadence=periodic`: A production branch covers teams that do not control the release moment or can deploy only in set windows. (the proposer's own material)[^gitlab-2014]
* Strains `release-cadence=continuous`: **Our reading:** When every merge can be deployed, each extra long-lived branch adds a merge with little to gain.

## Relations

* this reaction-to [Git Flow](git-flow.md): GitLab's 2014 text calls git-flow too complex for most uses.
* this reaction-to [GitHub Flow](github-flow.md): It adds guidance on deployments, environments, releases and issues that the text found missing from GitHub flow.
* this implements [Release branching](release-branching.md): Its release-branch variant keeps a stable branch for each minor version.

## Comparisons, combinations and tools

* Comparison: [Trunk-Based Development, GitHub Flow, GitLab Flow and Git Flow](../compare/branching-models.md)

## Sources

[^gitlab-2014]: GitLab (2014). [GitLab Flow (doc/workflow/gitlab_flow.md as shipped in GitLab 7.4.0)](https://github.com/gitlabhq/gitlabhq/blob/v7.4.0/doc/workflow/gitlab_flow.md). Primary source, accessed 2026-12-26.

[^gitlab-15]: GitLab (2023). [Introduction to Git workflows (doc/topics/gitlab_flow.md as shipped in GitLab 15.11.0)](https://github.com/gitlabhq/gitlabhq/blob/v15.11.0/doc/topics/gitlab_flow.md). Primary source, accessed 2026-12-26.

[^gitlab-strategies]: GitLab (n.d.). [Branching strategies](https://github.com/gitlabhq/gitlabhq/blob/master/doc/user/project/repository/branches/strategies/_index.md). Primary source, accessed 2026-12-26.

[^ai-dial]: EPAM (n.d.). [AI DIAL contributing guide](https://github.com/epam/ai-dial/blob/main/CONTRIBUTING.md). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
