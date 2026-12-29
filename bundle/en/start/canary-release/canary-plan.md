# Canary plan

Service:
How the canary gets its traffic:

## Metrics

Compare canary and old version over the same period.

| Metric | Why a user would notice | Fails when | Normal variation without a release |
|---|---|---|---|
| Error rate | requests fail | | |
| Latency (name the percentile) | pages are slow | | |

## Stages

| Stage | Share of traffic | Hold for | Minimum requests |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | 100% | | |

## Decision

- Pass: every metric within its limit and the minimum requests reached. Go to the next stage.
- Fail: any metric over its limit. Route all traffic to the old version.
- Unclear (too few requests, or both versions look unhealthy): hold and call:

## Way back

Step or command:
Last tried on:

One canary at a time.
