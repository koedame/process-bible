---
type: Starter Kit
title: Start GitLab Flow
description: Issues, short feature branches and merge requests into main, plus only the long-lived branches your releases need.
x-pb-id: gitlab-flow
x-pb-process: gitlab-flow
x-pb-reviewed: 2026-12-27
---
This kit gives you a CI file, a merge request template and a runbook for the branches your releases need. The [GitLab Flow page](../processes/gitlab-flow.md) has the reasons and the sources. This kit follows the 2014 text and calls the main branch `main`, where that text says `master`. GitLab no longer publishes the document, so say which version you follow.

## Before you start

- Pick the case you are in. It decides which branches you add.

| Your case | Add after `main` |
|---|---|
| Every merge can go to production | nothing |
| You cannot choose the release moment, or deploy only in set windows | `production` |
| Each environment is tested in turn | `pre-production`, `production` |
| You patch versions that others run | a `X-Y-stable` branch per version |

- Tests that run in CI on a merge request.

## Smallest version

An issue for a significant change, a branch from `main`, a tested merge request back into `main`. **Our reading:** each extra long-lived branch needs a reason from the table.

## First day

**Our reading:** the order and timing of these steps, and of the first two weeks, are ours. Where a step names a source, the point is theirs.

1. Add [.gitlab-ci.yml](gitlab-flow/gitlab-ci.yml) with your commands.
2. Add [the merge request template](gitlab-flow/merge_request_template.md) as `.gitlab/merge_request_templates/Default.md`.
3. In the project's repository settings, protect `main` so that changes arrive by merge request. In the merge request settings, require that pipelines succeed.
4. Create and protect only the branches your case needs.
5. Put the matching parts of [the runbook](gitlab-flow/runbook.md) in the repository.

## First two weeks

Steps 2 to 5 follow GitLab's 2014 text. Step 1, and rehearsing the fix in step 4, are our reading.

1. Take one change from issue to merge request to `main`.
2. Aim for branches under a day, as the 2014 text says most should be. Split work that often takes longer, or use feature toggles.
3. Promote once: merge `main` into the next branch, downstream only.
4. If you have stable branches, rehearse a fix: `main` first, then cherry-pick.
5. Do not rebase commits you have already pushed.

## Templates

- [.gitlab-ci.yml](gitlab-flow/gitlab-ci.yml): tests merge requests and the long-lived branches.
- [Merge request template](gitlab-flow/merge_request_template.md)
- [Runbook](gitlab-flow/runbook.md): promotion, release branches and fixes.

## Signs it is working, signs it is not

**Our reading:** compare the branches each week.

| Working | Not working |
|---|---|
| Each long-lived branch has a reason | A branch exists because the diagram had it |
| Promotions have no conflicts | A downstream branch has commits of its own |
| Fixes are on `main` before a stable branch | A bug returns in the next version |
| `production` matches what is running | People check the server to find out |

## What to add next

- The 2014 text notes that CI tests the feature branch and not the merged result, and suggests testing the merged result.
- [Feature toggles](../processes/feature-toggles.md) for work that cannot be split.

## Hand it to your agent

Paste this into a coding agent in your repository.

```text
Set up GitLab Flow files for this repository. Work only on files; do not create branches, push or change project settings.

1. Read the tags, branches, CI configuration and any deploy or release notes. Decide which case applies: every merge deploys (only main); set release windows (main, production); environments tested in turn (main, pre-production, production); released versions to patch (main and X-Y-stable branches). If the repository does not show it, set up only main and say so.
2. Create or extend .gitlab-ci.yml with a test job that runs the real test command for merge requests, main and the long-lived branches of the case. If there is no test command, make the job fail with a message.
3. Create .gitlab/merge_request_templates/Default.md asking for the issue, what changed, how it was tested and the target branch.
4. Create docs/gitlab-flow.md for the chosen case only: branch from main for an issue, merge request into main, then promotion downstream only, or fix on main first and git cherry-pick -x into the stable branch.
5. Do not ask me questions. End by listing what I must decide and the settings I must change.
```
