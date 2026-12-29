# RFC process

`rfc-process` · workflow · Building it right · also called Request for Comments

A change is written up as a request for comments, discussed openly and then accepted or declined.

* This page as Markdown: https://process-bible.koeda.me/processes/rfc-process.md
* Origin: Network Working Group (Steve Crocker wrote its documentation conventions), 1969
* Starter kit: [Start an RFC process](../kits/rfc-process.md)
* With AI (no-change-reported): The sources on this page describe the process and do not report a change that AI has made to it.

## Words used here

| Word | What it means here |
|---|---|
| Substantial | Rust's word for a change big enough to need a proposal. Where the line falls follows community norms and varies by area.[^rust] |
| Sub-team | In Rust, a group responsible for one area of the project, which takes charge of the proposals in it.[^rust] |
| Final comment period | In Rust, a last window for objections, ten days long, before a proposal is merged, closed or postponed.[^rust] |
| Approver | At Squarespace, a named person who must say "yes" before work starts.[^squarespace] |
| Rough consensus | **Our reading:** broad agreement with the main objections addressed, short of everyone saying yes. |

## What it solves

- **Big changes decided in private.** Rust asks for a consistent and controlled path for substantial changes, so that stakeholders can be confident about the direction.[^rust]
- **Weak designs found after building.** Squarespace writes an RFC for new systems and major changes, so others can notice flaws and risks first.[^squarespace]
- **Lost reasoning.** Squarespace says writing an RFC forces clarity and encourages authors to document their decisions.[^squarespace]
- **Openness.** RFC 2026 lists openness and fairness among the goals of the Internet process.[^rfc2026]

## What it does not solve

- **Deciding quickly.** RFC 2026 says that implementation, testing and comment take significant time and effort, against a need for timely standards.[^rfc2026]
- **Ensuring the work gets done.** In Rust, acceptance says nothing about priority or about who will implement it.[^rust]
- **Endless discussion.** The abstract of a 2026 study of Rust proposals describes postponed ones that absorbed community attention without converging on a decision.[^adejumo-2026]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Changes that touch several teams | fits | Squarespace found that two teams could solve overlapping problems unawares even with RFCs, and added a review group that can notice overlaps.[^squarespace] |
| A public project with many contributors | fits | Rust uses it for changes to the language and standard library that need design and consensus.[^rust] |
| One small team | strains | **Our reading:** talking works, and a waiting period only adds delay. |
| Small fixes | strains | Rust says bug fixes and documentation changes can go through ordinary pull requests.[^rust] |

## Strengths and weaknesses

- The abstract of a 2026 study analyzed 1,469 Rust proposals from 2014 to 2026. Accepted ones drew broader and more established participation than rejected ones and had a less negative tone. The abstract names no comparison with another way of deciding.[^adejumo-2026]
- Squarespace reported that its earlier process left authors unsure when review ended and reviewers unsure what to look for.[^squarespace]
- It then added named approvers, who say "yes" or "not yet", and a small review group that aims for rough consensus.[^squarespace]
- **Our reading:** absent people can comment. Silence, though, can look like agreement.

## How to adopt it

1. Write down which changes need a proposal and which do not.[^rust]
2. Make a template with sections for approvers, alternatives, dependencies and operational work.[^squarespace]
3. Say who approves, and state the status of the draft and the kind of review you want.[^squarespace]
4. Collect comments in writing, and summarize talks that happen elsewhere on the proposal.[^rust]
5. End each proposal with a clear outcome: accepted, declined or postponed.[^rust]

## How it goes wrong

- **A crowd as a court.** Squarespace found that presenting designs to the whole group felt intimidating, and engineers held RFCs back until they were very polished, by which time major changes were unwelcome.[^squarespace]
- **Veto by anyone.** In Squarespace's large review meeting it was unclear how much weight an objection carried, even from someone who was not an approver.[^squarespace]
- **Surprise at the end.** Rust notes that the sign-off before the final comment period is often when many sub-team members first review a proposal in full depth.[^rust]
- **Our reading:** the merged text drifts from what was built, and readers trust the old text. Rust warns that merged RFCs may not reflect the final result.[^rust]

## Problems it addresses

* `design-flaws-found-in-code`: In Rust, substantial changes are proposed and discussed as written documents before they are built. (a study or report)[^rust]
* `authority-unclear`: Squarespace's template names approvers, so it is clear who decides. (a study or report)[^squarespace]

## Problems it is named as not solving

* `review-queues`: The abstract of a 2026 study of Rust says postponed proposals drew as much discussion as accepted ones without converging on a decision; it reports nothing about review queues. (a study or report)[^adejumo-2026]

## The rows the chooser weighs

* Fits `team-count=many`: Squarespace found that RFCs alone did not stop teams solving overlapping problems unawares, and added a review group that can notice overlaps. (a study or report)[^squarespace]
* Strains `team-count=one`: **Our reading:** A small team can talk it through, so the written round and waiting period add little.
* Fits `cost-of-late-change=high`: **Our reading:** A change that is hard to undo repays the time spent collecting objections first.

## Relations

* this confused-with [Design docs](design-docs.md): Some organizations, Squarespace among them, use both names for the same written design.
* [InnerSource](innersource.md) used-with this: The InnerSource Patterns book lists a pattern for making cross-team decisions with RFCs.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^rfc2026]: Scott Bradner (1996). [RFC 2026: The Internet Standards Process, Revision 3](https://www.rfc-editor.org/rfc/rfc2026.txt). Primary source, accessed 2026-12-27.

[^rust]: The Rust project (n.d.). [Rust RFCs (README)](https://github.com/rust-lang/rfcs). Primary source, accessed 2026-12-27.

[^squarespace]: Tanya Reilly (2019). [The Power of "Yes, if": Iterating on our RFC Process](https://engineering.squarespace.com/blog/2019/the-power-of-yes-if). Field study or report, accessed 2026-12-27.

[^adejumo-2026]: Elijah Kayode Adejumo, Matteo Vaccargiu, Brittany Johnson (2026). [Engagement, Affect, and Governance Debt in Rust Request for Comments (abstract)](https://arxiv.org/abs/2612.34876). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
