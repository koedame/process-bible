---
type: Process
title: Test-Driven Development
description: A programmer writes one failing test, writes code until it passes, then refactors, and repeats in short cycles.
x-pb-id: test-driven-development
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-aliases: [TDD, red/green/refactor, test-first programming]
x-pb-origin:
  by: [Kent Beck]
  year: 1999
  source: abrahamsson-2002
x-pb-relations:
  - to: extreme-programming
    type: part-of
    note: Fowler writes that Kent Beck developed it as part of Extreme Programming.
x-pb-solves:
  - problem: regressions
    how: Code must pass all unit tests before release, so the tests work as a net against regressions.
    evidence: origin
    source: wells-unit
  - problem: code-health-declines
    how: Each cycle ends in a refactoring step, guarded by the tests that pass.
    evidence: reading
    source: fowler-tdd
  - problem: defects-found-late
    how: In four industrial teams, pre-release defect density was lower than in comparable projects without it.
    evidence: field
    source: nagappan-2008
  - problem: ai-code-unchecked
    how: Willison says that writing tests first helps protect against code that does not work, and that it is important to see them fail first.
    evidence: field
    source: willison-2026
x-pb-does-not-solve:
  - problem: requirements-misread
    how: The tests state the programmer's own reading of the requirement and pass when the code matches it.
    evidence: reading
  - problem: user-needs-unknown
    how: Fowler's minutes of a 2014 discussion say tests sometimes help judge whether software is useful to its user, as with payroll sums, and sometimes not, as with HTML rendering.
    evidence: field
    source: fowler-isdead
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: Writing the test first makes the programmer think about each interface before the code behind it.
    evidence: reading
    source: fowler-tdd
  - when: { release-cadence: continuous }
    effect: fits
    why: A test suite that runs on every change is a condition for releasing often.
    evidence: reading
  - when: { requirements: unknown }
    effect: strains
    why: Exploratory code is often thrown away, and the next test is hard to state before the behavior is chosen.
    evidence: reading
  - when: { who-writes-code: mostly-agents }
    effect: fits
    why: A failing test gives an agent a target that it can check by running it.
    evidence: reading
    source: willison-2026
x-pb-ai-era:
  status: re-evaluated
  summary: A 2026 benchmark study reports in its abstract that TDD instructions without targeted test context increased regressions.
  source: alonso-2026
x-pb-sources:
  - key: wells-testfirst
    title: Code the Unit Test First
    author: [Don Wells]
    year: 2000
    url: http://www.extremeprogramming.org/rules/testfirst.html
    kind: primary
    accessed: 2026-12-27
  - key: wells-unit
    title: Unit Tests
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/unittests.html
    kind: primary
    accessed: 2026-12-27
  - key: fowler-tdd
    title: Test Driven Development
    author: [Martin Fowler]
    year: 2023
    url: https://martinfowler.com/bliki/TestDrivenDevelopment.html
    kind: commentary
    accessed: 2026-12-27
  - key: fowler-isdead
    title: Is TDD Dead?
    author: [Kent Beck, David Heinemeier Hansson, Martin Fowler]
    year: 2014
    url: https://martinfowler.com/articles/is-tdd-dead/
    kind: commentary
    accessed: 2026-12-27
  - key: nagappan-2008
    title: "Realizing quality improvement through test driven development: results and experiences of four industrial teams"
    author: [Nachiappan Nagappan, E. Michael Maximilien, Thirumalesh Bhat, Laurie Williams]
    year: 2008
    url: https://www.microsoft.com/en-us/research/wp-content/uploads/2009/10/Realizing-Quality-Improvement-Through-Test-Driven-Development-Results-and-Experiences-of-Four-Industrial-Teams-nagappan_tdd.pdf
    kind: field
    accessed: 2026-12-27
  - key: santos-2020
    title: A Family of Experiments on Test-Driven Development
    author: [Adrian Santos, Sira Vegas, Oscar Dieste, Fernando Uyaguari, Ayşe Tosun, Davide Fucci, Burak Turhan, Giuseppe Scanniello, Simone Romano, Itir Karac, Marco Kuhrmann, Vladimir Mandić, Robert Ramač, Dietmar Pfahl, Christian Engblom, Jarno Kyykka, Kerli Rungi, Carolina Palomeque, Jaroslav Spisak, Markku Oivo, Natalia Juristo]
    year: 2020
    url: https://arxiv.org/abs/2011.11942
    kind: field
    accessed: 2026-12-27
  - key: fucci-2016
    title: "A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?"
    author: [Davide Fucci, Hakan Erdogmus, Burak Turhan, Markku Oivo, Natalia Juristo]
    year: 2016
    url: https://arxiv.org/abs/1611.05994
    kind: field
    accessed: 2026-12-27
  - key: abrahamsson-2002
    title: "Agile Software Development Methods: Review and Analysis"
    author: [Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta]
    year: 2002
    url: https://arxiv.org/abs/1709.08439
    kind: commentary
    accessed: 2026-12-27
  - key: beck-2025
    title: "Augmented Coding: Beyond the Vibes (summary)"
    author: [Kent Beck]
    year: 2025
    url: https://kentbeck.com/summaries/augmented-coding-beyond-the-vibes/
    kind: field
    accessed: 2026-12-27
  - key: beck-claude-md
    title: "BPlusTree3: rust/docs/CLAUDE.md"
    author: [Kent Beck]
    year: 2025
    url: https://raw.githubusercontent.com/KentBeck/BPlusTree3/main/rust/docs/CLAUDE.md
    kind: primary
    accessed: 2026-12-27
  - key: willison-2026
    title: Red/green TDD (Agentic Engineering Patterns)
    author: [Simon Willison]
    year: 2026
    url: https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/
    kind: commentary
    accessed: 2026-12-27
  - key: alonso-2026
    title: "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis"
    author: [Pepe Alonso, Sergio Yovine, Victor A. Braberman]
    year: 2026
    url: https://arxiv.org/abs/2603.17973
    kind: field
    accessed: 2026-12-27
  - key: chen-2026
    title: Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents
    author: [Zhi Chen, Zhensu Sun, Yuling Shi, Chao Peng, Xiaodong Gu, David Lo, Lingxiao Jiang]
    year: 2026
    url: https://arxiv.org/abs/2602.07900
    kind: field
    accessed: 2026-12-27
x-pb-kit: test-driven-development
x-pb-reviewed: 2026-12-27
---
Test-Driven Development (TDD) is a way of writing code in which a failing test comes before the code that makes it pass. Martin Fowler describes three repeated steps: write a test for the next piece of behavior, write code until it passes, then refactor the new and old code.[^fowler-tdd] The steps are often summarized as "Red - Green - Refactor".[^fowler-tdd]

## At a glance

![A test list above a time line of three short cycles, each running from a failing test to a passing test to a refactoring, and below it the same cycles with the test written after the code](test-driven-development.svg)

Time runs from left to right. The programmer keeps a list of test cases, takes one, sees it fail, makes it pass and refactors; new cases found on the way join the list.[^fowler-tdd] Each arc spans the short wait between stating what the code should do and learning that it does. The lower row is test-last work in equally short steps. In a study of professionals doing short tasks, the order had no important influence on quality or productivity.[^fucci-2016]

## Words used here

| Word | What it means here |
|---|---|
| Refactor | Restructure the new and old code so that it is well structured.[^fowler-tdd] **Our reading:** it keeps behavior the same, so it is not a word for rewriting or adding features. |
| Test list | The list of test cases written before starting, from which the programmer picks one at a time.[^fowler-tdd] |
| Unit test | **Our reading:** an automated test that a programmer writes for one small piece of the code. Teams disagree about how small. |
| Test-last | **Our reading:** writing the tests after the code. It can still be done in short steps, as in one study this page cites.[^fucci-2016] |
| Mocks | **Our reading:** stand-ins that a test uses in place of real parts of the system. |

## Where it comes from

Fowler writes that Kent Beck developed TDD in the late 1990s as part of Extreme Programming.[^fowler-tdd] Don Wells's rules of Extreme Programming say to create the tests first, before the code.[^wells-testfirst] A 2002 review, following Beck's article of 1999 and book of 2000, lists testing among the practices of Extreme Programming, with unit tests implemented before the code.[^abrahamsson-2002]

Wells describes the rhythm: create one test that defines a small part of the problem, write the simplest code that makes it pass, then create a second test.[^wells-testfirst] This page did not read Beck's 2003 book on the practice or his newsletter article "Canon TDD".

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

## How it goes wrong

- **Skipping the refactoring.** Fowler calls this the most common way he hears of getting it wrong: the result is a messy collection of code fragments, though with tests.[^fowler-tdd]
- **Design bent to suit tests.** In the 2014 discussion, David Heinemeier Hansson argued that mocks and layers of indirection added for testability damage a design. Beck replied that such a design came from the design decisions, not from TDD.[^fowler-isdead]
- **Tests that stop being run.** On a later IBM release, some members skipped running unit tests and defect density rose for a time.[^nagappan-2008]
- **Our reading:** do not force it onto every task. Fowler's minutes record Beck saying that he could use TDD for about half of what he did at a hackathon, and that he had no problem mixing both styles.[^fowler-isdead]
- **Our reading:** the team measures the share of lines covered and writes tests that assert little, so the suite passes while behavior breaks.

## How to adopt it

Steps 2 to 5 follow the cycle that Fowler describes.[^fowler-tdd] **Our reading:** step 1 picks where to start, and step 6 keeps the suite running.

1. Start with a module whose behavior you can state as inputs and outputs.
2. Write a list of test cases before writing code.
3. Take one case, write its test, and run it to see it fail.
4. Write the least code that passes, then refactor with all tests passing.
5. Add each new case you notice to the list instead of coding it at once.
6. Run the whole suite in a daily automated build or on every change, and keep it fast.

## How it relates

TDD is one practice of [Extreme Programming](extreme-programming.md). [Cleanroom Software Engineering](cleanroom-software-engineering.md) takes the other route and has developers verify by reasoning before anything runs. The [W-model](w-model.md) also moves testing early, by having testers review each document as it is written.

## What changes with AI

- The summary of a 2025 essay on Beck's site describes "augmented coding", where engineers direct an AI to write tested code. It says Beck enforced TDD and refused shortcuts such as disabled tests while building a B+ tree library.[^beck-2025]
- His instruction file for the agent tells it to take the next test from a plan, implement it, and write only enough code to pass it, then refactor with tests passing.[^beck-claude-md]
- Simon Willison advises "Use red/green TDD" as a short prompt. He says test-first helps protect against code that does not work or is not needed, and that it is important to confirm the tests fail first.[^willison-2026]
- A 2026 benchmark study reports in its abstract that adding TDD instructions without telling agents which tests were relevant raised regressions from 6.08% to 9.94%. Giving a map of affected tests lowered them to 1.82%. It tested two open-weight models on subsets of SWE-bench Verified.[^alonso-2026]
- Another study's abstract reports that prompting four models to write more or fewer new tests did not significantly change how many tasks they solved. The abstract does not mention writing tests first.[^chen-2026]
- **Our reading:** read the tests an agent writes before trusting a green run. An agent can weaken a test to make it pass.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^wells-testfirst]: Don Wells (2000). [Code the Unit Test First](http://www.extremeprogramming.org/rules/testfirst.html). Primary source, accessed 2026-12-27.

[^wells-unit]: Don Wells (1999). [Unit Tests](http://www.extremeprogramming.org/rules/unittests.html). Primary source, accessed 2026-12-27.

[^fowler-tdd]: Martin Fowler (2023). [Test Driven Development](https://martinfowler.com/bliki/TestDrivenDevelopment.html). Commentary, accessed 2026-12-27.

[^fowler-isdead]: Kent Beck, David Heinemeier Hansson, Martin Fowler (2014). [Is TDD Dead?](https://martinfowler.com/articles/is-tdd-dead/). Commentary, accessed 2026-12-27.

[^nagappan-2008]: Nachiappan Nagappan, E. Michael Maximilien, Thirumalesh Bhat, Laurie Williams (2008). [Realizing quality improvement through test driven development: results and experiences of four industrial teams](https://www.microsoft.com/en-us/research/wp-content/uploads/2009/10/Realizing-Quality-Improvement-Through-Test-Driven-Development-Results-and-Experiences-of-Four-Industrial-Teams-nagappan_tdd.pdf). Field study or report, accessed 2026-12-27.

[^santos-2020]: Adrian Santos, Sira Vegas, Oscar Dieste, Fernando Uyaguari, Ayşe Tosun, Davide Fucci, Burak Turhan, Giuseppe Scanniello, Simone Romano, Itir Karac, Marco Kuhrmann, Vladimir Mandić, Robert Ramač, Dietmar Pfahl, Christian Engblom, Jarno Kyykka, Kerli Rungi, Carolina Palomeque, Jaroslav Spisak, Markku Oivo, Natalia Juristo (2020). [A Family of Experiments on Test-Driven Development](https://arxiv.org/abs/2011.11942). Field study or report, accessed 2026-12-27.

[^fucci-2016]: Davide Fucci, Hakan Erdogmus, Burak Turhan, Markku Oivo, Natalia Juristo (2016). [A Dissection of the Test-Driven Development Process: Does It Really Matter to Test-First or to Test-Last?](https://arxiv.org/abs/1611.05994). Field study or report, accessed 2026-12-27.

[^abrahamsson-2002]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis](https://arxiv.org/abs/1709.08439). Commentary, accessed 2026-12-27.

[^beck-2025]: Kent Beck (2025). [Augmented Coding: Beyond the Vibes (summary)](https://kentbeck.com/summaries/augmented-coding-beyond-the-vibes/). Field study or report, accessed 2026-12-27.

[^beck-claude-md]: Kent Beck (2025). [BPlusTree3: rust/docs/CLAUDE.md](https://raw.githubusercontent.com/KentBeck/BPlusTree3/main/rust/docs/CLAUDE.md). Primary source, accessed 2026-12-27.

[^willison-2026]: Simon Willison (2026). [Red/green TDD (Agentic Engineering Patterns)](https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/). Commentary, accessed 2026-12-27.

[^alonso-2026]: Pepe Alonso, Sergio Yovine, Victor A. Braberman (2026). [TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis](https://arxiv.org/abs/2603.17973). Field study or report, accessed 2026-12-27.

[^chen-2026]: Zhi Chen, Zhensu Sun, Yuling Shi, Chao Peng, Xiaodong Gu, David Lo, Lingxiao Jiang (2026). [Rethinking the Value of Agent-Generated Tests for LLM-Based Software Engineering Agents](https://arxiv.org/abs/2602.07900). Field study or report, accessed 2026-12-27.
