---
type: Process
title: PERT
description: A network technique that estimates when a project will finish when the time each task takes is uncertain.
x-pb-id: pert
x-pb-kind: tool-method
x-pb-layer: steering-improving
x-pb-aliases: [Program Evaluation and Review Technique]
x-pb-origin:
  by: [US Navy Special Projects Office]
  year: 1957
  source: nasa-readings
x-pb-relations: []
x-pb-solves:
  - problem: dates-slip
    how: It was designed to give management an integrated, quantitative view of progress, outlook and the effect of proposed changes.
    evidence: origin
    source: malcolm
  - problem: estimates-unreliable
    how: Time estimates come from the responsible technical people and are then expressed in probability terms, not as one number.
    evidence: origin
    source: malcolm
x-pb-does-not-solve:
  - problem: big-risks-ignored
    how: The network shows one way of doing the work, so results must be read together with what else is known.
    evidence: field
    source: sibbers
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: A NASA Langley report found its features have even greater value when several organizations share an effort.
    evidence: field
    source: sibbers
  - when: { work-type: maintenance-operations }
    effect: strains
    why: The same report says it would not pay off for a typical production-line operation.
    evidence: field
    source: sibbers
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page report no change to the technique because of AI.
  source: sibbers
x-pb-sources:
  - key: malcolm
    title: "Application of a Technique for Research and Development Program Evaluation (abstract)"
    author: [D. G. Malcolm, J. H. Roseboom, C. E. Clark, W. Fazar]
    year: 1959
    url: https://api.crossref.org/works/10.1287/opre.7.5.646
    kind: primary
    accessed: 2026-12-27
  - key: nasa-readings
    title: "Readings in Program Control (scheduling chapter)"
    author: Defense Systems Management College (reprinted by NASA)
    year: n.d.
    url: https://ntrs.nasa.gov/api/citations/19950014331/downloads/19950014331.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: maccrimmon
    title: "An Analytical Study of the PERT Assumptions (abstract)"
    author: [K. R. MacCrimmon, C. A. Ryavec]
    year: 1964
    url: https://api.crossref.org/works/10.1287/opre.12.1.16
    kind: field
    accessed: 2026-12-27
  - key: nicholson
    title: A Critical Look at PERT Analysis
    author: Richard M. Nicholson
    year: 1971
    url: https://ntrs.nasa.gov/api/citations/19710023019/downloads/19710023019.pdf
    kind: field
    accessed: 2026-12-27
  - key: sibbers
    title: An Assessment of PERT as a Technique for Schedule Planning and Control (NASA TM-83265)
    author: C. W. Sibbers
    year: 1982
    url: https://ntrs.nasa.gov/api/citations/19820026105/downloads/19820026105.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: pert
x-pb-reviewed: 2026-12-27
---
PERT, the Program Evaluation and Review Technique, models a project as a network of events and activities and states activity times in probability terms.[^malcolm] It was designed for research and development programs.[^malcolm] It uses a range of times because of the uncertainty in programs that have not been done the same way before.[^nasa-readings]

## At a glance

![A time axis with an optimistic, a most likely and a pessimistic time for one activity and the expected time between them, above two paths that merge at an event whose date is set by the later one](pert.svg)

The figure is schematic. The upper part shows the three estimates for one activity and the expected time, a weighted mean.[^nasa-readings] The lower part shows two paths meeting: the event happens only when the later path arrives.

## Words used here

| Word | What it means here |
|---|---|
| Activity | A piece of work in the network, with an estimated time to complete it and an order relative to other activities.[^sibbers] |
| Event | **Our reading:** a point in the network, such as the start or finish of activities. It takes no time itself. |
| Slack | The spare time on a path, measured against the scheduled date. The report also calls it float.[^sibbers] |
| Baseline | **Our reading:** the first agreed version of the schedule, against which later progress is compared. |

## Where it comes from

The technique was developed in 1957 under the US Navy Special Projects Office for the Polaris missile program, a program with 250 prime contractors and over 9,000 subcontractors.[^nasa-readings] A 1959 paper by Malcolm, Roseboom, Clark and Fazar describes it as a tool to evaluate progress to date, the validity of plans and schedules, and the effects of proposed changes.[^malcolm]

## What it solves

- **One number for an unknown.** A common form takes an optimistic, a most likely and a pessimistic time, and computes the expected time as (a + 4m + b) / 6.[^nasa-readings]
- **Status at a glance.** It shows the longest path, the other paths and the slack in each.[^sibbers]
- **Late news.** A NASA Langley report found it quickly shows what a late activity does to everything that depends on it.[^sibbers]

## What it does not solve

- **The assumptions behind the arithmetic.** A 1964 study examines errors from assuming a beta distribution, from the formulas for the mean and standard deviation, and from imprecise estimates.[^maccrimmon]
- **Alternative plans.** The network reflects one way of doing the work.[^sibbers]
- **Our reading:** it does not improve the estimates; it only records how unsure people say they are.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| One-of-a-kind, costly effort with many linked activities | fits | These are features a NASA report lists for efforts where it is effective.[^sibbers] |
| Several organizations share the work | fits | The dependencies between them are made explicit.[^sibbers] |
| Production line or repeated work | strains | It would not be cost effective.[^sibbers] |
| Research planned only as results arrive | strains | There is seldom a schedule plan for future activity to model.[^sibbers] |

## Strengths and weaknesses

A guide by the Defense Systems Management College, reprinted by NASA, cites a former Polaris business manager: the project had a 20,000-event network and PERT is credited with saving two years.[^nasa-readings] The guide also reports that use declined sharply, and that by the 1970s the technique was rarely used in defense programs, because keeping its data cost more than it gave when tied to cost data.[^nasa-readings]

At NASA's Langley center a 1982 assessment judged it effective for planning complex one-off efforts. Day-to-day control with it was not widespread. It was generally limited to cases where the technical leads work close together and few organizational limits apply to the schedule.[^sibbers] It put the point where computer processing generally pays off at 100 to 200 activities.[^sibbers]

- **Our reading:** uncertainty becomes part of the plan instead of a surprise.
- **Our reading:** the numbers look more exact than they are.

## How it goes wrong

- **Optimistic finish.** A NASA report notes that comparisons with another technique, QGERT, suggest PERT results are slightly optimistic for highly complex efforts.[^sibbers] A 1971 study cites earlier work showing that some simplifying assumptions tend to produce an optimistic schedule.[^nicholson]
- **One critical path only.** The same 1971 study questions analysis that rests on a single critical path.[^nicholson]
- **Too much detail.** Requiring contractors to report in very fine detail can be very costly, because they must convert low-level schedules and keep updating them.[^sibbers]
- **Results read as an analysis.** The report says the output is data for an analysis, not the analysis.[^sibbers]

## How to adopt it

1. Draw the activities and the order they must follow.[^sibbers]
2. Ask the people responsible for each activity for the three times.[^malcolm][^nasa-readings]
3. Compute expected times and find the longest path and the slack.[^nasa-readings][^sibbers]
4. Involve people who know the work and are responsible for it in building the baseline.[^sibbers]
5. **Our reading:** report a range, and note which near-critical paths could overtake the longest one.

## How it relates

The [Critical Path Method](critical-path-method.md) uses the same kind of network. In a common version, each activity gets a normal and a crash estimate of time and cost.[^nasa-readings] The college's guide advises choosing PERT when there is much uncertainty and control of time outweighs control of cost.[^nasa-readings]

## What changes with AI

**Our reading:** software can run many sampled schedules quickly, which answers some of the limits of the hand formula. The estimates still come from people or past data.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^malcolm]: D. G. Malcolm, J. H. Roseboom, C. E. Clark, W. Fazar (1959). [Application of a Technique for Research and Development Program Evaluation (abstract)](https://api.crossref.org/works/10.1287/opre.7.5.646). Primary source, accessed 2026-12-27.

[^nasa-readings]: Defense Systems Management College (reprinted by NASA) (n.d.). [Readings in Program Control (scheduling chapter)](https://ntrs.nasa.gov/api/citations/19950014331/downloads/19950014331.pdf). Commentary, accessed 2026-12-27.

[^maccrimmon]: K. R. MacCrimmon, C. A. Ryavec (1964). [An Analytical Study of the PERT Assumptions (abstract)](https://api.crossref.org/works/10.1287/opre.12.1.16). Field study or report, accessed 2026-12-27.

[^nicholson]: Richard M. Nicholson (1971). [A Critical Look at PERT Analysis](https://ntrs.nasa.gov/api/citations/19710023019/downloads/19710023019.pdf). Field study or report, accessed 2026-12-27.

[^sibbers]: C. W. Sibbers (1982). [An Assessment of PERT as a Technique for Schedule Planning and Control (NASA TM-83265)](https://ntrs.nasa.gov/api/citations/19820026105/downloads/19820026105.pdf). Field study or report, accessed 2026-12-27.
