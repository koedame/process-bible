---
type: Process
title: AI-Driven Development Lifecycle
description: A method proposed by AWS in which AI agents carry software work through phases and people approve at gates.
x-pb-id: ai-driven-development-lifecycle
x-pb-kind: lifecycle-model
x-pb-layer: working-with-ai
x-pb-aliases: [AI-DLC]
x-pb-origin:
  by: [Amazon Web Services]
  year: 2025
  source: pragmatic-2026
x-pb-relations:
  - to: spec-driven-development
    type: used-with
    note: Both keep written requirements and design as the input to code generation.
x-pb-solves:
  - problem: agent-misses-intent
    how: The proposer states that the workflow asks for missing decisions and stops at approval gates.
    evidence: origin
    source: aidlc-repo
  - problem: decisions-forgotten
    how: The proposer states that progress is tracked in files and each decision is logged to an audit record.
    evidence: origin
    source: aidlc-intro
x-pb-does-not-solve:
  - problem: review-queues
    how: Approval gates wait for a person to review, so reviewer time can still limit the pace.
    evidence: reading
x-pb-fit:
  - when: { who-writes-code: mostly-agents }
    effect: fits
    why: The workflow has agents do the work of each stage, and people approve from Ideation on.
    evidence: origin
    source: aidlc-intro
  - when: { audit: traceability-required }
    effect: fits
    why: The proposer describes an audit trail of 145 event types, which may help a team that must show what was decided.
    evidence: reading
    source: aidlc-repo
x-pb-ai-era:
  status: new
  summary: AWS presents the lifecycle as a way to make AI coding assistants follow structured, verifiable delivery.
  source: aidlc-repo
x-pb-sources:
  - key: aidlc-repo
    title: aidlc-workflows (README)
    author: Amazon Web Services
    year: n.d.
    url: https://github.com/awslabs/aidlc-workflows
    kind: primary
    accessed: 2026-12-27
  - key: aidlc-intro
    title: Introduction (AI-DLC User Guide)
    author: Amazon Web Services
    year: n.d.
    url: https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/00-introduction.md
    kind: primary
    accessed: 2026-12-27
  - key: aidlc-glossary
    title: Glossary (AI-DLC User Guide)
    author: Amazon Web Services
    year: n.d.
    url: https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/glossary.md
    kind: primary
    accessed: 2026-12-27
  - key: aidlc-v1
    title: aidlc-workflows, v1 branch (README)
    author: Amazon Web Services
    year: n.d.
    url: https://github.com/awslabs/aidlc-workflows/blob/v1/README.md
    kind: primary
    accessed: 2026-12-27
  - key: pragmatic-2026
    title: "AI-driven Software Development: A Pragmatic Path to Agentic Development Processes"
    author: [Peter Mandl, Paul Mandl]
    year: 2026
    url: https://arxiv.org/abs/2606.15283
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: ai-driven-development-lifecycle
x-pb-reviewed: 2026-12-27
---
The AI-Driven Development Lifecycle, or AI-DLC, is a method from AWS that splits AI-assisted software development into phases that can be repeated and traced.[^aidlc-intro] Agents do the work of each stage, and people review and approve. The proposer also ships it as workflow files for several coding tools.[^aidlc-repo]

## At a glance

![Two tracks against time: work judged once at the end waits the whole way for a verdict, while in AI-DLC a person approves after each stage from ideation on, except where a checkpoint in construction is set to pass](ai-driven-development-lifecycle.svg)

The work moves through five phases: Initialization, Ideation, Inception, Construction and Operation. From Ideation on, a person approves after each stage. In Construction, routine checkpoints can be set to pass without stopping.[^aidlc-intro] The figure is schematic: it draws far fewer than the 33 stages of the method, and its upper track, judged once at the end, is our comparison.[^aidlc-intro] The record read for this page comes almost entirely from the proposer: no independent study of its use was found for this page.

## Words used here

| Word | What it means here |
|---|---|
| Stage | **Our reading:** one step inside a phase. Agents carry it out, and from Ideation on a person approves it, though routine checkpoints in Construction can be set to pass.[^aidlc-intro] |
| Units of work | Independently implementable pieces of the solution.[^aidlc-glossary] |
| Bolts | Planned slices of delivery in Construction, each over one or more dependent units of work.[^aidlc-glossary] **Our reading:** a reader from Scrum may take one for a Sprint; this definition gives no fixed length. |
| Walking skeleton | The smallest working integrated slice, planned as the first unit when the option is on.[^aidlc-glossary] |
| Guard Policy | A setting, strict, relaxed or off, that decides how far the method's safety checks stand aside for one piece of work.[^aidlc-glossary] |

## Where it comes from

A 2026 paper cites an AWS blog post of 2025 titled "AI-Driven Development Life Cycle: Reimagining Software Engineering".[^pragmatic-2026] This page did not read that post. It draws on the open-source workflow repository that AWS publishes, whose guide says the implementation originated from the AWS methodology.[^aidlc-intro]

An earlier line of the repository, the v1 branch, describes three phases: Inception for what and why, Construction for how, and Operations, which was marked as future work.[^aidlc-v1] The current guide describes five phases.[^aidlc-intro]

## What it solves

The statements below are the proposer's own.[^aidlc-repo]

- **Context lost as projects grow.** The repository presents the workflow as an answer to ad hoc AI coding losing context.[^aidlc-repo]
- **Guessing at missing decisions.** It asks for them and stops at approval gates.[^aidlc-repo]
- **Untraceable work.** It tracks state in a file and logs decisions to audit records.[^aidlc-intro]
- **Handoffs.** The guide prefers 11 broad agents over many narrow specialists, to avoid chains of handoffs.[^aidlc-intro]

## What it does not solve

- **Our reading:** it does not decide whether a reviewed document is right. The gate is only as good as the person reading.
- **Our reading:** the pages read do not show results from teams outside the proposer, so speed and quality gains are unmeasured here.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Agents do most of the work | fits | The proposer has agents do each stage, and people approve from Ideation on.[^aidlc-intro] |
| Decisions must be traceable | fits | **Our reading:** the logged decisions may serve as evidence, if auditors accept them. |
| A very small change | strains | **Our reading:** the proposer offers lighter workflow profiles, which suggests the full path is heavy for small work. |
| Nobody has time to read documents | strains | **Our reading:** gates then become rubber stamps or queues. |

## Strengths and weaknesses

- **Strength, as proposed:** the engine decides which stage comes next in a deterministic way, and the agent carries out the stage.[^aidlc-intro]
- **Our reading:** the workflow is open source, so you can inspect it before use.
- **Our reading:** it is large. 5 phases and 33 stages are a lot of process to learn and keep current.[^aidlc-intro]
- **Our reading:** the evidence comes from the proposer, so treat claims of better delivery as untested.

## How it goes wrong

- **Our reading:** people approve without reading, and errors pass from requirements into code.
- **Our reading:** generated documents drift from the code after the first release.
- **Our reading:** the workflow is run at full depth for every small fix, and the team stops using it.

## How to adopt it

1. **Our reading:** start with one piece of work, and choose a lighter profile for a small one. The proposer offers 11 workflow profiles.[^aidlc-repo]
2. Review each plan and artifact carefully before you approve it. The v1 README asks for this.[^aidlc-v1]
3. Construction is delivered in "Bolts", planned slices over one or more dependent units of work. In eligible solo work with checkpoints and the walking skeleton on, the first unit runs an end-to-end check that a person authorized. A person approves it before later units start, and may approve after a check that ran to the end and failed, except where the team has locked Guard Policy to strict.[^aidlc-glossary]
4. **Our reading:** measure lead time and defects before and after, since the proposer's account is the only one here.

## How it relates

Spec-driven development also writes requirements and design before code. **Our reading:** AI-DLC adds a fixed set of phases, agent roles and approval gates around those documents.

## What changes with AI

**Our reading:** the method is built for agents doing the work.

- The proposer lists several coding tools that can run the same workflow.[^aidlc-repo]
- The guide explains its choice of broad agents by analogy with a human team, where a mob of 3 to 5 people covers an entire feature.[^aidlc-intro]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^aidlc-repo]: Amazon Web Services (n.d.). [aidlc-workflows (README)](https://github.com/awslabs/aidlc-workflows). Primary source, accessed 2026-12-27.

[^aidlc-intro]: Amazon Web Services (n.d.). [Introduction (AI-DLC User Guide)](https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/00-introduction.md). Primary source, accessed 2026-12-27.

[^aidlc-glossary]: Amazon Web Services (n.d.). [Glossary (AI-DLC User Guide)](https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/glossary.md). Primary source, accessed 2026-12-27.

[^aidlc-v1]: Amazon Web Services (n.d.). [aidlc-workflows, v1 branch (README)](https://github.com/awslabs/aidlc-workflows/blob/v1/README.md). Primary source, accessed 2026-12-27.

[^pragmatic-2026]: Peter Mandl, Paul Mandl (2026). [AI-driven Software Development: A Pragmatic Path to Agentic Development Processes](https://arxiv.org/abs/2606.15283). Commentary, accessed 2026-12-27.
