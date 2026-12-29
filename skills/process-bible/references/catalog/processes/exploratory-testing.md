# Exploratory testing

`exploratory-testing` · practice · Building it right · also called ET, exploratory software testing

A tester designs, runs and interprets tests together, and uses what each one shows to choose the next.

* This page as Markdown: https://process-bible.koeda.me/processes/exploratory-testing.md
* Origin: Cem Kaner, 1984
* Starter kit: [Start exploratory testing](../kits/exploratory-testing.md)
* With AI (changed): A 2026 preprint reports an agent framework for exploratory GUI testing, with an F1-score of 48.90% on the authors' own benchmark when a success in any of three runs counted.[^gao-2026]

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

## How to adopt it

**Our reading:** a first trial needs little more than a chosen area, a quiet block of time and notes.

1. Pick one area of the product and write one sentence on what you want to learn about it.
2. Set a block of time without meetings, and test.
3. Note what you tried, what surprised you and what you did not reach.
4. Talk the notes through with a colleague, and write the next sentence from what you learned.
5. Turn the checks you want on every change into automated tests.

## How it goes wrong

- **Narrowed to functions.** Kaner says testers should also investigate usability, security, performance and other qualities that stakeholders value.[^kaner-2006]
- **Our reading:** nothing is kept. If a run leaves no notes, the next tester repeats it and nobody can reproduce the failure.

## Problems it addresses

* `defects-found-late`: **Our reading:** It may find more defects in the same time. In four experiments with 90-minute sessions, testers without prepared cases found significantly more than testers who also had to write them.[^afzal-2015]
* `test-coverage-unknown`: **Our reading:** A list of areas and risks, kept and extended while testing, records what was looked at.

## Problems it is named as not solving

* `regressions`: **Our reading:** A run that the tester steers does not repeat exactly, so it cannot guarantee that yesterday's check is made again.[^afzal-2015]
* `requirements-misread`: **Our reading:** The tester judges behavior against a model of the product, which can be wrong in the same way as the developer's.

## The rows the chooser weighs

* Fits `requirements=unknown`: **Our reading:** The tester learns what the product does by trying it, and needs no finished specification to begin.[^bach-et]
* Fits `work-type=new-product`: **Our reading:** Bach advises against writing formal test cases early, before anyone has experimented with the product.[^bach-et]
* Strains `audit=traceability-required`: **Our reading:** Without an added record, there is no prepared list of steps and results to show an auditor.
* Strains `release-cadence=continuous`: **Our reading:** The checks repeated on every change need a script or a program, and exploration does not produce one by itself.

## Relations

* [ISO/IEC/IEEE 29119 Software testing](iso-iec-ieee-29119-software-testing.md) used-with this: The convenor of the working group wrote that the 2013 standards had been written so that teams using exploratory testing were not excluded from complying.
* [Session-Based Test Management](session-based-test-management.md) implements this: Jonathan Bach describes it as one way to bring more accountability to exploratory testing.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^kaner-2008]: Cem Kaner (2008). [A Tutorial in Exploratory Testing](https://kaner.com/pdfs/QAIExploring.pdf). Primary source, accessed 2026-12-27.

[^kaner-2006]: Cem Kaner (2006). [Exploratory Testing After 23 Years](https://kaner.com/pdfs/ETat23.pdf). Primary source, accessed 2026-12-27.

[^bach-et]: James Bach (n.d.). [Exploratory Testing](https://www.satisfice.com/exploratory-testing). Primary source, accessed 2026-12-27.

[^itkonen-2007]: Juha Itkonen, Mika V. Mäntylä, Casper Lassenius (2007). [Defect Detection Efficiency: Test Case Based vs. Exploratory Testing](https://aaltodoc.aalto.fi/bitstreams/ebc66ba4-e0be-4fe7-a159-c807f38be334/download). Field study or report, accessed 2026-12-27.

[^afzal-2015]: Wasif Afzal, Ahmad Nauman Ghazi, Juha Itkonen, Richard Torkar, Anneliese Andrews, Khurram Bhatti (2015). [An Experiment on the Effectiveness and Efficiency of Exploratory Testing](https://www.diva-portal.org/smash/get/diva2:834260/FULLTEXT02.pdf). Field study or report, accessed 2026-12-27.

[^gao-2026]: Yifei Gao, Jiang Wu, Xiaoyi Chen, Yifan Yang, Zhe Cui, Tianyi Ma, Jiaming Zhang, Jitao Sang (2026). [GUITester: Enabling GUI Agents for Exploratory Defect Discovery](https://arxiv.org/abs/2601.04500). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
