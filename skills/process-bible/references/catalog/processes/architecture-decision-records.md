# Architecture Decision Records

`architecture-decision-records` · practice · Building it right · also called ADR, decision log

One short document per architecturally significant decision, recording its context, the decision and its consequences.

* This page as Markdown: https://process-bible.koeda.me/processes/architecture-decision-records.md
* Origin: Michael Nygard, 2011
* Starter kit: [Start Architecture Decision Records](../kits/architecture-decision-records.md)
* With AI (re-evaluated): The abstract of a 2026 study reports that language models looking for code that violates recorded decisions were more accurate for decisions visible in code.[^su-2026]

## Words used here

| Word | What it means here |
|---|---|
| Significant decision | Also called architecturally significant: a decision that affects structure, non-functional qualities, dependencies, interfaces or construction techniques. These are the decisions that Nygard's records are for.[^nygard] |
| Forces | The pressures at play when the decision is made, which the context part of a record describes.[^nygard] |
| Status | Where the record stands, for example proposed or accepted. A later record can leave an older one deprecated or superseded.[^nygard] |
| Superseded | Replaced by a later decision. The old record stays in the log.[^nygard] **Our reading:** a reader used to controlled documents may expect the old version to be withdrawn. |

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

## How to adopt it

1. Create a folder for records in the project repository, and number the files in order without reusing numbers.[^nygard]
2. Write a record when a decision affects structure, non-functional qualities, dependencies, interfaces or construction techniques.[^nygard]
3. Write the title, context, decision, status and consequences, in one or two pages.[^nygard]
4. Mark a decision as proposed until the stakeholders agree, then accepted.[^nygard]
5. **Our reading:** when you next ask why something is so, check whether a record answers it. If not, write one then.

## How it goes wrong

- **Sentence fragments.** Nygard asks for full sentences in paragraphs, written as a conversation with a future developer.[^nygard]
- **Only the good consequences.** He asks for all of them, positive, negative and neutral.[^nygard]
- **Editing history away.** When a later record changes a decision, the old one may be marked deprecated or superseded.[^nygard]
- **Our reading:** records written months later to satisfy an audit. The sign is that every record reads as if there was no alternative.

## Problems it addresses

* `decisions-forgotten`: Each record keeps the forces, the decision and its consequences where later members of the team can read them. (the proposer's own material)[^nygard]

## Problems it is named as not solving

* `code-health-declines`: A record does not check new code against the decision, and the abstract of a 2026 study says many violations go unnoticed. (a study or report)[^su-2026]

## The rows the chooser weighs

* Fits `requirements=evolving`: Nygard wrote the format for agile projects, where not all decisions are made at once. (the proposer's own material)[^nygard]
* Fits `work-type=ongoing-product`: A newcomer to a project needs the reason for a past decision in order to keep or change it with care. (the proposer's own material)[^nygard]

## Relations

* this used-with [Design docs](design-docs.md): A design document argues a whole design, and a record keeps one decision from it findable.
* [Working Backwards (PR/FAQ)](working-backwards.md) used-with this: A product leader's account leaves architecture choices out of the PR/FAQ and puts them in engineering or architecture design records (ADR).

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^nygard]: Michael Nygard (2011). [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions). Primary source, accessed 2026-12-27.

[^nogueira-2026]: Fernando Nogueira, Nabson Silva, Tayana Conte (2026). [One Size Fits All? An Empirical Comparison of ADR Templates regarding Comprehension, Usability, and Ease of Adoption (abstract)](https://arxiv.org/abs/2604.27333). Field study or report, accessed 2026-12-27.

[^su-2026]: Ruoyu Su, Alexander Bakhtin, Noman Ahmad, Matteo Esposito, Valentina Lenarduzzi, Davide Taibi (2026). [Evaluating Large Language Models for Detecting Architectural Decision Violations (abstract)](https://arxiv.org/abs/2602.07609). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
