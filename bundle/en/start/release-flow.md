---
type: Starter Kit
title: Start Release Flow
description: Protect the main branch, cut one release branch per sprint and fix production through the main branch first.
x-pb-id: release-flow
x-pb-process: release-flow
x-pb-reviewed: 2026-12-27
---
The [Release Flow page](../processes/release-flow.md) has the reasons and the sources. This kit sets it up on one repository.

## Before you start

- You deploy on a rhythm, such as at the end of each sprint. **Our reading:** if every merge can go straight to production, skip the release branch.
- The main branch builds and its tests pass today. **Our reading:** repair that first if it does not.
- You can protect branches on your hosting service.
- You support one version in production, plus the next one while it rolls out. Old versions that customers keep need another plan.

## Smallest version

One protected main branch, short topic branches merged by pull request, a `releases/<name>` branch cut from main and deployed at the end of each sprint, and fixes that go to main first and are then cherry-picked. Release branches never merge back.

## First day

1. Protect the main branch: changes arrive by pull request, and a build must pass.
2. Restrict who can create branches under `releases/`. **Our reading:** also require a pull request and a passing build on those branches.
3. Copy [the release runbook](release-flow/release-runbook.md) into the repository and fill in the sprint length, the deploy command and who cuts the branch.
4. Add [the pull request template](release-flow/pull_request_template.md).
5. **Our reading:** rehearse the hotfix steps on a throwaway branch named `releases/rehearsal`, then delete it.

## First two weeks

1. Keep topic branches short, and hide unfinished features behind flags.
2. At the end of the first sprint, cut `releases/<name>` from main and deploy it.
3. Fix the first urgent problem in main, then cherry-pick it to the release branch with its own pull request.
4. **Our reading:** write down every cherry-pick that failed to apply and what it depended on.
5. When the new release is everywhere, leave the old branch behind.

## Templates

- [Release runbook](release-flow/release-runbook.md): cutting, deploying, fixing and retiring a release branch.
- [Pull request template](release-flow/pull_request_template.md): asks whether a change must also reach the running release.

## Signs it is working, signs it is not

Working:

- Merging into main does not stop while a release rolls out.
- **Our reading:** every fix on a release branch can be found on main.

Not working, where the last two signs are our reading:

- A bug comes back with the next release, because its fix went only to the release branch.
- Pull requests are weeks old.
- Someone merges main into a release branch.

## What to add next

[Feature toggles](../processes/feature-toggles.md), if unfinished work still holds back merges. Plan when each flag is removed. If the sprint wait itself hurts, compare with [continuous delivery](../processes/continuous-delivery.md).

## Hand it to your agent

Paste this into a coding agent in your repository. Branch protection is a setting on the hosting service, which you change yourself.

```text
Set up Release Flow in this repository. Work only on files; do not push, and do not change settings on the hosting service.

1. Create docs/release-runbook.md. It must say:
   - All work merges into main by pull request with a passing build.
   - At the end of each sprint, cut releases/<name> from main and deploy it.
   - An urgent fix is merged into main first, then cherry-picked (git cherry-pick -x) to the running release branch through its own pull request.
   - Release branches never merge back into main.
   - Retire a release branch once the next release is deployed everywhere.
   Include the exact git commands for cutting a release and for a fix. Leave <sprint length>, <deploy command> and <release owner> as placeholders unless the repository already states them. If docs/release-runbook.md already exists, edit it instead of replacing it.
2. Create .github/pull_request_template.md (or add to the existing one) with a question: does this change also need to reach the running release branch?
3. If the repository has a build or test command, list it in the runbook as the check that must pass. Do not invent one.
4. Finish by listing the settings I must change myself: protect main (pull request and passing build required), require the same on releases/*, and restrict who can create releases/* branches. List any placeholder you left.
```
