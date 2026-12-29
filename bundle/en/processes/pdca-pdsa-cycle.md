---
type: Process
title: PDCA / PDSA cycle
description: A four-step loop for improving something by planning a change, trying it, looking at the result and deciding what to do next.
x-pb-id: pdca-pdsa-cycle
x-pb-kind: management-cycle
x-pb-layer: steering-improving
x-pb-aliases: [Plan-Do-Check-Act, Plan-Do-Study-Act, Deming cycle, Shewhart cycle]
x-pb-origin:
  by: [Walter A. Shewhart, W. Edwards Deming]
  year: 1939
  source: moen-norman
x-pb-relations: []
x-pb-solves:
  - problem: no-regular-improvement
    how: A change is planned, tried, studied and then adopted, dropped or run again.
    evidence: field
    source: moen-norman
x-pb-does-not-solve:
  - problem: priorities-unaligned
    how: The cycle starts from a change someone has already chosen and has no step for agreeing which problems come first.
    evidence: reading
x-pb-fit:
  - when: { work-type: maintenance-operations }
    effect: fits
    why: Work that repeats lets a change be tried on a small scale and compared with what happened before.
    evidence: reading
  - when: { release-cadence: single-delivery }
    effect: strains
    why: When the result can be judged only once, there is no second cycle in which to use what was learned.
    evidence: reading
  - when: { requirements: unknown }
    effect: strains
    why: The plan step asks for a change and a prediction, which is hard before anyone can say what a good result is.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page report no change to the cycle because of AI.
  source: moen-norman
x-pb-sources:
  - key: moen-norman
    title: "Circling Back: Clearing up myths about the Deming cycle and seeing how it keeps evolving"
    author: [Ronald D. Moen, Clifford L. Norman]
    year: 2010
    url: https://web.archive.org/web/20210130225606id_/http://www.apiweb.org/circling-back.pdf
    kind: primary
    accessed: 2026-12-27
  - key: taylor
    title: "Systematic review of the application of the plan-do-study-act method to improve quality in healthcare (abstract)"
    author: [Michael J. Taylor, Chris McNicholas, Chris Nicolay, Ara Darzi, Derek Bell, Julie E. Reed]
    year: 2014
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:24025320%20AND%20SRC:MED&format=json&resultType=core
    kind: field
    accessed: 2026-12-27
  - key: knudsen
    title: "Can quality improvement improve the quality of care? A systematic review of reported effects and methodological rigor in plan-do-study-act projects (abstract)"
    author: [Søren Valgreen Knudsen, Henrik Vitus Bering Laursen, Søren Paaske Johnsen, Paul Daniel Bartels, Lars Holger Ehlers, Jan Mainz]
    year: 2019
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:31585540%20AND%20SRC:MED&format=json&resultType=core
    kind: field
    accessed: 2026-12-27
x-pb-kit: pdca-pdsa-cycle
x-pb-reviewed: 2026-12-27
---
The PDSA cycle, as W. Edwards Deming presented it in 1993, is a flow diagram for learning about and improving a product or a process.[^moen-norman] PDCA, plan-do-check-act, is the form that grew up in Japan from Deming's seminars of 1950.[^moen-norman]

## At a glance

![Two improvement cycles on one time axis, each running plan, do, study and act, with an arc from the plan's prediction to the study and an arrow carrying what was learned into the next plan](pdca-pdsa-cycle.svg)

The figure is schematic. Each cycle plans a change and predicts its effect, carries it out, studies the result against the prediction, and then adopts it, drops it or runs the cycle again.[^moen-norman] The arrow into the second cycle shows learning used in a later plan.[^moen-norman]

## What people mean by it

PDSA is Deming's form and PDCA grew up in Japan. Moen and Norman conclude that the two seem related only through the scientific method.[^moen-norman] Use in practice also departs from the method: a review of healthcare studies reports that many applications did not follow its primary features.[^taylor]

| What "we do PDCA" or "PDSA" can mean | How to tell | What to expect |
|---|---|---|
| PDSA with a written prediction | Someone wrote down the expected result before the test | The study step compares the two, for learning.[^moen-norman] |
| Japanese PDCA | Results are checked, and a good solution becomes the standard | Aimed also at keeping the same error from coming back[^moen-norman] |
| One change under the cycle's name | There is no documented sequence of cycles | The review found that fewer than 20 percent of the accepted studies fully documented one.[^taylor] |

**Our reading:** ask to see the prediction for the last change and what the team did after comparing it with the result.

## Words used here

| Word | What it means here |
|---|---|
| Prediction | What the planner expects the change to do, stated in advance so that the results can be compared with it.[^moen-norman] |
| Study | The PDSA step that compares what was observed with the prediction, as a basis for learning.[^moen-norman] |
| Check | The matching step in Japanese PDCA, which evaluates the results. Deming warned that the English word also means "to hold back".[^moen-norman] |
| Standardize | Make a solution with good results the normal way of working.[^moen-norman] |

## Where it comes from

The account here comes from an article by Ronald Moen and Clifford Norman, not from Shewhart's or Deming's own books. Moen worked with Deming and co-wrote the 1991 book that added a prediction to the planning step.[^moen-norman]

Walter A. Shewhart's 1939 book described specification, production and inspection, and said the three steps must go in a circle instead of a straight line.[^moen-norman] Deming built on it and presented a new version in a 1950 seminar in Japan: design, make, sell and test in service, rotated constantly. This is called the Deming wheel.[^moen-norman]

According to Masaaki Imai, as Moen and Norman report him, Japanese executives recast that wheel into the PDCA cycle.[^moen-norman] Deming did not accept the recasting. In a 1990 letter to Moen about a book manuscript, he wrote: "Be sure to call it PDSA, not the corruption PDCA".[^moen-norman] In 1993 he called it the Shewhart Cycle for Learning and Improvement.[^moen-norman] Moen and Norman conclude that PDCA and PDSA seem related only through the scientific method.[^moen-norman]

## What it solves

- **Changes made without a check.** The cycle puts a study of the results between trying a change and adopting it.[^moen-norman]
- **Large bets.** The do step carries out the change or test, preferably on a small scale.[^moen-norman]
- **Errors that come back.** In the Japanese PDCA form, a solution with good results is standardized, to prevent the same error from coming back.[^moen-norman]

## What it does not solve

- **Our reading:** it does not choose what to improve. The steps start from a change or test and do not rank problems.
- **A sure result.** The abstract of a review of 120 healthcare PDSA projects published in 2015 and 2016 says 98 percent reported improvement, but only 27 percent described a specific, quantitative aim and reached it.[^knudsen]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Work that repeats, with results you can measure | fits | **Our reading:** each cycle gives something to compare. |
| A single delivery judged once | strains | **Our reading:** there is no second cycle to use what was learned. |
| No way to say what a good result is | strains | **Our reading:** a prediction cannot be studied against nothing. |

## Strengths and weaknesses

A systematic review of healthcare studies accepted 73 of 409 articles. Its abstract reports that many applications did not follow primary features of the method.[^taylor] Fewer than 20 percent (14 of 73) fully documented a sequence of cycles, and only 15 percent (7 of 47) reported quantitative data at monthly or more frequent intervals to guide them.[^taylor]

The later review, of 2019, could fully analyze 72 of its 120 projects. Only three (4 percent) of them kept all four key features: iterative cycles, continuous data collection, small-scale testing and a theoretical rationale.[^knudsen] Both reviews are from healthcare.

- **Our reading:** it is small enough to use on one change.
- **Our reading:** the name is easy to claim while the study step is skipped.

## How it goes wrong

- **No small test.** Changes are not kept small in scale.[^taylor]
- **Too little data.** Few reports show data collected often enough to guide the next cycle.[^taylor]
- **Our reading:** "check" becomes a yes or no on whether the task was done, so nothing is learned.

## How to adopt it

The Model for Improvement, from Gerald Langley, Kevin Nolan and Thomas Nolan, adds three questions to the cycle.[^moen-norman]

1. Say what you are trying to accomplish.[^moen-norman]
2. Say how you will know that a change is an improvement.[^moen-norman]
3. Pick a change that could bring the improvement.[^moen-norman]
4. Plan a small test, write down what you predict, and run it.[^moen-norman]
5. Compare the data with the prediction, then adopt the change, abandon it or run the cycle again.[^moen-norman]

## How it relates

[A3 problem solving](a3-problem-solving.md) lays one problem out along the steps of the cycle. [Kaizen](kaizen.md) improvement work uses it together with basic quality tools.[^moen-norman]

## What changes with AI

**Our reading:** an AI tool can suggest changes faster than a team can test them. The prediction and the study step are what keep a suggestion from being adopted on trust.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^moen-norman]: Ronald D. Moen, Clifford L. Norman (2010). [Circling Back: Clearing up myths about the Deming cycle and seeing how it keeps evolving](https://web.archive.org/web/20210130225606id_/http://www.apiweb.org/circling-back.pdf). Primary source, accessed 2026-12-27.

[^taylor]: Michael J. Taylor, Chris McNicholas, Chris Nicolay, Ara Darzi, Derek Bell, Julie E. Reed (2014). [Systematic review of the application of the plan-do-study-act method to improve quality in healthcare (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:24025320%20AND%20SRC:MED&format=json&resultType=core). Field study or report, accessed 2026-12-27.

[^knudsen]: Søren Valgreen Knudsen, Henrik Vitus Bering Laursen, Søren Paaske Johnsen, Paul Daniel Bartels, Lars Holger Ehlers, Jan Mainz (2019). [Can quality improvement improve the quality of care? A systematic review of reported effects and methodological rigor in plan-do-study-act projects (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:31585540%20AND%20SRC:MED&format=json&resultType=core). Field study or report, accessed 2026-12-27.
