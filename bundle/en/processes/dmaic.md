---
type: Process
title: DMAIC (Six Sigma)
description: The five phases of a Six Sigma improvement project, from defining the problem to keeping the gain.
x-pb-id: dmaic
x-pb-kind: workflow
x-pb-layer: steering-improving
x-pb-aliases: [Define Measure Analyze Improve Control, Six Sigma]
x-pb-origin:
  by: [Bill Smith, Motorola]
  year: 1987
  source: ilin-bohlen
x-pb-relations:
  - to: lean
    type: used-with
    note: A review of healthcare projects includes a hybrid called Lean Sigma that uses both.
x-pb-solves:
  - problem: no-regular-improvement
    how: A project runs through set phases that end by writing the change into procedures.
    evidence: reading
x-pb-does-not-solve:
  - problem: priorities-unaligned
    how: A project begins by defining one problem; the phases do not say which problem the organization should take first.
    evidence: reading
x-pb-fit:
  - when: { work-type: maintenance-operations }
    effect: fits
    why: A process that runs again and again gives a baseline to measure and later runs to control.
    evidence: reading
  - when: { requirements: unknown }
    effect: strains
    why: Defects and process performance need a stated target before they can be measured.
    evidence: reading
  - when: { release-cadence: continuous }
    effect: strains
    why: A project that takes several months can lag behind a system that changes every day.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page report no change to the five phases because of AI.
  source: iso-data
x-pb-sources:
  - key: iso-data
    title: ISO Open Data, deliverables metadata (the records for ISO 13053-1:2011 and ISO 13053-2:2011)
    author: ISO
    year: 2026
    url: https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv
    kind: primary
    accessed: 2026-12-27
  - key: epa
    title: "Environmental Professional's Guide to Lean and Six Sigma: Chapter 3"
    author: United States Environmental Protection Agency
    year: n.d.
    url: https://www.epa.gov/sustainability/environmental-professionals-guide-lean-and-six-sigma-chapter-3
    kind: commentary
    accessed: 2026-12-27
  - key: ilin-bohlen
    title: "Six Sigma Method (Archived) (abstract)"
    author: [M. Ilin, J. Bohlen]
    year: 2023
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:36943984%20AND%20SRC:MED&format=json&resultType=core
    kind: commentary
    accessed: 2026-12-27
  - key: glasgow
    title: "Guiding inpatient quality improvement: a systematic review of Lean and Six Sigma (abstract)"
    author: [Justin M. Glasgow, Jill R. Scott-Caziewell, Peter J. Kaboli]
    year: 2010
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:21222355%20AND%20SRC:MED&format=json&resultType=core
    kind: field
    accessed: 2026-12-27
  - key: ninerola
    title: "Quality improvement in healthcare: Six Sigma systematic review (abstract)"
    author: [Angels Niñerola, María-Victoria Sánchez-Rebull, Ana-Beatriz Hernández-Lara]
    year: 2020
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:32156468%20AND%20SRC:MED&format=json&resultType=core
    kind: field
    accessed: 2026-12-27
x-pb-kit: dmaic
x-pb-reviewed: 2026-12-27
---
DMAIC stands for define, measure, analyze, improve and control. ISO 13053-1:2011 describes these as the phases that the Six Sigma methodology typically comprises.[^iso-data]

## At a glance

![Measurements against time across define, measure, analyze, improve and control: they stay widely scattered until a cause is confirmed, then settle lower and closer and are checked from time to time; a week-long kaizen event is a sliver beside the months of the project](dmaic.svg)

The figure is schematic and its measurements are invented. The spread narrows only after the causes have been confirmed and solutions tried. After the changes are built into procedures, performance is still checked from time to time.[^epa] The US Environmental Protection Agency says the phases can take several months to a year or more, against about a week for a lean kaizen event.[^epa]

## Words used here

| Word | What it means here |
|---|---|
| Defect | **Our reading:** a result that fails a stated requirement. It need not be a broken part or a software bug. |
| Variation | **Our reading:** how much the results of the same process differ from one run to the next. |
| Baseline | **Our reading:** the measurement taken before any change, against which later results are compared. |
| Control | The last phase: policies and procedures change and results are monitored.[^epa] |

## Where it comes from

The abstract of a StatPearls chapter says Six Sigma was introduced in 1987 at Motorola by Bill Smith.[^ilin-bohlen] The Environmental Protection Agency says Motorola engineers developed it while Bob Galvin was chairman, and that General Electric's Jack Welch adopted it in 1995.[^epa] It also traces the use of Six Sigma for improving manufacturing processes back to the 1920s.[^epa]

ISO published ISO 13053-1, on the DMAIC methodology, and ISO 13053-2, on its tools and techniques, on 17 August 2011.[^iso-data] The dates and scope statements come from the ISO Open Data deliverables metadata, made available by ISO under the [ODC Attribution License (ODC-By) 1.0](https://opendatacommons.org/licenses/by/1-0/).

## What it solves

- **Variation and defects.** Six Sigma methods are used to find the root causes of performance gaps and variation.[^epa]
- **Fixes before causes.** The analyze phase identifies root causes and confirms them with statistical tools before the improve phase.[^epa]
- **Gains that fade.** The control phase changes policies and procedures and keeps monitoring results.[^epa]

## What it does not solve

- **Our reading:** it does not choose the project. The define phase states one problem and does not rank it against others.
- **A sure result.** The abstract of a review of Lean and Six Sigma projects in acute care concludes that evaluation was not rigorous and lasting gains were not clearly shown, which gives little evidence for broad adoption.[^glasgow]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A repeating process with defects you can count | fits | **Our reading:** there is a baseline and a later measure. |
| No agreed measure of a defect | strains | **Our reading:** the measure phase has nothing to hold on to. |
| A system that changes daily | strains | **Our reading:** months of analysis can describe a process that no longer exists. |

## Strengths and weaknesses

The abstract of a review of 196 articles on Six Sigma in healthcare reports that the case study was the most used method, and that the aims were mainly to cut time, costs and errors.[^ninerola] The review was looking for opportunities to apply it.[^ninerola]

A review of Lean and Six Sigma in acute care included 47 articles, 20 of them Six Sigma projects. Only 15 of the 47 gave any follow-up data, and only 3 followed up for more than two years.[^glasgow] The authors say Lean, Six Sigma and the hybrid can help with many problems, but that their true impact is hard to judge.[^glasgow]

- **Our reading:** it asks for a measurement before and after.
- **Our reading:** it is heavy, with trained roles and months of work for one problem.

## How it goes wrong

- **No follow-up.** Of the 47 acute care articles, 32 gave no follow-up data.[^glasgow]
- **Our reading:** the phases become a slide template filled in after the solution was chosen.
- **Our reading:** statistical tools are applied to data too thin to support them.

## How to adopt it

1. State the problem, the goal and what must change to reach it.[^epa]
2. Set measures and collect baseline data on the process.[^epa]
3. Find the root causes and confirm them with data.[^epa]
4. Try solutions and assess the improvement.[^epa]
5. Write the change into procedures and keep checking performance.[^epa]

Projects are led by trained "green belt" and "black belt" practitioners, typically with five to ten team members from inside and outside the process.[^epa]

## How it relates

[Lean](lean.md) and Six Sigma are sometimes combined as Lean Sigma.[^glasgow] The Environmental Protection Agency calls DMAIC similar to the [PDCA / PDSA cycle](pdca-pdsa-cycle.md).[^epa]

## What changes with AI

**Our reading:** AI tools can make analysis of process data cheaper. A cause found that way still needs to be confirmed before anyone changes the process.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^iso-data]: ISO (2026). [ISO Open Data, deliverables metadata (the records for ISO 13053-1:2011 and ISO 13053-2:2011)](https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv). Primary source, accessed 2026-12-27.

[^epa]: United States Environmental Protection Agency (n.d.). [Environmental Professional's Guide to Lean and Six Sigma: Chapter 3](https://www.epa.gov/sustainability/environmental-professionals-guide-lean-and-six-sigma-chapter-3). Commentary, accessed 2026-12-27.

[^ilin-bohlen]: M. Ilin, J. Bohlen (2023). [Six Sigma Method (Archived) (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:36943984%20AND%20SRC:MED&format=json&resultType=core). Commentary, accessed 2026-12-27.

[^glasgow]: Justin M. Glasgow, Jill R. Scott-Caziewell, Peter J. Kaboli (2010). [Guiding inpatient quality improvement: a systematic review of Lean and Six Sigma (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:21222355%20AND%20SRC:MED&format=json&resultType=core). Field study or report, accessed 2026-12-27.

[^ninerola]: Angels Niñerola, María-Victoria Sánchez-Rebull, Ana-Beatriz Hernández-Lara (2020). [Quality improvement in healthcare: Six Sigma systematic review (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:32156468%20AND%20SRC:MED&format=json&resultType=core). Field study or report, accessed 2026-12-27.
