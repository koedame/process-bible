---
type: Starter Kit
title: Start Continuous Deployment
description: Deploy each passing commit to a small part of production first, compare errors and load, and roll back by itself.
x-pb-id: continuous-deployment
x-pb-process: continuous-deployment
x-pb-reviewed: 2026-12-27
---
This kit gives you a rollout script, rollback rules and a deploy workflow that sends each passing commit to a canary first. The [Continuous Deployment page](../processes/continuous-deployment.md) has the reasons and the sources. The templates use GitHub Actions.

## Before you start

- You already practice [Continuous Delivery](../processes/continuous-delivery.md). Martin Fowler says it is a prerequisite.
- A service you deploy yourself, that can run a new version on part of production.
- Tests that are reliable enough to decide alone. Timothy Fitz, who described the practice at IMVU, says a rare random failure shows up daily when thousands of tests run many times a day.
- Error and load figures that a script can read.

## Smallest version

Each commit that passes the tests reaches production with no further step by a person. It goes to a small part first and rolls back automatically if the figures are worse.

## First day

**Our reading:** the order and timing of these steps, and of the first two weeks, are ours. Where a step names a source, the point is theirs.

1. Write [the rollback rules](continuous-deployment/rollback-rules.md): which figures, what limit, how long to watch.
2. Add `scripts/deploy.sh <canary|all>`, `scripts/healthy.sh <canary|all>` (exit 0 only if the figures are within the limits, after watching long enough) and `scripts/rollback.sh <canary|all>`. Add [the rollout script](continuous-deployment/rollout.sh) as `scripts/rollout.sh`. Make all executable.
3. Break a canary on purpose, outside working hours for users, and check that it rolls back.
4. Only then add [the workflow](continuous-deployment/deploy.yml) as `.github/workflows/deploy.yml`, with your test command in `scripts/check.sh`. Keep its secrets in the `production` environment in the repository settings. Under the deployment branches of that environment, allow `main` only, or a changed copy of the workflow on another branch could read them.

## First two weeks

Steps 3 and 4 follow Timothy Fitz's account of the practice at IMVU. Steps 1 and 2 are our reading.

1. Hide unfinished work behind feature flags, since every passing commit ships.
2. Make database changes work with both the old and the new code. Rolling back code does not restore data.
3. Debug each random test failure instead of rerunning.
4. After a failure that got through, write what check would have stopped it and add it.

## Templates

- [Deploy workflow](continuous-deployment/deploy.yml)
- [Rollout script](continuous-deployment/rollout.sh): canary, check, everything, check, roll back on failure.
- [Rollback rules](continuous-deployment/rollback-rules.md)

## Signs it is working, signs it is not

**Our reading:** review these weekly at first.

| Working | Not working |
|---|---|
| A commit reaches users without anyone asking | An approval step creeps in after the tests |
| Bad versions are rolled back before people report them | Users report failures first |
| A failure points to one small change | Commits are held back and pushed in a batch |

## What to add next

[Feature toggles](../processes/feature-toggles.md), and checks built from each post-mortem. Fitz says IMVU's system grew that way.

## Hand it to your agent

Paste this into a coding agent in your repository.

```text
Prepare this repository for Continuous Deployment. Work only on files; do not push, deploy or change repository settings.

1. Read the README, the workflows, the tests and the deploy scripts.
2. Create scripts/rollout.sh (POSIX sh, executable): run deploy.sh canary, then healthy.sh canary, then deploy.sh all, then healthy.sh all. If any step fails after the first deploy starts, run rollback.sh for what was deployed and exit 1. If you cannot make a file executable, leave it as it is and tell me the command to run.
3. Make sure scripts/deploy.sh, scripts/healthy.sh and scripts/rollback.sh exist, each taking "canary" or "all". Use real commands where the repository has them; otherwise the script must print what is missing and exit 1.
4. Test rollout.sh with temporary stand-ins for those three scripts in a temporary directory, for the success case and for a failing canary. Report what ran.
5. Create docs/rollback-rules.md with a table of figure, source, limit and watch time, with TODO where you do not know, and a section on data changes that a rollback cannot undo.
6. Do not add a workflow that deploys on push unless tests exist and the three scripts do real work. Say what is missing instead.
7. Do not ask me questions. End by listing what I must decide or set up, including letting only main deploy to the production environment.
```
