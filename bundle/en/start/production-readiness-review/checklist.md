# Production readiness checklist: TODO service

Availability target (SLO): TODO

A reviewer marks each item pass, fail or not applicable after opening the evidence.

## Design (before development)

| Area | Item | Evidence | Result |
|---|---|---|---|
| Architecture | Every dependency is listed, with what happens when it is down | | |
| Architecture | No single machine or person is needed to keep it running, or the risk is written down | | |
| Capacity | Expected load and growth are estimated | | |
| Performance | A latency target is written | | |
| Change management | There is a way to undo a release and a data change | | |

## Pre-production (before real traffic)

| Area | Item | Evidence | Result |
|---|---|---|---|
| Monitoring | Errors, latency, traffic and saturation are visible | | |
| Monitoring | Alerts follow from the SLO and reach a person | | |
| Emergency response | A runbook exists for each alert | | |
| Emergency response | A named person or rotation takes pages | | |
| Emergency response | A backup has been restored in a test | | |
| Capacity | A load test has run at the expected peak or above | | |
| Performance | The latency target was met under that load | | |
| Change management | A release has been rolled back in a test | | |
| Change management | Releases can reach a small share of users first, or the risk is written down | | |
