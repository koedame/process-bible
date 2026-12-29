---
type: Process
title: Acceptance Test-Driven Development
description: Customer, development and testing agree acceptance tests for a story before it is implemented, and the story is finished when they pass.
x-pb-id: acceptance-test-driven-development
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-aliases: [ATDD, Story Test-Driven Development]
x-pb-origin:
  by: [Software practitioners (no single author established)]
  year: 2003
  source: aa-atdd
x-pb-relations:
  - to: behaviour-driven-development
    type: confused-with
    note: Agile Alliance says the two names stress some differences in approach that lead to similar outcomes.
  - to: test-driven-development
    type: used-with
    note: Shore and Warden advise against using customer examples as a substitute for test-driven development.
  - to: extreme-programming
    type: used-with
    note: Extreme Programming creates acceptance tests from user stories and does not count a story complete until they pass.
x-pb-solves:
  - problem: requirements-misread
    how: People with customer, development and testing views write the acceptance tests together before the functionality is implemented.
    evidence: reading
    source: aa-atdd
  - problem: unfinished-counted-done
    how: In Extreme Programming a user story is not considered complete until it has passed its acceptance tests.
    evidence: origin
    source: wells-1999
  - problem: regressions
    how: In Extreme Programming, acceptance tests are also used as regression tests before a production release.
    evidence: origin
    source: wells-1999
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: A passing acceptance test shows that agreed behaviour is there. Whether users needed that behaviour is a separate question.
    evidence: reading
x-pb-fit:
  - when: { customer-access: continuous }
    effect: fits
    why: The customer view is one of the three that write the tests.
    evidence: reading
    source: aa-atdd
  - when: { customer-access: milestones-only }
    effect: strains
    why: Shore and Warden write that without customers the conversations behind customer tests will not happen, although they have seen testers write such tests successfully.
    evidence: reading
    source: shore-2008
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: Tests agreed before the work give both sides a record to refer to when they disagree about scope.
    evidence: reading
    source: bjarnason-2016
  - when: { requirements: unknown }
    effect: strains
    why: A test cannot be agreed for behaviour nobody can yet state.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: In a 2025 industrial case study, most feedback responses called model-written acceptance test scenarios useful. The authors say their results suggest such models can help, with appropriate tooling and supervision.
  source: ferreira-2025
x-pb-sources:
  - key: aa-atdd
    title: Acceptance Test Driven Development (ATDD)
    author: [Agile Alliance]
    year: n.d.
    url: https://agilealliance.org/glossary/atdd/
    kind: commentary
    accessed: 2026-12-27
  - key: wells-1999
    title: Acceptance Tests
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/functionaltests.html
    kind: primary
    accessed: 2026-12-27
  - key: shore-2008
    title: "The Art of Agile Development: Customer Tests"
    author: [James Shore, Shane Warden]
    year: 2008
    url: https://www.jamesshore.com/v2/books/aoad1/customer_tests
    kind: primary
    accessed: 2026-12-27
  - key: shore-problems-2010
    title: The Problems With Acceptance Testing
    author: [James Shore]
    year: 2010
    url: https://www.jamesshore.com/v2/blog/2010/the-problems-with-acceptance-testing
    kind: commentary
    accessed: 2026-12-27
  - key: bjarnason-2016
    title: A Multi-Case Study of Agile Requirements Engineering and the Use of Test Cases as Requirements
    author: [Elizabeth Bjarnason, Michael Unterkalmsteiner, Markus Borg, Emelie Engström]
    year: 2016
    url: https://arxiv.org/abs/2308.11747
    kind: field
    accessed: 2026-12-27
  - key: adzic-2009
    title: Top 10 reasons why teams fail with Acceptance Testing
    author: [Gojko Adzic]
    year: 2009
    url: https://gojko.net/2009/09/24/top-10-reasons-why-teams-fail-with-acceptance-testing/
    kind: commentary
    accessed: 2026-12-27
  - key: ferreira-2025
    title: "Acceptance Test Generation with Large Language Models: An Industrial Case Study"
    author: [Margarida Ferreira, Luís Viegas, João Pascoal Faria, Bruno Lima]
    year: 2025
    url: https://arxiv.org/abs/2504.07244
    kind: field
    accessed: 2026-12-27
x-pb-kit: acceptance-test-driven-development
x-pb-reviewed: 2026-12-27
---
Acceptance Test-Driven Development (ATDD) is a practice in which the acceptance tests for a piece of functionality are written before it is implemented. Agile Alliance describes people with customer, development and testing perspectives collaborating to write them.[^aa-atdd]

## At a glance

![Three roles, customer, development and testing, feed one set of acceptance tests agreed before work starts; the story is then built and must pass a gate made of those same tests, returning to development when a test fails](acceptance-test-driven-development.svg)

Time runs from left to right. Customer, development and testing write acceptance tests before the corresponding functionality is implemented.[^aa-atdd] The same tests later decide whether the story is complete, which is Extreme Programming's rule.[^wells-1999] Some teams also automate the tests.[^aa-atdd]

## Words used here

| Word | What it means here |
|---|---|
| Acceptance test | A test of an expected result from the system, from the user's point of view, written before the functionality is implemented.[^aa-atdd][^wells-1999] In Extreme Programming the customer specifies the scenarios and answers for the tests being correct.[^wells-1999] **Our reading:** elsewhere "acceptance testing" can mean a final check by the buyer before sign-off. |
| Story | A user story. Acceptance tests are created from it, and it is not complete until it passes them.[^wells-1999] |
| Customer | One of the three perspectives that write the tests.[^aa-atdd] **Our reading:** it means whoever can say what the software should do, who may be a product manager or a subject expert and need not be the buyer. |
| Customer tests | Shore and Warden's term for examples that customers give of tricky domain rules, which programmers turn into automated tests.[^shore-2008] |

## Where it comes from

No single author is established. Extreme Programming already had customers specify acceptance tests for user stories; a 1999 page on that method calls them black box system tests.[^wells-1999]

Agile Alliance's history says Kent Beck mentioned ATDD briefly in his 2003 book on test-driven development (TDD) and dismissed it as impractical. It says the practice became accepted in 2003 and 2004, driven by the popularity of the Fit and FitNesse tools.[^aa-atdd]

**Our reading:** the "customer tests" of James Shore and Shane Warden are close to ATDD, although their 2008 text keeps them apart from acceptance testing. It gives three steps, describe, demonstrate, develop, for a story's tricky rules during the iteration that builds it.[^shore-2008] It also reports replacing acceptance tests with customer reviews and other techniques, because automated ones tend to be brittle and slow.[^shore-2008]

## What it solves

- **Three readings of one story.** The discussion asks what problem is being solved and how it might be solved, and testing asks "what about…".[^aa-atdd]
- **When a story counts as finished.** In Extreme Programming, a story is not complete until it has passed its acceptance tests.[^wells-1999]
- **Old behaviour breaking before a release.** In Extreme Programming, the acceptance tests are also used as regression tests before a production release.[^wells-1999]
- **Rules that programmers would guess wrong.** Shore and Warden advise asking customers for concrete examples where programmers might misunderstand, such as business rules.[^shore-2008]

## What it does not solve

- **Our reading:** it does not tell the team whether the story was the right one to build.
- **Design of the code.** **Our reading:** a test written from the customer's view says little about internal structure. Shore and Warden advise against using customer tests in place of test-driven development, which gives more "fine-grained support".[^shore-2008]
- **Our reading:** passing the agreed tests does not show that cases nobody discussed behave well.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Customers are available all the time | fits | **Our reading:** theirs is one of the three perspectives that write the tests.[^aa-atdd] |
| Customers cannot be reached | strains | Shore and Warden write that the conversations their customer tests rest on will then not happen. They add that testers writing the tests put another barrier between customers and code, yet they have seen it succeed.[^shore-2008] |
| Scope is fixed by contract | fits | **Our reading:** agreed tests can be referred to in a dispute. In a case study, a consultancy did so when a customer later asked for something conflicting. The study names no fixed-price contract.[^bjarnason-2016] |
| The behaviour is not yet known | strains | **Our reading:** there is nothing to agree a test about. |
| Usability and other quality requirements | strains | All three case companies found complex requirements, such as usability and quality requirements, a challenge to handle as test cases.[^bjarnason-2016] |

## Strengths and weaknesses

- A case study of three companies using test cases as requirements observed frequent direct communication between business and technical roles in all of them. Its authors say that, for eliciting requirements, the effect of the test cases is hard to separate from that of the communication.[^bjarnason-2016]
- At the company that used a behaviour-driven approach, interviewees described automated acceptance tests and unit tests as a safety net. It made engineers confident to release often, weekly in the project described.[^bjarnason-2016]
- **Weakness:** the same study reports that the practice needs good customer relations and involvement, which the behaviour-driven company achieved only after investing time and effort.[^bjarnason-2016]

The study covers test cases used as requirements more widely than ATDD: two of its companies wrote some or all of them in other ways, including after implementation.[^bjarnason-2016]

One experienced practitioner turned against the automated form. Shore, a former coordinator of the Fit project, wrote in 2010 that in his experience the tools cost more than they were worth. Customers were not interested in writing the examples, and the tools were almost always used for end-to-end tests, which are slow and brittle.[^shore-problems-2010] He still asked customers for concrete examples, though only for particularly complex topics, to inform test-driven development. He also had them review the working software.[^shore-problems-2010]

## How it goes wrong

- **The tool takes over.** Agile Alliance warns that the chosen tool can hinder the conversation between developers and product owners that the practice exists for.[^aa-atdd]
- **No collaboration.** Adzic's 2009 list of failure reasons, his own five plus five added in an open session he facilitated at a conference, includes this one and tests that describe how rather than what.[^adzic-2009]
- **Tests that script the screen.** Shore and Warden call describing user interface actions instead of business rules a common mistake.[^shore-2008]
- **Test code left to rot.** The same 2009 list names test code that is not maintained.[^adzic-2009]

## How to adopt it

Step 1, choosing a story that is already disputed, is our reading of where to start.

1. Pick a story about to be built whose rules people already argue over.
2. Before coding, have the customer ask what problem it solves, the developer how to solve it, and the tester "what about…".[^aa-atdd]
3. For each rule programmers might misunderstand, write a few concrete examples as the tests, with the customer taking the lead.[^shore-2008]
4. Build the story with test-driven development inside.[^shore-2008]
5. Run the acceptance tests. Count the story as complete only when they pass.[^wells-1999]
6. **Our reading:** automate at a level below the screen where possible, and only the tests worth their upkeep.

## How it relates

In [Extreme Programming](extreme-programming.md), acceptance tests come from [user stories](user-stories.md).[^wells-1999] [Test-Driven Development](test-driven-development.md) works on small units of code; ATDD works on what the customer accepts, and Shore and Warden advise against using customer tests as a substitute for test-driven development.[^shore-2008]

Agile Alliance says ATDD may also be referred to as [Behaviour-Driven Development](behaviour-driven-development.md) (BDD), [Specification by Example](specification-by-example.md) or Story Test Driven Development. It says these terms stress some differences in approach that lead to similar outcomes.[^aa-atdd]

**Our reading:** this catalog separates them by what each puts at the centre. ATDD centres on acceptance tests agreed before a story is built. BDD centres on a shared language for behaviour, carried from conversation into code. Specification by Example centres on keeping the examples as the long-lived description of the system.

## What changes with AI

- In a 2025 case study at a company in the automotive sector, the authors built a tool on GPT-4 Turbo that drafted acceptance test scenarios from user stories. In 62 of 65 feedback responses, users said the result was useful. The tool had been used 166 times, so most uses got no response.[^ferreira-2025]
- A second tool turned scenarios, with the HTML of the pages under test, into executable scripts. Of the 50 test cases it generated in the evaluation, 60% were usable as generated, 8% needed minor fixes, 24% had to be generated again with more input, and 8% were discarded.[^ferreira-2025]
- The authors say their results suggest that such models can help with acceptance testing, with appropriate tooling and supervision.[^ferreira-2025]
- **Our reading:** if a model drafts the tests alone, the three perspectives never meet. Review drafts together before code is written.
- **Our reading:** agreed acceptance tests are a useful boundary for a coding agent, provided it cannot change them unasked.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^aa-atdd]: Agile Alliance (n.d.). [Acceptance Test Driven Development (ATDD)](https://agilealliance.org/glossary/atdd/). Commentary, accessed 2026-12-27.

[^wells-1999]: Don Wells (1999). [Acceptance Tests](http://www.extremeprogramming.org/rules/functionaltests.html). Primary source, accessed 2026-12-27.

[^shore-2008]: James Shore, Shane Warden (2008). [The Art of Agile Development: Customer Tests](https://www.jamesshore.com/v2/books/aoad1/customer_tests). Primary source, accessed 2026-12-27.

[^shore-problems-2010]: James Shore (2010). [The Problems With Acceptance Testing](https://www.jamesshore.com/v2/blog/2010/the-problems-with-acceptance-testing). Commentary, accessed 2026-12-27.

[^bjarnason-2016]: Elizabeth Bjarnason, Michael Unterkalmsteiner, Markus Borg, Emelie Engström (2016). [A Multi-Case Study of Agile Requirements Engineering and the Use of Test Cases as Requirements](https://arxiv.org/abs/2308.11747). Field study or report, accessed 2026-12-27.

[^adzic-2009]: Gojko Adzic (2009). [Top 10 reasons why teams fail with Acceptance Testing](https://gojko.net/2009/09/24/top-10-reasons-why-teams-fail-with-acceptance-testing/). Commentary, accessed 2026-12-27.

[^ferreira-2025]: Margarida Ferreira, Luís Viegas, João Pascoal Faria, Bruno Lima (2025). [Acceptance Test Generation with Large Language Models: An Industrial Case Study](https://arxiv.org/abs/2504.07244). Field study or report, accessed 2026-12-27.
