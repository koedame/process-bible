# Start production readiness reviews

A two-stage checklist with evidence for each item, checked by someone outside the owning team.

This page as Markdown: https://process-bible.koeda.me/start/production-readiness-review.md

This kit starts a light [Production Readiness Review](../processes/production-readiness-review.md). Google's version hands a service to an SRE team. This one follows the checklist form that Mercari publishes and needs no SRE team.

## Before you start

**Our reading:** have these first.

- One service that will launch, or has launched, and has a named owning team.
- A reviewer outside that team.
- Agreement on what happens when an item fails: the launch waits, or a named person accepts the risk in writing.

## Smallest version

**Our reading:** a short checklist, evidence for each item, a reviewer from outside the team and a written decision.

## First day

**Our reading:** this order gets one service through a first pass.

1. Choose the service and write its availability target. Mercari sets a service's level by its SLO.
2. Cut [the checklist](production-readiness-review.md#file-checklistmd) down to what applies, and add the failures you have had before.
3. The owning team fills in the evidence column: a link, a file or a command output.
4. The reviewer opens each piece of evidence.
5. Record the result in [the review record](production-readiness-review.md#file-review-recordmd).

## First two weeks

**Our reading:** work through these in order.

1. Fix the failed items that block launch, and give the others an owner and a date.
2. For the next new service, go through the design items before development begins, as Mercari's design checklist does.
3. Go through the pre-production items before it is deployed to production.
4. Remove items that never changed a decision.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Checklist](production-readiness-review.md#file-checklistmd): design and pre-production items in the six areas Google's chapter names.
- [Review record](production-readiness-review.md#file-review-recordmd): the decision, the gaps and who accepted them.

## Signs it is working, signs it is not

**Our reading:** check these after the third review.

| Working | Not working |
|---|---|
| Reviews change something before launch | Every item passes on the first try |
| Each pass has evidence a reviewer opened | Boxes are ticked from memory |
| Incidents add or sharpen items | The list only grows and nobody reads it |
| Teams start from the checklist at design time | Teams meet it the week before launch |

## What to add next

**Our reading:** add one when the reviews show the need.

- **The same items fail for every service:** build them into a service template or shared library. Google's third model is frameworks and platforms that reduce the review effort.
- **A passed service drifts:** turn items into automated checks, and review again after large changes.
- **The service is live:** give its pages to an [on-call rotation](on-call-rotation.md).

## Hand it to your agent

Save the two templates into `docs/prr/` in your repository, then paste this to your coding agent.

```text
Prepare a production readiness review of this repository. The templates are in
docs/prr/: checklist.md and review-record.md. If one is missing, create it:
design and pre-production items on architecture, monitoring, emergency response,
capacity, change management and performance, each with an evidence field; a
record of the decision and the open gaps.

1. Read the code, configuration, deployment files and documentation.
2. In checklist.md, fill the evidence column only with files and lines you found.
   Set the result to "evidence found", "not found" or "cannot tell from the
   repository". Never mark an item as passed: a reviewer does that. Add rows for
   dependencies or risks you found that the list lacks.
3. Leave the decision, the names and the targets in review-record.md as TODO.
4. Change no code and run nothing that reaches a live system.
5. Do not ask me questions. End with the gaps, the most serious first, and what a
   person has to check outside the repository.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: checklist.md

```markdown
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
```

### File: review-record.md

```markdown
# Production readiness review: TODO service

- Date: TODO
- Owning team: TODO
- Reviewer (outside the team): TODO
- Decision: ready / ready with accepted gaps / not ready

## Failed items

| Item | Blocks launch? | Owner | Date | Risk accepted by |
|---|---|---|---|---|

## Review again when

- TODO, for example a new dependency, ten times the load or a change of owner
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
