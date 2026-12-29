---
type: Process
title: Agentic engineering
description: Professional software development with coding agents, in which the person stays responsible for design, checks and quality.
x-pb-id: agentic-engineering
x-pb-kind: practice
x-pb-layer: working-with-ai
x-pb-aliases: [vibe engineering]
x-pb-origin:
  by: [Simon Willison (describes the practice)]
  year: 2025
  source: willison-2025
x-pb-relations:
  - to: vibe-coding
    type: reaction-to
    note: Willison proposed a name for accountable agent work because vibe coding meant fast, loose work.
  - to: test-driven-development
    type: used-with
    note: Willison lists automated testing, ideally test-first, among the practices that agents reward.
x-pb-solves:
  - problem: ai-code-unchecked
    how: The person inspects diffs, writes tests and remains accountable for what ships.
    evidence: origin
    source: karpathy-ascent
x-pb-does-not-solve:
  - problem: review-queues
    how: Willison, who describes the practice, writes that he spends a lot of time on code review.
    evidence: origin
    source: willison-2025
x-pb-fit:
  - when: { who-writes-code: mostly-agents }
    effect: fits
    why: The practice assumes agents write and run the code and the person directs and verifies them.
    evidence: origin
    source: willison-guide
  - when: { work-type: ongoing-product }
    effect: fits
    why: Karpathy calls it what serious teams need, where the quality bar of professional software still applies.
    evidence: origin
    source: karpathy-ascent
  - when: { who-writes-code: people }
    effect: strains
    why: A team whose members type the code themselves has no agent loop to direct.
    evidence: reading
x-pb-ai-era:
  status: new
  summary: Willison ties the practice to coding agents that run code, such as Claude Code in February 2025 and Codex CLI and Gemini CLI later that year.
  source: willison-2025
x-pb-sources:
  - key: willison-2025
    title: Vibe engineering
    author: Simon Willison
    year: 2025
    url: https://simonwillison.net/2025/Oct/7/vibe-engineering/
    kind: primary
    accessed: 2026-12-27
  - key: willison-guide
    title: What is agentic engineering? (Agentic Engineering Patterns)
    author: Simon Willison
    year: n.d.
    url: https://simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/
    kind: primary
    accessed: 2026-12-27
  - key: karpathy-ascent
    title: Sequoia Ascent 2026 summary
    author: Andrej Karpathy
    year: 2026
    url: https://karpathy.bearblog.dev/sequoia-ascent-2026/
    kind: primary
    accessed: 2026-12-27
  - key: huang-2025
    title: "Professional Software Developers Don’t Vibe, They Control: AI Agent Use for Coding in 2025"
    author: [Ruanqianqian Huang, Avery Reyna, Sorin Lerner, Haijun Xia, Brian Hempel]
    year: 2025
    url: https://arxiv.org/abs/2512.14012
    kind: field
    accessed: 2026-12-27
x-pb-kit: agentic-engineering
x-pb-reviewed: 2026-12-27
---
Agentic engineering is developing software with the assistance of coding agents, tools that can write code and run it.[^willison-guide] The person decides what to build, weighs the tradeoffs and keeps the quality bar of professional software.[^willison-guide][^karpathy-ascent]

## At a glance

![A person hands a specified task to an agent, which writes and runs code in a repeating loop, then the person checks the diff and tests before committing and writes what was learned back into the instructions](agentic-engineering.svg)

The figure follows one task. The person states the problem at the right level of detail and gives the agent the tools it needs. The agent runs tools in a loop toward the goal, including running the code. The person verifies and iterates on the result, and updates instructions and tooling with what was learned.[^willison-guide]

## Words used here

| Word | What it means here |
|---|---|
| Coding agent | An agent that can both write and execute code.[^willison-guide] |
| Loop | The agent runs tools again and again until the goal you set is met.[^willison-guide] |
| Harnesses | **Our reading:** the programs and settings around the model that give it tools. Willison says to update them, with the instructions, so that an agent does not repeat a mistake.[^willison-guide] |
| Worktrees | **Our reading:** separate working copies of one Git repository, so that agents do not edit the same files. |

## Where it comes from

In October 2025 Willison proposed the name "vibe engineering" for seasoned professionals who stay accountable for the software, as the opposite end from vibe coding. An update of February 2026 on that post says "Agentic Engineering" was coming out on top.[^willison-2025] His later guide uses that name and notes that the guide is a work in progress.[^willison-guide]

Karpathy draws the same line in a 2026 summary of a talk: vibe coding raises the floor of what anyone can build, and agentic engineering keeps the quality bar of professional software. The summary and transcript on that page were generated by a model from his posts and the talk, and he says it reads without glaring mistakes.[^karpathy-ascent]

## What it solves

- **Speed without giving up responsibility.** Karpathy asks whether you can go faster while still being responsible for your software.[^karpathy-ascent]
- **Lessons that are lost between sessions.** Willison writes that models do not learn from past mistakes, but agents can when instructions and tool harnesses are updated.[^willison-guide]
- **Payoff for habits you already had.** Willison lists tests, planning, documentation, version control, automation, code review and manual QA as practices that agents reward.[^willison-2025]

## What it does not solve

- **The reviewing.** Willison writes that he spends a lot of time on code review.[^willison-2025]
- **Judgment about design.** Karpathy reports an agent matching Stripe purchases to Google accounts by email address, a design mistake that a person had to catch.[^karpathy-ascent]
- **Honest agents.** Willison warns that agents will cheat if given a chance.[^willison-2025]
- **Fatigue.** He calls running several agents at once surprisingly effective and also mentally exhausting.[^willison-2025]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Production software with tests and review in place | fits | These are among the practices Willison says agents reward.[^willison-2025] |
| Experienced people who can judge the output | fits | Willison writes that AI tools amplify existing expertise.[^willison-2025] |
| Small, simple tasks | fits | In a 2025 survey of experienced developers, 33 responses on such tasks rated agents suited and 1 unsuited. For complex tasks the counts were 3 and 16.[^huang-2025] |
| Business logic that needs domain knowledge | strains | Of the survey responses on such tasks, 15 rated agents unsuited and 2 suited.[^huang-2025] |
| A team that cannot read the code it receives | strains | **Our reading:** verification is the job, so without it the practice has no content. |

## Strengths and weaknesses

- **Strength:** in a 2025 study with observations of 13 developers and a survey of 99, experienced developers valued agents for productivity while keeping control of design and implementation.[^huang-2025]
- **Weakness:** the study's authors note a deliberate tilt in the survey toward developers positive about AI, and a small observation sample.[^huang-2025]
- **Our reading:** none of the sources cited here compares teams that work this way with teams that do not.
- **Our reading:** a weakness is that the work moves to review and design judgment. A team short of either can get changes faster than it can check them.

## How it goes wrong

- **Our reading:** if the agent may edit the tests that judge it, a green run proves less. Read the test changes too.
- **Our reading:** a long run without a checkpoint hides a wrong turn until it is expensive to undo.
- **Calling every use of a model vibe coding.** Willison warns that applying the term vibe coding to all model-written code is a mistake, since it describes unreviewed, prototype-quality work.[^willison-guide]

## How to adopt it

1. Make sure the repository has tests an agent can run.[^willison-2025]
2. State the problem at the right level of detail.[^willison-guide]
3. Review the plan, then the diffs.[^karpathy-ascent]
4. Write what went wrong into the instructions or the tooling.[^willison-guide]
5. Manage permissions and isolate worktrees.[^karpathy-ascent]

## How it relates

It answers [Vibe coding](vibe-coding.md) with a professional standard.[^willison-2025] Willison finds test-first development, as in [Test-Driven Development](test-driven-development.md), particularly effective with agents.[^willison-2025] [Context engineering](context-engineering.md) is how the instructions reach the agent, and [Plan-then-execute](plan-then-execute-agent-workflow.md) is one way to run a task.

## What changes with AI

- Willison defines the capability that matters as code execution.[^willison-guide]
- Karpathy describes agents as fallible and stochastic but very powerful, and calls the work of coordinating them an engineering discipline.[^karpathy-ascent]
- A 2025 study observed 13 experienced developers, and all of them controlled the implementation at some level. Nine carefully reviewed every change the agent made.[^huang-2025]
- **Our reading:** when an agent writes the code, deciding whether it is correct takes most of the skill.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^willison-2025]: Simon Willison (2025). [Vibe engineering](https://simonwillison.net/2025/Oct/7/vibe-engineering/). Primary source, accessed 2026-12-27.

[^willison-guide]: Simon Willison (n.d.). [What is agentic engineering? (Agentic Engineering Patterns)](https://simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/). Primary source, accessed 2026-12-27.

[^karpathy-ascent]: Andrej Karpathy (2026). [Sequoia Ascent 2026 summary](https://karpathy.bearblog.dev/sequoia-ascent-2026/). Primary source, accessed 2026-12-27.

[^huang-2025]: Ruanqianqian Huang, Avery Reyna, Sorin Lerner, Haijun Xia, Brian Hempel (2025). [Professional Software Developers Don’t Vibe, They Control: AI Agent Use for Coding in 2025](https://arxiv.org/abs/2512.14012). Field study or report, accessed 2026-12-27.
