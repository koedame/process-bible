# BMad Method

`bmad-method` · framework · Working with AI agents · also called BMAD, BMAD-METHOD

An open framework of agent roles and workflows that makes product and design decisions explicit before and during AI-assisted coding.

* This page as Markdown: https://process-bible.koeda.me/processes/bmad-method.md
* Origin: BMad Code, 2025
* Starter kit: [Try the BMad Method](../kits/bmad-method.md)
* With AI (new): The proposer calls it the agile way to do AI-driven development, with specialist agents and workflows.[^bmad-repo]

## Words used here

| Word | What it means here |
|---|---|
| Ticket | The one place where BMad keeps what has been decided, from which each new coding session builds.[^bmad-how] **Our reading:** it is more than an entry in a queue. |
| Story | One complete, bounded piece of behavior facing the user, which you can verify end to end.[^bmad-how] |
| Epic | A capability that works, and can be shown, without the others. It holds one story or a few.[^bmad-how] **Our reading:** other methods often use it for any large item. |
| Persona | A specialist role that an agent plays, such as analyst or product owner, to guide decisions.[^bmad-how] **Our reading:** it is not a user persona from design work. |
| Skill | A named command you invoke inside the AI coding tool to run a specific job.[^bmad-how] |

## What it solves

The statements below are the proposer's own.[^bmad-repo]

- **Assumptions turned into code.** Coding assistants often do this, the README says, and BMad makes the important decisions explicit instead.[^bmad-repo]
- **Lost context between sessions.** Decisions are kept in one place, the ticket, so every new session builds from the same specification.[^bmad-how]
- **Too much ceremony for small work.** Small changes go straight to build, and larger work gets more planning.[^bmad-repo]
- **Uncertainty about what to do next.** A coordinating agent reads the project files and names the next step.[^bmad-how]

## What it does not solve

- **Our reading:** it does not show that the planned product is the one users need. Its activities work from what the team and the agents write down.
- **Measured results.** A comparison published in 2026 lists no independent academic evaluation of BMad, and rates the confidence in its evidence as medium.[^macedo-2026]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new product with several parts | fits | **Our reading:** shared documents give later sessions and teammates one source. |
| A weekend prototype or a small fix | fits | The proposer says small changes go straight to build.[^bmad-repo] |
| A very small app, planned in full | strains | One user had several planning files and no code after two days, then said they were switching to another tool.[^guillim-2026] |
| Teams sharing decisions across sessions | fits | The proposer says it scales to teams sharing product, architecture and ticket context.[^bmad-repo] |

The user's account is one person's experience with a single simple app.[^guillim-2026]

## Strengths and weaknesses

- **Strength:** the roles match those on a software team, such as analyst, product manager and architect, so the steps look familiar.[^macedo-2026]
- **Weakness:** the comparison says its effect depends on disciplined use and on independent empirical evaluation.[^macedo-2026]
- **Weakness:** moving from version 6 to 7 changes the workflow and the module names.[^bmad-repo]
- **Our reading:** the number of skills and agents is itself something a team has to learn.

## How to adopt it

1. Start with one small, self-contained build, as the getting-started guide does.[^bmad-first]
2. Give the developer agent a short request, answer its questions, and read the spec before approving it.[^bmad-first]
3. Add planning when risk is high, requirements are unclear, a technical contract is shared or several stakeholders are involved.[^bmad-how]
4. Mark stories done, then run a retrospective at the end of an epic.[^bmad-how]
5. **Our reading:** compare time to working code with your current way of working before adopting it widely.

## How it goes wrong

- **Planning that outgrows the task.** The user above had project, requirements, roadmap, architecture and story files before any code.[^guillim-2026]
- **Recurring risks in this family of frameworks.** The comparison names drift between specification and code, and excessive trust in generated artifacts.[^macedo-2026]
- **Our reading:** a team runs every workflow for every change, and stops reading the documents.

## Problems it addresses

* `agent-misses-intent`: The proposer states that its agents and workflows make important decisions explicit before assistants turn assumptions into code. (the proposer's own material)[^bmad-repo]
* `decisions-forgotten`: The proposer states that decisions are kept in one ticket, so each new session builds from the same specification. (the proposer's own material)[^bmad-how]

## Problems it is named as not solving

* `requirements-unstatable`: **Our reading:** Its planning records what the people involved can say, and cannot supply needs that nobody has found yet.

## The rows the chooser weighs

* Fits `work-type=new-product`: The proposer says it works from a weekend prototype upward and on new or existing codebases. (the proposer's own material)[^bmad-repo]

## Relations

* this used-with [Spec-driven development](spec-driven-development.md): Both keep a written specification that each coding session builds from.
* this reaction-to [Vibe coding](vibe-coding.md): The proposer contrasts it with assistants that turn unstated assumptions into code.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^bmad-repo]: BMad Code (n.d.). [BMAD-METHOD (README)](https://github.com/bmad-code-org/BMAD-METHOD). Primary source, accessed 2026-12-27.

[^bmad-how]: BMad Code (n.d.). [How BMad Works](https://docs.bmad-method.org/start/how-bmad-works/). Primary source, accessed 2026-12-27.

[^bmad-first]: BMad Code (n.d.). [Getting Started (BMad documentation)](https://docs.bmad-method.org/start/build-your-first-change/). Primary source, accessed 2026-12-27.

[^macedo-2026]: Sanderson Oliveira de Macedo (2026). [From Prompt to Process: a Process Taxonomy and Comparative Assessment of Frameworks Supporting AI Software Development Agents](https://arxiv.org/abs/2606.04967). Commentary, accessed 2026-12-27.

[^guillim-2026]: guillim (2026). [BMAD Method: Too Slow](https://guillim.github.io/ai/development/2026/02/08/bmad-method-disappointment.html). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
