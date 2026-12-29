---
type: Process
title: Readme Driven Development
description: Writing a project's README before any code or tests, to think the software through from its user's side.
x-pb-id: readme-driven-development
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-aliases: [RDD]
x-pb-origin:
  by: [Tom Preston-Werner]
  year: 2010
  source: preston-werner
x-pb-relations:
  - to: spec-driven-development
    type: alternative-to
    note: Both put a written document before the code; a README introduces the software to its users, while a specification steers an agent.
x-pb-solves:
  - problem: requirements-misread
    how: Writing the introduction first makes the author say what the software is before building it, while changes cost only words.
    evidence: origin
    source: preston-werner
  - problem: docs-out-of-date
    how: The document exists from the start and does not have to be written afterwards.
    evidence: reading
    source: preston-werner
x-pb-does-not-solve:
  - problem: building-unwanted-things
    how: The method describes what the author intends to build and does not itself check whether users want it.
    evidence: reading
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: There is no interface yet, so the README can set it before any code commits to one.
    evidence: origin
    source: preston-werner
  - when: { team-count: several }
    effect: fits
    why: The post says that in a team of developers, others can start work that will connect to the code once the README shows the interface.
    evidence: origin
    source: preston-werner
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Fixes rarely change what a README says, so writing it first decides little.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: One developer's 2025 post describes writing the documentation first and then handing it to a coding agent.
  source: massey-2025
x-pb-sources:
  - key: preston-werner
    title: Readme Driven Development
    author: Tom Preston-Werner
    year: 2010
    url: https://tom.preston-werner.com/2010/08/23/readme-driven-development
    kind: primary
    accessed: 2026-12-27
  - key: massey-2025
    title: Augmented Intelligence (AI) Coding using Markdown Driven-Development
    author: Simon Massey
    year: 2025
    url: https://dev.to/simbo1905/augmented-intelligence-ai-coding-using-markdown-driven-development-pg5
    kind: field
    accessed: 2026-12-27
x-pb-kit: readme-driven-development
x-pb-reviewed: 2026-12-27
---
Readme Driven Development means writing the README for a project before writing any code or tests.[^preston-werner] The README is the introduction a user reads first, so writing it forces the author to say what the software is for and how it is used.

## At a glance

![A README is rewritten several times with no code, then code and tests follow it, and teammates start on the parts that will connect to it](readme-driven-development.svg)

The figure is schematic. **Our reading:** records of use are thin. The sources here are the proposer's post and one developer's account of coding with an agent, and neither is a study.

## Words used here

| Word | What it means here |
|---|---|
| Public API | **Our reading:** the functions, commands or endpoints that other people's code is meant to call. |
| Interface | **Our reading:** here, how other code connects to the software. It does not mean the screens. |
| Documentation driven development | A wider practice of writing documentation before building. Preston-Werner says Readme Driven Development can be seen as a limited version of it.[^preston-werner] |
| Property test | **Our reading:** a test that checks a rule over many generated inputs instead of one chosen example. |

## Where it comes from

Tom Preston-Werner wrote the post in August 2010. He argued that a perfect implementation of the wrong specification is worthless, and that a library without documentation is nearly so. He placed the README between long technical specifications and no specification at all, and said it could be considered a limited version of documentation driven development.[^preston-werner]

## What it solves

- **Thinking while coding.** You can change your mind about the organization or the public API without changing code.[^preston-werner]
- **Documentation left for later.** He says writing it at the start is much easier than doing it afterwards.[^preston-werner]
- **Waiting on each other.** With an interface written down, others can start on projects that will connect to it.[^preston-werner]
- **Talk that goes in circles.** A written proposal gives people something concrete to argue about.[^preston-werner]

## What it does not solve

- **Our reading:** **Checking that users want it.** A README states the author's intent. Only users can confirm it, so show it to them.
- **Detailed specification.** A single file is meant to limit the design documentation, and the post presents that limit as a safeguard against over-precise specification.[^preston-werner]
- **Our reading:** **Proof of quality.** A clear README can sit on poor code; tests and review are still needed.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new library or tool | fits | Writing first lets you change your mind about the public API without changing code.[^preston-werner] |
| Several people building parts that meet | fits | An early written interface lets them work in parallel.[^preston-werner] |
| Routine fixes | strains | **Our reading:** the README rarely changes, so it decides nothing. |
| Large systems with many concerns | strains | **Our reading:** one introductory file cannot hold the design; write a design document too. |

## Strengths and weaknesses

- The post's author says the single-file form punishes long or over-precise specification and rewards small, modular libraries.[^preston-werner] This is the proposer's opinion, without measurement.
- **Our reading:** the cost is near zero and it leaves a useful file behind either way.
- **Our reading:** the evidence is missing. Neither source here compares it with other ways of starting.
- **Our reading:** a weakness is its reach. It shapes what a user sees from outside, so internal design, data and operations get little from it.

## How it goes wrong

- **Our reading:** the README is written once and never revised while the code moves on. The sign is that the usage examples no longer run.
- **Our reading:** it grows into a full specification, which the single-file limit was meant to prevent.[^preston-werner]
- **Our reading:** it sells the software in slogans and never shows how to call it. A reader cannot try it from the text alone.

## How to adopt it

1. Before you write code, write the README as an introduction to your software.[^preston-werner] **Our reading:** include installation and a usage example.
2. Show it to someone who would use it, and revise until the usage reads well. **Our reading:** do this before the first commit of code.
3. Let others start on work that connects to the interface.[^preston-werner]
4. **Our reading:** change the README first when the design changes, then make the code match.

## How it relates

[Spec-driven development](spec-driven-development.md) also writes before building. **Our reading:** a README is for the people who will use the software, while a specification is for the builder, often an agent. [Working backwards](working-backwards.md) writes a launch announcement first, which looks similar.

## What changes with AI

- Simon Massey wrote in 2025 that he had used Readme Driven Development with language models. His method designs the documentation with one model, saves it, and hands it to a coding agent.[^massey-2025]
- He reports that in one project a property test found bugs that 509 unit tests had not. When things get complicated, he asks a model from another family to review every change.[^massey-2025]
- **Our reading:** this is one person's account. It does not show that this way works better than another.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^preston-werner]: Tom Preston-Werner (2010). [Readme Driven Development](https://tom.preston-werner.com/2010/08/23/readme-driven-development). Primary source, accessed 2026-12-27.

[^massey-2025]: Simon Massey (2025). [Augmented Intelligence (AI) Coding using Markdown Driven-Development](https://dev.to/simbo1905/augmented-intelligence-ai-coding-using-markdown-driven-development-pg5). Field study or report, accessed 2026-12-27.
