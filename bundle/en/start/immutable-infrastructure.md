---
type: Starter Kit
title: Start immutable infrastructure
description: Build one service's server image by script, test it, replace instances with it and stop logging in to change them.
x-pb-id: immutable-infrastructure
x-pb-process: immutable-infrastructure
x-pb-reviewed: 2026-12-27
---
This kit moves one service to [immutable infrastructure](../processes/immutable-infrastructure.md): a change builds a new image, and new instances replace the old ones.

## Before you start

**Our reading:** check these first.

- A platform where instances can be created and removed by command.
- A load balancer or another way to move traffic to new instances.
- A build of the service that runs without anyone typing on the server.
- A known place for every piece of data the service writes.

## Smallest version

An image built from a script in version control, tested, and rolled out by replacing instances. **Our reading:** if you still patch a running instance, you have images but not this practice.

## First day

**Our reading:** finish the inventory before you replace anything.

1. Fill in [the state inventory](immutable-infrastructure/state-inventory.md): data, logs and settings that now live on the server.
2. Write the build script for the image and keep it in version control.
3. Start one instance from the image outside the live traffic and check that it works.
4. Move settings that differ between instances outside the image, for example into instance metadata.

## First two weeks

**Our reading:** do these in order.

1. Move data and logs off the instance, and check that they survive removing it.
2. Add tests that run against a fresh instance of the image.
3. Follow [the rollout runbook](immutable-infrastructure/rollout-runbook.md): replace a few instances, then the rest.
4. Roll back once on purpose to the previous image.
5. Close interactive access. Keep one recorded way in for emergencies, and replace any instance that was entered.
6. Rebuild and roll out on a schedule even without changes, so that the script stays working.

## Templates

- [State inventory](immutable-infrastructure/state-inventory.md): what must not be lost with an instance.
- [Rollout runbook](immutable-infrastructure/rollout-runbook.md): build, test, replace, roll back.

## Signs it is working, signs it is not

**Our reading:** look after a month.

| Working | Not working |
|---|---|
| Removing any instance is routine | One instance must not be touched |
| The version of the image tells you what runs | Instances of one version behave differently |
| An urgent fix goes through the build | People patch in place because the build is slow |
| Logs from removed instances can still be read | A fault cannot be studied after the replacement |

## What to add next

**Our reading:** define the platform around the instances with the [infrastructure as code kit](infrastructure-as-code.md), and look at [blue-green deployment](../processes/blue-green-deployment.md) if switching traffic is the risky step.

## Hand it to your agent

Save the two templates into `docs/immutable/`, then paste this to your coding agent.

```text
Prepare this repository to deploy by replacing server images. Work only on files; do not push, do not build or upload images and do not call any cloud or server.

1. Read the README, the setup and deployment scripts, the CI configuration and the code that writes files.
2. Fill docs/immutable/state-inventory.md with every place the service writes data or logs, or reads settings, with the file that shows it. If the template is missing, create a table: what, path or setting, survives replacement, where it moves.
3. Write the image definition that fits this repository (for example a Dockerfile, or the image tool already in use), installing only what the scripts install. No secrets and no environment-specific values inside it.
4. In docs/immutable/rollout-runbook.md, replace the placeholders with real commands where the repository shows them and keep TODO elsewhere.
5. Do not ask me questions. End with the writes to local disk that block this and what I must do myself.
```
