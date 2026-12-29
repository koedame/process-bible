---
type: Process
title: BMad Method
description: An open framework of agent roles and workflows that makes product and design decisions explicit before and during AI-assisted coding.
x-pb-id: bmad-method
x-pb-kind: framework
x-pb-layer: working-with-ai
x-pb-aliases: [BMAD, BMAD-METHOD]
x-pb-origin:
  by: [BMad Code]
  year: 2025
  source: bmad-license
x-pb-relations:
  - to: spec-driven-development
    type: used-with
    note: Both keep a written specification that each coding session builds from.
  - to: vibe-coding
    type: reaction-to
    note: The proposer contrasts it with assistants that turn unstated assumptions into code.
x-pb-solves:
  - problem: agent-misses-intent
    how: The proposer states that its agents and workflows make important decisions explicit before assistants turn assumptions into code.
    evidence: origin
    source: bmad-repo
  - problem: decisions-forgotten
    how: The proposer states that decisions are kept in one ticket, so each new session builds from the same specification.
    evidence: origin
    source: bmad-how
x-pb-does-not-solve:
  - problem: requirements-unstatable
    how: Its planning records what the people involved can say, and cannot supply needs that nobody has found yet.
    evidence: reading
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: The proposer says it works from a weekend prototype upward and on new or existing codebases.
    evidence: origin
    source: bmad-repo
x-pb-ai-era:
  status: new
  summary: The proposer calls it the agile way to do AI-driven development, with specialist agents and workflows.
  source: bmad-repo
x-pb-sources:
  - key: bmad-repo
    title: BMAD-METHOD (README)
    author: BMad Code
    year: n.d.
    url: https://github.com/bmad-code-org/BMAD-METHOD
    kind: primary
    accessed: 2026-12-27
  - key: bmad-how
    title: How BMad Works
    author: BMad Code
    year: n.d.
    url: https://docs.bmad-method.org/start/how-bmad-works/
    kind: primary
    accessed: 2026-12-27
  - key: bmad-first
    title: Getting Started (BMad documentation)
    author: BMad Code
    year: n.d.
    url: https://docs.bmad-method.org/start/build-your-first-change/
    kind: primary
    accessed: 2026-12-27
  - key: bmad-license
    title: BMAD-METHOD license file
    author: BMad Code
    year: 2025
    url: https://github.com/bmad-code-org/BMAD-METHOD/blob/main/LICENSE
    kind: primary
    accessed: 2026-12-27
  - key: macedo-2026
    title: "From Prompt to Process: a Process Taxonomy and Comparative Assessment of Frameworks Supporting AI Software Development Agents"
    author: Sanderson Oliveira de Macedo
    year: 2026
    url: https://arxiv.org/abs/2606.04967
    kind: commentary
    accessed: 2026-12-27
  - key: guillim-2026
    title: "BMAD Method: Too Slow"
    author: guillim
    year: 2026
    url: https://guillim.github.io/ai/development/2026/02/08/bmad-method-disappointment.html
    kind: field
    accessed: 2026-12-27
x-pb-kit: bmad-method
x-pb-reviewed: 2026-12-27
---
BMad Method is an open, MIT-licensed framework that its maker calls the agile way to do AI-driven development. Specialist agent personas and workflows run inside an AI coding tool and keep product, design and build decisions explicit.[^bmad-repo] It works on a request of any size in four activities.[^bmad-how]

## At a glance

![Two tracks against time: decisions left in a chat are missing from the next session, while in BMad Method each activity starts from one shared record and writes back to it, and a small fix takes only the build activity](bmad-method.svg)

The four activities are Clarify, Plan, Build and verify, and Learn and adjust. Each writes to a shared record, and the next coding session builds from it. A small fix starts at Build and verify, and most work never touches every skill.[^bmad-how] The figure is schematic and draws each activity as one session. Its upper track is our picture of the lost context the proposer describes.[^bmad-repo] The record read for this page is thin: the proposer's own pages, one comparison of frameworks without measurements, and one user's short account.

## Words used here

| Word | What it means here |
|---|---|
| Ticket | The one place where BMad keeps what has been decided, from which each new coding session builds.[^bmad-how] **Our reading:** it is more than an entry in a queue. |
| Story | One complete, bounded piece of behavior facing the user, which you can verify end to end.[^bmad-how] |
| Epic | A capability that works, and can be shown, without the others. It holds one story or a few.[^bmad-how] **Our reading:** other methods often use it for any large item. |
| Persona | A specialist role that an agent plays, such as analyst or product owner, to guide decisions.[^bmad-how] **Our reading:** it is not a user persona from design work. |
| Skill | A named command you invoke inside the AI coding tool to run a specific job.[^bmad-how] |

## Where it comes from

The repository is published by BMad Code, and its license carries a 2025 copyright.[^bmad-license] The pages read do not give a date of first release. The README names version 7 as current.[^bmad-repo] Its documentation organizes work into four activities rather than a fixed sequence of phases.[^bmad-how] An older version 6 is still available on its own branch.[^bmad-repo] A 2026 comparison of frameworks describes a phased flow with analysis, planning, solution and implementation.[^macedo-2026]

**Our reading:** that flow matches the earlier line.

## What it solves

The statements below are the proposer's own.[^bmad-repo]

- **Assumptions turned into code.** Coding assistants often do this, the README says, and BMad makes the important decisions explicit instead.[^bmad-repo]
- **Lost context between sessions.** Decisions are kept in one place, the ticket, so every new session builds from the same specification.[^bmad-how]
- **Too much ceremony for small work.** Small changes go straight to build, and larger work gets more planning.[^bmad-repo]
- **Uncertainty about what to do next.** A coordinating agent reads the project files and names the next step.[^bmad-how]

## What it does not solve

- **Our reading:** it does not show that the planned product is the one users need. Its activities work from what the team and the agents write down.
- **Measured results.** A comparison published in 2026 lists no independent academic evaluation of BMad, and rates the confidence in its evidence as medium.[^macedo-2026]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new product with several parts | fits | **Our reading:** shared documents give later sessions and teammates one source. |
| A weekend prototype or a small fix | fits | The proposer says small changes go straight to build.[^bmad-repo] |
| A very small app, planned in full | strains | One user had several planning files and no code after two days, then said they were switching to another tool.[^guillim-2026] |
| Teams sharing decisions across sessions | fits | The proposer says it scales to teams sharing product, architecture and ticket context.[^bmad-repo] |

The user's account is one person's experience with a single simple app.[^guillim-2026]

## Strengths and weaknesses

- **Strength:** the roles match those on a software team, such as analyst, product manager and architect, so the steps look familiar.[^macedo-2026]
- **Weakness:** the comparison says its effect depends on disciplined use and on independent empirical evaluation.[^macedo-2026]
- **Weakness:** moving from version 6 to 7 changes the workflow and the module names.[^bmad-repo]
- **Our reading:** the number of skills and agents is itself something a team has to learn.

## How it goes wrong

- **Planning that outgrows the task.** The user above had project, requirements, roadmap, architecture and story files before any code.[^guillim-2026]
- **Recurring risks in this family of frameworks.** The comparison names drift between specification and code, and excessive trust in generated artifacts.[^macedo-2026]
- **Our reading:** a team runs every workflow for every change, and stops reading the documents.

## How to adopt it

1. Start with one small, self-contained build, as the getting-started guide does.[^bmad-first]
2. Give the developer agent a short request, answer its questions, and read the spec before approving it.[^bmad-first]
3. Add planning when risk is high, requirements are unclear, a technical contract is shared or several stakeholders are involved.[^bmad-how]
4. Mark stories done, then run a retrospective at the end of an epic.[^bmad-how]
5. **Our reading:** compare time to working code with your current way of working before adopting it widely.

## How it relates

Spec-driven development also builds code from a written specification. **Our reading:** BMad adds role personas, a ticket tree and a routing agent, and unlike vibe coding it puts the model's assumptions in front of a person.

## What changes with AI

**Our reading:** the method exists because of coding agents.

- The proposer says it "keeps you in control while its agents and workflows make the important decisions explicit".[^bmad-repo]
- The guide reserves marking a story done for you, or for a script or agent session that you direct explicitly.[^bmad-how]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^bmad-repo]: BMad Code (n.d.). [BMAD-METHOD (README)](https://github.com/bmad-code-org/BMAD-METHOD). Primary source, accessed 2026-12-27.

[^bmad-how]: BMad Code (n.d.). [How BMad Works](https://docs.bmad-method.org/start/how-bmad-works/). Primary source, accessed 2026-12-27.

[^bmad-first]: BMad Code (n.d.). [Getting Started (BMad documentation)](https://docs.bmad-method.org/start/build-your-first-change/). Primary source, accessed 2026-12-27.

[^bmad-license]: BMad Code (2025). [BMAD-METHOD license file](https://github.com/bmad-code-org/BMAD-METHOD/blob/main/LICENSE). Primary source, accessed 2026-12-27.

[^macedo-2026]: Sanderson Oliveira de Macedo (2026). [From Prompt to Process: a Process Taxonomy and Comparative Assessment of Frameworks Supporting AI Software Development Agents](https://arxiv.org/abs/2606.04967). Commentary, accessed 2026-12-27.

[^guillim-2026]: guillim (2026). [BMAD Method: Too Slow](https://guillim.github.io/ai/development/2026/02/08/bmad-method-disappointment.html). Field study or report, accessed 2026-12-27.
