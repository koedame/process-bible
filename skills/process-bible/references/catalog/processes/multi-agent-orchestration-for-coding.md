# Multi-agent orchestration for coding

`multi-agent-orchestration-for-coding` · workflow · Working with AI agents · also called parallel coding agents, agent teams

Split coding work among several agents that run at the same time, with roles, a way to assign tasks and a way to bring results together.

* This page as Markdown: https://process-bible.koeda.me/processes/multi-agent-orchestration-for-coding.md
* Origin: No single originator (Simon Willison gives one account), 2025
* Starter kit: [Start with parallel coding agents](../kits/multi-agent-orchestration-for-coding.md)
* With AI (new): Willison described a growing habit of running several coding agents at once in October 2025.[^willison-2025]

## Words used here

| Word | What it means here |
|---|---|
| Lead | In one vendor's design, the session that assigns tasks to the others.[^claude-teams] |
| Teammates | In the same design, the other agents, each with its own context window.[^claude-teams] |
| Subagents | Helpers inside one session that report back to the caller.[^claude-teams] |
| Context | **Our reading:** what one agent has read and been told, which is all it can draw on. Agents do not share it automatically. |
| Tokens | **Our reading:** the units of text by which model use is measured and often billed. |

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

## How to adopt it

1. Begin with work that writes no code, such as review or research.[^claude-teams]
2. Give each worker a self-contained task with a clear deliverable and its own files.[^claude-teams]
3. Start with a few workers. The vendor suggests three to five for most workflows.[^claude-teams]
4. Watch progress and redirect workers that drift.[^claude-teams]
5. **Our reading:** plan review capacity first, since unreviewed output is not finished work.

## How it goes wrong

- **Locks and waiting.** Cursor's first design let equal agents claim tasks through a shared file, and twenty agents slowed to the throughput of two or three.[^cursor-2026]
- **Timid work.** Without a hierarchy, its agents avoided hard tasks and made small, safe changes.[^cursor-2026]
- **Overwrites.** Two teammates editing one file can overwrite each other.[^claude-teams]
- **Missed commitments.** CooperBench found vague or ill-timed messages, broken commitments and wrong assumptions about others.[^cooperbench-2026]

## Problems it addresses

* `agent-context-overflow`: The vendor states that each teammate works in its own context window. (a study or report)[^claude-teams]

## Problems it is named as not solving

* `review-queues`: Willison writes that he is able to review and land only one significant change at once. (a study or report)[^willison-2025]
* `late-integration`: In a benchmark of two agents working on features that can conflict, merged work succeeded less often than one agent doing both. (a study or report)[^cooperbench-2026]

## The rows the chooser weighs

* Fits `who-writes-code=mostly-agents`: Cursor reports running hundreds of agents with planner and worker roles on long projects. (a study or report)[^cursor-2026]
* Strains `cost-of-late-change=high`: **Our reading:** Conflicting choices by agents can pass unseen until the parts are combined.

## Relations

* this used-with [Context engineering](context-engineering.md): Each agent gets its own context, and what it is told decides what it does.
* this alternative-to [Ralph loop](ralph-loop.md): Huntley wrote in 2025 that one looping process was enough and multi-agent designs were not needed at that stage.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^willison-2025]: Simon Willison (2025). [Embracing the parallel coding agent lifestyle](https://simonwillison.net/2025/Oct/5/parallel-coding-agents/). Primary source, accessed 2026-12-27.

[^claude-teams]: Anthropic (n.d.). [Orchestrate teams of Claude Code sessions](https://code.claude.com/docs/en/agent-teams). Primary source, accessed 2026-12-27.

[^cursor-2026]: Wilson Lin (2026). [Scaling long-running autonomous coding](https://cursor.com/en/blog/scaling-agents). Primary source, accessed 2026-12-27.

[^cognition-2025]: Walden Yan (2025). [Don't Build Multi-Agents](https://cognition.com/blog/dont-build-multi-agents). Commentary, accessed 2026-12-27.

[^cooperbench-2026]: Arpandeep Khatua, Hao Zhu, Peter Tran, Arya Prabhudesai, Frederic Sadrieh, Johann K. Lieberwirth, Xinkai Yu, Yicheng Fu, Michael J. Ryan, Jiaxin Pei, Diyi Yang (2026). [CooperBench: Why Coding Agents Cannot be Your Teammates Yet](https://arxiv.org/abs/2601.13295). Field study or report, accessed 2026-12-27.

[^parallact-2026]: Rishabh Mediratta, Lingyun Xiao, Peter Stone, Joydeep Biswas, Elias Stengel-Eskin (2026). [Decentralized Multi-Agent Coordination and Communication in Shared Codebases](https://arxiv.org/abs/2611.00314). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
