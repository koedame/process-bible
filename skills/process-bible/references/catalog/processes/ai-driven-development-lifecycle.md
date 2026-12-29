# AI-Driven Development Lifecycle

`ai-driven-development-lifecycle` · lifecycle-model · Working with AI agents · also called AI-DLC

A method proposed by AWS in which AI agents carry software work through phases and people approve at gates.

* This page as Markdown: https://process-bible.koeda.me/processes/ai-driven-development-lifecycle.md
* Origin: Amazon Web Services, 2025
* Starter kit: [Start the AI-Driven Development Lifecycle](../kits/ai-driven-development-lifecycle.md)
* With AI (new): AWS presents the lifecycle as a way to make AI coding assistants follow structured, verifiable delivery.[^aidlc-repo]

## Words used here

| Word | What it means here |
|---|---|
| Stage | **Our reading:** one step inside a phase. Agents carry it out, and from Ideation on a person approves it, though routine checkpoints in Construction can be set to pass.[^aidlc-intro] |
| Units of work | Independently implementable pieces of the solution.[^aidlc-glossary] |
| Bolts | Planned slices of delivery in Construction, each over one or more dependent units of work.[^aidlc-glossary] **Our reading:** a reader from Scrum may take one for a Sprint; this definition gives no fixed length. |
| Walking skeleton | The smallest working integrated slice, planned as the first unit when the option is on.[^aidlc-glossary] |
| Guard Policy | A setting, strict, relaxed or off, that decides how far the method's safety checks stand aside for one piece of work.[^aidlc-glossary] |

## What it solves

The statements below are the proposer's own.[^aidlc-repo]

- **Context lost as projects grow.** The repository presents the workflow as an answer to ad hoc AI coding losing context.[^aidlc-repo]
- **Guessing at missing decisions.** It asks for them and stops at approval gates.[^aidlc-repo]
- **Untraceable work.** It tracks state in a file and logs decisions to audit records.[^aidlc-intro]
- **Handoffs.** The guide prefers 11 broad agents over many narrow specialists, to avoid chains of handoffs.[^aidlc-intro]

## What it does not solve

- **Our reading:** it does not decide whether a reviewed document is right. The gate is only as good as the person reading.
- **Our reading:** the pages read do not show results from teams outside the proposer, so speed and quality gains are unmeasured here.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Agents do most of the work | fits | The proposer has agents do each stage, and people approve from Ideation on.[^aidlc-intro] |
| Decisions must be traceable | fits | **Our reading:** the logged decisions may serve as evidence, if auditors accept them. |
| A very small change | strains | **Our reading:** the proposer offers lighter workflow profiles, which suggests the full path is heavy for small work. |
| Nobody has time to read documents | strains | **Our reading:** gates then become rubber stamps or queues. |

## Strengths and weaknesses

- **Strength, as proposed:** the engine decides which stage comes next in a deterministic way, and the agent carries out the stage.[^aidlc-intro]
- **Our reading:** the workflow is open source, so you can inspect it before use.
- **Our reading:** it is large. 5 phases and 33 stages are a lot of process to learn and keep current.[^aidlc-intro]
- **Our reading:** the evidence comes from the proposer, so treat claims of better delivery as untested.

## How to adopt it

1. **Our reading:** start with one piece of work, and choose a lighter profile for a small one. The proposer offers 11 workflow profiles.[^aidlc-repo]
2. Review each plan and artifact carefully before you approve it. The v1 README asks for this.[^aidlc-v1]
3. Construction is delivered in "Bolts", planned slices over one or more dependent units of work. In eligible solo work with checkpoints and the walking skeleton on, the first unit runs an end-to-end check that a person authorized. A person approves it before later units start, and may approve after a check that ran to the end and failed, except where the team has locked Guard Policy to strict.[^aidlc-glossary]
4. **Our reading:** measure lead time and defects before and after, since the proposer's account is the only one here.

## How it goes wrong

- **Our reading:** people approve without reading, and errors pass from requirements into code.
- **Our reading:** generated documents drift from the code after the first release.
- **Our reading:** the workflow is run at full depth for every small fix, and the team stops using it.

## Problems it addresses

* `agent-misses-intent`: The proposer states that the workflow asks for missing decisions and stops at approval gates. (the proposer's own material)[^aidlc-repo]
* `decisions-forgotten`: The proposer states that progress is tracked in files and each decision is logged to an audit record. (the proposer's own material)[^aidlc-intro]

## Problems it is named as not solving

* `review-queues`: **Our reading:** Approval gates wait for a person to review, so reviewer time can still limit the pace.

## The rows the chooser weighs

* Fits `who-writes-code=mostly-agents`: The workflow has agents do the work of each stage, and people approve from Ideation on. (the proposer's own material)[^aidlc-intro]
* Fits `audit=traceability-required`: **Our reading:** The proposer describes an audit trail of 145 event types, which may help a team that must show what was decided.[^aidlc-repo]

## Relations

* this used-with [Spec-driven development](spec-driven-development.md): Both keep written requirements and design as the input to code generation.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^aidlc-repo]: Amazon Web Services (n.d.). [aidlc-workflows (README)](https://github.com/awslabs/aidlc-workflows). Primary source, accessed 2026-12-27.

[^aidlc-intro]: Amazon Web Services (n.d.). [Introduction (AI-DLC User Guide)](https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/00-introduction.md). Primary source, accessed 2026-12-27.

[^aidlc-glossary]: Amazon Web Services (n.d.). [Glossary (AI-DLC User Guide)](https://github.com/awslabs/aidlc-workflows/blob/main/docs/guide/glossary.md). Primary source, accessed 2026-12-27.

[^aidlc-v1]: Amazon Web Services (n.d.). [aidlc-workflows, v1 branch (README)](https://github.com/awslabs/aidlc-workflows/blob/v1/README.md). Primary source, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
