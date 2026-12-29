---
type: Process
title: Research-Plan-Implement
description: Run a task in three stages, each starting from a short written result of the one before, so the model's context stays small.
x-pb-id: research-plan-implement
x-pb-kind: workflow
x-pb-layer: working-with-ai
x-pb-aliases: [frequent intentional compaction]
x-pb-origin:
  by: [HumanLayer]
  year: 2025
  source: humanlayer-ace
x-pb-relations:
  - to: plan-then-execute-agent-workflow
    type: implements
    note: It is a form of planning before editing, with a written research stage in front.
  - to: context-engineering
    type: implements
    note: HumanLayer describes it as a workflow built around managing the context window.
x-pb-solves:
  - problem: agent-context-overflow
    how: Progress is compacted into a file between stages, keeping the context window in a target range.
    evidence: origin
    source: humanlayer-ace
x-pb-does-not-solve:
  - problem: knowledge-silos
    how: The author reports a failure where research was too shallow and says you probably need at least one expert in the codebase.
    evidence: origin
    source: humanlayer-ace
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: The author aims it at large existing codebases and hard problems.
    evidence: origin
    source: humanlayer-ace
  - when: { work-type: new-product }
    effect: strains
    why: With no existing code there is little for the research stage to read.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: The method depends on a person engaged enough to correct the research and plan.
    evidence: reading
x-pb-ai-era:
  status: new
  summary: It was built for models that keep nothing between calls, where the context window is the main lever a user has.
  source: humanlayer-ace
x-pb-sources:
  - key: humanlayer-ace
    title: Advanced Context Engineering for Coding Agents
    author: HumanLayer
    year: 2025
    url: https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md
    kind: primary
    accessed: 2026-12-27
x-pb-kit: research-plan-implement
x-pb-reviewed: 2026-12-27
---
Research-Plan-Implement splits a coding task into three stages: understand the code, write the exact steps, then carry them out.[^humanlayer-ace] Each stage hands a written document to the next, so that the next can start with a small context.[^humanlayer-ace]

## At a glance

![The share of the context window in use rises and is cut back three times, once for research, once for planning and once for implementing, with a person checking the research and the plan between them](research-plan-implement.svg)

The figure shows the idea behind the stages: keep the context window between about 40% and 60% full, depending on how complex the problem is, and write the result of a stage into a file before starting the next. People review the research and the plan, where the author says a mistake costs most.[^humanlayer-ace] The levels in the figure are schematic.

## Words used here

| Word | What it means here |
|---|---|
| Context window | What the model is given for its next step. The author calls it the only lever a user has on the quality of the output.[^humanlayer-ace] |
| Compaction | Distilling what has filled the window into a structured document.[^humanlayer-ace] |
| Research | The first stage: finding the files, the flow and the likely cause in the code.[^humanlayer-ace] **Our reading:** it is not user or market research. |
| Phase | **Our reading:** one of the ordered parts of a plan, implemented and checked before the next. |

## Where it comes from

The text is by HumanLayer, a company that also builds tools for this kind of work, and it draws on a talk at Y Combinator on 20 August.[^humanlayer-ace] The author calls the approach frequent intentional compaction, and says research is sometimes skipped and sometimes repeated.[^humanlayer-ace]

Its stated goals were working in existing codebases, solving complex problems, avoiding poor code and keeping the team in step.[^humanlayer-ace]

## What it solves

- **A context full of noise.** Searching files, following the code, edits, test output and tool results all fill the window.[^humanlayer-ace]
- **Errors that multiply.** The author argues that one wrong line in a plan can turn into hundreds of wrong lines of code, and one wrong line of research into thousands.[^humanlayer-ace]
- **Losing touch with the codebase.** The author adopts Blake Smith's view that code review is mainly about keeping people aligned, and finds a 200-line plan easier to review than 2,000 lines of code.[^humanlayer-ace]

## What it does not solve

- **Thinking.** The author writes that you have to engage with your task or it will not work.[^humanlayer-ace]
- **Deep unfamiliarity.** An attempt to remove Hadoop dependencies from parquet-java failed because research did not go deep enough.[^humanlayer-ace]
- **Cost.** The text reports a team of three averaging about $12,000 a month on Opus.[^humanlayer-ace]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A large existing codebase | fits | The author shows it on a 300,000-line Rust project.[^humanlayer-ace] |
| A complex change spanning many files | fits | Solving complex problems is one of the four goals the author sets.[^humanlayer-ace] |
| Nobody on the task knows the codebase | strains | The author says you probably need at least one expert in the codebase.[^humanlayer-ace] |
| Most teams | strains | The author says it probably is not the right approach for most teams.[^humanlayer-ace] |

## Strengths and weaknesses

- **Strength:** in one example a research-based plan fixed a bug at a better place in the code.[^humanlayer-ace]
- **Strength:** two people report shipping 35,000 lines in about 7 hours, 3 on research and plans and 4 on implementation; one of the two changes was merged and the other was still open at the time of writing.[^humanlayer-ace]
- **Weakness:** these are the author's own accounts, from a company that builds tools for this.[^humanlayer-ace]
- **Our reading:** the sources give no controlled comparison, only one side-by-side example.
- **Our reading:** a weakness is the overhead. Written research and a plan, each to be reviewed, come before the code, which is more than a small change repays.

## How it goes wrong

- **Shallow research.** The plan is then built on a wrong picture, as in the failed dependency removal.[^humanlayer-ace]
- **Our reading:** without human review, one stage passes its mistakes to the next.
- **Our reading:** when the context fills anyway, restart from the written result instead of carrying on in a crowded session.

## How to adopt it

1. Ask for research on the files, the flow and the likely cause, written to a file.[^humanlayer-ace]
2. Read it, and discard it if it is wrong.[^humanlayer-ace]
3. Ask for a plan with exact steps, files and how each phase is verified.[^humanlayer-ace]
4. Implement phase by phase; for complex work, write progress back into the plan.[^humanlayer-ace]
5. **Our reading:** start with one change where you know the code, so you can judge the research.

## How it relates

**Our reading:** it is a way to run [Plan-then-execute](plan-then-execute-agent-workflow.md). It applies [Context engineering](context-engineering.md) to a whole task.[^humanlayer-ace]

## What changes with AI

- The author describes models as stateless, so the context window is the lever a user controls.[^humanlayer-ace]
- The author ranks wrong information as worse than missing information, and missing information as worse than noise.[^humanlayer-ace]
- **Our reading:** larger windows may change the target range, but not the value of reviewing a short plan.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^humanlayer-ace]: HumanLayer (2025). [Advanced Context Engineering for Coding Agents](https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md). Primary source, accessed 2026-12-27.
