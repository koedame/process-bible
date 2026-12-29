# Ralph loop

`ralph-loop` · workflow · Working with AI agents · also called Ralph, Ralph Wiggum technique

Run a coding agent again and again on the same prompt, one task per run, with a plan file and fast checks carrying the work forward.

* This page as Markdown: https://process-bible.koeda.me/processes/ralph-loop.md
* Origin: Geoffrey Huntley, 2025
* Starter kit: [Start a Ralph loop](../kits/ralph-loop.md)
* With AI (new): Huntley published the technique in July 2025 as a Bash loop that feeds a coding agent the same prompt file.[^huntley-ralph]

## Words used here

| Word | What it means here |
|---|---|
| Loop | One pass of the script that reruns the agent: a fresh context window and one task. Huntley calls the whole technique a Bash loop.[^huntley-ralph] |
| Back pressure | Whatever rejects bad generated code, such as type checks and tests.[^huntley-ralph] **Our reading:** in data systems the same words mean a slow consumer holding back a fast producer. |
| Specifications | Files, one for each specification, that set out what to build. They are formed in a conversation with the agent.[^huntley-ralph] |
| Subagents | Helper agents that do costly work, such as searching files, so the main context window stays small.[^huntley-ralph] |
| Greenfield | **Our reading:** a project started from nothing, with no existing code. |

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

## How to adopt it

**Our reading:** start in a throwaway repository, with no access to production or secrets, and a budget limit.

1. Write the specifications through a conversation with the agent, one per file.[^huntley-ralph]
2. Keep a plan file, and ask for one item per loop.[^huntley-ralph]
3. Add fast checks as back pressure.[^huntley-ralph]
4. Watch the loop, and add a line to the prompt when it repeats a mistake.[^huntley-ralph]
5. **Our reading:** review the result before anyone depends on it. The proposer's example prompt lets the agent commit and push.[^huntley-ralph]

## How it goes wrong

- **Placeholders.** The prompt tells the agent not to write them, because it tends to.[^huntley-ralph]
- **Wrong specifications.** He found a month in that his lexer specification defined a keyword twice, wasting much time.[^huntley-ralph]
- **Too many tasks per loop.** When it goes off the rails, narrow it to one item.[^huntley-ralph]
- **A stale plan.** He throws the to-do list away and has a planning loop rebuild it.[^huntley-ralph]

## Problems it addresses

* `agent-context-overflow`: Huntley's loop starts each iteration with a new context window and reloads the plan and specifications. (the proposer's own material)[^huntley-ralph]

## Problems it is named as not solving

* `main-branch-breaks`: Huntley reports waking up to a broken codebase and then deciding whether to reset or to repair. (the proposer's own material)[^huntley-ralph]
* `regressions`: In one benchmark configuration, the Ralph loop still recorded 0.17 regression events per run. (a study or report)[^loopsbench-2026]

## The rows the chooser weighs

* Fits `work-type=new-product`: Huntley proposes it for starting new projects, expecting to get about 90% done. (the proposer's own material)[^huntley-ralph]
* Strains `work-type=ongoing-product`: Huntley writes that there is no way he would use it in an existing code base. (the proposer's own material)[^huntley-ralph]
* Fits `who-writes-code=mostly-agents`: The loop runs an agent on its own, with a person watching and tuning. (the proposer's own material)[^huntley-loop]

## Relations

* this used-with [Harness engineering](harness-engineering.md): Huntley tunes the prompt when the loop goes wrong.
* this used-with [Spec-driven development](spec-driven-development.md): Each loop loads the same plan file and specification files.
* this confused-with [Vibe coding](vibe-coding.md): Huntley calls it hands-off vibe coding, but adds specifications to steer it, and type checks and tests as back pressure.
* [Multi-agent orchestration for coding](multi-agent-orchestration-for-coding.md) alternative-to this: Huntley wrote in 2025 that one looping process was enough and multi-agent designs were not needed at that stage.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^huntley-ralph]: Geoffrey Huntley (2025). [Ralph Wiggum as a "software engineer"](https://ghuntley.com/ralph/). Primary source, accessed 2026-12-27.

[^huntley-loop]: Geoffrey Huntley (2026). [everything is a ralph loop](https://ghuntley.com/loop/). Primary source, accessed 2026-12-27.

[^loopsbench-2026]: Han Li, Zhemin Fang, Rili Feng, Yingqi Zhao, Jiaheng Liu, Pengfei Gao, He Ye, Dayi Lin, Qingwei Lin, Saravan Rajmohan, Dongmei Zhang (2026). [LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation](https://arxiv.org/abs/2608.00267). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
