# Agentic engineering

`agentic-engineering` · practice · Working with AI agents · also called vibe engineering

Professional software development with coding agents, in which the person stays responsible for design, checks and quality.

* This page as Markdown: https://process-bible.koeda.me/processes/agentic-engineering.md
* Origin: Simon Willison (describes the practice), 2025
* Starter kit: [Starting agentic engineering](../kits/agentic-engineering.md)
* With AI (new): Willison ties the practice to coding agents that run code, such as Claude Code in February 2025 and Codex CLI and Gemini CLI later that year.[^willison-2025]

## Words used here

| Word | What it means here |
|---|---|
| Coding agent | An agent that can both write and execute code.[^willison-guide] |
| Loop | The agent runs tools again and again until the goal you set is met.[^willison-guide] |
| Harnesses | **Our reading:** the programs and settings around the model that give it tools. Willison says to update them, with the instructions, so that an agent does not repeat a mistake.[^willison-guide] |
| Worktrees | **Our reading:** separate working copies of one Git repository, so that agents do not edit the same files. |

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

## How to adopt it

1. Make sure the repository has tests an agent can run.[^willison-2025]
2. State the problem at the right level of detail.[^willison-guide]
3. Review the plan, then the diffs.[^karpathy-ascent]
4. Write what went wrong into the instructions or the tooling.[^willison-guide]
5. Manage permissions and isolate worktrees.[^karpathy-ascent]

## How it goes wrong

- **Our reading:** if the agent may edit the tests that judge it, a green run proves less. Read the test changes too.
- **Our reading:** a long run without a checkpoint hides a wrong turn until it is expensive to undo.
- **Calling every use of a model vibe coding.** Willison warns that applying the term vibe coding to all model-written code is a mistake, since it describes unreviewed, prototype-quality work.[^willison-guide]

## Problems it addresses

* `ai-code-unchecked`: The person inspects diffs, writes tests and remains accountable for what ships. (the proposer's own material)[^karpathy-ascent]

## Problems it is named as not solving

* `review-queues`: Willison, who describes the practice, writes that he spends a lot of time on code review. (the proposer's own material)[^willison-2025]

## The rows the chooser weighs

* Fits `who-writes-code=mostly-agents`: The practice assumes agents write and run the code and the person directs and verifies them. (the proposer's own material)[^willison-guide]
* Fits `work-type=ongoing-product`: Karpathy calls it what serious teams need, where the quality bar of professional software still applies. (the proposer's own material)[^karpathy-ascent]
* Strains `who-writes-code=people`: **Our reading:** A team whose members type the code themselves has no agent loop to direct.

## Relations

* this reaction-to [Vibe coding](vibe-coding.md): Willison proposed a name for accountable agent work because vibe coding meant fast, loose work.
* this used-with [Test-Driven Development](test-driven-development.md): Willison lists automated testing, ideally test-first, among the practices that agents reward.
* [Context engineering](context-engineering.md) used-with this: Updating what an agent reads is part of how Willison describes that practice.

## Comparisons, combinations and tools

* Comparison: [Vibe coding, spec-driven development and agentic engineering](../compare/ai-coding-approaches.md)

## Sources

[^willison-2025]: Simon Willison (2025). [Vibe engineering](https://simonwillison.net/2025/Oct/7/vibe-engineering/). Primary source, accessed 2026-12-27.

[^willison-guide]: Simon Willison (n.d.). [What is agentic engineering? (Agentic Engineering Patterns)](https://simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/). Primary source, accessed 2026-12-27.

[^karpathy-ascent]: Andrej Karpathy (2026). [Sequoia Ascent 2026 summary](https://karpathy.bearblog.dev/sequoia-ascent-2026/). Primary source, accessed 2026-12-27.

[^huang-2025]: Ruanqianqian Huang, Avery Reyna, Sorin Lerner, Haijun Xia, Brian Hempel (2025). [Professional Software Developers Don’t Vibe, They Control: AI Agent Use for Coding in 2025](https://arxiv.org/abs/2512.14012). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
