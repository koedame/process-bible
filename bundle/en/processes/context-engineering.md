---
type: Process
title: Context engineering
description: Choosing what a model sees at each step, such as instructions, code, tools and history, so the next step can succeed.
x-pb-id: context-engineering
x-pb-kind: practice
x-pb-layer: working-with-ai
x-pb-origin:
  by: [No single originator (Tobi Lütke and Andrej Karpathy backed the name)]
  year: 2025
  source: lutke-post
x-pb-relations:
  - to: agentic-engineering
    type: used-with
    note: Updating what an agent reads is part of how Willison describes that practice.
x-pb-solves:
  - problem: agent-context-overflow
    how: It keeps the context small by choosing what loads, compacting long sessions and sending large reads to subagents.
    evidence: field
    source: claude-context
x-pb-does-not-solve:
  - problem: ai-code-unchecked
    how: Instructions shape what a model is likely to do, and Böckeler warns that they give no certainty.
    evidence: field
    source: bockeler-2026
x-pb-fit:
  - when: { who-writes-code: mostly-agents }
    effect: fits
    why: An agent working for long stretches reads files and tool output that pile up in its context.
    evidence: field
    source: claude-context
  - when: { work-type: ongoing-product }
    effect: fits
    why: A project has decisions and procedures that are not in its repository, which an agent cannot find by reading it.
    evidence: field
    source: claude-practices
  - when: { who-writes-code: people }
    effect: strains
    why: With no model writing code, there is no context to manage.
    evidence: reading
x-pb-ai-era:
  status: new
  summary: The term gained traction in mid-2025 as a better alternative to prompt engineering for filling a model's context.
  source: willison-2025
x-pb-sources:
  - key: lutke-post
    title: Post on X preferring the term "context engineering"
    author: Tobi Lütke
    year: 2025
    url: https://x.com/tobi/status/1935533422589399127
    kind: primary
    accessed: 2026-12-27
  - key: karpathy-post
    title: Post on X backing the term "context engineering"
    author: Andrej Karpathy
    year: 2025
    url: https://x.com/karpathy/status/1937902205765607626
    kind: primary
    accessed: 2026-12-27
  - key: willison-2025
    title: Context engineering
    author: Simon Willison
    year: 2025
    url: https://simonwillison.net/2025/Jun/27/context-engineering/
    kind: commentary
    accessed: 2026-12-27
  - key: bockeler-2026
    title: Context Engineering for Coding Agents
    author: Birgitta Böckeler
    year: 2026
    url: https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html
    kind: commentary
    accessed: 2026-12-27
  - key: claude-practices
    title: Best practices for Claude Code
    author: Anthropic
    year: n.d.
    url: https://code.claude.com/docs/en/best-practices
    kind: primary
    accessed: 2026-12-27
  - key: claude-context
    title: Explore the context window
    author: Anthropic
    year: n.d.
    url: https://code.claude.com/docs/en/context-window
    kind: primary
    accessed: 2026-12-27
  - key: liu-2023
    title: "Lost in the Middle: How Language Models Use Long Contexts"
    author: [Nelson F. Liu, Kevin Lin, John Hewitt, Ashwin Paranjape, Michele Bevilacqua, Fabio Petroni, Percy Liang]
    year: 2023
    url: https://arxiv.org/abs/2307.03172
    kind: field
    accessed: 2026-12-27
  - key: gloaguen-2026
    title: "Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?"
    author: [Thibaud Gloaguen, Niels Mündler-Sasahara, Mark Niklas Müller, Veselin Raychev, Martin Vechev]
    year: 2026
    url: https://arxiv.org/abs/2602.11988
    kind: field
    accessed: 2026-12-27
x-pb-kit: context-engineering
x-pb-reviewed: 2026-12-27
---
Context engineering is curating what a model sees so that you get a better result, in the words of Bharani Subramaniam as quoted by Böckeler.[^bockeler-2026] Karpathy calls it "the delicate art and science of filling the context window with just the right information for the next step".[^karpathy-post]

## At a glance

![A context window fills step by step with instructions, files and tool output, a subagent reads elsewhere and returns only a summary, and compaction shrinks the history before work goes on](context-engineering.svg)

The figure shows a long session. Instructions and tool names load before you type, each file read adds to the context, a subagent does large reads in its own window and returns a summary, and compaction replaces the history with a summary.[^claude-context] The sizes drawn are schematic.

## Words used here

| Word | What it means here |
|---|---|
| Context window | Everything the model holds about a session: instructions, files it reads and its own responses.[^claude-context] |
| Compaction | Replacing the conversation history with a summary to free room.[^claude-context] |
| Subagent | A helper agent with its own context window that does a task and returns a summary.[^claude-context] |
| Hooks | Commands the tool runs by itself at set points, used for rules you do not want left to the model's judgment.[^claude-practices] |
| Path-scoped rule | A rule that loads when the agent works with files that match its paths.[^claude-context] |

## Where it comes from

In June 2025 Lütke wrote that he preferred the term to prompt engineering, as the art of providing all the context for a task to be plausibly solvable.[^lutke-post] Days later Karpathy agreed, listing task descriptions, examples, retrieved data, tools, state and history among what goes into the context.[^karpathy-post] Willison quoted both posts and wrote that he thought the term might stick, because its plain reading is close to what it means.[^willison-2025]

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

## How it goes wrong

- **The file grows until lines get lost.** Claude Code's documentation says a line may be ignored because the file is too long.[^claude-practices]
- **Overviews that add nothing.** The 2026 study found repository overviews not helpful.[^gloaguen-2026]
- **Rules that vanish.** After compaction, path-scoped rules and nested instruction files reload only when needed.[^claude-context]

## How to adopt it

1. Keep the project instruction file short and limited to what the code cannot show.[^claude-practices]
2. Scope rules to the folders they apply to.[^claude-practices]
3. Give the agent a check it can run.[^claude-practices]
4. Clear the context between unrelated tasks.[^claude-context]
5. Build up rules gradually.[^bockeler-2026]

## How it relates

[Agentic engineering](agentic-engineering.md) uses it to carry lessons into the next session. [Research-Plan-Implement](research-plan-implement.md) organizes a task around it.

## What changes with AI

- Tools now offer several ways to load context: project files, rules, skills, subagents and MCP servers.[^bockeler-2026]
- **Our reading:** larger windows make room for more, but what a model reads still shapes what it does.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^lutke-post]: Tobi Lütke (2025). [Post on X preferring the term "context engineering"](https://x.com/tobi/status/1935533422589399127). Primary source, accessed 2026-12-27.

[^karpathy-post]: Andrej Karpathy (2025). [Post on X backing the term "context engineering"](https://x.com/karpathy/status/1937902205765607626). Primary source, accessed 2026-12-27.

[^willison-2025]: Simon Willison (2025). [Context engineering](https://simonwillison.net/2025/Jun/27/context-engineering/). Commentary, accessed 2026-12-27.

[^bockeler-2026]: Birgitta Böckeler (2026). [Context Engineering for Coding Agents](https://martinfowler.com/articles/exploring-gen-ai/context-engineering-coding-agents.html). Commentary, accessed 2026-12-27.

[^claude-practices]: Anthropic (n.d.). [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices). Primary source, accessed 2026-12-27.

[^claude-context]: Anthropic (n.d.). [Explore the context window](https://code.claude.com/docs/en/context-window). Primary source, accessed 2026-12-27.

[^liu-2023]: Nelson F. Liu, Kevin Lin, John Hewitt, Ashwin Paranjape, Michele Bevilacqua, Fabio Petroni, Percy Liang (2023). [Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/abs/2307.03172). Field study or report, accessed 2026-12-27.

[^gloaguen-2026]: Thibaud Gloaguen, Niels Mündler-Sasahara, Mark Niklas Müller, Veselin Raychev, Martin Vechev (2026). [Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?](https://arxiv.org/abs/2602.11988). Field study or report, accessed 2026-12-27.
