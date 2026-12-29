# Test-Driven Development

`test-driven-development` · practice · Building it right · also called TDD, red/green/refactor, test-first programming

A programmer writes one failing test, writes code until it passes, then refactors, and repeats in short cycles.

* This page as Markdown: https://process-bible.koeda.me/processes/test-driven-development.md
* Origin: Kent Beck, 1999
* Starter kit: [Start Test-Driven Development](../kits/test-driven-development.md)
* With AI (re-evaluated): A 2026 benchmark study reports in its abstract that TDD instructions without targeted test context increased regressions.[^alonso-2026]

## Words used here

| Word | What it means here |
|---|---|
| Refactor | Restructure the new and old code so that it is well structured.[^fowler-tdd] **Our reading:** it keeps behavior the same, so it is not a word for rewriting or adding features. |
| Test list | The list of test cases written before starting, from which the programmer picks one at a time.[^fowler-tdd] |
| Unit test | **Our reading:** an automated test that a programmer writes for one small piece of the code. Teams disagree about how small. |
| Test-last | **Our reading:** writing the tests after the code. It can still be done in short steps, as in one study this page cites.[^fucci-2016] |
| Mocks | **Our reading:** stand-ins that a test uses in place of real parts of the system. |

## What it solves

- **Old behavior breaking unnoticed.** All code must pass all unit tests before it can be released.[^wells-unit]
- **Design left to decay.** Fowler counts refactoring as a key part of the process; without it the result is a messy collection of code fragments.[^fowler-tdd]
- **Interfaces designed by accident.** Fowler gives two benefits: self-testing code, and being made to think about the interface before the implementation.[^fowler-tdd]
- **Defects before release.** One IBM and three Microsoft teams had pre-release defect densities 40% and 60 to 90% lower than comparable teams or releases without TDD.[^nagappan-2008]

## What it does not solve

- **Our reading:** it does not check the requirement. A test written from a wrong reading passes against wrong code.
- **Usability and other judgments.** In Fowler's minutes of a 2014 discussion, he says that tests sometimes help with judging usefulness, as for payroll calculations, and sometimes not, as for HTML rendering.[^fowler-isdead]
- **Our reading:** unit tests written this way do not replace tests of the whole system, load or security.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new codebase | fits | **Our reading:** interfaces can be shaped by their first caller, the test. |
| Releases are continuous | fits | **Our reading:** a suite that runs on every change is what makes frequent release safe. |
| Nobody knows the behavior yet | strains | **Our reading:** the next test is hard to state, and exploratory code is often discarded. |
| Work that is hard to check by machine | strains | In the 2014 discussion, Hansson said that many areas of a web application built on the model-view-controller pattern did not feel good for TDD.[^fowler-isdead] |
| Agents write most of the code | fits | **Our reading:** a failing test is a target the agent can check for itself. |

## Strengths and weaknesses

- **Strength:** in all four industrial teams, defect density was lower than in the comparison.[^nagappan-2008]
- **Weakness:** managers in those teams estimated that initial development took 15 to 35% longer.[^nagappan-2008]

The evidence is mixed. The industrial results are case studies: the projects were written completely or mostly from scratch, the IBM comparison set a new platform against a legacy one, and the time figures are subjective estimates. The authors warn against generalizing.[^nagappan-2008]

A family of 12 experiments, four of them in industry, found that novices to TDD produced slightly higher quality with iterative test-last than with TDD, a difference that was not statistically significant, and that the task largely determined quality. The authors say TDD may need long exposure before it pays.[^santos-2020]

A study of 82 data points from 39 professionals associated quality and productivity mainly with fine-grained, uniform cycles. Writing the test first or afterwards had no important influence. More refactoring effort went with lower quality and productivity, which the authors discuss as a possible effect of how refactoring was mixed with other changes. The tasks were short workshop exercises.[^fucci-2016]

## How to adopt it

Steps 2 to 5 follow the cycle that Fowler describes.[^fowler-tdd] **Our reading:** step 1 picks where to start, and step 6 keeps the suite running.

1. Start with a module whose behavior you can state as inputs and outputs.
2. Write a list of test cases before writing code.
3. Take one case, write its test, and run it to see it fail.
4. Write the least code that passes, then refactor with all tests passing.
5. Add each new case you notice to the list instead of coding it at once.
6. Run the whole suite in a daily automated build or on every change, and keep it fast.

## How it goes wrong

- **Skipping the refactoring.** Fowler calls this the most common way he hears of getting it wrong: the result is a messy collection of code fragments, though with tests.[^fowler-tdd]
- **Design bent to suit tests.** In the 2014 discussion, David Heinemeier Hansson argued that mocks and layers of indirection added for testability damage a design. Beck replied that such a design came from the design decisions, not from TDD.[^fowler-isdead]
- **Tests that stop being run.** On a later IBM release, some members skipped running unit tests and defect density rose for a time.[^nagappan-2008]
- **Our reading:** do not force it onto every task. Fowler's minutes record Beck saying that he could use TDD for about half of what he did at a hackathon, and that he had no problem mixing both styles.[^fowler-isdead]
- **Our reading:** the team measures the share of lines covered and writes tests that assert little, so the suite passes while behavior breaks.

## Problems it addresses

* `regressions`: Code must pass all unit tests before release, so the tests work as a net against regressions. (the proposer's own material)[^wells-unit]
* `code-health-declines`: **Our reading:** Each cycle ends in a refactoring step, guarded by the tests that pass.[^fowler-tdd]
* `defects-found-late`: In four industrial teams, pre-release defect density was lower than in comparable projects without it. (a study or report)[^nagappan-2008]
* `ai-code-unchecked`: Willison says that writing tests first helps protect against code that does not work, and that it is important to see them fail first. (a study or report)[^willison-2026]

## Problems it is named as not solving

* `requirements-misread`: **Our reading:** The tests state the programmer's own reading of the requirement and pass when the code matches it.
* `user-needs-unknown`: Fowler's minutes of a 2014 discussion say tests sometimes help judge whether software is useful to its user, as with payroll sums, and sometimes not, as with HTML rendering. (a study or report)[^fowler-isdead]

## The rows the chooser weighs

* Fits `work-type=new-product`: **Our reading:** Writing the test first makes the programmer think about each interface before the code behind it.[^fowler-tdd]
* Fits `release-cadence=continuous`: **Our reading:** A test suite that runs on every change is a condition for releasing often.
* Strains `requirements=unknown`: **Our reading:** Exploratory code is often thrown away, and the next test is hard to state before the behavior is chosen.
* Fits `who-writes-code=mostly-agents`: **Our reading:** A failing test gives an agent a target that it can check by running it.[^willison-2026]

## Relations

* this part-of [Extreme Programming](extreme-programming.md): Fowler writes that Kent Beck developed it as part of Extreme Programming.
* [Acceptance Test-Driven Development](acceptance-test-driven-development.md) used-with this: Shore and Warden advise against using customer examples as a substitute for test-driven development.
* [Agentic engineering](agentic-engineering.md) used-with this: Willison lists automated testing, ideally test-first, among the practices that agents reward.
* [AI pair programming](ai-pair-programming.md) used-with this: A Thoughtworks team reports using Copilot inside the test, code and refactor cycle, with the tests checking what it wrote.
* [Behaviour-Driven Development](behaviour-driven-development.md) derived-from this: North describes it as his response to confusion he kept meeting while using and teaching agile practices such as test-driven development.
* [Cleanroom Software Engineering](cleanroom-software-engineering.md) alternative-to this: In this site's view they pull in opposite directions, since Cleanroom developers reason about code and leave running it to testers.
* [Eval-driven development](eval-driven-development.md) derived-from this: LangChain writes that the name and the idea borrow from test-driven development.
* [Harness engineering](harness-engineering.md) used-with this: Fast tests are among the checks that tell an agent it is wrong.
* [W-model](w-model.md) confused-with this: An ITmedia glossary separates the two, since developers write test-first code while the W-model moves test engineers' work earlier.

## Comparisons, combinations and tools

* Comparison: [Test-Driven, Behaviour-Driven and Acceptance Test-Driven Development](../compare/test-first-approaches.md)
* Combination: [Spec-driven development with Test-Driven Development and code review](../combine/checking-agent-written-code.md)

## Sources

[^wells-unit]: Don Wells (1999). [Unit Tests](http://www.extremeprogramming.org/rules/unittests.html). Primary source, accessed 2026-12-27.

[^fowler-tdd]: Martin Fowler (2023). [Test Driven Development](https://martinfowler.com/bliki/TestDrivenDevelopment.html). Commentary, accessed 2026-12-27.

[^fowler-isdead]: Kent Beck, David Heinemeier Hansson, Martin Fowler (2014). [Is TDD Dead?](https://martinfowler.com/articles/is-tdd-dead/). Commentary, accessed 2026-12-27.

[^nagappan-2008]: Nachiappan Nagappan, E. Michael Maximilien, Thirumalesh Bhat, Laurie Williams (2008). [Realizing quality improvement through test driven development: results and experiences of four industrial teams](https://www.microsoft.com/en-us/research/wp-content/uploads/2009/10/Realizing-Quality-Improvement-Through-Test-Driven-Development-Results-and-Experiences-of-Four-Industrial-Teams-nagappan_tdd.pdf). Field study or report, accessed 2026-12-27.

[^santos-2020]: Adrian Santos, Sira Vegas, Oscar Dieste, Fernando Uyaguari, Ayşe Tosun, Davide Fucci, Burak Turhan, Giuseppe Scanniello, Simone Romano, Itir Karac, Marco Kuhrmann, Vladimir Mandić, Robert Ramač, Dietmar Pfahl, Christian Engblom, Jarno Kyykka, Kerli Rungi, Carolina Palomeque, Jaroslav Spisak, Markku Oivo, Natalia Juristo (2020). [A Family of Experiments on Test-Driven Development](https://arxiv.org/abs/2011.11942). Field study or report, accessed 2026-12-27.

[^fucci-2016]: Davide Fucci, Hakan Erdogmus, Burak Turhan, Markku Oivo, Natalia Juristo (2016). [A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?](https://arxiv.org/abs/1611.05994). Field study or report, accessed 2026-12-27.

[^willison-2026]: Simon Willison (2026). [Red/green TDD (Agentic Engineering Patterns)](https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/). Commentary, accessed 2026-12-27.

[^alonso-2026]: Pepe Alonso, Sergio Yovine, Victor A. Braberman (2026). [TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis](https://arxiv.org/abs/2603.17973). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
