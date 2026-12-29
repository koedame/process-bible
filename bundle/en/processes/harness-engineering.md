---
type: Process
title: Harness engineering
description: Each time a coding agent makes a mistake, change the instructions, tools and checks around it so that the mistake does not come back.
x-pb-id: harness-engineering
x-pb-kind: practice
x-pb-layer: working-with-ai
x-pb-origin:
  by: [Mitchell Hashimoto]
  year: 2026
  source: hashimoto-2026
x-pb-relations:
  - to: context-engineering
    type: used-with
    note: Instruction files are one part of a harness, next to tools and checks.
  - to: test-driven-development
    type: used-with
    note: Fast tests are among the checks that tell an agent it is wrong.
x-pb-solves:
  - problem: agent-misses-intent
    how: Hashimoto reports that writing each observed bad behavior into an instruction file almost completely resolved those behaviors in one project.
    evidence: origin
    source: hashimoto-2026
  - problem: ai-code-unchecked
    how: Böckeler describes sensors such as tests, linters and type checkers that let an agent correct itself before a person looks.
    evidence: field
    source: bockeler-2026
x-pb-does-not-solve:
  - problem: requirements-misread
    how: Böckeler writes that correctness is outside any sensor's remit if the human did not clearly specify what they wanted.
    evidence: field
    source: bockeler-2026
x-pb-fit:
  - when: { who-writes-code: mostly-agents }
    effect: fits
    why: The practice aims to let an agent find and fix its own errors before people review the result.
    evidence: field
    source: bockeler-2026
  - when: { work-type: ongoing-product }
    effect: strains
    why: Böckeler writes that legacy code heavy with technical debt is where a harness is needed most and is also hardest to make.
    evidence: field
    source: bockeler-2026
x-pb-ai-era:
  status: new
  summary: Hashimoto named the habit in February 2026, saying he did not know whether an industry term already existed.
  source: hashimoto-2026
x-pb-sources:
  - key: hashimoto-2026
    title: My AI Adoption Journey
    author: Mitchell Hashimoto
    year: 2026
    url: https://mitchellh.com/writing/my-ai-adoption-journey
    kind: primary
    accessed: 2026-12-27
  - key: bockeler-2026
    title: Harness engineering for coding agent users
    author: Birgitta Böckeler
    year: 2026
    url: https://martinfowler.com/articles/harness-engineering.html
    kind: commentary
    accessed: 2026-12-27
  - key: gloaguen-2026
    title: "Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?"
    author: [Thibaud Gloaguen, Niels Mündler-Sasahara, Mark Niklas Müller, Veselin Raychev, Martin Vechev]
    year: 2026
    url: https://arxiv.org/abs/2602.11988
    kind: field
    accessed: 2026-12-27
x-pb-kit: harness-engineering
x-pb-reviewed: 2026-12-27
---
Harness engineering means that whenever an agent makes a mistake, you engineer a fix so that it does not make that mistake again. Mitchell Hashimoto described it under that name in 2026.[^hashimoto-2026] A harness here is what surrounds the model: instructions, tools and checks. **Our reading:** we found no official definition or guide.

## At a glance

![A loop in which an agent works, a check catches a mistake, a person changes the harness, and the next task starts with the change in place](harness-engineering.svg)

The upper lane is the agent's work, task after task. When a check or a person finds a mistake, a person changes the harness in the lower lane, by editing an instruction or adding a tool. Later tasks run with that change. The figure is schematic. The loop and the two kinds of change, instructions and tools, come from Hashimoto's account.[^hashimoto-2026] The record read for this page is thin: one practitioner's account, one longer article by another practitioner, and one study of one part.

## Words used here

| Word | What it means here |
|---|---|
| Guides | Böckeler's word for what steers an agent before it acts, such as instruction files.[^bockeler-2026] |
| Sensors | Her word for what observes after the agent acts and helps it correct itself, such as tests and linters.[^bockeler-2026] |
| Outer harness | The part that the user of a coding agent builds around it, beside what the tool already includes.[^bockeler-2026] |
| Deterministic | **Our reading:** giving the same result every time for the same input, as a test or linter is meant to and a model's review may not. |

## Where it comes from

Hashimoto published an account of how he took up AI tools on February 5, 2026. Its fifth step is to engineer the harness. He wrote that he did not know whether the industry had a broadly accepted term, and that he had come to call it "harness engineering".[^hashimoto-2026]

Böckeler of Thoughtworks published a longer article on April 2, 2026, about the outer harness that the user of a coding agent builds. She separates guides, which steer the agent before it acts, from sensors, which observe afterwards and help it correct itself.[^bockeler-2026]

## What it solves

- **Repeated mistakes.** Hashimoto writes that each line in one project's `AGENTS.md` file is based on a bad agent behavior, and that this almost completely resolved them all.[^hashimoto-2026]
- **Agents that cannot tell they are wrong.** He recommends fast, high-quality tools, such as scripts that take screenshots or run a filtered set of tests.[^hashimoto-2026]
- **Review toil.** Böckeler gives two aims: raise the chance that the agent is right the first time, and correct what it can before a person sees it. She expects this to reduce review toil.[^bockeler-2026]

## What it does not solve

- **Unclear wishes.** Böckeler writes that sensors do not reliably catch misdiagnosed issues, overengineering or misunderstood instructions.[^bockeler-2026]
- **Behavior.** She calls checking functional behavior the elephant in the room, and says that relying on AI-generated tests is not good enough yet.[^bockeler-2026]
- **Our reading:** it does not remove the person who decides what a good result is. Every change to the harness starts from someone judging a result as wrong.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Agents do much of the coding | fits | The aim is that the agent corrects itself before people review the result.[^bockeler-2026] |
| A typed codebase with clear module boundaries | fits | Böckeler writes that such properties make checks and structural rules easier to add.[^bockeler-2026] |
| Legacy code with much technical debt | strains | She writes that "the harness is most needed where it is hardest to build".[^bockeler-2026] |
| Very few agent tasks | strains | **Our reading:** a mistake that will not recur does not repay a new check. |

## Strengths and weaknesses

- **Our reading:** each improvement stays in the repository and applies to later tasks.
- **Weakness:** instruction files can add cost without adding success. A 2026 study of `AGENTS.md`-style files found no general gain in task success and over 20% higher inference cost on average.[^gloaguen-2026]
- **The split in that study:** on a benchmark built from repositories that had their own files, those files improved success by 2.4% on average over no context file, which was not statistically significant (p = 21%). They did significantly better than model-generated files.[^gloaguen-2026]
- **Limit of the study:** its tasks were in Python only, and it measured whether issues were resolved.[^gloaguen-2026]

## How it goes wrong

- **Only feedback.** Böckeler warns that an agent with sensors and no guides keeps repeating the same mistakes.[^bockeler-2026]
- **Only rules.** With guides and no sensors, you never learn whether the rules worked.[^bockeler-2026]
- **A harness that drifts.** She asks how a harness stays coherent as it grows, and how to read a sensor that never fires. She leaves both open.[^bockeler-2026]
- **Overviews that do not help.** The study found that instructions in context files were followed and led to more exploration and testing, while repository overviews did not help.[^gloaguen-2026]

## How to adopt it

**Our reading:** start from mistakes you have seen, not from a list of imagined ones.

1. For simple things, such as an agent repeatedly running the wrong commands, update the instruction file.[^hashimoto-2026]
2. Build tools, such as scripts, for the agent, and tell it in the instruction file that they exist.[^hashimoto-2026]
3. **Our reading:** prefer deterministic checks such as tests and linters where they can express the rule. Böckeler describes them as fast and reliable, and AI review as slower and non-deterministic.[^bockeler-2026]
4. Run cheap checks early, close to the change.[^bockeler-2026]
5. **Our reading:** remove lines and checks that no longer catch anything you care about, and measure whether a new line helps.

## How it relates

Context engineering decides what the model sees. Böckeler calls engineering a user harness for a coding agent a specific form of context engineering.[^bockeler-2026] Test-Driven Development gives one kind of fast check. **Our reading:** the difference from ordinary tooling work is the trigger, which is an observed agent mistake.

## What changes with AI

**Our reading:** the practice exists because of coding agents.

- Hashimoto's account treats the agent as a model that can act in a loop, and improves what the agent has to work with.[^hashimoto-2026]
- Böckeler argues that a harness should direct human input to where it matters most, and should not necessarily aim to remove it fully.[^bockeler-2026]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^hashimoto-2026]: Mitchell Hashimoto (2026). [My AI Adoption Journey](https://mitchellh.com/writing/my-ai-adoption-journey). Primary source, accessed 2026-12-27.

[^bockeler-2026]: Birgitta Böckeler (2026). [Harness engineering for coding agent users](https://martinfowler.com/articles/harness-engineering.html). Commentary, accessed 2026-12-27.

[^gloaguen-2026]: Thibaud Gloaguen, Niels Mündler-Sasahara, Mark Niklas Müller, Veselin Raychev, Martin Vechev (2026). [Evaluating AGENTS.md: Are Repository-Level Context Files Helpful for Coding Agents?](https://arxiv.org/abs/2602.11988). Field study or report, accessed 2026-12-27.
