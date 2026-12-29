# Spec-driven development

`spec-driven-development` · workflow · Working with AI agents · also called SDD, GitHub Spec Kit workflow, Kiro specs

Writing a specification first and having an agent plan and write the code from it, checking each stage.

* This page as Markdown: https://process-bible.koeda.me/processes/spec-driven-development.md
* Origin: No single originator (GitHub Spec Kit is one account), 2025
* Starter kit: [Starting spec-driven development](../kits/spec-driven-development.md)
* With AI (new): The name now refers to specifications that guide coding agents, and Böckeler writes in 2025 that its definition is still in flux.[^bockeler-2025]

## What people mean by it

Birgitta Böckeler wrote in 2025 that the term is not well defined yet and has already spread in meaning.[^bockeler-2025] All the approaches she found write a spec first. They differ in what happens to it afterwards.[^bockeler-2025]

| What "we do spec-driven development" can mean | How to tell | What to expect |
|---|---|---|
| Spec-first: a spec is written and used for the task at hand | Nobody updates it after the task | The least that every approach she found does[^bockeler-2025] |
| Spec-anchored: the spec is kept and used as the feature changes | A later change starts by editing the spec | **Our reading:** someone has to keep the spec true.[^bockeler-2025] |
| Spec-as-source: people edit only the spec | Nobody edits the code by hand | **Our reading:** trust in the generated code has to be high.[^bockeler-2025] |
| A detailed prompt | The "spec" is the request typed to the agent | She has heard people use "spec" this way.[^bockeler-2025] |

**Our reading:** ask what happens to the spec when the code changes next month, and who edits it.

## Words used here

| Word | What it means here |
|---|---|
| Spec | A structured document, or a set of them, in natural language that describes what the software should do and guides the agent.[^bockeler-2025] **Our reading:** a reader from hardware or contracting may expect a fixed, signed-off document. |
| Constitution | In Spec Kit, the high-level principles that are meant to apply to every change.[^bockeler-2025] She describes it as a very powerful rules file.[^bockeler-2025] |
| Tasks | Small pieces of work, broken down from the spec and the plan, each of which can be implemented and tested alone.[^github-blog] |
| Gate | **Our reading:** the point where a person checks one document or task before work moves on. |
| Converged | What Spec Kit's convergence step reports when the work has converged; until then implementing repeats.[^speckit-readme] |

## What it solves

- **The model guessing at what you left out.** GitHub writes that a vague request forces the model to guess at unstated requirements, and some guesses are wrong.[^github-blog]
- **Code that solves part of the problem.** It offers the specification as the way to keep the intent in front of the agent.[^github-blog]
- **Unmarked unknowns.** The Spec Kit text asks for `[NEEDS CLARIFICATION]` markers where something is undecided, and checklists to review how complete the specification is.[^speckit-sdd]

## What it does not solve

- **Keeping the specification current.** A 2026 study of 257 repositories using OpenSpec, another such tool, found that a jury of models judged that in Python and TypeScript the scenario and its test contradicted each other in 10.1% of 2,258 pairs whose test was edited later, and found no such contradiction in Java.[^mehboob-2026]
- **Knowing that the agent followed it.** Trying Spec Kit, Böckeler saw an agent ignore notes about existing classes and create duplicates. She also saw it follow a rule in the project's constitution too eagerly.[^bockeler-2025]
- **Less to read.** She found Spec Kit's Markdown files verbose and repetitive, and writes that she would rather review code.[^bockeler-2025]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new project that starts from zero | fits | GitHub names it first among its scenarios.[^github-blog] |
| A new feature in an existing system | fits | GitHub calls this where it is most powerful, and notes that advanced context engineering might be needed.[^github-blog] |
| Rebuilding a legacy system | fits | GitHub suggests writing the business logic into a new spec.[^github-blog] |
| A small bug fix | strains | Böckeler compares Kiro's workflow on a small bug to using a sledgehammer to crack a nut.[^bockeler-2025] Spec Kit also documents a separate bug-fix flow.[^speckit-readme] |
| A small feature | strains | She found the process too heavy for one of 3 to 5 story points.[^bockeler-2025] |

## Strengths and weaknesses

- **Strength:** the intent is written where people can review it before code exists.[^github-blog]
- **Weakness:** Böckeler is skeptical of much up-front specification, especially when it is overly wordy, and says it is unclear who each tool is meant for.[^bockeler-2025]
- **Weakness:** the study of OpenSpec manually checked 143 reports and estimates that 61% of scenario–test contradictions and 53% of scenario–code ones are real.[^mehboob-2026]
- **Our reading:** the sources cited here report no controlled comparison with working without a specification; Böckeler gives only her own impression.

## How to adopt it

1. **Our reading:** choose one feature, not a bug.
2. Write what to build and why.[^speckit-readme] Review it before going on.[^github-blog]
3. Ask for a plan, check it, and only then ask for tasks.[^github-blog]
4. Have the agent implement the tasks, and review each focused change.[^github-blog]
5. Decide who updates the specification when the code changes. **Our reading:** without an owner, it stops matching.

## How it goes wrong

- **The spec and the code part ways.** The same study found that 69.8% of pairs with a scenario–test contradiction still had an unchanged scenario at the cutoff date.[^mehboob-2026]
- **Our reading:** the agent can follow a wrong requirement exactly, and a detailed spec makes that requirement look settled.
- **Our reading:** if approving the documents becomes routine, the gates stop catching anything.

## Problems it addresses

* `agent-misses-intent`: A written specification, plan and task list are reviewed before the agent codes, so it has less to guess. (the proposer's own material)[^github-blog]

## Problems it is named as not solving

* `docs-out-of-date`: A study of repositories using one such tool found specifications contradicted by later tests and code. (a study or report)[^mehboob-2026]

## The rows the chooser weighs

* Fits `requirements=fixed-upfront`: **Our reading:** A feature whose behavior can be written down first is what the specification step asks for.
* Fits `work-type=new-product`: GitHub names starting from zero as one of the scenarios it suits. (the proposer's own material)[^github-blog]
* Strains `requirements=unknown`: **Our reading:** A specification for behavior nobody understands yet is a guess written in detail.
* Strains `work-type=maintenance-operations`: Böckeler reports one tool turning a small bug into 4 user stories with 16 acceptance criteria. (a study or report)[^bockeler-2025]

## Relations

* this reaction-to [Vibe coding](vibe-coding.md): GitHub introduces its toolkit as an answer to vibe coding, which it says is less reliable for serious work.
* [AI-Driven Development Lifecycle](ai-driven-development-lifecycle.md) used-with this: Both keep written requirements and design as the input to code generation.
* [BMad Method](bmad-method.md) used-with this: Both keep a written specification that each coding session builds from.
* [Plan-then-execute agent workflow](plan-then-execute-agent-workflow.md) confused-with this: Both write a document before code; this plan covers the change at hand.
* [Ralph loop](ralph-loop.md) used-with this: Each loop loads the same plan file and specification files.
* [Readme Driven Development](readme-driven-development.md) alternative-to this: Both put a written document before the code; a README introduces the software to its users, while a specification steers an agent.

## Comparisons, combinations and tools

* Comparison: [Vibe coding, spec-driven development and agentic engineering](../compare/ai-coding-approaches.md)
* Combination: [Spec-driven development with Test-Driven Development and code review](../combine/checking-agent-written-code.md)

## Sources

[^github-blog]: Den Delimarsky (2025). [Spec-driven development with AI: Get started with a new open source toolkit](https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/). Primary source, accessed 2026-12-27.

[^speckit-readme]: GitHub (n.d.). [Spec Kit (repository README)](https://github.com/github/spec-kit). Primary source, accessed 2026-12-27.

[^speckit-sdd]: GitHub (n.d.). [Specification-Driven Development (SDD)](https://github.com/github/spec-kit/blob/main/spec-driven.md). Primary source, accessed 2026-12-27.

[^bockeler-2025]: Birgitta Böckeler (2025). [Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html). Commentary, accessed 2026-12-27.

[^mehboob-2026]: Samra Mehboob, Yannic Noller (2026). [Spec Decay in OpenSpec: An Empirical Study of Spec–Code Contradictions](https://arxiv.org/abs/2612.40537). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
