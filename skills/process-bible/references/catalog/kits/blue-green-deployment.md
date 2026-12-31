# Start blue-green deployment

A second environment, a router switch, a written way back and a rule for database changes, rehearsed before the first real release.

This page as Markdown: https://process-bible.koeda.me/start/blue-green-deployment.md

This kit moves one service to [blue-green deployment](../processes/blue-green-deployment.md). The process page cites the sources.

## Before you start

- Money and capacity for two environments that are as identical as possible. **Our reading:** each must be able to carry production alone.
- A router, load balancer or similar switch that your team controls.
- **Our reading:** one person who knows what state the service keeps: database, files, queues, sessions and scheduled jobs.

Every request moves at once. If you need to limit who meets a new version, start with a [canary release](../processes/canary-release.md).

## Smallest version

Two environments, one live. You deploy and test in the idle one, move the router, and keep the previous one ready until the new one has proved stable.

## First day

**Our reading:** this order finds the shared state before anything switches.

1. Draw what the two environments share. Fill in the state list in the [switch runbook](blue-green-deployment.md#file-switch-runbookmd).
2. Decide how to treat the database. Martin Fowler's description has schema changes that serve both versions go out first, then the application, and removes the old support later.
3. Decide what happens to transactions made after a switch if you go back. One option Fowler gives is a read-only period around the cut-over.
4. Write the exact command or screen that moves the router, and the one that moves it back.
5. Build the second environment from the same definitions as the first.

## First two weeks

Steps 1, 4 and 5 follow Martin Fowler's description of the pattern. The rehearsal and the first small release are our reading.

1. Deploy the current version to the idle environment and run the smoke tests there.
2. Rehearse: switch to it and switch back, with no new code, at a quiet hour.
3. Release one small change through the runbook.
4. Keep the old environment until the stability time you wrote down has passed. Then use it to stage the next release.
5. Plan any schema change with [the schema change sheet](blue-green-deployment.md#file-schema-changemd).

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Switch runbook](blue-green-deployment.md#file-switch-runbookmd): state list, checks, switch, way back.
- [Schema change sheet](blue-green-deployment.md#file-schema-changemd): three separate releases for one change.

## Signs it is working, signs it is not

**Our reading:** review these after the third release.

| Working | Not working |
|---|---|
| The way back has been run at least once | It exists only in the runbook |
| Tests in the idle environment predict the live one | Faults appear only after the switch |
| Schema changes ship before the code that needs them | A release and its schema change can only go together |
| The two environments come from one definition | Someone fixes one by hand |

## What to add next

- **Faults reach everyone at once:** shift traffic in steps, as in a [canary release](../processes/canary-release.md).
- **Unfinished features block releases:** [feature toggles](../processes/feature-toggles.md).

## Hand it to your agent

Save the two templates into `docs/blue-green/`, then paste this to your coding agent. It writes documents only; building environments and moving the router are yours.

```text
Prepare a blue-green deployment plan for this repository. Templates may be in
docs/blue-green/: switch-runbook.md and schema-change.md. If one is missing, create
it. The runbook has: shared state, checks before the switch, the switch step, how
long the old environment is kept, the way back, and what happens to data written
after the switch. The schema sheet has three releases: expand the schema so both
versions work, deploy the application, later remove the old support.

1. Read the README, deployment and infrastructure files, CI configuration and
   database migrations.
2. In the runbook, list the shared state you can find, with the file that shows it.
3. Fill in commands only if the repository already contains them. Otherwise write
   TODO. Do not invent hosts, addresses, commands or durations.
4. If there are migrations, list any that the previous application version could
   not run against, with the reason.
5. Change no deployment or infrastructure file. Do not run a deployment.
6. Do not ask me questions. End with a list of what a person has to decide, build
   or rehearse.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: schema-change.md

```markdown
# Schema change for blue-green

Change:

| Release | What ships | Old application works? | New application works? | Done on |
|---|---|---|---|---|
| 1. Expand | schema that supports both versions | must | must | |
| 2. Deploy | new application | must | must | |
| 3. Remove old support | schema cleanup, after we will no longer switch back | no longer needed | must | |

Data to copy or backfill, and when:
```

### File: switch-runbook.md

```markdown
# Blue-green switch runbook

Service:
Live environment now:
Person doing the switch:

## Shared state

| What | Shared by both environments? | What happens to it on switching back |
|---|---|---|
| Database | | |
| Files and object storage | | |
| Queues | | |
| Sessions | | |
| Scheduled jobs (which environment runs them?) | | |

## Before the switch

- [ ] New version deployed to the idle environment
- [ ] Smoke tests pass there
- [ ] Schema changes this version needs are already applied and the live version still works
- [ ] Way back read by the person doing the switch

## Switch

Step or command that moves all requests:

Watch for (signal, limit, how long):

## Keep the old environment

Keep it unchanged until (time or condition):

## Way back

Step or command that moves all requests back:

Who decides:

Data written after the switch is handled by (keep, replay, correct by hand, or read-only period):
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
