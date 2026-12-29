---
type: Process
title: Capability Maturity Model Integration
description: A model of practices, with appraisals, that rates how well an organization performs its work and guides what to improve next.
x-pb-id: capability-maturity-model-integration
x-pb-kind: framework
x-pb-layer: steering-improving
x-pb-aliases: [CMMI]
x-pb-origin:
  by: [Software Engineering Institute]
  year: 1991
  source: history
x-pb-relations:
  - to: scrum
    type: used-with
    note: The CMMI Institute offers guidance on strengthening agile projects that use Scrum.
x-pb-solves:
  - problem: process-inconsistent
    how: At maturity level 3, standards for the whole organization guide how projects work.
    evidence: origin
    source: levels
  - problem: no-regular-improvement
    how: The levels give an order for improving, and the highest level is about continuous improvement.
    evidence: origin
    source: levels
x-pb-does-not-solve:
  - problem: building-unwanted-things
    how: The levels describe how work is managed and measured, and not whether the product is wanted.
    evidence: reading
x-pb-fit:
  - when: { audit: traceability-required }
    effect: fits
    why: The model comes with a formal appraisal method, so an organization can show a rating.
    evidence: reading
  - when: { team-count: many }
    effect: fits
    why: Standards for the whole organization give many projects a common base.
    evidence: origin
    source: levels
  - when: { team-count: one }
    effect: strains
    why: A single small team has little organization-wide process to standardize.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The CMMI Institute's overview and levels pages do not mention AI.
  source: overview
x-pb-sources:
  - key: overview
    title: What is CMMI?
    author: [CMMI Institute]
    year: n.d.
    url: https://cmmiinstitute.com/cmmi
    kind: primary
    accessed: 2026-12-27
  - key: levels
    title: CMMI levels of capability and performance
    author: [CMMI Institute]
    year: n.d.
    url: https://cmmiinstitute.com/learning/appraisals/levels
    kind: primary
    accessed: 2026-12-27
  - key: history
    title: Transforming software quality assessment
    author: [Software Engineering Institute]
    year: n.d.
    url: https://www.sei.cmu.edu/history-of-innovation/transforming-software-quality-assessment/
    kind: primary
    accessed: 2026-12-27
  - key: gibson-2006
    title: Performance Results of CMMI-Based Process Improvement (abstract)
    author: [Diane Gibson, Dennis Goldenson, Keith Kost]
    year: 2006
    url: https://www.sei.cmu.edu/library/performance-results-of-cmmi-based-process-improvement/
    kind: field
    accessed: 2026-12-27
  - key: kahkonen-2004
    title: Achieving CMMI Level 2 with Enhanced Extreme Programming Approach
    author: [Tuomo Kähkönen, Pekka Abrahamsson]
    year: 2004
    url: https://arxiv.org/abs/1709.06822
    kind: field
    accessed: 2026-12-27
  - key: henriquez-2020
    title: "Agile-CMMI Alignment: CMMI V2.0 Contributions and To-dos for Organizations"
    author: [Valeria Henriquez, Jose A. Calvo-Manzano, Tomas San Feliu, Ana M. Moreno]
    year: 2020
    url: https://arxiv.org/abs/2110.00399
    kind: field
    accessed: 2026-12-27
x-pb-kit: { none: "The model text is licensed and was not read, and a rating comes from a formal appraisal, so the public descriptions are too little to set it up from." }
x-pb-reviewed: 2026-12-27
---
Capability Maturity Model Integration (CMMI) is a set of good practices for improving how an organization works, with a method for appraising it against them.[^overview] The model itself is licensed, and this page rests on public descriptions, not on the model text.

## At a glance

![CMMI maturity levels as rising steps over time, from level 0 to level 5, with an appraisal at each step](capability-maturity-model-integration.svg)

Time runs from left to right. Each step is a maturity level, from 0, where work may or may not get done, to 5, where the organization is stable and keeps improving.[^levels] A bar marks an appraisal. The figure draws one at each step for simplicity, and the two institute pages cited here do not say that every step needs its own. The drawing is schematic: it shows the order of the levels and not how long any of them takes.

## Words used here

| Word | What it means here |
|---|---|
| Practice area | A topic of work under which the model groups practices. An organization's capability is rated one practice area at a time.[^levels] |
| Capability level | A rating from 0 to 3 for a single practice area.[^levels] |
| Maturity level | A rating from 0 to 5 for a predefined set of practice areas. Each level builds on the ones before.[^levels] **Our reading:** ask which kind someone means when they say "level 3". |
| Appraisal | The formal assessment of an organization against the model.[^overview] |

## Where it comes from

By 1986 the US Department of Defense and its contractors had seen that some practices produced working software more consistently, though nobody had written them down. The Software Engineering Institute produced a questionnaire about them and published the Capability Maturity Model for software in 1991.[^history]

CMMI grew out of that model and was managed by the institute for more than a decade.[^history] Its research and training later moved to the CMMI Institute.[^gibson-2006] The year 1991 given for the origin is that of the Software CMM, the model CMMI grew from.

The institute lists two kinds of level. Capability levels, from 0 to 3, apply to one practice area. Maturity levels, from 0 to 5, rate a set of them.[^levels]

## What it solves

- **Every project inventing its own way.** Level 3 means that standards for the whole organization guide projects.[^levels]
- **Not knowing what to improve first.** The institute says organizations do best when improvement effort goes to a ranked and manageable set of practice areas at one time, and that improvement goals should come from business objectives.[^levels]
- **Our reading:** an appraisal by a defined method gives a customer something firmer than a supplier's own word.

## What it does not solve

- **Our reading:** it does not say what product to build or whether anyone wants it.
- **Our reading:** the model names what to achieve without teaching each practice. A team still needs methods for design, testing and delivery. A project that ran Extreme Programming had to add practices to reach level 2 in an unofficial assessment that left out supplier agreement management.[^kahkonen-2004]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Customers require a rating or an audit trail | fits | **Our reading:** appraisals produce evidence that others can inspect. |
| Many projects in one organization | fits | Organization-wide standards are part of level 3.[^levels] |
| Agile teams | strains | A 2020 paper finds that version 2.0 answers most known alignment problems, but organizations must still close some gaps themselves.[^henriquez-2020] |
| One small team | strains | **Our reading:** there is little organization to standardize. |

## Strengths and weaknesses

- **Strength:** published evidence exists. The abstract of a 2006 institute report says CMMI-based improvement can improve schedule, cost, quality and return on investment.[^gibson-2006]
- **Our reading:** the published results may not show the typical outcome. The case descriptions in the 2006 report come from ten organizations that had achieved notable quantitative results, and only its abstract was read for this page.[^gibson-2006]
- **Our reading:** appraisals and documents cost time and money, which weighs most on small suppliers.

## How it goes wrong

- **Our reading:** the level becomes the goal, and people write documents for the appraisal that nobody uses afterwards.
- **Agile practices read too literally.** The assessment of an Extreme Programming project found that interpreting the model in an agile context was not always straightforward, partly over tacit knowledge.[^kahkonen-2004]
- **Existing habits resist change.** Studies summarized in 2020 say that alignment with agile work is hard where a company's processes are too ingrained to question or change easily.[^henriquez-2020]

## How to adopt it

Steps 2 to 5 are our reading of what follows once the areas in step 1 are chosen.

1. Start from business objectives and pick a few practice areas.[^levels]
2. Compare current practice with the model to find the largest gaps.
3. Change the work, then collect evidence from real projects.
4. Ask for an appraisal when the change is normal work, not before.
5. Repeat with the next set of areas.

## How it relates

The institute describes guidance for strengthening agile projects that use [Scrum](scrum.md).[^overview] A 2020 paper reports that more than 80% of appraisals in 2018 were in agile organizations, although earlier versions gave no specific guidelines for organizations adopting agile.[^henriquez-2020] CMMI V2.0, published in 2018, was designed to work with approaches such as agile.[^henriquez-2020]

## What changes with AI

- Neither the institute's overview page nor its levels page mentions AI.[^overview][^levels]
- **Our reading:** when agents write much of the work, evidence of who checked what becomes harder to produce and more important.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^overview]: CMMI Institute (n.d.). [What is CMMI?](https://cmmiinstitute.com/cmmi). Primary source, accessed 2026-12-27.

[^levels]: CMMI Institute (n.d.). [CMMI levels of capability and performance](https://cmmiinstitute.com/learning/appraisals/levels). Primary source, accessed 2026-12-27.

[^history]: Software Engineering Institute (n.d.). [Transforming software quality assessment](https://www.sei.cmu.edu/history-of-innovation/transforming-software-quality-assessment/). Primary source, accessed 2026-12-27.

[^gibson-2006]: Diane Gibson, Dennis Goldenson, Keith Kost (2006). [Performance Results of CMMI-Based Process Improvement (abstract)](https://www.sei.cmu.edu/library/performance-results-of-cmmi-based-process-improvement/). Field study or report, accessed 2026-12-27.

[^kahkonen-2004]: Tuomo Kähkönen, Pekka Abrahamsson (2004). [Achieving CMMI Level 2 with Enhanced Extreme Programming Approach](https://arxiv.org/abs/1709.06822). Field study or report, accessed 2026-12-27.

[^henriquez-2020]: Valeria Henriquez, Jose A. Calvo-Manzano, Tomas San Feliu, Ana M. Moreno (2020). [Agile-CMMI Alignment: CMMI V2.0 Contributions and To-dos for Organizations](https://arxiv.org/abs/2110.00399). Field study or report, accessed 2026-12-27.
