# DMAIC (Six Sigma)

`dmaic` · workflow · Steering and improving · also called Define Measure Analyze Improve Control, Six Sigma

The five phases of a Six Sigma improvement project, from defining the problem to keeping the gain.

* This page as Markdown: https://process-bible.koeda.me/processes/dmaic.md
* Origin: Bill Smith, Motorola, 1987
* Starter kit: [Start a DMAIC project](../kits/dmaic.md)
* With AI (no-change-reported): The sources read for this page report no change to the five phases because of AI.[^iso-data]

## Words used here

| Word | What it means here |
|---|---|
| Defect | **Our reading:** a result that fails a stated requirement. It need not be a broken part or a software bug. |
| Variation | **Our reading:** how much the results of the same process differ from one run to the next. |
| Baseline | **Our reading:** the measurement taken before any change, against which later results are compared. |
| Control | The last phase: policies and procedures change and results are monitored.[^epa] |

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

## How to adopt it

1. State the problem, the goal and what must change to reach it.[^epa]
2. Set measures and collect baseline data on the process.[^epa]
3. Find the root causes and confirm them with data.[^epa]
4. Try solutions and assess the improvement.[^epa]
5. Write the change into procedures and keep checking performance.[^epa]

Projects are led by trained "green belt" and "black belt" practitioners, typically with five to ten team members from inside and outside the process.[^epa]

## How it goes wrong

- **No follow-up.** Of the 47 acute care articles, 32 gave no follow-up data.[^glasgow]
- **Our reading:** the phases become a slide template filled in after the solution was chosen.
- **Our reading:** statistical tools are applied to data too thin to support them.

## Problems it addresses

* `no-regular-improvement`: **Our reading:** A project runs through set phases that end by writing the change into procedures.

## Problems it is named as not solving

* `priorities-unaligned`: **Our reading:** A project begins by defining one problem; the phases do not say which problem the organization should take first.

## The rows the chooser weighs

* Fits `work-type=maintenance-operations`: **Our reading:** A process that runs again and again gives a baseline to measure and later runs to control.
* Strains `requirements=unknown`: **Our reading:** Defects and process performance need a stated target before they can be measured.
* Strains `release-cadence=continuous`: **Our reading:** A project that takes several months can lag behind a system that changes every day.

## Relations

* this used-with [Lean](lean.md): A review of healthcare projects includes a hybrid called Lean Sigma that uses both.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^iso-data]: ISO (2026). [ISO Open Data, deliverables metadata (the records for ISO 13053-1:2011 and ISO 13053-2:2011)](https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv). Primary source, accessed 2026-12-27.

[^epa]: United States Environmental Protection Agency (n.d.). [Environmental Professional's Guide to Lean and Six Sigma: Chapter 3](https://www.epa.gov/sustainability/environmental-professionals-guide-lean-and-six-sigma-chapter-3). Commentary, accessed 2026-12-27.

[^glasgow]: Justin M. Glasgow, Jill R. Scott-Caziewell, Peter J. Kaboli (2010). [Guiding inpatient quality improvement: a systematic review of Lean and Six Sigma (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:21222355%20AND%20SRC:MED&format=json&resultType=core). Field study or report, accessed 2026-12-27.

[^ninerola]: Angels Niñerola, María-Victoria Sánchez-Rebull, Ana-Beatriz Hernández-Lara (2020). [Quality improvement in healthcare: Six Sigma systematic review (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:32156468%20AND%20SRC:MED&format=json&resultType=core). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
