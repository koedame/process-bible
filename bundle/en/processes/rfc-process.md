---
type: Process
title: RFC process
description: A change is written up as a request for comments, discussed openly and then accepted or declined.
x-pb-id: rfc-process
x-pb-kind: workflow
x-pb-layer: building-quality
x-pb-aliases: [Request for Comments]
x-pb-origin:
  by: [Network Working Group (Steve Crocker wrote its documentation conventions)]
  year: 1969
  source: rfc3
x-pb-relations:
  - to: design-docs
    type: confused-with
    note: Some organizations, Squarespace among them, use both names for the same written design.
x-pb-solves:
  - problem: design-flaws-found-in-code
    how: In Rust, substantial changes are proposed and discussed as written documents before they are built.
    evidence: field
    source: rust
  - problem: authority-unclear
    how: Squarespace's template names approvers, so it is clear who decides.
    evidence: field
    source: squarespace
x-pb-does-not-solve:
  - problem: review-queues
    how: The abstract of a 2026 study of Rust says postponed proposals drew as much discussion as accepted ones without converging on a decision; it reports nothing about review queues.
    evidence: field
    source: adejumo-2026
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: Squarespace found that RFCs alone did not stop teams solving overlapping problems unawares, and added a review group that can notice overlaps.
    evidence: field
    source: squarespace
  - when: { team-count: one }
    effect: strains
    why: A small team can talk it through, so the written round and waiting period add little.
    evidence: reading
  - when: { cost-of-late-change: high }
    effect: fits
    why: A change that is hard to undo repays the time spent collecting objections first.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources on this page describe the process and do not report a change that AI has made to it.
x-pb-sources:
  - key: rfc3
    title: "RFC 3: Documentation conventions"
    author: Steve Crocker
    year: 1969
    url: https://www.rfc-editor.org/rfc/rfc3.txt
    kind: primary
    accessed: 2026-12-27
  - key: rfc2026
    title: "RFC 2026: The Internet Standards Process, Revision 3"
    author: Scott Bradner
    year: 1996
    url: https://www.rfc-editor.org/rfc/rfc2026.txt
    kind: primary
    accessed: 2026-12-27
  - key: rust
    title: Rust RFCs (README)
    author: The Rust project
    year: n.d.
    url: https://github.com/rust-lang/rfcs
    kind: primary
    accessed: 2026-12-27
  - key: squarespace
    title: "The Power of \"Yes, if\": Iterating on our RFC Process"
    author: Tanya Reilly
    year: 2019
    url: https://engineering.squarespace.com/blog/2019/the-power-of-yes-if
    kind: field
    accessed: 2026-12-27
  - key: adejumo-2026
    title: "Engagement, Affect, and Governance Debt in Rust Request for Comments (abstract)"
    author: [Elijah Kayode Adejumo, Matteo Vaccargiu, Brittany Johnson]
    year: 2026
    url: https://arxiv.org/abs/2612.34876
    kind: field
    accessed: 2026-12-27
x-pb-kit: rfc-process
x-pb-reviewed: 2026-12-27
---
In an RFC process, someone writes a proposal as a request for comments, others respond, and a decision follows. The name comes from the note series of the early internet.[^rfc3] Projects and companies use it in different ways, with their own stages and rules.

## At a glance

![A proposal moves along a time line from early talk to pull request, discussion and a final comment period, then passes a gate to one of three outcomes: accepted, closed or postponed](rfc-process.svg)

The figure shows the Rust version. A sub-team member proposes a final comment period with an outcome. Once the sub-team signs off it runs for ten days, and it can be cancelled if new arguments appear. The proposal is then merged, closed or postponed. A merged proposal is not a promise that it will be built, or when.[^rust]

## Words used here

| Word | What it means here |
|---|---|
| Substantial | Rust's word for a change big enough to need a proposal. Where the line falls follows community norms and varies by area.[^rust] |
| Sub-team | In Rust, a group responsible for one area of the project, which takes charge of the proposals in it.[^rust] |
| Final comment period | In Rust, a last window for objections, ten days long, before a proposal is merged, closed or postponed.[^rust] |
| Approver | At Squarespace, a named person who must say "yes" before work starts.[^squarespace] |
| Rough consensus | **Our reading:** broad agreement with the main objections addressed, short of everyone saying yes. |

## Where it comes from

Steve Crocker wrote RFC 3 in April 1969 to set out how the Network Working Group would share notes. Any thought or suggestion about the network could be a note, and timely writing was preferred to polished writing. The document explains that written statements tend to be seen as authoritative, and the group wanted to exchange less than authoritative ideas.[^rfc3]

The series grew into the publication channel for Internet standards. RFC 2026, from 1996, sets out a standards process in which a specification goes through several rounds of community review and revision before the appropriate body adopts it and publishes it. It also says that not every RFC is a standard.[^rfc2026]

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

## How it goes wrong

- **A crowd as a court.** Squarespace found that presenting designs to the whole group felt intimidating, and engineers held RFCs back until they were very polished, by which time major changes were unwelcome.[^squarespace]
- **Veto by anyone.** In Squarespace's large review meeting it was unclear how much weight an objection carried, even from someone who was not an approver.[^squarespace]
- **Surprise at the end.** Rust notes that the sign-off before the final comment period is often when many sub-team members first review a proposal in full depth.[^rust]
- **Our reading:** the merged text drifts from what was built, and readers trust the old text. Rust warns that merged RFCs may not reflect the final result.[^rust]

## How to adopt it

1. Write down which changes need a proposal and which do not.[^rust]
2. Make a template with sections for approvers, alternatives, dependencies and operational work.[^squarespace]
3. Say who approves, and state the status of the draft and the kind of review you want.[^squarespace]
4. Collect comments in writing, and summarize talks that happen elsewhere on the proposal.[^rust]
5. End each proposal with a clear outcome: accepted, declined or postponed.[^rust]

## How it relates

At Squarespace an RFC and a [design document](design-docs.md) are the same thing.[^squarespace] **Our reading:** the RFC name stresses the request for comment and the decision; the design document name stresses the design.

## What changes with AI

- **Our reading:** a model can draft a proposal that reads well before its author has thought it through. Reviewers should ask the author what was rejected and why.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^rfc3]: Steve Crocker (1969). [RFC 3: Documentation conventions](https://www.rfc-editor.org/rfc/rfc3.txt). Primary source, accessed 2026-12-27.

[^rfc2026]: Scott Bradner (1996). [RFC 2026: The Internet Standards Process, Revision 3](https://www.rfc-editor.org/rfc/rfc2026.txt). Primary source, accessed 2026-12-27.

[^rust]: The Rust project (n.d.). [Rust RFCs (README)](https://github.com/rust-lang/rfcs). Primary source, accessed 2026-12-27.

[^squarespace]: Tanya Reilly (2019). [The Power of "Yes, if": Iterating on our RFC Process](https://engineering.squarespace.com/blog/2019/the-power-of-yes-if). Field study or report, accessed 2026-12-27.

[^adejumo-2026]: Elijah Kayode Adejumo, Matteo Vaccargiu, Brittany Johnson (2026). [Engagement, Affect, and Governance Debt in Rust Request for Comments (abstract)](https://arxiv.org/abs/2612.34876). Field study or report, accessed 2026-12-27.
