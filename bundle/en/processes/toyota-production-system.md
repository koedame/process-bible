---
type: Process
title: Toyota Production System
description: Toyota's way of making things, built on stopping when something is abnormal and on making only what is needed when it is needed.
x-pb-id: toyota-production-system
x-pb-kind: framework
x-pb-layer: steering-improving
x-pb-aliases: [TPS]
x-pb-origin:
  by: [Sakichi Toyoda, Kiichiro Toyoda, Eiji Toyoda, Taiichi Ohno]
  year: 1938
  source: toyota
x-pb-relations: []
x-pb-solves:
  - problem: defects-found-late
    how: A machine or a person stops the work when something is abnormal, so defects do not flow on.
    evidence: origin
    source: toyota
  - problem: too-much-wip
    how: A process replenishes only what the next one picked up, from a stock kept at a minimum.
    evidence: origin
    source: toyota
  - problem: work-waits-in-queues
    how: Production processes are linked into a continuous flow that should not hold up goods or information.
    evidence: origin
    source: toyota
x-pb-does-not-solve:
  - problem: building-unwanted-things
    how: It makes what the customer has ordered; finding out what product to design is outside what Toyota's description covers.
    evidence: reading
x-pb-fit:
  - when: { work-type: maintenance-operations }
    effect: fits
    why: Repeating work with a steady pace gives flow and a standard against which something can be abnormal.
    evidence: reading
  - when: { work-type: new-product }
    effect: strains
    why: One-off design work has no pace of sales to produce to and few standards to compare against.
    evidence: reading
  - when: { requirements: unknown }
    effect: strains
    why: Just-in-Time needs to know what is needed, when and in what amount.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page report no change to the system because of AI; Toyota writes that only people can improve it.
  source: toyota
x-pb-sources:
  - key: toyota
    title: Toyota Production System
    author: Toyota Motor Corporation
    year: n.d.
    url: https://global.toyota/en/company/vision-and-philosophy/production-system/
    kind: primary
    accessed: 2026-12-27
  - key: history
    title: "75 Years of Toyota: Development and Deployment of the Toyota Production System"
    author: Toyota Motor Corporation
    year: n.d.
    url: https://www.toyota-global.com/company/history_of_toyota/75years/text/entering_the_automotive_business/chapter1/section4/item4.html
    kind: primary
    accessed: 2026-12-27
  - key: interview
    title: "Writing Lean Thinking - the authors look back"
    author: [Dan Jones, Jim Womack]
    year: 2016
    url: https://www.planet-lean.com/articles/lean-thinking-womack-jones-interview
    kind: primary
    accessed: 2026-12-27
  - key: lin
    title: "Applying the Toyota production system to decrease the time required to transport patients undergoing surgery from the general ward to the operating room and reviewing the essence of lean thinking (abstract)"
    author: [Chin-Chung Lin, Jr-Wei Chueh, Hsiu-Mei Chen, Yi-Hui Chiu, Dachen Chu]
    year: 2022
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:36569138%20AND%20SRC:MED&format=json&resultType=core
    kind: field
    accessed: 2026-12-27
x-pb-kit: toyota-production-system
x-pb-reviewed: 2026-12-27
---
The Toyota Production System (TPS) is, in Toyota's words, a way of making things that aims to eliminate waste and shorten lead times, so that vehicles reach customers quickly, at low cost and with high quality.[^toyota] It rests on two pillars: jidoka, or "automation with a human touch", and Just-in-Time.[^toyota]

## At a glance

![A time axis with two lanes, a preceding process and the next process: the next one picks parts up from a small store, the preceding one replaces what was taken, and the line stops when something is abnormal](toyota-production-system.svg)

The figure is schematic. In the Just-in-Time pillar, the next process picks up the parts it needs, and the preceding process replenishes them before the next pick-up.[^toyota] In the jidoka pillar, work stops when an abnormality occurs, by the machine or by a worker pulling the stop cord.[^toyota]

**Our reading:** field evidence about use outside Toyota is thin here. This page cites one report, on a single hospital process.[^lin]

## Words used here

| Word | What it means here |
|---|---|
| Jidoka | A machine or a person stops the work when something is abnormal.[^toyota] **Our reading:** the automation it speaks of is about knowing when to stop, not only about running unattended. |
| Just-in-Time | Making a thing only once it is needed, and no more of it than that.[^toyota] |
| Abnormality | Something that is not as it should be, such as a machine fault, a quality problem or a work delay.[^toyota] |
| Andon | A problem display board that lights up to call people to an abnormality.[^toyota] |
| Kanban | A tool that says which parts, and how many, are used where and when.[^history] **Our reading:** the Kanban Method for knowledge work shares the name and is a separate method. |

## Where it comes from

Toyota traces the roots of the system to the automatic loom of Sakichi Toyoda, which had judgment built into the machine and gave rise to jidoka.[^toyota] Kiichiro Toyoda advocated Just-in-Time, and brought flow production into the body line of the Koromo Plant, completed in 1938.[^toyota] Toyota credits Eiji Toyoda with realizing the system and Taiichi Ohno with helping to establish the system and creating the basic framework of Just-in-Time.[^toyota]

**Our reading:** the system has no single founding date; the year 1938 above is that of the Koromo Plant. Toyota's history says TPS "was steadily established and took root" through the introduction of kanban, which all plants had adopted in 1963.[^history]

## What it solves

- **Defects passed on.** Stopping at an abnormality keeps defective products from flowing out and helps prevent the problem from recurring.[^toyota]
- **Watching machines.** A machine that stops by itself does not need a person watching it.[^toyota]
- **Piles of parts.** Each process makes "only what is needed, when it is needed, and in the amount needed".[^toyota]

## What it does not solve

- **Our reading:** it does not decide what to design. The two pillars govern how ordered things are made.
- **Improving by itself.** Toyota writes that machines, robots and IT cannot evolve further on their own, and that only people can do the improvement work.[^toyota]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Repeated work at a steady pace | fits | **Our reading:** flow and pull need something that repeats. |
| One-off design work | strains | **Our reading:** there is no pace of sales and little standard work. |
| Demand and content unknown | strains | **Our reading:** Just-in-Time needs to know what is needed. |

## Strengths and weaknesses

A report on transporting surgical patients used a Toyota-style eight-step problem-solving sheet and a value stream map built from 46 patients. Its abstract reports that total transport time, 53 minutes at the start, fell by 62.3 percent.[^lin] It is one project in one hospital, reported by the people who ran it.[^lin]

- **Our reading:** a problem becomes visible the moment it stops the work.
- **Our reading:** stopping is costly for a team that cannot then find and fix the cause.

## How it goes wrong

- **Our reading:** automating comes too early. Toyota says work must first be done well by hand and improved, and only then built into machines.[^toyota]
- **Our reading:** a team copies boards and cards and never stops work when something is wrong.
- **Our reading:** stock is cut before the processes can replenish reliably, and everyone waits.

## How to adopt it

1. Do the work smoothly and correctly by hand first, and remove waste, unevenness and unreasonable demands.[^toyota]
2. Make abnormalities detectable, and stop when one appears.[^toyota]
3. Show the stop to people who can respond, as the andon board does.[^toyota]
4. Keep a minimum stock between processes and replace only what was taken.[^toyota]
5. Make at the pace at which things are sold.[^toyota]

## How it relates

The term "lean production" was coined to describe Toyota's business system;[^interview] see [Lean](lean.md). [Kaizen](kaizen.md), daily incremental improvement, is done by all employees at Toyota.[^toyota] The hospital report used an eight-step A3 process, a form of [A3 problem solving](a3-problem-solving.md).[^lin]

## What changes with AI

**Our reading:** an AI agent that writes code is a machine in this sense. The jidoka question is whether it, or the pipeline around it, stops when something is abnormal instead of passing it on.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^toyota]: Toyota Motor Corporation (n.d.). [Toyota Production System](https://global.toyota/en/company/vision-and-philosophy/production-system/). Primary source, accessed 2026-12-27.

[^history]: Toyota Motor Corporation (n.d.). [75 Years of Toyota: Development and Deployment of the Toyota Production System](https://www.toyota-global.com/company/history_of_toyota/75years/text/entering_the_automotive_business/chapter1/section4/item4.html). Primary source, accessed 2026-12-27.

[^interview]: Dan Jones, Jim Womack (2016). [Writing Lean Thinking - the authors look back](https://www.planet-lean.com/articles/lean-thinking-womack-jones-interview). Primary source, accessed 2026-12-27.

[^lin]: Chin-Chung Lin, Jr-Wei Chueh, Hsiu-Mei Chen, Yi-Hui Chiu, Dachen Chu (2022). [Applying the Toyota production system to decrease the time required to transport patients undergoing surgery from the general ward to the operating room and reviewing the essence of lean thinking (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:36569138%20AND%20SRC:MED&format=json&resultType=core). Field study or report, accessed 2026-12-27.
