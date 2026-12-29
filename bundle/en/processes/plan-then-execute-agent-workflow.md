---
type: Process
title: Plan-then-execute agent workflow
description: Have the agent read the code and propose a plan, correct the plan, and only then let it change files.
x-pb-id: plan-then-execute-agent-workflow
x-pb-kind: workflow
x-pb-layer: working-with-ai
x-pb-aliases: [plan mode, research-plan-iterate]
x-pb-origin:
  by: [Harper Reed (described it)]
  year: 2025
  source: reed-2025
x-pb-relations:
  - to: spec-driven-development
    type: confused-with
    note: Both write a document before code; this plan covers the change at hand.
x-pb-solves:
  - problem: agent-misses-intent
    how: The person reviews the proposed plan and iterates until it matches their intent, before any change is made.
    evidence: field
    source: copilot-docs
x-pb-does-not-solve:
  - problem: ai-code-unchecked
    how: Approving a plan is not reading the code, which still has to be reviewed afterwards.
    evidence: reading
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: You can ask the agent about the repository and confirm assumptions before planning.
    evidence: field
    source: copilot-docs
  - when: { work-type: new-product }
    effect: fits
    why: Reed reports that the planning flow works well for greenfield code.
    evidence: field
    source: reed-2025
  - when: { team-count: several }
    effect: strains
    why: Reed calls these flows largely a solo endeavor and writes that with several people "bots collide".
    evidence: field
    source: reed-2025
x-pb-ai-era:
  status: new
  summary: Coding tools build the step in, such as a plan mode that reads files and proposes before editing.
  source: claude-docs
x-pb-sources:
  - key: copilot-docs
    title: Research, plan, and iterate on code changes with Copilot
    author: GitHub
    year: n.d.
    url: https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/research-plan-iterate
    kind: primary
    accessed: 2026-12-27
  - key: claude-docs
    title: Common workflows
    author: Anthropic
    year: n.d.
    url: https://code.claude.com/docs/en/common-workflows
    kind: primary
    accessed: 2026-12-27
  - key: reed-2025
    title: My LLM codegen workflow atm
    author: Harper Reed
    year: 2025
    url: https://harper.blog/2025/02/16/my-llm-codegen-workflow-atm/
    kind: primary
    accessed: 2026-12-27
  - key: huang-2025
    title: "Professional Software Developers Don’t Vibe, They Control: AI Agent Use for Coding in 2025"
    author: [Ruanqianqian Huang, Avery Reyna, Sorin Lerner, Haijun Xia, Brian Hempel]
    year: 2025
    url: https://arxiv.org/abs/2512.14012
    kind: field
    accessed: 2026-12-27
x-pb-kit: plan-then-execute-agent-workflow
x-pb-reviewed: 2026-12-27
---
In a plan-then-execute workflow the agent first reads the code and proposes what it will change, and the person corrects the proposal before any file is edited.[^claude-docs][^copilot-docs] The approved plan then guides the implementation.[^copilot-docs]

## At a glance

![The agent reads files and drafts a plan, the draft goes back for changes until the person approves it at a gate, and only after the gate do code changes appear](plan-then-execute-agent-workflow.svg)

The figure shows where the edits start. The agent researches and proposes a plan, the person reviews it and iterates, and then the agent makes changes on a branch for the person to review.[^copilot-docs]

## Words used here

| Word | What it means here |
|---|---|
| Plan | The agent's written proposal of what it will change, which the person corrects before any file is edited.[^claude-docs][^copilot-docs] **Our reading:** it is not a project plan with dates and people. |
| Plan mode | A setting in Claude Code. The agent looks at the files and offers a plan first, and the work starts after that.[^claude-docs] |
| Diff | **Our reading:** the listing of lines added and removed by a change. |

## Where it comes from

We found no single originator. In February 2025 Harper Reed described his own flow as brainstorming a specification, then planning, then executing with a code model in discrete loops.[^reed-2025] GitHub documents research, a plan and iteration for its Copilot cloud agent.[^copilot-docs] Claude Code documents a plan mode in which "Claude reads files and proposes a plan before starting the work".[^claude-docs]

## What it solves

- **Changes that answer a different question.** Reviewing the plan until it matches your intent happens before any change is made.[^copilot-docs]
- **Losing track.** Reed writes that a planning step can help keep things under control and leaves a document to check against.[^reed-2025]
- **Unchecked assumptions.** You can ask the agent about the repository and confirm assumptions before planning.[^copilot-docs]

## What it does not solve

- **Code review.** After implementing you still review the diff and decide whether to iterate.[^copilot-docs]
- **Our reading:** a plan can read well and still miss how the system works.
- **Team coordination.** Reed writes that these flows are not easy to use as a team.[^reed-2025]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A change you want to see before it happens | fits | Claude Code's documentation names this as the use of plan mode.[^claude-docs] |
| A large task cut into steps with tests | fits | Reed asks for small steps that can be implemented safely with strong testing.[^reed-2025] |
| An established codebase | fits | Reed plans per task there instead of for the whole project.[^reed-2025] |
| A tiny change you could describe in one sentence | strains | **Our reading:** writing and reviewing a plan then costs more than the edit. |
| A team sharing one plan | strains | Reed calls the flow largely single-player.[^reed-2025] |

## Strengths and weaknesses

- **Strength:** in a 2025 study, all 11 observed developers who built new features controlled the design through a plan they wrote, revised or had the agent polish.[^huang-2025]
- **Strength:** in the same study's survey, 28 responses rated agents suited to following well-defined plans and 2 unsuited.[^huang-2025]
- **Weakness:** the study does not compare planned and unplanned work, so it shows what these developers do, and no more.[^huang-2025]
- **Weakness:** Reed reports he still often gets ahead of himself and loses track, even with a plan.[^reed-2025]

## How it goes wrong

- **Our reading:** when the plan is approved unread, the step costs time and protects nothing.
- **Our reading:** if the work drifts, ask the agent which plan step it is on, and stop it when it has left the plan.
- **Speed outruns understanding.** Reed warns that you can suddenly find you are completely lost.[^reed-2025]

## How to adopt it

1. Ask the agent about the part of the code you will change.[^copilot-docs]
2. Ask for a plan before changes.[^copilot-docs]
3. Iterate on the plan until it matches your intent.[^copilot-docs]
4. Implement the agreed plan and review the diff.[^copilot-docs]
5. Run the tests after each step.[^reed-2025]

## How it relates

[Research-Plan-Implement](research-plan-implement.md) is one way to run this with research written down first. [Spec-driven development](spec-driven-development.md) also puts a document before code.

## What changes with AI

- Tools build the pause in: a plan mode that proposes a plan before starting the work.[^claude-docs]
- A 2025 study reports that experienced developers using agents plan before implementing.[^huang-2025]
- **Our reading:** correcting a plan costs less than correcting the files changed from it.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^copilot-docs]: GitHub (n.d.). [Research, plan, and iterate on code changes with Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/research-plan-iterate). Primary source, accessed 2026-12-27.

[^claude-docs]: Anthropic (n.d.). [Common workflows](https://code.claude.com/docs/en/common-workflows). Primary source, accessed 2026-12-27.

[^reed-2025]: Harper Reed (2025). [My LLM codegen workflow atm](https://harper.blog/2025/02/16/my-llm-codegen-workflow-atm/). Primary source, accessed 2026-12-27.

[^huang-2025]: Ruanqianqian Huang, Avery Reyna, Sorin Lerner, Haijun Xia, Brian Hempel (2025). [Professional Software Developers Don’t Vibe, They Control: AI Agent Use for Coding in 2025](https://arxiv.org/abs/2512.14012). Field study or report, accessed 2026-12-27.
