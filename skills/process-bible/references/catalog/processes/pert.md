# PERT

`pert` · tool-method · Steering and improving · also called Program Evaluation and Review Technique

A network technique that estimates when a project will finish when the time each task takes is uncertain.

* This page as Markdown: https://process-bible.koeda.me/processes/pert.md
* Origin: US Navy Special Projects Office, 1957
* Starter kit: [Start PERT](../kits/pert.md)
* With AI (no-change-reported): The sources read for this page report no change to the technique because of AI.[^sibbers]

## Words used here

| Word | What it means here |
|---|---|
| Activity | A piece of work in the network, with an estimated time to complete it and an order relative to other activities.[^sibbers] |
| Event | **Our reading:** a point in the network, such as the start or finish of activities. It takes no time itself. |
| Slack | The spare time on a path, measured against the scheduled date. The report also calls it float.[^sibbers] |
| Baseline | **Our reading:** the first agreed version of the schedule, against which later progress is compared. |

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

## How to adopt it

1. Draw the activities and the order they must follow.[^sibbers]
2. Ask the people responsible for each activity for the three times.[^malcolm][^nasa-readings]
3. Compute expected times and find the longest path and the slack.[^nasa-readings][^sibbers]
4. Involve people who know the work and are responsible for it in building the baseline.[^sibbers]
5. **Our reading:** report a range, and note which near-critical paths could overtake the longest one.

## How it goes wrong

- **Optimistic finish.** A NASA report notes that comparisons with another technique, QGERT, suggest PERT results are slightly optimistic for highly complex efforts.[^sibbers] A 1971 study cites earlier work showing that some simplifying assumptions tend to produce an optimistic schedule.[^nicholson]
- **One critical path only.** The same 1971 study questions analysis that rests on a single critical path.[^nicholson]
- **Too much detail.** Requiring contractors to report in very fine detail can be very costly, because they must convert low-level schedules and keep updating them.[^sibbers]
- **Results read as an analysis.** The report says the output is data for an analysis, not the analysis.[^sibbers]

## Problems it addresses

* `dates-slip`: It was designed to give management an integrated, quantitative view of progress, outlook and the effect of proposed changes. (the proposer's own material)[^malcolm]
* `estimates-unreliable`: Time estimates come from the responsible technical people and are then expressed in probability terms, not as one number. (the proposer's own material)[^malcolm]

## Problems it is named as not solving

* `big-risks-ignored`: The network shows one way of doing the work, so results must be read together with what else is known. (a study or report)[^sibbers]

## The rows the chooser weighs

* Fits `team-count=many`: A NASA Langley report found its features have even greater value when several organizations share an effort. (a study or report)[^sibbers]
* Strains `work-type=maintenance-operations`: The same report says it would not pay off for a typical production-line operation. (a study or report)[^sibbers]

## Relations

* [Critical Path Method](critical-path-method.md) alternative-to this: Both model a project as a network; PERT uses probabilistic durations and CPM usually does not.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^malcolm]: D. G. Malcolm, J. H. Roseboom, C. E. Clark, W. Fazar (1959). [Application of a Technique for Research and Development Program Evaluation (abstract)](https://api.crossref.org/works/10.1287/opre.7.5.646). Primary source, accessed 2026-12-27.

[^nasa-readings]: Defense Systems Management College (reprinted by NASA) (n.d.). [Readings in Program Control (scheduling chapter)](https://ntrs.nasa.gov/api/citations/19950014331/downloads/19950014331.pdf). Commentary, accessed 2026-12-27.

[^maccrimmon]: K. R. MacCrimmon, C. A. Ryavec (1964). [An Analytical Study of the PERT Assumptions (abstract)](https://api.crossref.org/works/10.1287/opre.12.1.16). Field study or report, accessed 2026-12-27.

[^nicholson]: Richard M. Nicholson (1971). [A Critical Look at PERT Analysis](https://ntrs.nasa.gov/api/citations/19710023019/downloads/19710023019.pdf). Field study or report, accessed 2026-12-27.

[^sibbers]: C. W. Sibbers (1982). [An Assessment of PERT as a Technique for Schedule Planning and Control (NASA TM-83265)](https://ntrs.nasa.gov/api/citations/19820026105/downloads/19820026105.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
