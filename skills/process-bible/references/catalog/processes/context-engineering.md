# Context engineering

`context-engineering` · practice · Working with AI agents

Choosing what a model sees at each step, such as instructions, code, tools and history, so the next step can succeed.

* This page as Markdown: https://process-bible.koeda.me/processes/context-engineering.md
* Origin: No single originator (Tobi Lütke and Andrej Karpathy backed the name), 2025
* Starter kit: [Start context engineering](../kits/context-engineering.md)
* With AI (new): The term gained traction in mid-2025 as a better alternative to prompt engineering for filling a model's context.[^willison-2025]

## Words used here

| Word | What it means here |
|---|---|
| Context window | Everything the model holds about a session: instructions, files it reads and its own responses.[^claude-context] |
| Compaction | Replacing the conversation history with a summary to free room.[^claude-context] |
| Subagent | A helper agent with its own context window that does a task and returns a summary.[^claude-context] |
| Hooks | Commands the tool runs by itself at set points, used for rules you do not want left to the model's judgment.[^claude-practices] |
| Path-scoped rule | A rule that loads when the agent works with files that match its paths.[^claude-context] |

## What it solves

- **Too little and too much.** Böckeler calls for a balance in the amount of context, since too much lowers an agent's effectiveness and raises cost.[^bockeler-2026]
- **Repeated corrections.** Anything Claude cannot find by reading the repository, or that you have corrected twice, is worth writing down.[^claude-practices]

## What it does not solve

- **Guarantees.** An instruction in a prompt or instruction file is followed usually, not always, and rules with no exceptions belong in hooks.[^claude-practices]
- **A test for itself.** Böckeler writes that there are no unit tests for context engineering and warns of an illusion of control.[^bockeler-2026]
- **Position effects.** The abstract of a 2023 study reports that models did not use long inputs reliably, and often did best when the relevant information was at the start or end.[^liu-2023]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Long agent sessions in a large repository | fits | File reads and command output accumulate, and compaction, subagents and clearing manage them.[^claude-context] |
| A rule that matters in one folder only | fits | A path-scoped rule loads only when the agent works there.[^claude-practices] |
| Copying a setup from strangers | strains | Böckeler writes that it works a lot better inside a team than between strangers.[^bockeler-2026] |
| Adding instruction files without measuring | strains | A 2026 study found they did not generally raise task success.[^gloaguen-2026] |

## Strengths and weaknesses

- **Strength:** the 2026 study reports that agents tended to follow what context files said.[^gloaguen-2026]
- **Weakness:** the same study, on SWE-bench tasks and 138 further issues, found that context files did not generally improve task success and raised inference cost by over 20% on average, for generated and developer-written files. Developer-written files did better than generated ones, with a 2.4% average gain that was not statistically significant.[^gloaguen-2026]
- **Our reading:** write down what the model cannot discover, then check that it changes the result.

## How to adopt it

1. Keep the project instruction file short and limited to what the code cannot show.[^claude-practices]
2. Scope rules to the folders they apply to.[^claude-practices]
3. Give the agent a check it can run.[^claude-practices]
4. Clear the context between unrelated tasks.[^claude-context]
5. Build up rules gradually.[^bockeler-2026]

## How it goes wrong

- **The file grows until lines get lost.** Claude Code's documentation says a line may be ignored because the file is too long.[^claude-practices]
- **Overviews that add nothing.** The 2026 study found repository overviews not helpful.[^gloaguen-2026]
- **Rules that vanish.** After compaction, path-scoped rules and nested instruction files reload only when needed.[^claude-context]

## Problems it addresses

* `agent-context-overflow`: It keeps the context small by choosing what loads, compacting long sessions and sending large reads to subagents. (a study or report)[^claude-context]

## Problems it is named as not solving

* `ai-code-unchecked`: Instructions shape what a model is likely to do, and Böckeler warns that they give no certainty. (a study or report)[^bockeler-2026]

## The rows the chooser weighs

* Fits `who-writes-code=mostly-agents`: An agent working for long stretches reads files and tool output that pile up in its context. (a study or report)[^claude-context]
* Fits `work-type=ongoing-product`: A project has decisions and procedures that are not in its repository, which an agent cannot find by reading it. (a study or report)[^claude-practices]
* Strains `who-writes-code=people`: **Our reading:** With no model writing code, there is no context to manage.

## Relations

* this used-with [Agentic engineering](agentic-engineering.md): Updating what an agent reads is part of how Willison describes that practice.
* [Harness engineering](harness-engineering.md) used-with this: Instruction files are one part of a harness, next to tools and checks.
* [Multi-agent orchestration for coding](multi-agent-orchestration-for-coding.md) used-with this: Each agent gets its own context, and what it is told decides what it does.
* [Research-Plan-Implement](research-plan-implement.md) implements this: HumanLayer describes it as a workflow built around managing the context window.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^willison-2025]: Simon Willison (2025). [Context engineering](https://simonwillison.net/2025/Jun/27/context-engineering/). Commentary, accessed 2026-12-27.

[^bockeler-2026]: Birgitta Böckeler (2026). [Context Engineering for Coding Agents](https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html). Commentary, accessed 2026-12-27.

[^claude-practices]: Anthropic (n.d.). [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices). Primary source, accessed 2026-12-27.

[^claude-context]: Anthropic (n.d.). [Explore the context window](https://code.claude.com/docs/en/context-window). Primary source, accessed 2026-12-27.

[^liu-2023]: Nelson F. Liu, Kevin Lin, John Hewitt, Ashwin Paranjape, Michele Bevilacqua, Fabio Petroni, Percy Liang (2023). [Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/abs/2307.03172). Field study or report, accessed 2026-12-27.

[^gloaguen-2026]: Thibaud Gloaguen, Niels Mündler-Sasahara, Mark Niklas Müller, Veselin Raychev, Martin Vechev (2026). [Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?](https://arxiv.org/abs/2602.11988). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
