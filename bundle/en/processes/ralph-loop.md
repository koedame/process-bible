---
type: Process
title: Ralph loop
description: Run a coding agent again and again on the same prompt, one task per run, with a plan file and fast checks carrying the work forward.
x-pb-id: ralph-loop
x-pb-kind: workflow
x-pb-layer: working-with-ai
x-pb-aliases: [Ralph, Ralph Wiggum technique]
x-pb-origin:
  by: [Geoffrey Huntley]
  year: 2025
  source: huntley-ralph
x-pb-relations:
  - to: harness-engineering
    type: used-with
    note: Huntley tunes the prompt when the loop goes wrong.
  - to: spec-driven-development
    type: used-with
    note: Each loop loads the same plan file and specification files.
  - to: vibe-coding
    type: confused-with
    note: Huntley calls it hands-off vibe coding, but adds specifications to steer it, and type checks and tests as back pressure.
x-pb-solves:
  - problem: agent-context-overflow
    how: Huntley's loop starts each iteration with a new context window and reloads the plan and specifications.
    evidence: origin
    source: huntley-ralph
x-pb-does-not-solve:
  - problem: main-branch-breaks
    how: Huntley reports waking up to a broken codebase and then deciding whether to reset or to repair.
    evidence: origin
    source: huntley-ralph
  - problem: regressions
    how: In one benchmark configuration, the Ralph loop still recorded 0.17 regression events per run.
    evidence: field
    source: loopsbench-2026
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: Huntley proposes it for starting new projects, expecting to get about 90% done.
    evidence: origin
    source: huntley-ralph
  - when: { work-type: ongoing-product }
    effect: strains
    why: Huntley writes that there is no way he would use it in an existing code base.
    evidence: origin
    source: huntley-ralph
  - when: { who-writes-code: mostly-agents }
    effect: fits
    why: The loop runs an agent on its own, with a person watching and tuning.
    evidence: origin
    source: huntley-loop
x-pb-ai-era:
  status: new
  summary: Huntley published the technique in July 2025 as a Bash loop that feeds a coding agent the same prompt file.
  source: huntley-ralph
x-pb-sources:
  - key: huntley-ralph
    title: Ralph Wiggum as a "software engineer"
    author: Geoffrey Huntley
    year: 2025
    url: https://ghuntley.com/ralph/
    kind: primary
    accessed: 2026-12-27
  - key: huntley-loop
    title: everything is a ralph loop
    author: Geoffrey Huntley
    year: 2026
    url: https://ghuntley.com/loop/
    kind: primary
    accessed: 2026-12-27
  - key: loopsbench-2026
    title: "LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation"
    author: [Han Li, Zhemin Fang, Rili Feng, Yingqi Zhao, Jiaheng Liu, Pengfei Gao, He Ye, Dayi Lin, Qingwei Lin, Saravan Rajmohan, Dongmei Zhang]
    year: 2026
    url: https://arxiv.org/abs/2608.00267
    kind: field
    accessed: 2026-12-27
x-pb-kit: ralph-loop
x-pb-reviewed: 2026-12-27
---
The Ralph loop is, in its proposer's words, "a Bash loop" that feeds a coding agent the same prompt file again and again.[^huntley-ralph] Geoffrey Huntley published it in 2025. Each run does one task, and files in the repository carry the work to the next run.

## At a glance

![Four passes over time. In each, the context window fills from empty with the plan and specifications and one task, meets the fast checks, and falls back to empty. Below, the files stay: commits are added only by passes whose tests pass, the third is rejected, and a person tunes the prompt before the fourth](ralph-loop.svg)

Each pass starts with a new context window and loads the plan and specification files. The agent picks one task, does it, runs checks and commits passing work. A person watches and tunes the prompt when the loop goes wrong.[^huntley-ralph] The context does not reach the next pass; what is written in the repository does.[^huntley-ralph] The figure is schematic: the number of passes, the rejected one and the moment of tuning are illustrations. The record read for this page is thin: the proposer's two posts and one benchmark that includes the loop.

## Words used here

| Word | What it means here |
|---|---|
| Loop | One pass of the script that reruns the agent: a fresh context window and one task. Huntley calls the whole technique a Bash loop.[^huntley-ralph] |
| Back pressure | Whatever rejects bad generated code, such as type checks and tests.[^huntley-ralph] **Our reading:** in data systems the same words mean a slow consumer holding back a fast producer. |
| Specifications | Files, one for each specification, that set out what to build. They are formed in a conversation with the agent.[^huntley-ralph] |
| Subagents | Helper agents that do costly work, such as searching files, so the main context window stays small.[^huntley-ralph] |
| Greenfield | **Our reading:** a project started from nothing, with no existing code. |

## Where it comes from

Huntley described Ralph on July 14, 2025, with the loop `while :; do cat PROMPT.md | claude-code ; done`.[^huntley-ralph] He also wrote there that Ralph is monolithic: one process in one repository doing one task per loop. He contrasted it with multi-agent designs, which he said were not needed at that stage. His January 2026 post repeats the passage.[^huntley-ralph][^huntley-loop]

## What it solves

These are the proposer's claims about his own use.[^huntley-ralph]

- **Context that fills up.** The plan and specifications are loaded again each loop, and costly work is pushed to subagents.[^huntley-ralph]
- **Unattended progress on new code.** He claims that it "can replace the majority of outsourcing at most companies for greenfield projects". This is his claim, not a measured result.[^huntley-ralph]
- **Back pressure.** Types, tests, static analyzers and security scanners can reject bad code, as long as the loop stays fast.[^huntley-ralph]

## What it does not solve

- **Broken code.** He reports waking to a broken codebase and choosing between a hard reset and more prompting.[^huntley-ralph]
- **Engineering judgment.** He writes that engineers are still needed, and that the results need senior expertise.[^huntley-ralph]
- **Duplicate work.** A code search can wrongly report that something is not implemented, which he calls the technique's weak point.[^huntley-ralph]
- **Long dependent work.** In one benchmark, the Ralph run covered 102 scheduled long tasks and resolved 7.84% of them.[^loopsbench-2026]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new project started from nothing | fits | Huntley proposes it for greenfield work and expects about 90% completion.[^huntley-ralph] |
| An existing codebase | strains | He writes that there is no way he would use it there.[^huntley-ralph] |
| Fast tests and type checks exist | fits | They act as back pressure on generated code.[^huntley-ralph] |
| Tasks with many dependencies | strains | **Our reading:** dependent work may be hard for it. On the benchmark's long dependent tasks, no run in the table resolved more than 24.11%, and the Ralph run resolved 7.84%.[^loopsbench-2026] |

## Strengths and weaknesses

- **Strength, as proposed:** it is simple, one loop, one prompt file and a repository.[^huntley-ralph]
- **Weakness:** it depends on continual tuning by someone who watches what the model does.[^huntley-ralph]
- **The benchmark's numbers:** Ralph ran 13.24 context-budget rounds on average and resolved 7.84%. Other configurations in the same table resolved 17.65% to 24.11%.[^loopsbench-2026]
- **Read with care:** the table's configurations used different models, so the gap does not isolate the loop. The authors say the values describe the evaluated configurations.[^loopsbench-2026]

## How it goes wrong

- **Placeholders.** The prompt tells the agent not to write them, because it tends to.[^huntley-ralph]
- **Wrong specifications.** He found a month in that his lexer specification defined a keyword twice, wasting much time.[^huntley-ralph]
- **Too many tasks per loop.** When it goes off the rails, narrow it to one item.[^huntley-ralph]
- **A stale plan.** He throws the to-do list away and has a planning loop rebuild it.[^huntley-ralph]

## How to adopt it

**Our reading:** start in a throwaway repository, with no access to production or secrets, and a budget limit.

1. Write the specifications through a conversation with the agent, one per file.[^huntley-ralph]
2. Keep a plan file, and ask for one item per loop.[^huntley-ralph]
3. Add fast checks as back pressure.[^huntley-ralph]
4. Watch the loop, and add a line to the prompt when it repeats a mistake.[^huntley-ralph]
5. **Our reading:** review the result before anyone depends on it. The proposer's example prompt lets the agent commit and push.[^huntley-ralph]

## How it relates

Harness engineering is the same habit of fixing what surrounds the model. Spec-driven development supplies the files each loop reads. **Our reading:** the loop differs from vibe coding in its checks, though both can leave code unread.

## What changes with AI

**Our reading:** the technique exists because of coding agents.

- The proposer's loop depends on an agent that can run tools without a tool-call cap.[^huntley-ralph]
- A 2026 benchmark treats the loop as one of several ways to keep an agent working, and compares it with built-in goal modes.[^loopsbench-2026]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^huntley-ralph]: Geoffrey Huntley (2025). [Ralph Wiggum as a "software engineer"](https://ghuntley.com/ralph/). Primary source, accessed 2026-12-27.

[^huntley-loop]: Geoffrey Huntley (2026). [everything is a ralph loop](https://ghuntley.com/loop/). Primary source, accessed 2026-12-27.

[^loopsbench-2026]: Han Li, Zhemin Fang, Rili Feng, Yingqi Zhao, Jiaheng Liu, Pengfei Gao, He Ye, Dayi Lin, Qingwei Lin, Saravan Rajmohan, Dongmei Zhang (2026). [LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation](https://arxiv.org/abs/2608.00267). Field study or report, accessed 2026-12-27.
