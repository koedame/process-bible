# Eval-driven development

`eval-driven-development` · practice · Working with AI agents · also called EDD

Write a scored test of the behavior you want from a language-model system before you change it, and compare each change against the last run.

* This page as Markdown: https://process-bible.koeda.me/processes/eval-driven-development.md
* Origin: No single originator (Boming Xia and colleagues give one account), 2024
* Starter kit: [Start eval-driven development](../kits/eval-driven-development.md)
* With AI (new): A 2024 paper, revised in 2025, proposes an evaluation-driven approach because agents are non-deterministic and keep adapting after deployment.[^xia-2025]

## Words used here

| Word | What it means here |
|---|---|
| Baseline | The first run of the eval, before any change, which later runs are compared with.[^langchain-2026] |
| Judge | A language model used to score a run where code cannot check the result.[^langchain-2026] |
| Held-out set | Examples kept aside and not used while tuning, to catch overfitting.[^langchain-2026] |
| Regressed | Said of an example that worked before and fails after a change.[^langchain-2026] |
| Error analysis | Reading records of real runs to find how the system fails, before deciding which evals to write.[^husain-evals] |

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

## How to adopt it

1. Pick one behavior, and write down when it should happen, what to do, what not to do and what must keep working.[^langchain-2026]
2. Build a small dataset, preferably from real runs, and include cases that already work.[^langchain-2026]
3. Use a code check where the result is deterministic, and a model judge where it is not.[^langchain-2026]
4. Run a baseline, make one change, and compare case by case.[^langchain-2026]
5. **Our reading:** before building an expensive judge, read real traces and check that the failure happens. Husain and Shankar recommend error analysis first.[^husain-evals]

## How it goes wrong

- **Overfitting.** Tuning until every example passes can fit the dataset and miss other phrasings. LangChain advises keeping a held-out set.[^langchain-2026]
- **Writing the eval after the fix.** It becomes easy to write an eval that passes by design.[^langchain-2026]
- **Reading only the average.** An average can rise while a case that used to work fails.[^langchain-2026]
- **Too many evals.** LangChain advises tying each eval to a specific change.[^langchain-2026]

## Problems it addresses

* `ai-output-by-gut`: LangChain describes a fixed set of examples and scores that shows whether the latest change made an agent better or worse. (a study or report)[^langchain-2026]
* `regressions`: LangChain advises comparing runs example by example, so that a case that used to pass and now fails is visible. (a study or report)[^langchain-2026]

## Problems it is named as not solving

* `test-coverage-unknown`: LangChain warns that before deployment a dataset likely covers only the cases the team thought to test. (a study or report)[^langchain-2026]

## The rows the chooser weighs

* Fits `requirements=fixed-upfront`: Two practitioners write that it can suit a particular constraint whose success criterion is already fully known. (a study or report)[^husain-evals]
* Strains `requirements=unknown`: Husain and Shankar argue that you cannot anticipate what will break, and should start from errors you have observed. (a study or report)[^husain-evals]

## Relations

* this derived-from [Test-Driven Development](test-driven-development.md): LangChain writes that the name and the idea borrow from test-driven development.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^xia-2025]: Boming Xia, Qinghua Lu, Liming Zhu, Zhenchang Xing, Dehai Zhao, Hao Zhang (2025). [Evaluation-Driven Development and Operations of LLM Agents: A Process Model and Reference Architecture](https://arxiv.org/abs/2411.13768). Primary source, accessed 2026-12-27.

[^langchain-2026]: Divya Santhanam (2026). [What Is Eval-Driven Development? How to Improve AI Agents](https://www.langchain.com/blog/what-is-eval-driven-development). Primary source, accessed 2026-12-27.

[^husain-evals]: Hamel Husain, Shreya Shankar (2026). [AI Evals: Everything You Need to Know](https://hamel.dev/blog/posts/evals-faq/). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
