# Start immutable infrastructure

Build one service's server image by script, test it, replace instances with it and stop logging in to change them.

This page as Markdown: https://process-bible.koeda.me/start/immutable-infrastructure.md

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

1. Fill in [the state inventory](immutable-infrastructure.md#file-state-inventorymd): data, logs and settings that now live on the server.
2. Write the build script for the image and keep it in version control.
3. Start one instance from the image outside the live traffic and check that it works.
4. Move settings that differ between instances outside the image, for example into instance metadata.

## First two weeks

**Our reading:** do these in order.

1. Move data and logs off the instance, and check that they survive removing it.
2. Add tests that run against a fresh instance of the image.
3. Follow [the rollout runbook](immutable-infrastructure.md#file-rollout-runbookmd): replace a few instances, then the rest.
4. Roll back once on purpose to the previous image.
5. Close interactive access. Keep one recorded way in for emergencies, and replace any instance that was entered.
6. Rebuild and roll out on a schedule even without changes, so that the script stays working.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [State inventory](immutable-infrastructure.md#file-state-inventorymd): what must not be lost with an instance.
- [Rollout runbook](immutable-infrastructure.md#file-rollout-runbookmd): build, test, replace, roll back.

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

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: rollout-runbook.md

```markdown
# Rollout runbook

Image build command: TODO
Where images are stored: TODO
Current image version: TODO
Previous image version: TODO

## Build and test

1. Build the image from the commit to be released. Tag it with the commit id.
2. Start one instance outside the live traffic.
3. Run the tests against it. Stop here if one fails.

## Replace

1. Replace a few instances with the new image.
2. Watch error rate and latency for TODO minutes.
3. Replace the rest and remove the old instances.
4. Write the new and previous versions at the top of this page.

## Roll back

1. Start instances from the previous image.
2. Move traffic to them and remove the new ones.
3. Record why in the table below.

## Emergency access

Who may log in: TODO
An instance that someone logged in to is replaced afterwards.

| Date | Person | Why | Fix added to the build in commit | Instance replaced |
|---|---|---|---|---|
```

### File: state-inventory.md

```markdown
# State inventory

Everything on the instance that is not in the image.

| What | Path or setting | Kind (data, log, setting, secret) | Lost if the instance is removed? | Where it lives from now on |
|---|---|---|---|---|

Before the first replacement:

- [ ] No row marked "data" is lost with the instance.
- [ ] Logs and metrics leave the instance.
- [ ] Settings that differ between instances come from outside the image.
- [ ] No secret is baked into the image.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
