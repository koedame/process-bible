---
type: Process
title: Stage-Gate®
description: A product development process in which work moves through stages and senior leaders decide at a gate before each one whether to fund it.
x-pb-id: stage-gate
x-pb-kind: workflow
x-pb-layer: steering-improving
x-pb-aliases: [phase-gate, gated development]
x-pb-origin:
  by: [Robert G. Cooper]
  year: 1988
  source: overview
x-pb-relations:
  - to: waterfall-model
    type: confused-with
    note: Both show phases in a row, but a Stage-Gate® gate is a funding decision and Cooper describes iteration inside and across stages.
x-pb-solves:
  - problem: investment-unchecked
    how: Every stage has to be funded again at a gate, with go, kill, hold or recycle as the typical answers.
    evidence: origin
    source: overview
  - problem: big-risks-ignored
    how: Spending starts small and grows as the information gets better, so large sums wait until early doubts have been examined.
    evidence: origin
    source: overview
x-pb-does-not-solve:
  - problem: stakeholder-feedback-late
    how: Cooper asks for customer work in every stage, but the gate decision itself puts no result in front of users.
    evidence: reading
    source: overview
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: The process is described as a roadmap for taking a new product from idea to launch.
    evidence: origin
    source: overview
  - when: { cost-of-late-change: high }
    effect: fits
    why: Money is committed in steps, with a decision before each larger step.
    evidence: origin
    source: overview
  - when: { work-type: maintenance-operations }
    effect: strains
    why: A queue of small fixes has no large investment to stop or continue.
    evidence: reading
  - when: { release-cadence: continuous }
    effect: strains
    why: Waiting for a gate meeting slows work that could be released every day.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: Cooper's overview does not say how AI changes the stages or gates.
  source: overview
x-pb-sources:
  - key: overview
    title: "The Stage-Gate Model: An Overview"
    author: [Robert G. Cooper]
    year: n.d.
    url: https://www.stage-gate.com/blog/the-stage-gate-model-an-overview/
    kind: primary
    accessed: 2026-12-27
  - key: doe-2005
    title: Stage Gate Management in the Biomass Program (Revision 2)
    author: [U.S. Department of Energy, Office of the Biomass Program]
    year: 2005
    url: https://www.energy.gov/sites/prod/files/2015/05/f22/stage_gate_management_guide.pdf
    kind: field
    accessed: 2026-12-27
  - key: kohli-2012
    title: Decision Gate Process for Assessment of a Technology Development Portfolio
    author: [Rajiv Kohli, Julianna Fishman, Mark Hyatt]
    year: n.d.
    url: https://ntrs.nasa.gov/api/citations/20120013467/downloads/20120013467.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: stage-gate
x-pb-reviewed: 2026-12-27
---
The Stage-Gate® process splits the way from a product idea to its launch into stages of work, with a gate in front of each stage. At a gate, senior leaders decide whether the project gets the people and money for what comes next.[^overview]

## At a glance

![The Stage-Gate® process on a time axis: five stages grow taller as spending rises, a gate stands before each one, and crosses at the gates mark ideas and projects that are stopped](stage-gate.svg)

Time runs from left to right. Each block is a stage and its height stands for the money at stake, which is small at first and larger later. A bar is a gate, where leaders typically answer go, kill, hold or recycle. A cross marks an idea or project stopped at that gate, so fewer move on as each one costs more.[^overview] The drawing is schematic: real projects loop inside and between stages.[^overview]

## Words used here

| Word | What it means here |
|---|---|
| Gate | A decision point before a stage, where the business chooses whether and how to go on investing.[^overview] **Our reading:** it is not a quality check that a phase is complete. |
| Gatekeepers | The predefined group of senior managers who own the resources the next stage needs, and who decide at the gate.[^overview] |
| Deliverables | What the project team brings to a gate to be judged.[^overview] |
| Hold | In the Department of Energy guide: pause a project that no longer seems to be needed but may be needed again.[^doe-2005] |
| Recycle | In the same guide: keep working in the current stage, because not all its goals are met and the project still looks promising.[^doe-2005] |

## Where it comes from

Robert G. Cooper wrote that the name Stage-Gate® has been in use since the late 1980s, and that he created the term, whose first printed use was in 1988. Stage-Gate® is a registered trademark of [Stage-Gate Inc.](https://www.stage-gate.com), and similar schemes go by names such as phase-gate and gated development.[^overview]

The overview describes a discovery step followed by five stages: concept, building the business case, development, testing and validation, and launch. Each stage holds parallel tasks done by people from several functions, and their output is the information the next gate needs.[^overview]

A gate has three parts: deliverables that the project brings, criteria that they are judged against, and an output. The criteria cover readiness and business value, and the output is a decision with an agreed plan. For a go, it also confirms the resources for the next stage and the date of the next gate.[^overview]

## What it solves

- **Spending that nobody reviews.** Gates are meant to be forward-looking meetings where resources are committed, not backward-looking status reviews.[^overview]
- **Too many weak projects.** A US Department of Energy program adopted gate reviews so that it could weed out poor projects and reassign their resources.[^doe-2005]
- **Large bets on thin information.** Investment rises from stage to stage, and the information behind each decision improves with it.[^overview]

## What it does not solve

- **Our reading:** it does not tell a team how to build. What happens inside a stage, from design to testing, needs its own methods.
- **Our reading:** a gate can only judge what it is shown. Cooper's overview asks for customer and user engagement in every stage,[^overview] but a team that skips it brings the gate only forecasts.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new product with a launch | fits | The process is a roadmap from idea to launch.[^overview] |
| Changes are expensive late on | fits | Larger sums are released only after earlier stages have reported.[^overview] |
| Small maintenance requests | strains | **Our reading:** there is no large investment to stop or continue. |
| Release every day | strains | **Our reading:** a gate meeting adds a wait that the release pipeline does not have. |

## Strengths and weaknesses

- **Strength:** the outcomes are explicit. The Department of Energy guide lists pass, recycle, hold and stop, and says what each means.[^doe-2005]
- **Strength:** criteria can get stricter as a project advances, as that guide describes.[^doe-2005]
- **Our reading:** the gates need leaders who are willing to stop a project. Without that, the process adds documents and changes no decision.

The Cooper overview reports high adoption and shorter cycle times. It comes from the company that holds the US trademark, and this page has not checked the studies it cites.[^overview]

## How it goes wrong

- **Our reading:** the gate becomes a status report, and the meeting ends without a decision on people or money. Cooper's overview says a gate is where resources are committed and is not a status review.[^overview]
- **Our reading:** nothing is ever killed. If every project passes, the gates are only a schedule of meetings.
- **Our reading:** one set of gates is applied to every size of work. The overview describes its five-stage version as sized for major new products,[^overview] so a small change should not take the full route.

## How to adopt it

**Our reading:** steps 1 to 3 set up the process before the first project enters it, using the gates, gatekeepers and criteria described above.[^overview][^doe-2005]

1. Write down the stages for one type of project and what each gate must see.
2. Name the gatekeepers and give them the power to fund and to stop.
3. Set criteria before the work starts, and make them stricter at later gates.
4. Allow four answers: go, kill, hold and recycle.[^overview]
5. **Our reading:** size the process to the risk, with a shorter route for small work.

## How it relates

The process looks like the waterfall model on a slide, with blocks in a row. The difference is that a gate asks whether to keep investing, and Cooper writes that real projects have much iteration and are far from linear.[^overview]

Gate reviews also appear in research programs. A NASA project used a gate process based on a technology version of the Stage-Gate® process to assess lunar dust technologies, with decision gates tied to technology readiness levels.[^kohli-2012]

## What changes with AI

- Cooper's overview does not say how AI changes the stages or gates.[^overview]
- **Our reading:** if prototypes become cheap, a stage can bring a working result to its gate instead of a forecast.
- **Our reading:** cheaper building raises the number of ideas that reach a first gate, so the stopping decision matters more.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^overview]: Robert G. Cooper (n.d.). [The Stage-Gate Model: An Overview](https://www.stage-gate.com/blog/the-stage-gate-model-an-overview/). Primary source, accessed 2026-12-27.

[^doe-2005]: U.S. Department of Energy, Office of the Biomass Program (2005). [Stage Gate Management in the Biomass Program (Revision 2)](https://www.energy.gov/sites/prod/files/2015/05/f22/stage_gate_management_guide.pdf). Field study or report, accessed 2026-12-27.

[^kohli-2012]: Rajiv Kohli, Julianna Fishman, Mark Hyatt (n.d.). [Decision Gate Process for Assessment of a Technology Development Portfolio](https://ntrs.nasa.gov/api/citations/20120013467/downloads/20120013467.pdf). Field study or report, accessed 2026-12-27.
