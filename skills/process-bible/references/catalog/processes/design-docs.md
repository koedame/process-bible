# Design docs

`design-docs` · practice · Building it right · also called design document

An informal document written before coding that lays out how to build something and which trade-offs were made.

* This page as Markdown: https://process-bible.koeda.me/processes/design-docs.md
* Origin: No single originator (Google is one account), 2020
* Starter kit: [Start writing design docs](../kits/design-docs.md)
* With AI (no-change-reported): The sources on this page predate today's coding agents and do not report a change that AI has made to the practice.

## Words used here

| Word | What it means here |
|---|---|
| Trade-off | What a design gives up to gain something else. Ubl asks the document to stress these.[^ubl] |
| Non-goals | Things that could reasonably be goals but that the authors explicitly choose not to pursue.[^ubl] |
| Alternatives | The other designs that were considered, set out so readers can see why this one was chosen.[^ubl] |
| Amendment | **Our reading:** a later, separate document that records a change to an approved design. |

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

## How to adopt it

1. Decide when a document is worth it: when the solution is unclear or contested.[^ubl]
2. Cover context and scope, goals and non-goals, the design, and the alternatives considered.[^ubl]
3. Share it with the people who know the problem, then more widely, and answer comments.[^ubl]
4. Update it while you build, and link any later amendments from the original.[^ubl]
5. Review it before launch to see whether its goals still hold.[^swe]

## How it goes wrong

- **An implementation manual.** It tells how to build without discussing alternatives.[^ubl]
- **Copied interface definitions.** Full schemas are long and soon out of date, so keep to what matters for the trade-offs.[^ubl]
- **Too long to read.** Ubl puts the sweet spot for a larger project at around ten to twenty pages.[^ubl]
- **Never updated.** If the system has not shipped, update the document when the design changes.[^ubl]

## Problems it addresses

* `design-flaws-found-in-code`: Design issues are identified while changes are still cheap. (a study or report)[^ubl]
* `decisions-forgotten`: Together the documents give an organization a memory of its design decisions. (a study or report)[^ubl]

## Problems it is named as not solving

* `docs-out-of-date`: Ubl says the documents tend to drift from reality over time, like all documentation. (a study or report)[^ubl]

## The rows the chooser weighs

* Fits `requirements=unknown`: **Our reading:** Ubl suggests a document when the right design is unsure, and unclear requirements are one cause of that.[^ubl]
* Strains `work-type=maintenance-operations`: **Our reading:** Routine work often has an obvious solution, which leaves no trade-offs to write about.[^ubl]

## Relations

* this used-with [Code review (modern code review)](code-review.md): The Software Engineering at Google book says that discussing a design works in some ways like reviewing code that has not been written yet.
* [Architecture Decision Records](architecture-decision-records.md) used-with this: A design document argues a whole design, and a record keeps one decision from it findable.
* [RFC process](rfc-process.md) confused-with this: Some organizations, Squarespace among them, use both names for the same written design.
* [Threat modeling](threat-modeling.md) used-with this: A design document has a place for security concerns, where the findings of a threat model can be recorded.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^ubl]: Malte Ubl (2020). [Design Docs at Google](https://www.industrialempathy.com/posts/design-docs-at-google/). Field study or report, accessed 2026-12-27.

[^swe]: Tom Manshreck (n.d.). [Software Engineering at Google, chapter 10: Documentation](https://abseil.io/resources/swe-book/html/ch10.html). Primary source, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
