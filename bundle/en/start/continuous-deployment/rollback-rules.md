# Rollback rules

The limits in this table are our example and do not come from a source. Change them after comparing two healthy releases.

| Figure | Where it comes from | Roll back when | Watch for |
|---|---|---|---|
| Failed requests | load balancer or application logs | above the old version's rate by more than 1 percentage point | 10 minutes |
| Response time, 95th percentile | application metrics | more than 20% slower than the old version | 10 minutes |
| Crashes and restarts | process manager | any on the new version | 10 minutes |
| Load on hosts | host metrics | far above the old version under similar traffic | 10 minutes |

## What a rollback does not undo

- Written or deleted data, and schema changes. Add before you remove, and remove in a later release.
- Messages, mail and payments already sent.
- Cached or stored files in a new format.
