---
type: Process
title: Working Backwards (PR/FAQ)
description: Amazon's way of defining a product by writing its launch press release and FAQ first, then working toward the documents closer to implementation.
x-pb-id: working-backwards
x-pb-kind: workflow
x-pb-layer: deciding-what
x-pb-aliases: [PR/FAQ, PRFAQ, Amazon Working Backwards]
x-pb-origin:
  by: [Amazon]
  year: 2006
  source: vogels-2006
x-pb-relations:
  - to: architecture-decision-records
    type: used-with
    note: A product leader's account leaves architecture choices out of the PR/FAQ and puts them in engineering or architecture design records (ADR).
  - to: readme-driven-development
    type: confused-with
    note: Both write a document meant for users before building, a launch announcement in one and a README in the other.
x-pb-solves:
  - problem: building-unwanted-things
    how: The team starts from the customer and writes the launch press release and FAQ first, to meet the customer's need and not more than that.
    evidence: origin
    source: vogels-2006
  - problem: requirements-misread
    how: Before building, the team shares a press release, FAQ, mock-ups or use cases and a user manual that describe one product.
    evidence: reading
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: One product leader treats it as a checkpoint after enough discovery, and uses rougher tools such as mock-ups and prototypes while uncertainty is high.
    evidence: field
    source: dunn-2022
  - problem: design-flaws-found-in-code
    how: It does not cover system architecture or technical choices, so it gives no early review of flaws in them.
    evidence: reading
    source: dunn-2022
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: In a case study of one energy group, all 11 interviewees, each with experience of it, found it useful for innovation and new internal ventures.
    evidence: field
    source: ates-2024
  - when: { requirements: unknown }
    effect: strains
    why: One product leader has found it less successful at high levels of uncertainty or ambiguity.
    evidence: field
    source: dunn-2022
  - when: { who-writes-code: people-with-ai-assistants }
    effect: strains
    why: Amazon's CTO wrote in 2026 that with a clear customer problem but an uncertain approach, a team should build a prototype before writing.
    evidence: origin
    source: vogels-2026
  - when: { work-type: maintenance-operations }
    effect: strains
    why: A fault to fix or a routine request has no launch to announce.
    evidence: reading
x-pb-ai-era:
  status: changed
  summary: In 2026 Amazon's CTO proposed building and using a prototype before writing, when the problem is clear and the approach is uncertain.
  source: vogels-2026
x-pb-sources:
  - key: vogels-2006
    title: Working Backwards
    author: Werner Vogels
    year: 2006
    url: https://www.allthingsdistributed.com/2006/11/working_backwards.html
    kind: primary
    accessed: 2026-12-27
  - key: vogels-2026
    title: A return to two-pizza culture
    author: Werner Vogels
    year: 2026
    url: https://www.allthingsdistributed.com/2026/06/return-to-two-pizza-culture.html
    kind: primary
    accessed: 2026-12-27
  - key: vogels-bio
    title: About (biography of Werner Vogels)
    author: All Things Distributed
    year: n.d.
    url: https://www.allthingsdistributed.com/about.html
    kind: primary
    accessed: 2026-12-27
  - key: ates-2024
    title: "Disciplined Innovation: A Case Study of the Amazon Working Backwards Approach to Internal Corporate Venturing"
    author: [Aylin Ates, Kumuda Suppayah]
    year: 2024
    url: https://strathprints.strath.ac.uk/88360/7/Ates-Suppayah-RTM-2024-case-study-of-Amazon-Working-Backwards-approach-to-internal-corporate-venturing.pdf
    kind: field
    accessed: 2026-12-27
  - key: dunn-2022
    title: Demystifying the PR/FAQ
    author: Julian Dunn
    year: 2022
    url: https://www.juliandunn.net/2022/09/09/demystifying-the-pr-faq/
    kind: field
    accessed: 2026-12-27
  - key: sauve-2025
    title: Nothing Works Out of the Box (Good Process Is Built, Not Chosen)
    author: Dan Sauvé
    year: 2025
    url: https://dansauve.com/2025/07/31/nothing-works-out-of-the-box-good-process-is-built-not-chosen/
    kind: field
    accessed: 2026-12-27
x-pb-kit: working-backwards
x-pb-reviewed: 2026-12-27
---
Working Backwards is Amazon's way of defining a product, from the customer back to "the minimum set of technology requirements". A team writes the launch press release and FAQ first, then moves on to documents nearer the build.[^vogels-2006] A 2024 article calls the pair the PR/FAQ.[^ates-2024]

## At a glance

![On a time axis a path steps down from press release to FAQ, a review that can send the PR/FAQ back, customer experience, user manual, build and launch; dashed lines mark a 2026 prototype before the press release and link the press release to launch day](working-backwards.svg)

Time runs from left to right, and lower is closer to implementation. In Vogels's 2006 account the press release comes first, then the FAQ, the customer experience and the user manual, ahead of the build.[^vogels-2006] One product leader describes the press release as one that could be issued on launch day. In that leader's review, a PR/FAQ with blocking concerns needs more work before any new review, and a satisfactory one passes to development.[^dunn-2022] **Our reading:** we placed that review after the FAQ; neither account orders it against the customer experience or the user manual. The dashed lead-in is the change Vogels proposed in 2026: when the customer problem is clear but the approach is uncertain, build and use a prototype before writing.[^vogels-2026]

**Our reading:** records of how it fares in use are few. This page draws on a case study of one energy group[^ates-2024] and two personal accounts.[^dunn-2022][^sauve-2025]

## Words used here

| Word | What it means here |
|---|---|
| Press release | The first document, written before the build, saying what the product does and why it exists.[^vogels-2006] **Our reading:** it is an internal planning text, written as if for launch day. |
| FAQ | Questions and answers written after the press release, including questions that others asked on reading it.[^vogels-2006] |
| Customer experience | A detailed definition of what the customer will meet, with screen mock-ups, or use cases with code snippets for a web service.[^vogels-2006] |
| Review | A meeting on a PR/FAQ that either sends it back for more work or passes it to development.[^dunn-2022] |

## Where it comes from

Werner Vogels, whose biography names him Amazon's chief technology officer (CTO),[^vogels-bio] described the process on his blog on 1 November 2006 as one the company already used.[^vogels-2006] The post does not say when Amazon began using it.[^vogels-2006]

Vogels tied it to Amazon's small service teams, each needing a strong focus on its customers. He listed four steps that the process typically has:[^vogels-2006]

1. Write the press release: what the product does and why it exists.
2. Write the FAQ, including questions that others asked on reading the press release.
3. Define the customer experience in detail, with screen mock-ups, or use cases with code snippets for a web service.
4. Write the user manual, typically with concepts, how-to and reference sections.

A 2024 article, citing Colin Bryar and Bill Carr's 2021 book *Working Backwards*, says the method changed Amazon's earlier approach of building costly prototypes and products first.[^ates-2024]

## What it solves

- **Building past what the customer needs.** Vogels says Amazon uses the process to meet the customer's need, and not more than that. He states the goal as "to drive simplicity through a continuous, explicit customer focus".[^vogels-2006]
- **A vague idea of what will be built.** He reports that after the press release, FAQ, mock-ups and user manuals, the plan is much clearer and the whole team shares one vision of the product.[^vogels-2006]
- **Explaining the plan again and again.** The same documents explain the new product to other teams.[^vogels-2006] A product leader adds that product managers can send one PR/FAQ to many readers instead of answering the same questions in many forums.[^dunn-2022]
- **Judging the presenter instead of the idea.** The same leader argues that a written narrative keeps a review on the idea, where slides can hide its rough areas.[^dunn-2022]

## What it does not solve

- **Finding the customer's problem.** One product leader says a PR/FAQ works best as a checkpoint, once a product manager is moderately or highly confident that discovery is sufficient to propose an idea. During discovery the teams use mock-ups, prototypes and whiteboards with customers and colleagues.[^dunn-2022]
- **Design and architecture.** The same account says the PR/FAQ says nothing about the interface, its behavior, the system architecture or the implementation choices.[^dunn-2022]
- **The route from vision to product.** A designer whose team wrote a press release for a whole new platform of apps and hardware says they "had no idea how to get from that vision to a working product". He concludes that a PR/FAQ should not be the first step.[^sauve-2025]
- **Our reading:** an approved press release is not evidence that customers will buy. One product leader's template has customer quotes that the writer makes up before anyone has received the product.[^dunn-2022]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| New products or ventures | fits | At one energy group, all 11 interviewees, each with experience of it, found it useful for innovation and new internal ventures.[^ates-2024] |
| Uncertainty or ambiguity is high | strains | One product leader has found the PR/FAQ less successful there.[^dunn-2022] |
| Coding agents can build a trial version quickly | strains | With a clear problem and a doubtful approach, Vogels now says to prototype before writing.[^vogels-2026] |
| Mostly fixes and routine operations | strains | **Our reading:** there is no launch to announce. |

## Strengths and weaknesses

A 2024 case study covers one Fortune 500 energy group through 11 interviews in October and November 2021, one author's observations at its workshops and company documents. The authors report that since 2021 the company formed 143 teams and identified 58 innovation projects using the approach, and that it has created two new internal ventures. The article does not set these counts against another method's. One of its two authors heads innovation strategy at a major oil and gas company, and the article does not say whether that is the company studied.[^ates-2024]

- One interviewee in that study says its tools align innovators and top management through a shared language, and are simple enough to need no special skills. Everyone interviewed had used the approach, and the study compares it with no other in a controlled way.[^ates-2024]
- Vogels, speaking of Amazon's own practice, says writing lets people who cannot code define what gets built.[^vogels-2026]
- **Strength:** the designer who criticizes a platform-wide press release praises the FAQ: he says that answering questions together leaves a team with shared clarity, for example on what the first version supports.[^sauve-2025]
- **Weakness:** a crisp document is hard work, and Vogels calls it nearly impossible without a clear view of the customer's problem.[^vogels-2026]
- **Weakness:** Vogels argues that a document written after building and using a prototype is better than one written before, because it no longer rests on the writer's assumptions.[^vogels-2026]

## How it goes wrong

- **The press release covers the whole dream.** The designer quoted above calls his team's platform-wide release inspiring but "kind of useless". He advises writing one for just the first release, something the team can ship within its timeline, budget and capacity.[^sauve-2025]
- **Wanting to skip part of the template.** A product leader takes that urge as a sign of not having thought the idea through, particularly with the invented customer quotes.[^dunn-2022]
- **Nobody agrees what is expected.** An interviewee in the case study recalls that management kept wanting bigger ideas. The team moved between many of them and, with no common view of what good looked like, never got one approved.[^ates-2024]
- **The company around it does not move.** The study names these pitfalls: rigid processes, reliance on leaders and experts for decisions, a core business that takes the attention, and a culture where failure is not an option.[^ates-2024]
- **Our reading:** the document is polished for the review and left unchanged when building teaches something new. The product leader says new FAQs are likely to come up during development, and the product manager judges whether a change is large enough for a second review.[^dunn-2022]

## How to adopt it

**Our reading:** step 1 is where to start. The later steps carry their sources.

1. Pick one idea, and name its customer and the problem.
2. Write a short press release for the first release you could ship.[^sauve-2025]
3. Write the FAQ. Add the questions readers ask.[^vogels-2006]
4. Hold a review that starts with everyone reading in silence. One leader allows 10 to 12 minutes, then 20 to 30 for discussion.[^dunn-2022]
5. End with a decision: revise and return, proceed with named fixes, or proceed.[^dunn-2022]
6. **Our reading:** once the idea is approved, take Vogels's later steps: draw the screens or write the use cases, then the user manual.[^vogels-2006]

## How it relates

[Architecture Decision Records](architecture-decision-records.md) hold what a PR/FAQ leaves out: one product leader expects engineers to record architecture and technical choices in engineering design records or architecture design records.[^dunn-2022] **Our reading:** [Readme Driven Development](readme-driven-development.md) is easy to confuse with it, since both write for the user before building.

## What changes with AI

The account from Amazon's CTO has changed. On 30 June 2026 Vogels asked what changes when anyone with an idea can have a coding agent build a working outline of a product in one evening.[^vogels-2026]

- When a team is convinced of the customer problem but unsure its approach will work, he proposes to build a prototype first, use it as a customer would and share it. If colleagues are excited, the team then writes the document.[^vogels-2026]
- He writes: "You will learn more in one evening of building than in two weeks of writing about what you think will happen."[^vogels-2026]
- Writing stays important, he says, and the author should do it rather than the AI.[^vogels-2026]
- His example is the team that built Amazon Quick desktop, which skipped the PRFAQ, review cycles and funding steps early on. It is one team's story, told by the CTO of the company that owns the product.[^vogels-2026]
- **Our reading:** a generated press release reads well whether or not anyone has thought about the customer, so reviewers should ask the author to answer questions without the document.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^vogels-2006]: Werner Vogels (2006). [Working Backwards](https://www.allthingsdistributed.com/2006/11/working_backwards.html). Primary source, accessed 2026-12-27.

[^vogels-2026]: Werner Vogels (2026). [A return to two-pizza culture](https://www.allthingsdistributed.com/2026/06/return-to-two-pizza-culture.html). Primary source, accessed 2026-12-27.

[^vogels-bio]: All Things Distributed (n.d.). [About (biography of Werner Vogels)](https://www.allthingsdistributed.com/about.html). Primary source, accessed 2026-12-27.

[^ates-2024]: Aylin Ates, Kumuda Suppayah (2024). [Disciplined Innovation: A Case Study of the Amazon Working Backwards Approach to Internal Corporate Venturing](https://strathprints.strath.ac.uk/88360/7/Ates-Suppayah-RTM-2024-case-study-of-Amazon-Working-Backwards-approach-to-internal-corporate-venturing.pdf). Field study or report, accessed 2026-12-27.

[^dunn-2022]: Julian Dunn (2022). [Demystifying the PR/FAQ](https://www.juliandunn.net/2022/09/09/demystifying-the-pr-faq/). Field study or report, accessed 2026-12-27.

[^sauve-2025]: Dan Sauvé (2025). [Nothing Works Out of the Box (Good Process Is Built, Not Chosen)](https://dansauve.com/2025/07/31/nothing-works-out-of-the-box-good-process-is-built-not-chosen/). Field study or report, accessed 2026-12-27.
