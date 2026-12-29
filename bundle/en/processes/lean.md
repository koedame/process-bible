---
type: Process
title: Lean
description: A way of thinking that creates value as the customer sees it and removes the work and waiting that add none.
x-pb-id: lean
x-pb-kind: value-set
x-pb-layer: steering-improving
x-pb-aliases: [Lean thinking, Lean production]
x-pb-origin:
  by: [James P. Womack, Daniel T. Jones]
  year: 1996
  year-of-account: true
  source: interview
x-pb-relations:
  - to: toyota-production-system
    type: derived-from
    note: Womack led the MIT research team that coined "lean production" to describe Toyota's business system.
x-pb-solves:
  - problem: work-waits-in-queues
    how: The steps that create value are set in a tight sequence so that work flows without interruption.
    evidence: origin
    source: what-is-lean
  - problem: building-unwanted-things
    how: Value is defined as the customer sees it before any step is mapped or improved.
    evidence: reading
    source: what-is-lean
x-pb-does-not-solve:
  - problem: strategy-blind
    how: It starts from value for a customer and does not say which customers or products to pursue.
    evidence: reading
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: A stream of work that keeps coming can be mapped, improved and mapped again.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: Value is defined as the customer perceives it, so rare contact leaves the team guessing.
    evidence: reading
  - when: { requirements: unknown }
    effect: strains
    why: Removing waste from a stream assumes you know what the stream is meant to produce.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page report no change to the principles because of AI.
  source: what-is-lean
x-pb-sources:
  - key: what-is-lean
    title: What is lean?
    author: Planet Lean (Lean Global Network)
    year: n.d.
    url: https://www.planet-lean.com/what-is-lean
    kind: primary
    accessed: 2026-12-27
  - key: interview
    title: "Writing Lean Thinking - the authors look back"
    author: [Dan Jones, Jim Womack]
    year: 2016
    url: https://www.planet-lean.com/articles/lean-thinking-womack-jones-interview
    kind: primary
    accessed: 2026-12-27
  - key: moraros
    title: "Lean interventions in healthcare: do they actually work? A systematic literature review (abstract)"
    author: [John Moraros, Mark Lemstra, Chijioke Nwankwo]
    year: 2016
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:26811118%20AND%20SRC:MED&format=json&resultType=core
    kind: field
    accessed: 2026-12-27
x-pb-kit:
  none: Lean is a set of principles and names no event, document or board that a team would start with.
x-pb-reviewed: 2026-12-27
---
Lean thinking aims to give the customer "the most value" at "the minimum cost", using as little time, effort and other resources as it can.[^what-is-lean] James Womack and Daniel Jones set out five principles for it: value, the value stream, flow, pull and perfection.[^what-is-lean]

## At a glance

![The same piece of work on two time lines: first with long waits and a step that adds nothing between the useful steps, then with the useful steps in a tight sequence that starts when the customer asks](lean.svg)

The figure is schematic. The upper line has steps that add no value and waits between steps. The lower line starts from what the customer asks for, drops the steps that do not add value and lets the rest follow one another without interruption.[^what-is-lean]

## What people mean by it

Looking back in 2016, Jones says people first worked through the tools and for a long time believed the toolbox was all there was to lean.[^interview] Planet Lean also lists things that it says lean is not, a set of tools and headcount reduction among them.[^what-is-lean]

| What "we do Lean" can mean | How to tell | What to expect |
|---|---|---|
| The five principles applied to a stream of work | Someone can name the customer's value and follow the work that creates it | The principles aim at work that flows to the customer, at the pace the customer pulls it, with less waste.[^what-is-lean] |
| A set of tools | The talk is of 5S, value stream maps, boards or A3 sheets | Planet Lean says lean is not these tools.[^what-is-lean] Jones calls the tool stage a necessary step toward seeing that management has to make lean succeed.[^interview] |
| Cutting staff | The plan is measured in headcount | Planet Lean lists headcount reduction among the things lean is not.[^what-is-lean] |

**Our reading:** the word covers so much that two teams using it may do unrelated things. Ask what a customer now gets sooner or better because of it, and how the team knows.

## Words used here

| Word | What it means here |
|---|---|
| Value | What is worth having as the customer perceives it.[^what-is-lean] **Our reading:** it is not the revenue or the priority score of a feature. |
| Value stream | All the steps that lie behind a product or service, including those that add no value.[^what-is-lean] |
| Flow | Value-creating steps following one another in a tight sequence, without interruption.[^what-is-lean] |
| Pull | The customer takes value from the step upstream and so sets the pace of work.[^what-is-lean] |
| Waste | What the work should minimize or remove, such as wasted time, human effort, inventory, space, defects and rework.[^what-is-lean] |

## Where it comes from

Planet Lean says Womack led the research team of MIT's International Motor Vehicle Program that coined the term "lean production" to describe Toyota's business system.[^interview] That research led to the book *The Machine That Changed the World*.[^what-is-lean] Jones says Womack and he launched their book *Lean Thinking* in the fall of 1996.[^interview] Planet Lean writes that the principles may have their roots in Toyota's factories, and that lean thinking now stands for an approach to work in any sector.[^what-is-lean]

## What it solves

- **Work that adds nothing.** Mapping the value stream shows the steps that do not contribute to value, so they can be removed.[^what-is-lean]
- **Work that stops and starts.** Flow puts the value-creating steps in a tight sequence.[^what-is-lean]
- **Making ahead of demand.** Pull lets the customer set the pace by taking value from the step upstream.[^what-is-lean]

## What it does not solve

- **Keeping it going.** Looking back in 2016, Womack says *Lean Thinking* gave no advice on how to sustain the change.[^interview]
- **Deciding across departments.** He also says it did not say how to mediate across vertical functions.[^interview]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A recurring stream of work with visible waiting | fits | **Our reading:** the waits are there to be mapped and removed. |
| Little contact with the customer | strains | **Our reading:** value is defined by someone you rarely hear. |
| The goal of the work is still unclear | strains | **Our reading:** there is no stream to improve yet. |

## Strengths and weaknesses

A systematic review of Lean in healthcare kept 22 articles that passed its quality review. Its abstract reports "no statistically significant association with patient satisfaction and health outcomes", and "a negative association with financial costs and worker satisfaction".[^moraros] It found potential, yet inconsistent, benefits for process outcomes such as patient flow and safety.[^moraros] The authors conclude that the evidence to date does not support the claim that Lean leads to quality improvements in healthcare, and ask for better research.[^moraros]

- **Our reading:** it judges every step from the customer's side.

## How it goes wrong

- **Done to people.** Planet Lean rejects a program imposed on the people doing the work by management, outsiders or internal experts.[^what-is-lean]
- **Bursts that do not last.** Womack describes five-day events run by the Shingijutsu consultants, with results "impressive if often unsustainable".[^interview]

## How to adopt it

1. Define value as the customer sees it.[^what-is-lean]
2. Map every step in the value stream and remove those that add no value.[^what-is-lean]
3. Make the remaining steps flow in a tight sequence.[^what-is-lean]
4. Let demand pull work from the step before.[^what-is-lean]
5. Keep going toward value with no waste.[^what-is-lean]

## How it relates

"Lean production" was coined to describe Toyota's business system;[^interview] see the [Toyota Production System](toyota-production-system.md). [Lean software development](lean-software-development.md) applies the ideas to software, the [Kanban Method](kanban-method.md) limits work in progress, and [value stream mapping](value-stream-mapping.md) is one way to see the stream. [Kaizen](kaizen.md) is improvement in small, repeated steps.

## What changes with AI

**Our reading:** if AI tools make one step much faster, the work can pile up in front of the next one. The stream has to be mapped again before the gain counts as value to the customer.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^what-is-lean]: Planet Lean (Lean Global Network) (n.d.). [What is lean?](https://www.planet-lean.com/what-is-lean). Primary source, accessed 2026-12-27.

[^interview]: Dan Jones, Jim Womack (2016). [Writing Lean Thinking - the authors look back](https://www.planet-lean.com/articles/lean-thinking-womack-jones-interview). Primary source, accessed 2026-12-27.

[^moraros]: John Moraros, Mark Lemstra, Chijioke Nwankwo (2016). [Lean interventions in healthcare: do they actually work? A systematic literature review (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:26811118%20AND%20SRC:MED&format=json&resultType=core). Field study or report, accessed 2026-12-27.
