---
type: Process
title: Architecture Decision Records
description: One short document per architecturally significant decision, recording its context, the decision and its consequences.
x-pb-id: architecture-decision-records
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-aliases: [ADR, decision log]
x-pb-origin:
  by: [Michael Nygard]
  year: 2011
  source: nygard
x-pb-relations:
  - to: design-docs
    type: used-with
    note: A design document argues a whole design, and a record keeps one decision from it findable.
x-pb-solves:
  - problem: decisions-forgotten
    how: Each record keeps the forces, the decision and its consequences where later members of the team can read them.
    evidence: origin
    source: nygard
x-pb-does-not-solve:
  - problem: code-health-declines
    how: A record does not check new code against the decision, and the abstract of a 2026 study says many violations go unnoticed.
    evidence: field
    source: su-2026
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: Nygard wrote the format for agile projects, where not all decisions are made at once.
    evidence: origin
    source: nygard
  - when: { work-type: ongoing-product }
    effect: fits
    why: A newcomer to a project needs the reason for a past decision in order to keep or change it with care.
    evidence: origin
    source: nygard
x-pb-ai-era:
  status: re-evaluated
  summary: The abstract of a 2026 study reports that language models looking for code that violates recorded decisions were more accurate for decisions visible in code.
  source: su-2026
x-pb-sources:
  - key: nygard
    title: Documenting Architecture Decisions
    author: Michael Nygard
    year: 2011
    url: https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions
    kind: primary
    accessed: 2026-12-27
  - key: adr-org
    title: Architectural Decision Records (adr.github.io)
    author: ADR GitHub organization
    year: n.d.
    url: https://adr.github.io/
    kind: commentary
    accessed: 2026-12-27
  - key: nogueira-2026
    title: "One Size Fits All? An Empirical Comparison of ADR Templates regarding Comprehension, Usability, and Ease of Adoption (abstract)"
    author: [Fernando Nogueira, Nabson Silva, Tayana Conte]
    year: 2026
    url: https://arxiv.org/abs/2604.27333
    kind: field
    accessed: 2026-12-27
  - key: su-2026
    title: "Evaluating Large Language Models for Detecting Architectural Decision Violations (abstract)"
    author: [Ruoyu Su, Alexander Bakhtin, Noman Ahmad, Matteo Esposito, Valentina Lenarduzzi, Davide Taibi]
    year: 2026
    url: https://arxiv.org/abs/2602.07609
    kind: field
    accessed: 2026-12-27
x-pb-kit: architecture-decision-records
x-pb-reviewed: 2026-12-27
---
An architecture decision record (ADR) is a short text file that states one significant decision, the forces behind it and what follows from it.[^nygard] The collection of a project's records is its decision log.[^adr-org] It is small on purpose, so that someone will read it and keep it current.[^nygard]

## At a glance

![Three decision records along a time line. The third supersedes the first, which stays in place and is marked superseded, so a newcomer reads all three. Below, a single page edited in place loses the old choice and its reason](architecture-decision-records.svg)

The figure is schematic. Each record has a context, a decision, a status and consequences. A reversed decision stays in the log, marked superseded, because it is still useful to know that it was the decision.[^nygard] The lower line shows what a newcomer meets when one page is edited in place.

## Words used here

| Word | What it means here |
|---|---|
| Significant decision | Also called architecturally significant: a decision that affects structure, non-functional qualities, dependencies, interfaces or construction techniques. These are the decisions that Nygard's records are for.[^nygard] |
| Forces | The pressures at play when the decision is made, which the context part of a record describes.[^nygard] |
| Status | Where the record stands, for example proposed or accepted. A later record can leave an older one deprecated or superseded.[^nygard] |
| Superseded | Replaced by a later decision. The old record stays in the log.[^nygard] **Our reading:** a reader used to controlled documents may expect the old version to be withdrawn. |

## Where it comes from

Michael Nygard described the format in a 2011 blog post written as a record itself.[^nygard] The community site on the practice says that post popularized the concept, and it also points to ADR templates.[^adr-org] Recording architecture decisions is older than the post; the site points to a history reaching back to the late 1990s.[^adr-org] **Our reading:** treat 2011 as the year the lightweight form spread, not as the first record.

## What it solves

- **Reasons that vanish.** Without them, a newcomer can only accept a past decision blindly or change it blindly.[^nygard]
- **Fear of change.** Nygard warns that a team with many unexplained decisions becomes afraid to change anything.[^nygard]
- **Documents nobody updates.** He argues that large documents are never kept up to date, while small ones have a chance.[^nygard]

## What it does not solve

- **Making code obey the decision.** The abstract of a 2026 study says many violations of decisions are missed, as projects have neither systematic documentation nor automated detection.[^su-2026]
- **Our reading:** **Choosing well.** A clearly written record can still hold a poor decision, so have others challenge it while its status is proposed.
- **Our reading:** **Seeing the whole design.** A pile of single decisions does not explain how the system fits together. Keep a short overview as well.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Decisions made over time | fits | The format is for projects where not all decisions are made at the start.[^nygard] |
| A team whose members change | fits | A newcomer can read why a past decision was made before keeping or changing it.[^nygard] |
| Readers outside the repository | strains | Nygard names this objection. He answers that his projects mostly live in private GitHub repositories, so the team can exchange links to the rendered files.[^nygard] |
| A throwaway prototype | strains | **Our reading:** nobody will return to ask why, so the record earns little. |

## Strengths and weaknesses

- Nygard reported that six to ten developers who rotated through projects using records all said they appreciated the context. He had been using the format for only a few months.[^nygard]
- The abstract of a 2026 comparison says two authors screened five templates and kept Nygard's and MADR. In a controlled experiment with undergraduate students, Nygard's template then scored higher overall.[^nogueira-2026]
- **Our reading:** it is cheap. Writing one page at the moment of the decision costs little compared with reconstructing the reason a year later.
- **Our reading:** records are easy to miss. A folder of numbered files helps only if readers know it exists and can search it.

## How it goes wrong

- **Sentence fragments.** Nygard asks for full sentences in paragraphs, written as a conversation with a future developer.[^nygard]
- **Only the good consequences.** He asks for all of them, positive, negative and neutral.[^nygard]
- **Editing history away.** When a later record changes a decision, the old one may be marked deprecated or superseded.[^nygard]
- **Our reading:** records written months later to satisfy an audit. The sign is that every record reads as if there was no alternative.

## How to adopt it

1. Create a folder for records in the project repository, and number the files in order without reusing numbers.[^nygard]
2. Write a record when a decision affects structure, non-functional qualities, dependencies, interfaces or construction techniques.[^nygard]
3. Write the title, context, decision, status and consequences, in one or two pages.[^nygard]
4. Mark a decision as proposed until the stakeholders agree, then accepted.[^nygard]
5. **Our reading:** when you next ask why something is so, check whether a record answers it. If not, write one then.

## How it relates

A [design document](design-docs.md) lays out a whole design and its alternatives before building. A record captures one decision and stays small. **Our reading:** write the design document to reach agreement, then keep its lasting decisions as records.

## What changes with AI

- A 2026 study analyzed 980 records from 109 GitHub repositories with several language models. Its abstract reports strong accuracy for explicit decisions that can be inferred from code, and weaker accuracy for implicit or deployment-oriented ones.[^su-2026]
- **Our reading:** an agent reading a repository can use records as standing instructions. A record that is out of date misleads it too, so supersede promptly.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^nygard]: Michael Nygard (2011). [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions). Primary source, accessed 2026-12-27.

[^adr-org]: ADR GitHub organization (n.d.). [Architectural Decision Records (adr.github.io)](https://adr.github.io/). Commentary, accessed 2026-12-27.

[^nogueira-2026]: Fernando Nogueira, Nabson Silva, Tayana Conte (2026). [One Size Fits All? An Empirical Comparison of ADR Templates regarding Comprehension, Usability, and Ease of Adoption (abstract)](https://arxiv.org/abs/2604.27333). Field study or report, accessed 2026-12-27.

[^su-2026]: Ruoyu Su, Alexander Bakhtin, Noman Ahmad, Matteo Esposito, Valentina Lenarduzzi, Davide Taibi (2026). [Evaluating Large Language Models for Detecting Architectural Decision Violations (abstract)](https://arxiv.org/abs/2602.07609). Field study or report, accessed 2026-12-27.
