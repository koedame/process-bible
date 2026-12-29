---
type: Process
title: After Action Review
description: A facilitated review that compares what was meant to happen with what did, and decides what to do next.
x-pb-id: after-action-review
x-pb-kind: practice
x-pb-layer: steering-improving
x-pb-aliases: [AAR]
x-pb-origin:
  by: [US Army]
  year: 1993
  source: nasa-aar
x-pb-relations:
  - to: premortem
    type: alternative-to
    note: A premortem imagines failure before the work; an after action review looks at what happened.
  - to: sprint-retrospective
    type: confused-with
    note: Both look back, but an after action review starts from what was supposed to happen in a particular action.
x-pb-solves:
  - problem: failures-repeat
    how: The group compares plan with what happened and sets actions to repeat successes and avoid shortfalls.
    evidence: field
    source: nasa-aar
x-pb-does-not-solve:
  - problem: incidents-chaotic
    how: It reviews a response and does not run one.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: single-delivery }
    effect: fits
    why: NASA holds its adapted sessions throughout a life cycle and says learning can be applied right away.
    evidence: field
    source: nasa-aar
  - when: { audit: traceability-required }
    effect: fits
    why: The last step records what happened against what was meant to happen.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2025 paper builds a tool for reviewing human and AI team episodes, with replay and a chat interface about what the AI experienced.
  source: gu
x-pb-sources:
  - key: nasa-aar
    title: After Action Review (Pause and Learn)
    author: NASA
    year: n.d.
    url: https://www.nasa.gov/wp-content/uploads/2025/09/after-action-review-v3.pdf
    kind: primary
    accessed: 2026-12-27
  - key: who
    title: Guidance for after action review (WHO/WHE/CPI/2019.4)
    author: World Health Organization
    year: 2019
    url: https://iris.who.int/server/api/core/bitstreams/79acf9d2-c963-4d25-8c75-9160e8859c7f/content
    kind: field
    accessed: 2026-12-27
  - key: tannenbaum
    title: "Do team and individual debriefs enhance performance? A meta-analysis (abstract, via Crossref)"
    author: [Scott I. Tannenbaum, Christopher P. Cerasoli]
    year: 2013
    url: https://api.crossref.org/works/10.1177/0018720812448394
    kind: field
    accessed: 2026-12-27
  - key: gu
    title: "Enabling Rapid Shared Human-AI Mental Model Alignment via the After-Action Review (abstract)"
    author: [Edward Gu, Ho Chit Siu, Melanie Platt, Isabelle Hurley, Jaime Peña, Rohan Paleja]
    year: 2025
    url: https://arxiv.org/abs/2503.19607
    kind: field
    accessed: 2026-12-27
x-pb-kit: after-action-review
x-pb-reviewed: 2026-12-27
---
An after action review (AAR) is a meeting held after a piece of work to learn from it. The group compares what was supposed to happen with what did, asks why, and decides what to do differently or repeat.[^nasa-aar]

## At a glance

![A time axis on which a plan is followed by an action that drifts from it. A review right after compares the two, finds the gap, and sends an arrow of actions forward into the plan for the next piece of work](after-action-review.svg)

The picture is schematic. NASA's guide lists eight steps, from holding the review at once to recording the key points.[^nasa-aar] Guides such as NASA's and the World Health Organization's describe it outside the Army that developed it,[^nasa-aar][^who] and a 2013 abstract says debriefs are used increasingly in medical, aviation and other communities.[^tannenbaum] The material read for this page says little about how widely it is used.

## Words used here

| Word | What it means here |
|---|---|
| Facilitator | The person who leads the review. The job is to help the team learn the answers, not to supply them.[^nasa-aar] |
| Debrief | A structured discussion after an experience, with reflection and goal setting. The 2013 abstract counts after action reviews as debriefs, so its findings cover a wider family than this format.[^tannenbaum] |
| Tacit knowledge | **Our reading:** what people know from doing the work and have not written down. |

## Where it comes from

NASA's guide says it adapted the Army's AAR and cites *A Leader's Guide to After Action Reviews*, US Army TC 25-20, September 1993.[^nasa-aar] This page takes 1993 as the year, that of the oldest Army document cited in what was opened. The practice is older. A 2013 meta-analysis abstract says the US Army had used debriefs for decades.[^tannenbaum] We did not read the Army circular itself.

NASA calls its version Pause and Learn and holds it throughout a life cycle, not only at the end.[^nasa-aar] The World Health Organization published guidance in 2019 for reviews of public health responses.[^who]

## What it solves

- **Lessons that leave with the people.** NASA says recording the key elements helps sharing within the team and provides a basis for wider learning.[^nasa-aar]
- **Memory that fades.** NASA says to hold the review immediately, while participants are available and memories are fresh.[^nasa-aar]
- **Knowledge that stays in heads.** WHO says an AAR can turn tacit knowledge into learning and build trust among team members.[^who]

## What it does not solve

- **Judging people.** WHO says AARs are not intended to assess individual performance or competence.[^who]
- **Our reading:** a list of actions changes nothing until someone owns each one and checks it later.
- **Our reading:** one review explains one action. It does not compare ways of working or prove that yours was right.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A clear plan to compare against | fits | The discussion starts from each activity's objective and plan.[^nasa-aar] |
| A public health response | fits | WHO offers several formats, from a debrief of under half a day to mixed methods.[^who] |
| Fear of blame | strains | NASA says reviews should be free of seniority and rank, and not treated as performance evaluations.[^nasa-aar] |
| Work with no stated objective | strains | **Our reading:** without what was meant, there is no gap to study. |

## Strengths and weaknesses

A meta-analysis of 46 samples with 2,136 participants found that debriefs improve effectiveness over control groups by about 25 percent on average. Its abstract says alignment helped, and that facilitation and structure may matter.[^tannenbaum] These were debriefs in general, not this format alone, and we read only the abstract.

- **Our reading:** it is small. Any team can ask these few questions on the same day.
- **Our reading:** it depends on candour, which a rule cannot create.

## How it goes wrong

- **Held late.** NASA's first step is to hold it at once.[^nasa-aar]
- **A facilitator with answers.** NASA says the facilitator is there to help the team learn answers, not to have them.[^nasa-aar]
- **Turned into an appraisal.** NASA and WHO both rule that out.[^nasa-aar][^who]
- **Our reading:** the same action appears in three reviews and is never done.

## How to adopt it

1. Hold it right after the activity, with those who took part.[^nasa-aar]
2. Appoint a facilitator and set the tone that it is not an evaluation of people.[^nasa-aar]
3. Ask what was supposed to happen, then what did happen.[^nasa-aar]
4. Ask why they differed, including what went well.[^nasa-aar]
5. Agree actions to repeat successes and correct shortfalls, and record them.[^nasa-aar]
6. **Our reading:** start the next similar piece of work by reading the last record.

## How it relates

A [sprint retrospective](sprint-retrospective.md) also looks back. **Our reading:** it reviews how a team worked over an interval, while an AAR examines one action against its plan. **Our reading:** a premortem runs the same kind of thinking before the work, on an imagined failure.

## What changes with AI

- A 2025 paper describes a testbed and a tool for reviewing episodes in which people and AI agents work together. The tool replays first-person views and offers a chat that answers questions about the AI's experience.[^gu] We read only the abstract, which reports no result about how well reviews work.
- **Our reading:** when an agent did part of the work, review its instructions and checks as part of the plan.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^nasa-aar]: NASA (n.d.). [After Action Review (Pause and Learn)](https://www.nasa.gov/wp-content/uploads/2025/09/after-action-review-v3.pdf). Primary source, accessed 2026-12-27.

[^who]: World Health Organization (2019). [Guidance for after action review (WHO/WHE/CPI/2019.4)](https://iris.who.int/server/api/core/bitstreams/79acf9d2-c963-4d25-8c75-9160e8859c7f/content). Field study or report, accessed 2026-12-27.

[^tannenbaum]: Scott I. Tannenbaum, Christopher P. Cerasoli (2013). [Do team and individual debriefs enhance performance? A meta-analysis (abstract, via Crossref)](https://api.crossref.org/works/10.1177/0018720812448394). Field study or report, accessed 2026-12-27.

[^gu]: Edward Gu, Ho Chit Siu, Melanie Platt, Isabelle Hurley, Jaime Peña, Rohan Paleja (2025). [Enabling Rapid Shared Human-AI Mental Model Alignment via the After-Action Review (abstract)](https://arxiv.org/abs/2503.19607). Field study or report, accessed 2026-12-27.
