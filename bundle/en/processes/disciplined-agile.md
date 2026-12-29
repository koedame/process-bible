---
type: Process
title: Disciplined Agile
description: A toolkit from Scott Ambler and Mark Lines that guides a team to choose its way of working by goals across the whole delivery life cycle.
x-pb-id: disciplined-agile
x-pb-kind: framework
x-pb-layer: scaling
x-pb-aliases: [Disciplined Agile Delivery, DAD, DA]
x-pb-origin:
  by: [Scott Ambler, Mark Lines]
  year: 2008
  source: timeline
x-pb-relations:
  - to: scrum
    type: derived-from
    note: Its delivery life cycle extends the Scrum construction cycle with a start and a release phase.
  - to: rational-unified-process
    type: derived-from
    note: The authors say it takes governance ideas and milestones from OpenUP and other agile forms of the Unified Process, an indirect link to this one.
  - to: scaled-agile-framework
    type: alternative-to
    note: The authors call SAFe one set of process decisions that their framework can arrive at.
x-pb-solves:
  - problem: one-size-process
    how: Teams choose practices for each process goal according to their situation.
    evidence: origin
    source: dad-intro
x-pb-does-not-solve:
  - problem: process-inconsistent
    how: Letting each team choose its way of working can leave teams working differently.
    evidence: reading
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: The authors say a large team split into subteams may need a leadership team of leads, product owners and architecture owners.
    evidence: origin
    source: scaling
  - when: { audit: traceability-required }
    effect: fits
    why: Compliance is one of the scaling factors it tailors for.
    evidence: origin
    source: scaling
  - when: { team-count: one }
    effect: strains
    why: A small co-located team may not need this many options.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The 2011 and 2014 papers read for this page do not discuss AI.
  source: dad-intro
x-pb-sources:
  - key: timeline
    title: PMI's Disciplined Agile Toolkit and Scott Ambler
    author: Scott Ambler
    year: n.d.
    url: https://scottambler.com/disciplined-agile/
    kind: primary
    accessed: 2026-12-27
  - key: dad-intro
    title: "Disciplined Agile Delivery: An introduction (IBM white paper)"
    author: [Scott Ambler, Mark Lines]
    year: 2011
    url: https://web.archive.org/web/20130529060432id_/http://public.dhe.ibm.com/common/ssi/ecm/en/raw14261usen/RAW14261USEN.PDF
    kind: primary
    accessed: 2026-12-27
  - key: scaling
    title: "Scaling Agile Software Development: Disciplined Agility at Scale"
    author: [Scott Ambler, Mark Lines]
    year: 2014
    url: https://web.archive.org/web/20140618022031id_/http://disciplinedagileconsortium.org:80/Resources/Documents/ScalingAgileSoftwareDevelopment.pdf
    kind: primary
    accessed: 2026-12-27
  - key: verwijs-2023
    title: Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches
    author: [Christiaan Verwijs, Daniel Russo]
    year: 2023
    url: https://arxiv.org/abs/2310.06599
    kind: field
    accessed: 2026-12-27
x-pb-kit: disciplined-agile
x-pb-reviewed: 2026-12-27
---
Disciplined Agile (DA), first called Disciplined Agile Delivery (DAD),[^timeline] is a framework that helps a team choose its way of working. It follows a project from its initiation to release.[^dad-intro] For each goal it lists options and their trade-offs.[^scaling] Its authors say it prescribes no mandatory procedure.[^dad-intro]

## At a glance

![A delivery life cycle on a time axis in three phases, Inception, Construction and Transition, with milestones as gates from stakeholder consensus to production ready](disciplined-agile.svg)

Time runs from left to right through one project. Each gate is a milestone where someone judges whether to go on: after the start, early in construction, during it, at its end and before release.[^dad-intro] The arc ends at the proven architecture milestone, where the architecture is shown with working code, while the earlier gate checks agreement on the vision.[^dad-intro]

## Words used here

| Word | What it means here |
|---|---|
| Process goal | Something a team needs to achieve, for which the framework lists several options and their trade-offs.[^scaling] **Our reading:** it is not a business target or a Sprint Goal. |
| Inception | The first of the three phases, before the main building work.[^dad-intro] |
| Transition | The last phase, which leads to release.[^dad-intro] **Our reading:** it does not mean the organization's move to agile. |
| Milestone | A point where someone judges whether the project should go on.[^dad-intro] |
| Scaling factor | A condition, such as team size or compliance, that changes which options suit a team.[^scaling] **Our reading:** scaling here covers more than adding people. |

## Where it comes from

Ambler says the work began at IBM Rational around 2008 as Disciplined Agile Delivery, with Mark Lines. In 2012 Ambler and Lines, together with Louise Lines, founded two organizations around the work. IBM gave up ownership in 2014, and PMI bought the companies behind it and the toolkit in August 2019.[^timeline]

The 2011 paper says it combines Scrum, Extreme Programming, Agile Modeling, the Unified Process, Agile Data, kanban and lean.[^dad-intro] It is organized in three phases, Inception, Construction and Transition.[^dad-intro]

## What it solves

- **One process for every team.** Where Scrum names one technique, DAD names a goal and offers several, with advice on when each fits.[^scaling]
- **Methods that start at coding and stop at release.** It covers the start and the release as well as construction.[^dad-intro]
- **Scale that is more than headcount.** It names team size, geography, organization, compliance, domain and technical complexity as factors that change the choices.[^scaling]

## What it does not solve

- **Our reading:** it offers choices and cannot make them. A team needs someone who knows the options.
- **Our reading:** choice per team can leave an organization with many different ways of working.
- **Our reading:** milestones show whether to continue and do not by themselves improve the product.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Large programs of several teams | fits | A large team split into subteams may need a leadership team of leads, product owners and architecture owners.[^scaling] |
| Regulated or compliance-bound work | fits | Compliance is a named scaling factor that changes the choices.[^scaling] |
| Teams spread across sites | fits | It suggests boundary spanners and bringing people together at key points.[^scaling] |
| A small co-located team | strains | **Our reading:** the options cost more to read than the team needs. |

## Strengths and weaknesses

- Its authors say it describes what works and what does not for a practice.[^scaling]
- **Our reading:** there is a lot of it. 22 process goals with many options each is a lot to learn.[^scaling]
- **Our reading:** because it prescribes little, two teams that both claim it may have little in common.

One study that compared scaling approaches described it as a more comprehensive multi-phase model, but did not measure it separately.[^verwijs-2023] We read no field study of it on its own.

## How it goes wrong

- **Our reading:** the team adopts the labels only. The goals are listed in a wiki and nothing else changes.
- **Milestones become gates for approval papers.** The authors intend light milestones with an explicit look at viability.[^dad-intro] **Our reading:** adding documents at each one turns it into a stage-gate.
- **Our reading:** tailoring takes too long, and a team spends its first weeks choosing practices rather than building.

## How to adopt it

Step 3 takes its factors from the scaling paper, and step 6 follows what the authors intend for milestones. The rest is our reading of a first pass.

1. Start from the life cycle that fits, and name your phases and milestones.
2. Look at the goals for the current phase and pick the simplest option for each.
3. Note the scaling factors that apply to you: size, sites, organizations, compliance, complexity.[^scaling]
4. Change only the options those factors call for.
5. At each retrospective, revisit one goal and its choice.
6. At each milestone, decide explicitly whether to continue.[^dad-intro]

## How it relates

It extends [Scrum](scrum.md) with the parts before and after construction, and takes governance ideas from agile forms of the Unified Process such as OpenUP.[^dad-intro] **Our reading:** that makes its link to the [Rational Unified Process](rational-unified-process.md) indirect. The authors say the [Scaled Agile Framework](scaled-agile-framework.md) is, to a large degree, mirrored by choices that their framework can arrive at.[^scaling]

## What changes with AI

The 2011 and 2014 papers read for this page do not discuss artificial intelligence.[^dad-intro][^scaling]

- **Our reading:** a goal-and-options structure can take agents in as new options under existing goals, such as who reviews and who tests.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^timeline]: Scott Ambler (n.d.). [PMI's Disciplined Agile Toolkit and Scott Ambler](https://scottambler.com/disciplined-agile/). Primary source, accessed 2026-12-27.

[^dad-intro]: Scott Ambler, Mark Lines (2011). [Disciplined Agile Delivery: An introduction (IBM white paper)](https://web.archive.org/web/20130529060432id_/http://public.dhe.ibm.com/common/ssi/ecm/en/raw14261usen/RAW14261USEN.PDF). Primary source, accessed 2026-12-27.

[^scaling]: Scott Ambler, Mark Lines (2014). [Scaling Agile Software Development: Disciplined Agility at Scale](https://web.archive.org/web/20140618022031id_/http://disciplinedagileconsortium.org:80/Resources/Documents/ScalingAgileSoftwareDevelopment.pdf). Primary source, accessed 2026-12-27.

[^verwijs-2023]: Christiaan Verwijs, Daniel Russo (2023). [Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches](https://arxiv.org/abs/2310.06599). Field study or report, accessed 2026-12-27.
