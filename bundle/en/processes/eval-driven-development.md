---
type: Process
title: Eval-driven development
description: Write a scored test of the behavior you want from a language-model system before you change it, and compare each change against the last run.
x-pb-id: eval-driven-development
x-pb-kind: practice
x-pb-layer: working-with-ai
x-pb-aliases: [EDD]
x-pb-origin:
  by: [No single originator (Boming Xia and colleagues give one account)]
  year: 2024
  source: xia-listing
x-pb-relations:
  - to: test-driven-development
    type: derived-from
    note: LangChain writes that the name and the idea borrow from test-driven development.
x-pb-solves:
  - problem: ai-output-by-gut
    how: LangChain describes a fixed set of examples and scores that shows whether the latest change made an agent better or worse.
    evidence: field
    source: langchain-2026
  - problem: regressions
    how: LangChain advises comparing runs example by example, so that a case that used to pass and now fails is visible.
    evidence: field
    source: langchain-2026
x-pb-does-not-solve:
  - problem: test-coverage-unknown
    how: LangChain warns that before deployment a dataset likely covers only the cases the team thought to test.
    evidence: field
    source: langchain-2026
x-pb-fit:
  - when: { requirements: fixed-upfront }
    effect: fits
    why: Two practitioners write that it can suit a particular constraint whose success criterion is already fully known.
    evidence: field
    source: husain-evals
  - when: { requirements: unknown }
    effect: strains
    why: Husain and Shankar argue that you cannot anticipate what will break, and should start from errors you have observed.
    evidence: field
    source: husain-evals
x-pb-ai-era:
  status: new
  summary: A 2024 paper, revised in 2025, proposes an evaluation-driven approach because agents are non-deterministic and keep adapting after deployment.
  source: xia-2025
x-pb-sources:
  - key: xia-2025
    title: "Evaluation-Driven Development and Operations of LLM Agents: A Process Model and Reference Architecture"
    author: [Boming Xia, Qinghua Lu, Liming Zhu, Zhenchang Xing, Dehai Zhao, Hao Zhang]
    year: 2025
    url: https://arxiv.org/abs/2411.13768
    kind: primary
    accessed: 2026-12-27
  - key: xia-listing
    title: "Listing and submission history of arXiv 2411.13768"
    author: arXiv
    year: 2025
    url: https://arxiv.org/abs/2411.13768
    kind: primary
    accessed: 2026-12-27
  - key: langchain-2026
    title: What Is Eval-Driven Development? How to Improve AI Agents
    author: Divya Santhanam
    year: 2026
    url: https://www.langchain.com/blog/what-is-eval-driven-development
    kind: primary
    accessed: 2026-12-27
  - key: husain-evals
    title: "AI Evals: Everything You Need to Know"
    author: [Hamel Husain, Shreya Shankar]
    year: 2026
    url: https://hamel.dev/blog/posts/evals-faq/
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: eval-driven-development
x-pb-reviewed: 2026-12-27
---
Eval-driven development builds a language-model system while measuring it against a consistent set of metrics and improving step by step toward an eval.[^langchain-2026] An eval scores runs of the system across a set of examples.[^langchain-2026] **Our reading:** there is no single standard for it, and practitioners disagree about writing evals first.[^husain-evals]

## At a glance

![A baseline run of an eval, then a change, then the same eval again, where the average score rises while one old case fails and sends the work back](eval-driven-development.svg)

The eval is written first and run once as a baseline, where the new cases fail. Each change is followed by the same run, compared case by case. In the middle step the average rises while one old case breaks, so the change is narrowed and run again. The figure is schematic and follows LangChain's worked example.[^langchain-2026]

## Words used here

| Word | What it means here |
|---|---|
| Baseline | The first run of the eval, before any change, which later runs are compared with.[^langchain-2026] |
| Judge | A language model used to score a run where code cannot check the result.[^langchain-2026] |
| Held-out set | Examples kept aside and not used while tuning, to catch overfitting.[^langchain-2026] |
| Regressed | Said of an example that worked before and fails after a change.[^langchain-2026] |
| Error analysis | Reading records of real runs to find how the system fails, before deciding which evals to write.[^husain-evals] |

## Where it comes from

A paper by Boming Xia and colleagues at Australian institutions was first submitted to arXiv in November 2024.[^xia-listing] Its version of November 2025 proposes "evaluation-driven development and operations", a process that evaluates both during development and after release.[^xia-2025] LangChain, a vendor of an evaluation product, published a guide to "eval-driven development" in 2026 and says the idea borrows from test-driven development.[^langchain-2026]

These are two sources that use close names, and the pages read do not show which of them, or who else, used the name first.

## What it solves

- **Not knowing whether a change helped.** LangChain writes that manual tries work at first, and later make it hard to know whether the latest change made an agent better or worse.[^langchain-2026]
- **Vague goals.** Its first step is a short spec of what the agent should do, what it should not do, and which behaviors must keep working, definite enough to score as pass or fail.[^langchain-2026]
- **Silent breakage.** Comparing experiments shows which examples improved and which regressed.[^langchain-2026]
- **Evaluation that stops at release.** The paper's model keeps evaluating during operation and feeds the results back into redevelopment.[^xia-2025]

## What it does not solve

- **Unseen failures.** LangChain notes that a dataset before deployment likely covers only what the team thought to test.[^langchain-2026]
- **A wrong judge.** It advises comparing a model-based judge with human scores before trusting it.[^langchain-2026]
- **Our reading:** a pass rate says nothing about whether the examples match what users need.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A specific constraint where you know exactly what success looks like | fits | Hamel Husain and Shreya Shankar say it may work there, as with a rule never to mention competitors.[^husain-evals] |
| You do not know how it will fail | strains | They argue that failures cannot all be anticipated, and advise starting with error analysis.[^husain-evals] |
| The result is an environment the agent changed | strains | **Our reading:** this adds setup work. LangChain says checking a few tool calls is not enough then, and each run needs a clean environment.[^langchain-2026] |
| Output is deterministic | strains | **Our reading:** ordinary tests answer the question at lower cost. |

## Strengths and weaknesses

- **Strength:** the baseline records what already works, so a later change that breaks it shows.[^langchain-2026]
- **Weakness:** evaluators cost effort. Husain and Shankar write that a model-based judge needs 100 or more labeled examples and ongoing weekly maintenance.[^husain-evals]
- **Weakness:** the two practitioner accounts differ. LangChain says to write the eval before you build. Husain and Shankar answer "Generally no" to whether you should practice eval-driven development.[^langchain-2026][^husain-evals]
- **Evidence:** the paper checks its model with a tax-assistant caselet before deployment and with practitioner reports, and calls this validation not experimental.[^xia-2025]

## How it goes wrong

- **Overfitting.** Tuning until every example passes can fit the dataset and miss other phrasings. LangChain advises keeping a held-out set.[^langchain-2026]
- **Writing the eval after the fix.** It becomes easy to write an eval that passes by design.[^langchain-2026]
- **Reading only the average.** An average can rise while a case that used to work fails.[^langchain-2026]
- **Too many evals.** LangChain advises tying each eval to a specific change.[^langchain-2026]

## How to adopt it

1. Pick one behavior, and write down when it should happen, what to do, what not to do and what must keep working.[^langchain-2026]
2. Build a small dataset, preferably from real runs, and include cases that already work.[^langchain-2026]
3. Use a code check where the result is deterministic, and a model judge where it is not.[^langchain-2026]
4. Run a baseline, make one change, and compare case by case.[^langchain-2026]
5. **Our reading:** before building an expensive judge, read real traces and check that the failure happens. Husain and Shankar recommend error analysis first.[^husain-evals]

## How it relates

LangChain compares it to test-driven development, where a failing test is written first. It differs because agent output varies and more than one answer can be right.[^langchain-2026] The paper makes a similar point: test-driven and behavior-driven development assume stable specifications and executable oracles.[^xia-2025]

## What changes with AI

**Our reading:** the practice exists because of systems built on language models.

- Outputs vary between runs, so LangChain's guide scores behavior across examples instead of asserting one answer.[^langchain-2026]
- The paper argues that agents change behavior over time, so evaluation has to continue in operation.[^xia-2025]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^xia-2025]: Boming Xia, Qinghua Lu, Liming Zhu, Zhenchang Xing, Dehai Zhao, Hao Zhang (2025). [Evaluation-Driven Development and Operations of LLM Agents: A Process Model and Reference Architecture](https://arxiv.org/abs/2411.13768). Primary source, accessed 2026-12-27.

[^xia-listing]: arXiv (2025). [Listing and submission history of arXiv 2411.13768](https://arxiv.org/abs/2411.13768). Primary source, accessed 2026-12-27.

[^langchain-2026]: Divya Santhanam (2026). [What Is Eval-Driven Development? How to Improve AI Agents](https://www.langchain.com/blog/what-is-eval-driven-development). Primary source, accessed 2026-12-27.

[^husain-evals]: Hamel Husain, Shreya Shankar (2026). [AI Evals: Everything You Need to Know](https://hamel.dev/blog/posts/evals-faq/). Commentary, accessed 2026-12-27.
