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
