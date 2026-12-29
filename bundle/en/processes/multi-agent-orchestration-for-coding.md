---
type: Process
title: Multi-agent orchestration for coding
description: Split coding work among several agents that run at the same time, with roles, a way to assign tasks and a way to bring results together.
x-pb-id: multi-agent-orchestration-for-coding
x-pb-kind: workflow
x-pb-layer: working-with-ai
x-pb-aliases: [parallel coding agents, agent teams]
x-pb-origin:
  by: [No single originator (Simon Willison gives one account)]
  year: 2025
  source: willison-2025
x-pb-relations:
  - to: context-engineering
    type: used-with
    note: Each agent gets its own context, and what it is told decides what it does.
  - to: ralph-loop
    type: alternative-to
    note: Huntley wrote in 2025 that one looping process was enough and multi-agent designs were not needed at that stage.
x-pb-solves:
  - problem: agent-context-overflow
    how: The vendor states that each teammate works in its own context window.
    evidence: field
    source: claude-teams
x-pb-does-not-solve:
  - problem: review-queues
    how: Willison writes that he is able to review and land only one significant change at once.
    evidence: field
    source: willison-2025
  - problem: late-integration
    how: In a benchmark of two agents working on features that can conflict, merged work succeeded less often than one agent doing both.
    evidence: field
    source: cooperbench-2026
x-pb-fit:
  - when: { who-writes-code: mostly-agents }
    effect: fits
    why: Cursor reports running hundreds of agents with planner and worker roles on long projects.
    evidence: field
    source: cursor-2026
  - when: { cost-of-late-change: high }
    effect: strains
    why: Conflicting choices by agents can pass unseen until the parts are combined.
    evidence: reading
x-pb-ai-era:
  status: new
  summary: Willison described a growing habit of running several coding agents at once in October 2025.
  source: willison-2025
x-pb-sources:
  - key: willison-2025
    title: Embracing the parallel coding agent lifestyle
    author: Simon Willison
    year: 2025
    url: https://simonwillison.net/2025/Oct/5/parallel-coding-agents/
    kind: primary
    accessed: 2026-12-27
  - key: claude-teams
    title: Orchestrate teams of Claude Code sessions
    author: Anthropic
    year: n.d.
    url: https://code.claude.com/docs/en/agent-teams
    kind: primary
    accessed: 2026-12-27
  - key: cursor-2026
    title: Scaling long-running autonomous coding
    author: Wilson Lin
    year: 2026
    url: https://cursor.com/en/blog/scaling-agents
    kind: primary
    accessed: 2026-12-27
  - key: cognition-2025
    title: Don't Build Multi-Agents
    author: Walden Yan
    year: 2025
    url: https://cognition.com/blog/dont-build-multi-agents
    kind: commentary
    accessed: 2026-12-27
  - key: cooperbench-2026
    title: "CooperBench: Why Coding Agents Cannot be Your Teammates Yet"
    author: [Arpandeep Khatua, Hao Zhu, Peter Tran, Arya Prabhudesai, Frederic Sadrieh, Johann K. Lieberwirth, Xinkai Yu, Yicheng Fu, Michael J. Ryan, Jiaxin Pei, Diyi Yang]
    year: 2026
    url: https://arxiv.org/abs/2601.13295
    kind: field
    accessed: 2026-12-27
  - key: parallact-2026
    title: Decentralized Multi-Agent Coordination and Communication in Shared Codebases
    author: [Rishabh Mediratta, Lingyun Xiao, Peter Stone, Joydeep Biswas, Elias Stengel-Eskin]
    year: 2026
    url: https://arxiv.org/abs/2611.00314
    kind: field
    accessed: 2026-12-27
x-pb-kit: multi-agent-orchestration-for-coding
x-pb-reviewed: 2026-12-27
---
Multi-agent orchestration for coding splits work among several agents that run at the same time. In one vendor's version, a lead session assigns tasks, and teammates with their own context windows work and report.[^claude-teams] **Our reading:** we found no standard, and the sources below disagree on whether to do it.

## At a glance

![A lead splits work among three workers, their results meet at a merge and a human review, and the review takes one change at a time](multi-agent-orchestration-for-coding.svg)

A lead or planner splits the work and hands tasks to workers that run at once.[^claude-teams][^cursor-2026] Their results have to be joined and checked. Review takes changes one at a time, as Willison describes it.[^willison-2025] The figure is schematic; its lengths are not measured.

## Words used here

| Word | What it means here |
|---|---|
| Lead | In one vendor's design, the session that assigns tasks to the others.[^claude-teams] |
| Teammates | In the same design, the other agents, each with its own context window.[^claude-teams] |
| Subagents | Helpers inside one session that report back to the caller.[^claude-teams] |
| Context | **Our reading:** what one agent has read and been told, which is all it can draw on. Agents do not share it automatically. |
| Tokens | **Our reading:** the units of text by which model use is measured and often billed. |

## Where it comes from

Willison wrote in October 2025 that he had been hearing from engineers who run several coding agents at once, and had begun to do it himself.[^willison-2025] Four months earlier, Walden Yan of Cognition had advised against multi-agent designs for serious applications, because agents that cannot see each other make conflicting choices.[^cognition-2025]

In January 2026 Cursor described an experiment with planners, workers and a judge that decides whether to continue.[^cursor-2026]

## What it solves

- **Work that asks little of the reviewer.** Willison lists research, explaining how code works and small maintenance tasks. He also lists real work that he has specified and directed carefully, which takes less effort to review.[^willison-2025]
- **Separate parts.** The vendor's guide names new modules with separate owners, competing debugging theories and changes across layers.[^claude-teams]
- **Very large runs.** Cursor reports that hundreds of agents pushed to one branch with few conflicts on a browser project. These are its own reports.[^cursor-2026]

## What it does not solve

- **Dependent work.** The vendor says that for sequential tasks, edits to the same file or many dependencies, one session or subagents work better.[^claude-teams]
- **Joining the work.** On a benchmark of over 600 tasks, two agents succeeded about 30% less often than one agent doing both tasks. The features can be built independently but may conflict without coordination.[^cooperbench-2026]
- **Contradictory requests.** On contradictory requirements, one setup passed 62% with a single agent given both. Two agents unaware of each other passed 16%.[^parallact-2026]
- **Review time.** Willison can focus on reviewing and landing only one significant change at a time.[^willison-2025]

**Our reading:** the two-agent results above come from agents with separate tasks and no planner, so they describe peers more than a planned team.[^cooperbench-2026][^parallact-2026]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Independent pieces of work | fits | The vendor says teams work best when teammates can operate independently.[^claude-teams] |
| Research or review from several angles | fits | It names research and review among the strongest uses.[^claude-teams] |
| Many dependencies or the same files | strains | It advises a single session or subagents instead.[^claude-teams] |
| A limited token budget | strains | Teams add coordination overhead and use significantly more tokens.[^claude-teams] |

## Strengths and weaknesses

- **Strength:** teammates can challenge each other's findings, which the guide recommends for unclear bugs.[^claude-teams]
- **Weakness:** cost rises with each agent.[^claude-teams]
- **Weakness:** Yan argues that decisions get scattered and context is not shared well enough.[^cognition-2025]
- **Unsettled:** Cursor and Yan reach different conclusions. Cursor's account is from January 2026 and Yan's from June 2025.[^cursor-2026][^cognition-2025]

## How it goes wrong

- **Locks and waiting.** Cursor's first design let equal agents claim tasks through a shared file, and twenty agents slowed to the throughput of two or three.[^cursor-2026]
- **Timid work.** Without a hierarchy, its agents avoided hard tasks and made small, safe changes.[^cursor-2026]
- **Overwrites.** Two teammates editing one file can overwrite each other.[^claude-teams]
- **Missed commitments.** CooperBench found vague or ill-timed messages, broken commitments and wrong assumptions about others.[^cooperbench-2026]

## How to adopt it

1. Begin with work that writes no code, such as review or research.[^claude-teams]
2. Give each worker a self-contained task with a clear deliverable and its own files.[^claude-teams]
3. Start with a few workers. The vendor suggests three to five for most workflows.[^claude-teams]
4. Watch progress and redirect workers that drift.[^claude-teams]
5. **Our reading:** plan review capacity first, since unreviewed output is not finished work.

## How it relates

The Ralph loop is the opposite choice, one process and one task per loop. **Our reading:** subagents inside one session are a lighter form, since they only report back to the caller.

## What changes with AI

**Our reading:** the practice exists because agents can run in parallel.

- Willison writes that review is the natural bottleneck, and that some tasks can still run in parallel without much extra attention.[^willison-2025]
- Cursor reports that model choice mattered for very long runs, and that different models did better in different roles.[^cursor-2026]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^willison-2025]: Simon Willison (2025). [Embracing the parallel coding agent lifestyle](https://simonwillison.net/2025/Oct/5/parallel-coding-agents/). Primary source, accessed 2026-12-27.

[^claude-teams]: Anthropic (n.d.). [Orchestrate teams of Claude Code sessions](https://code.claude.com/docs/en/agent-teams). Primary source, accessed 2026-12-27.

[^cursor-2026]: Wilson Lin (2026). [Scaling long-running autonomous coding](https://cursor.com/en/blog/scaling-agents). Primary source, accessed 2026-12-27.

[^cognition-2025]: Walden Yan (2025). [Don't Build Multi-Agents](https://cognition.com/blog/dont-build-multi-agents). Commentary, accessed 2026-12-27.

[^cooperbench-2026]: Arpandeep Khatua, Hao Zhu, Peter Tran, Arya Prabhudesai, Frederic Sadrieh, Johann K. Lieberwirth, Xinkai Yu, Yicheng Fu, Michael J. Ryan, Jiaxin Pei, Diyi Yang (2026). [CooperBench: Why Coding Agents Cannot be Your Teammates Yet](https://arxiv.org/abs/2601.13295). Field study or report, accessed 2026-12-27.

[^parallact-2026]: Rishabh Mediratta, Lingyun Xiao, Peter Stone, Joydeep Biswas, Elias Stengel-Eskin (2026). [Decentralized Multi-Agent Coordination and Communication in Shared Codebases](https://arxiv.org/abs/2611.00314). Field study or report, accessed 2026-12-27.
