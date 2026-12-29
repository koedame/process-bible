---
type: Process
title: Kaizen
description: Continuous improvement of daily work in small steps, by the people who do the work.
x-pb-id: kaizen
x-pb-kind: practice
x-pb-layer: steering-improving
x-pb-aliases: [Continuous improvement, Kaizen events]
x-pb-origin:
  by: [Masaaki Imai]
  year: 1986
  source: moen-norman
x-pb-relations:
  - to: pdca-pdsa-cycle
    type: used-with
    note: In Japan the PDCA cycle and basic quality tools became a foundation for improvement work.
  - to: lean
    type: part-of
    note: The US Environmental Protection Agency says kaizen is often considered the building block of lean production methods.
  - to: toyota-production-system
    type: used-with
    note: Toyota says all employees carry out daily incremental kaizen in its production system.
x-pb-solves:
  - problem: no-regular-improvement
    how: Improvement is made part of everyday work, and everyone takes part.
    evidence: origin
    source: kaizen-institute
x-pb-does-not-solve:
  - problem: pace-unsustainable
    how: Improvement work needs time of its own, and the practice does not create that time.
    evidence: reading
x-pb-fit:
  - when: { work-type: maintenance-operations }
    effect: fits
    why: Work that repeats every day gives many chances to change one small thing and see the effect.
    evidence: reading
  - when: { release-cadence: single-delivery }
    effect: strains
    why: A one-time effort ends before small gains can add up.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: Improving toward what the customer values needs more signal than a few milestones give.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page report no change to the practice because of AI.
  source: kaizen-institute
x-pb-sources:
  - key: kaizen-institute
    title: What is KAIZEN™?
    author: Kaizen Institute
    year: n.d.
    url: https://kaizen.com/what-is-kaizen/
    kind: primary
    accessed: 2026-12-27
  - key: toyota
    title: Toyota Production System
    author: Toyota Motor Corporation
    year: n.d.
    url: https://global.toyota/en/company/vision-and-philosophy/production-system/
    kind: primary
    accessed: 2026-12-27
  - key: moen-norman
    title: "Circling Back: Clearing up myths about the Deming cycle and seeing how it keeps evolving"
    author: [Ronald D. Moen, Clifford L. Norman]
    year: 2010
    url: https://web.archive.org/web/20210130225606id_/http://www.apiweb.org/circling-back.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: epa
    title: "Lean Thinking and Methods - Kaizen"
    author: United States Environmental Protection Agency
    year: n.d.
    url: https://www.epa.gov/sustainability/lean-thinking-and-methods-kaizen
    kind: commentary
    accessed: 2026-12-27
  - key: haapatalo
    title: "Sustainability of performance improvements after 26 Kaizen events in a large academic hospital system: a mixed methods study (abstract)"
    author: [Eerika Haapatalo, Elina Reponen, Paulus Torkki]
    year: 2023
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:37640468%20AND%20SRC:MED&format=json&resultType=core
    kind: field
    accessed: 2026-12-27
  - key: mazzocato
    title: "Kaizen practice in healthcare: a qualitative analysis of hospital employees' suggestions for improvement (abstract)"
    author: [Pamela Mazzocato, Terese Stenfors-Hayes, Ulrica von Thiele Schwarz, Henna Hasson, Monica Elisabeth Nyström]
    year: 2016
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:27473953%20AND%20SRC:MED&format=json&resultType=core
    kind: field
    accessed: 2026-12-27
x-pb-kit: kaizen
x-pb-reviewed: 2026-12-27
---
Kaizen is often translated as "continuous improvement".[^kaizen-institute] The Kaizen Institute calls it "a system that helps organizations improve continuously by embedding it in the way they work every day".[^kaizen-institute]

## At a glance

![Two tracks on a time axis: small daily changes that each become the new standard, forming a rising staircase, and below them a kaizen event of a few days sometimes followed by checks at 30 and 90 days](kaizen.svg)

The figure is schematic. The upper track shows small changes, each standardized before the next is built on it.[^kaizen-institute] The lower track shows a kaizen "event", which generally lasts one to seven days, with follow-up events that are sometimes scheduled at 30 and 90 days.[^epa]

## What people mean by it

The name is used for a way of working every day and for a short, planned event. The US Environmental Protection Agency describes kaizen both as a philosophy of small changes over a long period and as "rapid improvement processes".[^epa]

| What "we do kaizen" can mean | How to tell | What to expect |
|---|---|---|
| Daily improvement by the people who do the work | Small changes appear week by week and become the standard | A habit built into everyday work[^kaizen-institute] |
| Kaizen events | A cross-functional team sets most other duties aside for one to seven days on one process | Changes made quickly, then follow-up to see that they last[^epa] |

**Our reading:** ask when the last change was made outside an event, and who made it. An event can be a good start where no daily habit exists yet.

## Words used here

| Word | What it means here |
|---|---|
| Standardize | Make what works the settled way of doing the task, before improving on it.[^kaizen-institute] |
| Next process | Whoever receives your work. The Kaizen Institute says to treat it as your customer.[^kaizen-institute] |
| Waste | Activity that adds no value toward the goal of the process.[^epa] |

## Where it comes from

Masaaki Imai, founder of the Kaizen Institute, published *Kaizen: The Key to Japan's Competitive Success* in 1986.[^kaizen-institute][^moen-norman] **Our reading:** the practice is older than the book. Ronald Moen and Clifford Norman write that basic quality tools and the PDCA cycle became the foundation for improvement (kaizen) in Japan.[^moen-norman] Toyota says all its employees carry out daily incremental kaizen.[^toyota]

## What it solves

- **Improvement left to specialists.** Every person is involved, since the people doing the work know it best.[^kaizen-institute]
- **Problems nobody sees.** Hidden problems cannot be solved, so making them visible is the first step.[^kaizen-institute]
- **A known waste that stays.** A kaizen event puts a cross-functional team on one targeted process for a few days.[^epa]

## What it does not solve

- **Our reading:** it is not a way to redesign from nothing. The Environmental Protection Agency describes a focus on existing processes without significant capital investment, and also says kaizen can help implement cellular manufacturing and just-in-time.[^epa]
- **Lasting involvement.** Organizations have often found it difficult to sustain involvement in continual improvement work that is not seen as part of core operations, such as environmental management.[^epa]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Work that repeats every day | fits | **Our reading:** there is always a next run to improve. |
| A one-time effort | strains | **Our reading:** it ends before small gains add up. |
| Teams with no spare time | strains | The abstract of a study of hospital events names lack of time for improvement and high workload as reasons for decline.[^haapatalo] |

## Strengths and weaknesses

A study of kaizen events in 26 units of a Finnish hospital system gives outcomes for 21 of them in its abstract: 13 achieved long-term results, three could not sustain the improvements and five struggled to make any.[^haapatalo] Work culture and motivation were the most important factor for results that lasted.[^haapatalo] Preparation and follow-up were associated with sustained results.[^haapatalo]

The abstract of a study of 186 improvement suggestions from 165 employees of a Swedish hospital reports that 72 percent reacted to a perceived problem.[^mazzocato] Most addressed simple situations.[^mazzocato]

- **Our reading:** trying one change costs little.
- **Our reading:** many small fixes can leave a badly designed process in place.

## How it goes wrong

- **Tests not recorded.** Compliance with the improvement template was low for the items on testing and putting solutions into effect.[^mazzocato]
- **Gains that fade.** In the Finnish study, three units could not sustain their improvements.[^haapatalo] The Kaizen Institute says an improvement that fades is not an improvement.[^kaizen-institute]
- **Events without a base.** The hospital study advises building a supportive foundation before organizing an event.[^haapatalo]

## How to adopt it

1. Go where the work happens and look at the problem directly.[^kaizen-institute]
2. Ask what the next process needs, and treat it as your customer.[^kaizen-institute]
3. Stabilize and standardize what works before optimizing it.[^kaizen-institute]
4. Involve every person; the people doing the work know it best.[^kaizen-institute]
5. Check later that the gain has held.[^epa]

## How it relates

The [PDCA / PDSA cycle](pdca-pdsa-cycle.md) gives the steps for trying one change. Kaizen is often considered the building block of [lean](lean.md) methods.[^epa] It is daily work in the [Toyota Production System](toyota-production-system.md).[^toyota] [Value stream mapping](value-stream-mapping.md) is one technique a kaizen team uses to find waste.[^epa]

## What changes with AI

**Our reading:** an AI assistant can draft suggestions cheaply. The people who do the work still have to see the problem, try the change and keep the new standard.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^kaizen-institute]: Kaizen Institute (n.d.). [What is KAIZEN™?](https://kaizen.com/what-is-kaizen/). Primary source, accessed 2026-12-27.

[^toyota]: Toyota Motor Corporation (n.d.). [Toyota Production System](https://global.toyota/en/company/vision-and-philosophy/production-system/). Primary source, accessed 2026-12-27.

[^moen-norman]: Ronald D. Moen, Clifford L. Norman (2010). [Circling Back: Clearing up myths about the Deming cycle and seeing how it keeps evolving](https://web.archive.org/web/20210130225606id_/http://www.apiweb.org/circling-back.pdf). Commentary, accessed 2026-12-27.

[^epa]: United States Environmental Protection Agency (n.d.). [Lean Thinking and Methods - Kaizen](https://www.epa.gov/sustainability/lean-thinking-and-methods-kaizen). Commentary, accessed 2026-12-27.

[^haapatalo]: Eerika Haapatalo, Elina Reponen, Paulus Torkki (2023). [Sustainability of performance improvements after 26 Kaizen events in a large academic hospital system: a mixed methods study (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:37640468%20AND%20SRC:MED&format=json&resultType=core). Field study or report, accessed 2026-12-27.

[^mazzocato]: Pamela Mazzocato, Terese Stenfors-Hayes, Ulrica von Thiele Schwarz, Henna Hasson, Monica Elisabeth Nyström (2016). [Kaizen practice in healthcare: a qualitative analysis of hospital employees' suggestions for improvement (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:27473953%20AND%20SRC:MED&format=json&resultType=core). Field study or report, accessed 2026-12-27.
