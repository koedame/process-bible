# Acceptance Test-Driven Development

`acceptance-test-driven-development` · practice · Building it right · also called ATDD, Story Test-Driven Development

Customer, development and testing agree acceptance tests for a story before it is implemented, and the story is finished when they pass.

* This page as Markdown: https://process-bible.koeda.me/processes/acceptance-test-driven-development.md
* Origin: Software practitioners (no single author established), 2003
* Starter kit: [Start Acceptance Test-Driven Development](../kits/acceptance-test-driven-development.md)
* With AI (re-evaluated): In a 2025 industrial case study, most feedback responses called model-written acceptance test scenarios useful. The authors say their results suggest such models can help, with appropriate tooling and supervision.[^ferreira-2025]

## Words used here

| Word | What it means here |
|---|---|
| Acceptance test | A test of an expected result from the system, from the user's point of view, written before the functionality is implemented.[^aa-atdd][^wells-1999] In Extreme Programming the customer specifies the scenarios and answers for the tests being correct.[^wells-1999] **Our reading:** elsewhere "acceptance testing" can mean a final check by the buyer before sign-off. |
| Story | A user story. Acceptance tests are created from it, and it is not complete until it passes them.[^wells-1999] |
| Customer | One of the three perspectives that write the tests.[^aa-atdd] **Our reading:** it means whoever can say what the software should do, who may be a product manager or a subject expert and need not be the buyer. |
| Customer tests | Shore and Warden's term for examples that customers give of tricky domain rules, which programmers turn into automated tests.[^shore-2008] |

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

## How to adopt it

Step 1, choosing a story that is already disputed, is our reading of where to start.

1. Pick a story about to be built whose rules people already argue over.
2. Before coding, have the customer ask what problem it solves, the developer how to solve it, and the tester "what about…".[^aa-atdd]
3. For each rule programmers might misunderstand, write a few concrete examples as the tests, with the customer taking the lead.[^shore-2008]
4. Build the story with test-driven development inside.[^shore-2008]
5. Run the acceptance tests. Count the story as complete only when they pass.[^wells-1999]
6. **Our reading:** automate at a level below the screen where possible, and only the tests worth their upkeep.

## How it goes wrong

- **The tool takes over.** Agile Alliance warns that the chosen tool can hinder the conversation between developers and product owners that the practice exists for.[^aa-atdd]
- **No collaboration.** Adzic's 2009 list of failure reasons, his own five plus five added in an open session he facilitated at a conference, includes this one and tests that describe how rather than what.[^adzic-2009]
- **Tests that script the screen.** Shore and Warden call describing user interface actions instead of business rules a common mistake.[^shore-2008]
- **Test code left to rot.** The same 2009 list names test code that is not maintained.[^adzic-2009]

## Problems it addresses

* `requirements-misread`: **Our reading:** People with customer, development and testing views write the acceptance tests together before the functionality is implemented.[^aa-atdd]
* `unfinished-counted-done`: In Extreme Programming a user story is not considered complete until it has passed its acceptance tests. (the proposer's own material)[^wells-1999]
* `regressions`: In Extreme Programming, acceptance tests are also used as regression tests before a production release. (the proposer's own material)[^wells-1999]

## Problems it is named as not solving

* `user-needs-unknown`: **Our reading:** A passing acceptance test shows that agreed behaviour is there. Whether users needed that behaviour is a separate question.

## The rows the chooser weighs

* Fits `customer-access=continuous`: **Our reading:** The customer view is one of the three that write the tests.[^aa-atdd]
* Strains `customer-access=milestones-only`: **Our reading:** Shore and Warden write that without customers the conversations behind customer tests will not happen, although they have seen testers write such tests successfully.[^shore-2008]
* Fits `work-type=fixed-scope-contract`: **Our reading:** Tests agreed before the work give both sides a record to refer to when they disagree about scope.[^bjarnason-2016]
* Strains `requirements=unknown`: **Our reading:** A test cannot be agreed for behaviour nobody can yet state.

## Relations

* this confused-with [Behaviour-Driven Development](behaviour-driven-development.md): Agile Alliance says the two names stress some differences in approach that lead to similar outcomes.
* this used-with [Test-Driven Development](test-driven-development.md): Shore and Warden advise against using customer examples as a substitute for test-driven development.
* this used-with [Extreme Programming](extreme-programming.md): Extreme Programming creates acceptance tests from user stories and does not count a story complete until they pass.
* [Specification by Example](specification-by-example.md) confused-with this: Adzic said he avoided the name acceptance test-driven development because it put too much focus on testing.
* [User Stories](user-stories.md) used-with this: A story is confirmed by acceptance tests agreed before it is built.

## Comparisons, combinations and tools

* Comparison: [Test-Driven, Behaviour-Driven and Acceptance Test-Driven Development](../compare/test-first-approaches.md)

## Sources

[^aa-atdd]: Agile Alliance (n.d.). [Acceptance Test Driven Development (ATDD)](https://agilealliance.org/glossary/atdd/). Commentary, accessed 2026-12-27.

[^wells-1999]: Don Wells (1999). [Acceptance Tests](http://www.extremeprogramming.org/rules/functionaltests.html). Primary source, accessed 2026-12-27.

[^shore-2008]: James Shore, Shane Warden (2008). [The Art of Agile Development: Customer Tests](https://www.jamesshore.com/v2/books/aoad1/customer_tests). Primary source, accessed 2026-12-27.

[^shore-problems-2010]: James Shore (2010). [The Problems With Acceptance Testing](https://www.jamesshore.com/v2/blog/2010/the-problems-with-acceptance-testing). Commentary, accessed 2026-12-27.

[^bjarnason-2016]: Elizabeth Bjarnason, Michael Unterkalmsteiner, Markus Borg, Emelie Engström (2016). [A Multi-Case Study of Agile Requirements Engineering and the Use of Test Cases as Requirements](https://arxiv.org/abs/2308.11747). Field study or report, accessed 2026-12-27.

[^adzic-2009]: Gojko Adzic (2009). [Top 10 reasons why teams fail with Acceptance Testing](https://gojko.net/2009/09/24/top-10-reasons-why-teams-fail-with-acceptance-testing/). Commentary, accessed 2026-12-27.

[^ferreira-2025]: Margarida Ferreira, Luís Viegas, João Pascoal Faria, Bruno Lima (2025). [Acceptance Test Generation with Large Language Models: An Industrial Case Study](https://arxiv.org/abs/2504.07244). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
