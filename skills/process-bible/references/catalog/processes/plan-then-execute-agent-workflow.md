# Plan-then-execute agent workflow

`plan-then-execute-agent-workflow` · workflow · Working with AI agents · also called plan mode, research-plan-iterate

Have the agent read the code and propose a plan, correct the plan, and only then let it change files.

* This page as Markdown: https://process-bible.koeda.me/processes/plan-then-execute-agent-workflow.md
* Origin: Harper Reed (described it), 2025
* Starter kit: [Starting plan-then-execute](../kits/plan-then-execute-agent-workflow.md)
* With AI (new): Coding tools build the step in, such as a plan mode that reads files and proposes before editing.[^claude-docs]

## Words used here

| Word | What it means here |
|---|---|
| Plan | The agent's written proposal of what it will change, which the person corrects before any file is edited.[^claude-docs][^copilot-docs] **Our reading:** it is not a project plan with dates and people. |
| Plan mode | A setting in Claude Code. The agent looks at the files and offers a plan first, and the work starts after that.[^claude-docs] |
| Diff | **Our reading:** the listing of lines added and removed by a change. |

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

## How to adopt it

1. Ask the agent about the part of the code you will change.[^copilot-docs]
2. Ask for a plan before changes.[^copilot-docs]
3. Iterate on the plan until it matches your intent.[^copilot-docs]
4. Implement the agreed plan and review the diff.[^copilot-docs]
5. Run the tests after each step.[^reed-2025]

## How it goes wrong

- **Our reading:** when the plan is approved unread, the step costs time and protects nothing.
- **Our reading:** if the work drifts, ask the agent which plan step it is on, and stop it when it has left the plan.
- **Speed outruns understanding.** Reed warns that you can suddenly find you are completely lost.[^reed-2025]

## Problems it addresses

* `agent-misses-intent`: The person reviews the proposed plan and iterates until it matches their intent, before any change is made. (a study or report)[^copilot-docs]

## Problems it is named as not solving

* `ai-code-unchecked`: **Our reading:** Approving a plan is not reading the code, which still has to be reviewed afterwards.

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: You can ask the agent about the repository and confirm assumptions before planning. (a study or report)[^copilot-docs]
* Fits `work-type=new-product`: Reed reports that the planning flow works well for greenfield code. (a study or report)[^reed-2025]
* Strains `team-count=several`: Reed calls these flows largely a solo endeavor and writes that with several people "bots collide". (a study or report)[^reed-2025]

## Relations

* this confused-with [Spec-driven development](spec-driven-development.md): Both write a document before code; this plan covers the change at hand.
* [Research-Plan-Implement](research-plan-implement.md) implements this: It is a form of planning before editing, with a written research stage in front.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^copilot-docs]: GitHub (n.d.). [Research, plan, and iterate on code changes with Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/research-plan-iterate). Primary source, accessed 2026-12-27.

[^claude-docs]: Anthropic (n.d.). [Common workflows](https://code.claude.com/docs/en/common-workflows). Primary source, accessed 2026-12-27.

[^reed-2025]: Harper Reed (2025). [My LLM codegen workflow atm](https://harper.blog/2025/02/16/my-llm-codegen-workflow-atm/). Primary source, accessed 2026-12-27.

[^huang-2025]: Ruanqianqian Huang, Avery Reyna, Sorin Lerner, Haijun Xia, Brian Hempel (2025). [Professional Software Developers Don’t Vibe, They Control: AI Agent Use for Coding in 2025](https://arxiv.org/abs/2512.14012). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
