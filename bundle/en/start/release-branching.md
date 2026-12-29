---
type: Starter Kit
title: Start release branching
description: Tag releases, branch only when a release needs its own line, fix on main first and retire old branches.
x-pb-id: release-branching
x-pb-process: release-branching
x-pb-reviewed: 2026-12-27
---
This kit gives you a branch register, a runbook of Git commands and a pull request template for release branches. The [release branching page](../processes/release-branching.md) has the reasons and the sources.

## Before you start

- You must stabilize a release while other work goes on, or patch a version that customers still run.
- If you deploy the main branch many times a day, you probably do not need this. Google's book on its own engineering says adding the fix and deploying again is simpler then.
- A main branch whose build passes. **Our reading:** a release branch does not repair an unhealthy one.

## Smallest version

A tag on every release. A branch only when one is needed, taking only what that release needs, deleted when the release is no longer in use.

## First day

**Our reading:** the order and timing of these steps, and of the first two weeks, are ours. Where a step names a source, the point is theirs.

1. List the versions in use in [the branch register](release-branching/register.md).
2. Tag the current release.
3. Decide: branch a few days before a release, or later from its tag when a fix is needed.
4. Add [the runbook](release-branching/runbook.md) and [the pull request template](release-branching/pull_request_template.md) to the repository.
5. Run on `release/*` the same automated checks as on the main branch. Leave out jobs that deploy, publish or use secrets.

## First two weeks

The order of fixes in step 1 is the site's advice. Steps 2 and 3 are our reading.

1. Fix each bug on main first, then copy the commit to the release branch, as a [trunk-based development](trunk-based-development.md) site advises. It keeps fixing on the branch first for bugs you cannot reproduce on main.
2. Review the register weekly, and add a date to each branch for when support ends.
3. Rehearse one hotfix before you need it.

## Templates

- [Runbook](release-branching/runbook.md): the Git commands for tagging, branching, fixing and retiring.
- [Branch register](release-branching/register.md)
- [Pull request template](release-branching/pull_request_template.md)

## Signs it is working, signs it is not

**Our reading:** the register shows most of these.

| Working | Not working |
|---|---|
| Work on main never stops for a release | Features keep arriving on the release branch |
| Every fix on a branch can be found on main | A fixed bug returns in a later release |
| Each open branch matches a version in use | Nobody knows whether an old branch matters |

## What to add next

[Feature toggles](../processes/feature-toggles.md) if unfinished work forces early branches. If releases follow a fixed timetable, see [release train](../processes/release-train.md).

## Hand it to your agent

Paste this into a coding agent in your repository.

```text
Set up release branching in this repository. Work only on files; do not push, tag, create branches or change settings.

1. Read the tags, the branch names, the changelog and the CI configuration.
2. Create docs/release-runbook.md with exact git commands for: tagging a release with an annotated tag vX.Y.Z; creating release/X.Y from a tag or an earlier commit; fixing on main first and copying with git cherry-pick -x through a pull request into the release branch; tagging the patch release; deleting a retired branch after checking its last release is tagged.
3. Create docs/release-branches.md: a table of branch, version in production, who uses it, support ends and owner. Fill only what the repository shows; use TODO otherwise.
4. If the tests run only on main, make them run on pushes and pull requests to release/** too. Do this only for workflows that build and test. If a workflow also deploys, publishes or uses secrets, leave it as it is and tell me, so that a release branch cannot start a deployment.
5. Add to .github/pull_request_template.md (create it if missing) a question: which release branches also need this change?
6. Do not ask me questions. End by listing what I must decide and the settings I must change.
```
