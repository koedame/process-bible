---
type: Process
title: Exploratory testing
description: A tester designs, runs and interprets tests together, and uses what each one shows to choose the next.
x-pb-id: exploratory-testing
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-aliases: [ET, exploratory software testing]
x-pb-origin:
  by: [Cem Kaner]
  year: 1984
  source: kaner-2008
x-pb-relations: []
x-pb-solves:
  - problem: defects-found-late
    how: It may find more defects in the same time. In four experiments with 90-minute sessions, testers without prepared cases found significantly more than testers who also had to write them.
    evidence: reading
    source: afzal-2015
  - problem: test-coverage-unknown
    how: A list of areas and risks, kept and extended while testing, records what was looked at.
    evidence: reading
x-pb-does-not-solve:
  - problem: regressions
    how: A run that the tester steers does not repeat exactly, so it cannot guarantee that yesterday's check is made again.
    evidence: reading
    source: afzal-2015
  - problem: requirements-misread
    how: The tester judges behavior against a model of the product, which can be wrong in the same way as the developer's.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: The tester learns what the product does by trying it, and needs no finished specification to begin.
    evidence: reading
    source: bach-et
  - when: { work-type: new-product }
    effect: fits
    why: Bach advises against writing formal test cases early, before anyone has experimented with the product.
    evidence: reading
    source: bach-et
  - when: { audit: traceability-required }
    effect: strains
    why: Without an added record, there is no prepared list of steps and results to show an auditor.
    evidence: reading
  - when: { release-cadence: continuous }
    effect: strains
    why: The checks repeated on every change need a script or a program, and exploration does not produce one by itself.
    evidence: reading
x-pb-ai-era:
  status: changed
  summary: A 2026 preprint reports an agent framework for exploratory GUI testing, with an F1-score of 48.90% on the authors' own benchmark when a success in any of three runs counted.
  source: gao-2026
x-pb-sources:
  - key: kaner-2008
    title: A Tutorial in Exploratory Testing
    author: [Cem Kaner]
    year: 2008
    url: https://kaner.com/pdfs/QAIExploring.pdf
    kind: primary
    accessed: 2026-12-27
  - key: kaner-2006
    title: Exploratory Testing After 23 Years
    author: [Cem Kaner]
    year: 2006
    url: https://kaner.com/pdfs/ETat23.pdf
    kind: primary
    accessed: 2026-12-27
  - key: bach-et
    title: Exploratory Testing
    author: [James Bach]
    year: n.d.
    url: https://www.satisfice.com/exploratory-testing
    kind: primary
    accessed: 2026-12-27
  - key: bach-history
    title: History of Definitions of ET
    author: [James Bach]
    year: 2015
    url: https://www.satisfice.com/blog/archives/1504
    kind: primary
    accessed: 2026-12-27
  - key: bach-bolton-2015
    title: Exploratory Testing 3.0
    author: [James Bach, Michael Bolton]
    year: 2015
    url: https://www.satisfice.com/blog/archives/1509
    kind: primary
    accessed: 2026-12-27
  - key: itkonen-2007
    title: "Defect Detection Efficiency: Test Case Based vs. Exploratory Testing"
    author: [Juha Itkonen, Mika V. Mäntylä, Casper Lassenius]
    year: 2007
    url: https://aaltodoc.aalto.fi/bitstreams/ebc66ba4-e0be-4fe7-a159-c807f38be334/download
    kind: field
    accessed: 2026-12-27
  - key: afzal-2015
    title: An Experiment on the Effectiveness and Efficiency of Exploratory Testing
    author: [Wasif Afzal, Ahmad Nauman Ghazi, Juha Itkonen, Richard Torkar, Anneliese Andrews, Khurram Bhatti]
    year: 2015
    url: https://www.diva-portal.org/smash/get/diva2:834260/FULLTEXT02.pdf
    kind: field
    accessed: 2026-12-27
  - key: gao-2026
    title: "GUITester: Enabling GUI Agents for Exploratory Defect Discovery"
    author: [Yifei Gao, Jiang Wu, Xiaoyi Chen, Yifan Yang, Zhe Cui, Tianyi Ma, Jiaming Zhang, Jitao Sang]
    year: 2026
    url: https://arxiv.org/abs/2601.04500
    kind: field
    accessed: 2026-12-27
  - key: bach-2023
    title: Thinking Critically About AI
    author: [James Bach]
    year: 2023
    url: https://www.satisfice.com/blog/archives/487536
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: exploratory-testing
x-pb-reviewed: 2026-12-27
---
Exploratory testing is software testing in which the tester decides what to try next from what the last tries showed.[^bach-et] Cem Kaner calls it a style of testing that treats learning, test design, test execution and the interpretation of results as "mutually supportive activities that run in parallel throughout the project".[^kaner-2008]

## At a glance

![Two time lines. In scripted testing all tests are designed at the start and judged much later. In exploratory testing short runs follow one another, each shaping the next, and they gather around a found problem](exploratory-testing.svg)

Time runs from left to right. In the upper line the tests are designed first and run later, looking for the same things each time.[^kaner-2008] In the lower line the tester designs a test when it is needed, runs it, and uses the result for the next one.[^kaner-2008][^bach-et] The group of runs after the diamond shows a tester following a sign of a problem to find how far it goes.[^bach-et] Real work mixes the two.[^bach-et]

## What people mean by it

James Bach writes that exploratory testing is often mistaken for "unstructured" testing, and that goals, tools, time boxes and theories of error can all structure it.[^bach-et]

| What "we do exploratory testing" can mean | How to tell | What to expect |
|---|---|---|
| Each test is chosen from what earlier ones showed, within some structure | The tester can say what they were looking for and what they learned | What this page describes[^bach-et] |
| Spontaneous clicking and typing | Whatever comes to mind gets tried | Bach says this is the easy example to talk about, and that sitting down to think about what to try next is just as exploratory.[^bach-et] |
| Any testing without written test cases | Nobody can say what was aimed at or covered | **Our reading:** the findings are hard to build on, because nobody knows what has been looked at. |

**Our reading:** ask the tester what they were looking for in the last session, and what they tried next because of what they saw.

## Words used here

| Word | What it means here |
|---|---|
| Script | Instructions written in advance that specify how a test is to be run.[^kaner-2008] **Our reading:** it need not be a program; a written list of steps and expected results is one. |
| Time box | **Our reading:** a fixed span of time set aside for one piece of testing. |
| Oracle | **Our reading:** the means of judging whether a result is right. Kaner's 2006 keynote calls the question of such judging the oracle problem.[^kaner-2006] |
| Regression testing | **Our reading:** running earlier tests again after a change, to see that what worked still works. |

## Where it comes from

Kaner wrote in 2008 that he had coined the phrase 24 years earlier, to describe skilled work that was common in Silicon Valley.[^kaner-2008] The title of his 2006 keynote, "Exploratory Testing After 23 Years", counts back to 1983 instead.[^kaner-2006] Bach's history of the term dates its first known use to the 1988 edition of Kaner's book *Testing Computer Software*, and reports Kaner saying that some of that text was written in 1983.[^bach-history] Bach and Bolton describe the term as Kaner's name for the opposite of scripted testing.[^bach-bolton-2015]

James Bach writes that he noticed in the late 1980s and early 1990s that testers who followed no explicit script were better at finding bugs, adopted Kaner's term, and worked with Kaner from 1995 to popularize it.[^bach-et]

Kaner says he first spoke of it as a test technique and came to see it as a way of testing in which any technique can be used.[^kaner-2006] In 2015 Bach and Bolton retired the term within their Rapid Software Testing methodology, because they now define all testing as exploratory. They do not tell others to stop using it.[^bach-bolton-2015]

## What it solves

- **Tests fixed while the product is still poorly understood.** Kaner argues that the earlier tests are designed, the less the designer understands the program and its risks, and a script stays the same when the risks change.[^kaner-2008]
- **Seeing only what was written down.** A script names the comparisons to make, and Kaner argues that a person following it can miss events that should be obvious while attending to other things.[^kaner-2008]
- **Effort spent before the first run.** In a 2007 experiment with 79 students, each student tested once with cases and once without. Designing the cases took an average of about seven hours on top of the session, and testing without them found about as many defects.[^itkonen-2007]

## What it does not solve

- **Proof that the product works.** Bach writes that exploratory testing gathers and weighs evidence and never proves that a product works.[^bach-et]
- **Exact repetition.** A 2015 experiment paper says the approach may not be ideal when regression testing has to repeat precisely, and that the authors have no data either way.[^afzal-2015]
- **A report of how far testing got.** In 2006 Kaner listed tracking and reporting status among the things the field was only beginning to learn.[^kaner-2006] [Session-Based Test Management](session-based-test-management.md) is one answer.
- **Our reading:** it does not tell you what the product should do. Someone still has to settle whether a surprising behavior is a defect. Kaner's 2006 keynote counts a better understanding of how to judge results, the oracle problem, as progress.[^kaner-2006]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| The specification is incomplete or out of date | fits | Kaner's tutorial covers using documents that are incomplete or out of date to guide an investigation.[^kaner-2008] |
| A new product | fits | **Our reading:** a new product is at the start of its work, and Bach calls the start of a project the worst time to formalize testing.[^bach-et] |
| Few experienced or knowledgeable testers | strains | The 2015 paper names a lack of experienced or knowledgeable testers as a potential limit.[^afzal-2015] |
| An auditor wants steps and expected results | strains | **Our reading:** the record has to be made as you go. |
| The same checks run on every change | strains | **Our reading:** automate those checks and explore what they do not cover. |

## Strengths and weaknesses

In a 2007 study, 79 advanced software engineering students tested a text editor in 90-minute sessions, once each way. The difference in defects found was not statistically significant. Testing from cases produced about twice as many false defect reports, 2.08 against 1.03 for each student on average.[^itkonen-2007]

A later paper reports four experiments with 24 practitioners and 46 students. Here the group with test cases had to write them inside the same 90 minutes. The exploratory group found significantly more defects, and false reports did not differ significantly.[^afzal-2015]

**Our reading:** the two results fit together. With design time free, written cases found about as much; with design time counted, they found less. Both used 90-minute sessions on the same text editor, and Juha Itkonen is an author of both.[^itkonen-2007][^afzal-2015] The 2015 authors say their results may not carry over to larger systems.[^afzal-2015]

- **Weakness:** the result may depend on the tester. The 2015 authors write that its outcomes likely depend on the competency and experience of testers, although their students and practitioners did not differ significantly.[^afzal-2015]
- **Weakness:** in 2006 Kaner said the field was only beginning to learn how to assess the performance of individual testers.[^kaner-2006]

## How it goes wrong

- **Narrowed to functions.** Kaner says testers should also investigate usability, security, performance and other qualities that stakeholders value.[^kaner-2006]
- **Our reading:** nothing is kept. If a run leaves no notes, the next tester repeats it and nobody can reproduce the failure.

## How to adopt it

**Our reading:** a first trial needs little more than a chosen area, a quiet block of time and notes.

1. Pick one area of the product and write one sentence on what you want to learn about it.
2. Set a block of time without meetings, and test.
3. Note what you tried, what surprised you and what you did not reach.
4. Talk the notes through with a colleague, and write the next sentence from what you learned.
5. Turn the checks you want on every change into automated tests.

## How it relates

[Session-Based Test Management](session-based-test-management.md) is one way to manage this work. It puts exploratory testing into chartered blocks of time, each with a report and a debriefing.[^afzal-2015] Exploratory testing does not require it.

## What changes with AI

- One 2026 preprint says that language-model agents navigate well but fail to find defects on their own, partly because they put finishing a task ahead of reporting what is odd.[^gao-2026]
- On the authors' benchmark of Android apps, its framework scored an F1 of 48.90% against 33.35% for the best baseline, when a success in any of three runs counted. Averaged over single runs, the scores were 32.18% and 22.95%.[^gao-2026]
- The framework adds GPT-4o and Qwen3-VL-Plus to the 7B model that the best baseline runs alone.[^gao-2026]
- James Bach wrote in 2023 that a language model may help him test but cannot guarantee that it did what it said, or accept responsibility for testing. He would ask AI only for help that needs neither responsibility nor reliability, such as brainstorming test ideas.[^bach-2023]
- **Our reading:** let an agent wander and collect oddities, and have a person decide which are defects. Check that it did what its report says.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^kaner-2008]: Cem Kaner (2008). [A Tutorial in Exploratory Testing](https://kaner.com/pdfs/QAIExploring.pdf). Primary source, accessed 2026-12-27.

[^kaner-2006]: Cem Kaner (2006). [Exploratory Testing After 23 Years](https://kaner.com/pdfs/ETat23.pdf). Primary source, accessed 2026-12-27.

[^bach-et]: James Bach (n.d.). [Exploratory Testing](https://www.satisfice.com/exploratory-testing). Primary source, accessed 2026-12-27.

[^bach-history]: James Bach (2015). [History of Definitions of ET](https://www.satisfice.com/blog/archives/1504). Primary source, accessed 2026-12-27.

[^bach-bolton-2015]: James Bach, Michael Bolton (2015). [Exploratory Testing 3.0](https://www.satisfice.com/blog/archives/1509). Primary source, accessed 2026-12-27.

[^itkonen-2007]: Juha Itkonen, Mika V. Mäntylä, Casper Lassenius (2007). [Defect Detection Efficiency: Test Case Based vs. Exploratory Testing](https://aaltodoc.aalto.fi/bitstreams/ebc66ba4-e0be-4fe7-a159-c807f38be334/download). Field study or report, accessed 2026-12-27.

[^afzal-2015]: Wasif Afzal, Ahmad Nauman Ghazi, Juha Itkonen, Richard Torkar, Anneliese Andrews, Khurram Bhatti (2015). [An Experiment on the Effectiveness and Efficiency of Exploratory Testing](https://www.diva-portal.org/smash/get/diva2:834260/FULLTEXT02.pdf). Field study or report, accessed 2026-12-27.

[^gao-2026]: Yifei Gao, Jiang Wu, Xiaoyi Chen, Yifan Yang, Zhe Cui, Tianyi Ma, Jiaming Zhang, Jitao Sang (2026). [GUITester: Enabling GUI Agents for Exploratory Defect Discovery](https://arxiv.org/abs/2601.04500). Field study or report, accessed 2026-12-27.

[^bach-2023]: James Bach (2023). [Thinking Critically About AI](https://www.satisfice.com/blog/archives/487536). Commentary, accessed 2026-12-27.
