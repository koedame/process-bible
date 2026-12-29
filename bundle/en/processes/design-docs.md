---
type: Process
title: Design docs
description: An informal document written before coding that lays out how to build something and which trade-offs were made.
x-pb-id: design-docs
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-aliases: [design document]
x-pb-origin:
  by: [No single originator (Google is one account)]
  year: 2020
  source: ubl
x-pb-relations:
  - to: code-review
    type: used-with
    note: The Software Engineering at Google book says that discussing a design works in some ways like reviewing code that has not been written yet.
x-pb-solves:
  - problem: design-flaws-found-in-code
    how: Design issues are identified while changes are still cheap.
    evidence: field
    source: ubl
  - problem: decisions-forgotten
    how: Together the documents give an organization a memory of its design decisions.
    evidence: field
    source: ubl
x-pb-does-not-solve:
  - problem: docs-out-of-date
    how: Ubl says the documents tend to drift from reality over time, like all documentation.
    evidence: field
    source: ubl
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: Ubl suggests a document when the right design is unsure, and unclear requirements are one cause of that.
    evidence: reading
    source: ubl
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Routine work often has an obvious solution, which leaves no trade-offs to write about.
    evidence: reading
    source: ubl
x-pb-ai-era:
  status: no-change-reported
  summary: The sources on this page predate today's coding agents and do not report a change that AI has made to the practice.
x-pb-sources:
  - key: ubl
    title: Design Docs at Google
    author: Malte Ubl
    year: 2020
    url: https://www.industrialempathy.com/posts/design-docs-at-google/
    kind: field
    accessed: 2026-12-27
  - key: swe
    title: "Software Engineering at Google, chapter 10: Documentation"
    author: [Tom Manshreck]
    year: n.d.
    url: https://abseil.io/resources/swe-book/html/ch10.html
    kind: primary
    accessed: 2026-12-27
  - key: squarespace
    title: "The Power of \"Yes, if\": Iterating on our RFC Process"
    author: Tanya Reilly
    year: 2019
    url: https://engineering.squarespace.com/blog/2019/the-power-of-yes-if
    kind: field
    accessed: 2026-12-27
x-pb-kit: design-docs
x-pb-reviewed: 2026-12-27
---
A design doc is an informal document that the authors of a system write before they start coding. It sets out at a high level how the system will be built and which main design choices were made, stressing what was traded off.[^ubl] There is no fixed form, and the advice is to write it however suits the project.[^ubl]

## At a glance

![A design document moves through drafting, review, implementation and maintenance along a time line. An arrow from implementation forward to maintenance shows the document being amended when the system turns out differently](design-docs.svg)

The figure is schematic. It follows the four stages Ubl gives: creation with rapid iteration, review, implementation with iteration, and maintenance with learning.[^ubl]

## Words used here

| Word | What it means here |
|---|---|
| Trade-off | What a design gives up to gain something else. Ubl asks the document to stress these.[^ubl] |
| Non-goals | Things that could reasonably be goals but that the authors explicitly choose not to pursue.[^ubl] |
| Alternatives | The other designs that were considered, set out so readers can see why this one was chosen.[^ubl] |
| Amendment | **Our reading:** a later, separate document that records a change to an approved design. |

## Where it comes from

The sources here do not name an inventor. A 2019 Squarespace post calls such documents a common industry practice.[^squarespace] The account this page uses is Malte Ubl's 2020 article on how Google does it.[^ubl] The page takes 2020 as the year of that account, not of the practice. A book by Google engineers says most teams there require an approved design document before major work starts.[^swe]

## What it solves

- **Problems found late.** Design issues surface when changing them is still cheap.[^ubl]
- **No shared view.** The document helps reach consensus on a design and brings senior engineers' knowledge to it.[^ubl]
- **Forgotten concerns.** It is a place to make sure security, privacy and observability are considered.[^ubl] Google's templates ask for security, internationalization, storage and privacy, among other things.[^swe]
- **A missing record.** A good design document, once approved, serves as a historical record and as a measure of whether the project met its goals.[^swe]

## What it does not solve

- **Staying true.** The document tends to fall out of step with the system, and changes often end up in separate amendments.[^ubl]
- **Our reading:** **Deciding for you.** A document shows options; someone still has to choose, so name who approves.
- **Replacing a prototype.** Ubl notes that prototyping can be part of writing the document, and that "I tried it out and it works" is one of the best arguments for a design.[^ubl]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| The design is ambiguous or contested | fits | Ambiguity is central to deciding whether agreement and senior review are worth the cost of writing.[^ubl] |
| The answer is obvious | strains | A document that only says how to do it has no trade-offs, so it may be better to write the program.[^ubl] |
| Rapid prototyping | strains | Ubl says the overhead of writing and review may not suit prototyping and quick iteration.[^ubl] |
| A small change in an agile project | fits | Ubl describes a mini design doc of one to three pages for incremental work.[^ubl] |

## Strengths and weaknesses

- The main value of review is the opportunity to bring the organization's combined experience into the design early.[^ubl]
- Ubl calls writing design docs overhead, since creating and reviewing them takes time.[^ubl]
- A long wait for a formal review meeting can slow development, and engineers can seek the most important feedback directly instead.[^ubl]
- **Our reading:** reading the trade-offs teaches newcomers how the team thinks. The risk is that a polished document can look more settled than it is.

## How it goes wrong

- **An implementation manual.** It tells how to build without discussing alternatives.[^ubl]
- **Copied interface definitions.** Full schemas are long and soon out of date, so keep to what matters for the trade-offs.[^ubl]
- **Too long to read.** Ubl puts the sweet spot for a larger project at around ten to twenty pages.[^ubl]
- **Never updated.** If the system has not shipped, update the document when the design changes.[^ubl]

## How to adopt it

1. Decide when a document is worth it: when the solution is unclear or contested.[^ubl]
2. Cover context and scope, goals and non-goals, the design, and the alternatives considered.[^ubl]
3. Share it with the people who know the problem, then more widely, and answer comments.[^ubl]
4. Update it while you build, and link any later amendments from the original.[^ubl]
5. Review it before launch to see whether its goals still hold.[^swe]

## How it relates

An [RFC process](rfc-process.md) can use the same text: at Squarespace an RFC is also called a design document.[^squarespace] In some respects, "design discussions act as a form of [code review](code-review.md) before any code is written".[^swe] An [architecture decision record](architecture-decision-records.md) keeps one decision from it.

## What changes with AI

- **Our reading:** when an agent writes the code, the design document is the place to state goals, non-goals and rejected options that the agent cannot guess.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^ubl]: Malte Ubl (2020). [Design Docs at Google](https://www.industrialempathy.com/posts/design-docs-at-google/). Field study or report, accessed 2026-12-27.

[^swe]: Tom Manshreck (n.d.). [Software Engineering at Google, chapter 10: Documentation](https://abseil.io/resources/swe-book/html/ch10.html). Primary source, accessed 2026-12-27.

[^squarespace]: Tanya Reilly (2019). [The Power of "Yes, if": Iterating on our RFC Process](https://engineering.squarespace.com/blog/2019/the-power-of-yes-if). Field study or report, accessed 2026-12-27.
