# Readme Driven Development

`readme-driven-development` · practice · Building it right · also called RDD

Writing a project's README before any code or tests, to think the software through from its user's side.

* This page as Markdown: https://process-bible.koeda.me/processes/readme-driven-development.md
* Origin: Tom Preston-Werner, 2010
* Starter kit: [Start with the README](../kits/readme-driven-development.md)
* With AI (re-evaluated): One developer's 2025 post describes writing the documentation first and then handing it to a coding agent.[^massey-2025]

## Words used here

| Word | What it means here |
|---|---|
| Public API | **Our reading:** the functions, commands or endpoints that other people's code is meant to call. |
| Interface | **Our reading:** here, how other code connects to the software. It does not mean the screens. |
| Documentation driven development | A wider practice of writing documentation before building. Preston-Werner says Readme Driven Development can be seen as a limited version of it.[^preston-werner] |
| Property test | **Our reading:** a test that checks a rule over many generated inputs instead of one chosen example. |

## What it solves

- **Thinking while coding.** You can change your mind about the organization or the public API without changing code.[^preston-werner]
- **Documentation left for later.** He says writing it at the start is much easier than doing it afterwards.[^preston-werner]
- **Waiting on each other.** With an interface written down, others can start on projects that will connect to it.[^preston-werner]
- **Talk that goes in circles.** A written proposal gives people something concrete to argue about.[^preston-werner]

## What it does not solve

- **Our reading:** **Checking that users want it.** A README states the author's intent. Only users can confirm it, so show it to them.
- **Detailed specification.** A single file is meant to limit the design documentation, and the post presents that limit as a safeguard against over-precise specification.[^preston-werner]
- **Our reading:** **Proof of quality.** A clear README can sit on poor code; tests and review are still needed.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new library or tool | fits | Writing first lets you change your mind about the public API without changing code.[^preston-werner] |
| Several people building parts that meet | fits | An early written interface lets them work in parallel.[^preston-werner] |
| Routine fixes | strains | **Our reading:** the README rarely changes, so it decides nothing. |
| Large systems with many concerns | strains | **Our reading:** one introductory file cannot hold the design; write a design document too. |

## Strengths and weaknesses

- The post's author says the single-file form punishes long or over-precise specification and rewards small, modular libraries.[^preston-werner] This is the proposer's opinion, without measurement.
- **Our reading:** the cost is near zero and it leaves a useful file behind either way.
- **Our reading:** the evidence is missing. Neither source here compares it with other ways of starting.
- **Our reading:** a weakness is its reach. It shapes what a user sees from outside, so internal design, data and operations get little from it.

## How to adopt it

1. Before you write code, write the README as an introduction to your software.[^preston-werner] **Our reading:** include installation and a usage example.
2. Show it to someone who would use it, and revise until the usage reads well. **Our reading:** do this before the first commit of code.
3. Let others start on work that connects to the interface.[^preston-werner]
4. **Our reading:** change the README first when the design changes, then make the code match.

## How it goes wrong

- **Our reading:** the README is written once and never revised while the code moves on. The sign is that the usage examples no longer run.
- **Our reading:** it grows into a full specification, which the single-file limit was meant to prevent.[^preston-werner]
- **Our reading:** it sells the software in slogans and never shows how to call it. A reader cannot try it from the text alone.

## Problems it addresses

* `requirements-misread`: Writing the introduction first makes the author say what the software is before building it, while changes cost only words. (the proposer's own material)[^preston-werner]
* `docs-out-of-date`: **Our reading:** The document exists from the start and does not have to be written afterwards.[^preston-werner]

## Problems it is named as not solving

* `building-unwanted-things`: **Our reading:** The method describes what the author intends to build and does not itself check whether users want it.

## The rows the chooser weighs

* Fits `work-type=new-product`: There is no interface yet, so the README can set it before any code commits to one. (the proposer's own material)[^preston-werner]
* Fits `team-count=several`: The post says that in a team of developers, others can start work that will connect to the code once the README shows the interface. (the proposer's own material)[^preston-werner]
* Strains `work-type=maintenance-operations`: **Our reading:** Fixes rarely change what a README says, so writing it first decides little.

## Relations

* this alternative-to [Spec-driven development](spec-driven-development.md): Both put a written document before the code; a README introduces the software to its users, while a specification steers an agent.
* [Working Backwards (PR/FAQ)](working-backwards.md) confused-with this: Both write a document meant for users before building, a launch announcement in one and a README in the other.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^preston-werner]: Tom Preston-Werner (2010). [Readme Driven Development](https://tom.preston-werner.com/2010/08/23/readme-driven-development). Primary source, accessed 2026-12-27.

[^massey-2025]: Simon Massey (2025). [Augmented Intelligence (AI) Coding using Markdown Driven-Development](https://dev.to/simbo1905/augmented-intelligence-ai-coding-using-markdown-driven-development-pg5). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
