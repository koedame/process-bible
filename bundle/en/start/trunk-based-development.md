---
type: Starter Kit
title: Start Trunk-Based Development
description: One trunk, branches that live a day or two, a fast check before each push and review at once.
x-pb-id: trunk-based-development
x-pb-process: trunk-based-development
x-pb-reviewed: 2026-12-27
---
The [Trunk-Based Development page](../processes/trunk-based-development.md) has the reasons and the sources. This kit uses short-lived branches and pull requests on GitHub, with `main` as the trunk.

## Before you start

- A build and tests that run with one command and that the team trusts. **Our reading:** if they do not exist, build them first.
- A build short enough to run before each push. The site trunkbaseddevelopment.com says that at 30 minutes or more, developers manage only a couple of commits a day.
- Reviewers who answer the same day.

## Smallest version

One trunk and no long-lived development branches. Any branch lasts a couple of days at most and belongs to one developer, a pair, or a developer with coding agents. The trunk stays ready to release.

## First day

**Our reading:** the order and timing of these steps, and of the first two weeks, are ours. Where a step names a source, the point is theirs.

1. Run [the branch age script](trunk-based-development/branch-age.sh) to see where you start.
2. Add the [check script](continuous-integration/check.sh) as `scripts/check.sh`, with your commands in it, and [the workflow](trunk-based-development/ci.yml) as `.github/workflows/ci.yml`.
3. Agree [the team rules](trunk-based-development/working-agreement.md).
4. Protect `main`: require a pull request and the check named `check`.
5. Time the check. Write the number down.

## First two weeks

Apart from DORA's advice in step 4, these are our reading of the habits to settle first.

1. Finish or close the old branches. Start no new long one.
2. Split each task so that every piece can reach the trunk without harm.
3. Hide unfinished work behind a flag, and write each flag in [the flag register](trunk-based-development/flags.md).
4. Review when the change is ready. DORA advises this.
5. Run the branch age script twice a week.

## Templates

- [Team rules](trunk-based-development/working-agreement.md)
- [Workflow](trunk-based-development/ci.yml): the check on the trunk and on pull requests.
- [Branch age script](trunk-based-development/branch-age.sh): each remote branch and how old its oldest unmerged commit is.
- [Flag register](trunk-based-development/flags.md)

## Signs it is working, signs it is not

DORA's analysis of its 2016 and 2017 data found higher performance in teams with three or fewer active branches, daily merges to the trunk and no code freezes. **Our reading:** the other signs in this table are ours.

| Working | Not working |
|---|---|
| Three or fewer active branches | Branches older than two days |
| Everyone merges daily | Changes are saved up into large merges |
| A broken trunk is fixed or reverted at once | People wait for someone else to fix it |
| Flags are removed | The flag list only grows |
| Releases need no freeze | Unready commits are backed out before a release |

## What to add next

- [Branch by abstraction](../processes/branch-by-abstraction.md) for a replacement that takes weeks.
- [Feature toggles](../processes/feature-toggles.md) if flags need more care than a table.
- If releases are far apart, [release branching](../processes/release-branching.md): cut just before a release, fix on the trunk, cherry-pick across.

## Hand it to your agent

Paste this into a coding agent in your repository.

```text
Set up Trunk-Based Development files for this repository. Work only on files; do not push, merge, delete branches or change repository settings.

1. Read the README, build files and CI configuration. List the remote branches and the date of their last commit, and change none of them.
2. Create scripts/check.sh (set -eu) with the real build and test commands, make it executable, run it and report how long it took. If there are no tests, make it exit 1 with a message. If you cannot make a file executable, leave it as it is and tell me the command to run.
3. Create .github/workflows/ci.yml with one job named check, on push to main and on pull_request, that installs what the script needs and runs it. Use a current major version of each action. Give the workflow only the permission contents: read.
4. Create docs/trunk.md with these rules: one trunk, main; a branch lasts two days at most and has one owner; run scripts/check.sh before every push; review as soon as a change is ready; fix or revert a red trunk before new work; unfinished work is hidden behind a flag listed in docs/flags.md; releases are cut from the trunk.
5. Create docs/flags.md: a table of flag, what it hides, owner, added on, remove by. List only flags you find in the code.
6. Do not ask me questions. End by listing old branches, what I must decide and the settings I must change.
```
