---
type: Process
title: Specification by Example
description: A team derives scope from goals, specifies it with key examples worked out together, automates their validation and keeps them as living documentation.
x-pb-id: specification-by-example
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-aliases: [SbE]
x-pb-origin:
  by: [Gojko Adzic]
  year: 2011
  source: adzic-book-2011
x-pb-relations:
  - to: behaviour-driven-development
    type: confused-with
    note: Both work from examples agreed together; Adzic's book page says the book helps readers understand how successful teams implement Specification by Example, agile acceptance testing and behaviour driven development.
  - to: acceptance-test-driven-development
    type: confused-with
    note: Adzic said he avoided the name acceptance test-driven development because it put too much focus on testing.
x-pb-solves:
  - problem: requirements-misread
    how: The publisher's summary of the book lists clearly defined expectations and less rework among the benefits.
    evidence: origin
    source: manning-2011
  - problem: docs-out-of-date
    how: Examples that are validated automatically and often are evolved into a documentation system.
    evidence: reading
    source: hastie-2011
  - problem: regressions
    how: Frequent validation of the automated examples shows when behaviour and specification stop agreeing.
    evidence: reading
    source: hastie-2011
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: Scope is derived from goals, but examples cannot show that the goals are the right ones.
    evidence: reading
    source: hastie-2011
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: Documentation that is kept and re-checked pays back over many later changes.
    evidence: reading
  - when: { work-type: new-product }
    effect: strains
    why: A new product may have outcomes nobody can yet describe, and for outcomes hard to describe upfront Adzic rates approval testing well above specification by example.
    evidence: reading
    source: adzic-gwt-2020
  - when: { audit: traceability-required }
    effect: fits
    why: Checked examples record what behaviour was agreed and whether the system still shows it.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: The examples are meant to be worked out together with business people.
    evidence: reading
    source: adzic-2020
x-pb-ai-era:
  status: re-evaluated
  summary: A 2025 industrial case study had language models write Gherkin scenarios from tickets and recent code changes; people reviewed them.
  source: fonseca-2025
x-pb-sources:
  - key: adzic-book-2011
    title: Specification by Example
    author: [Gojko Adzic]
    year: 2011
    url: https://gojko.net/books/specification-by-example/
    kind: primary
    accessed: 2026-12-27
  - key: manning-2011
    title: "Specification by Example: How Successful Teams Deliver the Right Software"
    author: [Manning Publications]
    year: 2011
    url: https://www.manning.com/books/specification-by-example
    kind: primary
    accessed: 2026-12-27
  - key: hastie-2011
    title: "Interview and Book Review: Specification by Example"
    author: [Shane Hastie]
    year: 2011
    url: https://www.infoq.com/articles/specification-by-example-book/
    kind: commentary
    accessed: 2026-12-27
  - key: adzic-2020
    title: Specification by Example, 10 years later
    author: [Gojko Adzic]
    year: 2020
    url: https://gojko.net/2020/03/17/sbe-10-years/
    kind: primary
    accessed: 2026-12-27
  - key: adzic-2014
    title: Focus on key examples
    author: [Gojko Adzic]
    year: 2014
    url: https://gojko.net/2014/05/05/focus-on-key-examples/
    kind: primary
    accessed: 2026-12-27
  - key: adzic-gwt-2020
    title: Given-When-Then, tweak and try again
    author: [Gojko Adzic]
    year: 2020
    url: https://gojko.net/2020/11/02/given-when-then-tweak-try-again/
    kind: primary
    accessed: 2026-12-27
  - key: fowler-2004
    title: Specification By Example
    author: [Martin Fowler]
    year: 2004
    url: https://martinfowler.com/bliki/SpecificationByExample.html
    kind: commentary
    accessed: 2026-12-27
  - key: hellesoy-2014
    title: "The world's most misunderstood collaboration tool"
    author: [Aslak Hellesøy]
    year: 2014
    url: https://cucumber.io/blog/collaboration/the-worlds-most-misunderstood-collaboration-tool/
    kind: commentary
    accessed: 2026-12-27
  - key: aa-atdd
    title: Acceptance Test Driven Development (ATDD)
    author: [Agile Alliance]
    year: n.d.
    url: https://agilealliance.org/glossary/atdd/
    kind: commentary
    accessed: 2026-12-27
  - key: fonseca-2025
    title: "Streamlining Acceptance Test Generation for Mobile Applications Through Large Language Models: An Industrial Case Study"
    author: [Pedro Luís Fonseca, Bruno Lima, João Pascoal Faria]
    year: 2025
    url: https://arxiv.org/abs/2510.18861
    kind: field
    accessed: 2026-12-27
x-pb-kit: specification-by-example
x-pb-reviewed: 2026-12-27
---
Specification by Example (SbE), in Gojko Adzic's sense, is a set of process patterns for changing software so that the right product is delivered efficiently. Its steps run from business goals through examples to living documentation.[^hastie-2011] The publisher of his 2011 book calls it "a collaborative method for specifying requirements and tests".[^manning-2011]

## At a glance

![A goal narrows through scope and examples to a few key examples, which become one living documentation line that runs on through later changes and is checked again and again](specification-by-example.svg)

Time runs from left to right. A team derives scope from a business goal, illustrates it with examples, refines the specification and automates its validation without changing what it says. It then validates often and evolves a documentation system.[^hastie-2011] Refining includes cutting many examples down to a few key ones.[^adzic-2014] Adzic calls the early, conversational part "specifying collaboratively".[^adzic-2020]

For Adzic's method, this page draws on the author's and publisher's pages about the book, a review with an interview, and Adzic's later articles. It does not draw on the book itself.

## Words used here

| Word | What it means here |
|---|---|
| Key examples | A small number of relatively simple scenarios that are easy to understand, check for gaps and criticise.[^adzic-2014] |
| Living documentation | The end product: documentation made from the examples, kept reliable as the system and its domain change.[^hastie-2011] |
| Specifying collaboratively | Adzic's name for working out the specification in conversation.[^adzic-2020] |
| Validation | Here, making a machine check the system against the specification without rewriting the specification.[^hastie-2011] |
| Scope | What the team will build to reach a business goal. It is derived from the goal.[^hastie-2011] |

## Where it comes from

Martin Fowler wrote in 2004 that the phrase "specification by example" had struck him during a 2002 workshop at XP/Agile Universe, as a description of one role of testing in Extreme Programming.[^fowler-2004]

Adzic's book was published in June 2011. His page for it says it draws on case studies of over 50 projects by successful Lean and Agile teams, using methods such as Extreme Programming, Scrum and Kanban.[^adzic-book-2011] In a 2011 interview he said he chose the name because it had "the least amount of negative baggage".[^hastie-2011]

## What it solves

- **Scope with no link to a goal.** The first step listed is deriving scope from goals.[^hastie-2011]
- **Requirements that read differently to each person.** The publisher's summary lists clearly defined expectations and efficient validation among the benefits.[^manning-2011]
- **Rework.** The same summary lists less rework.[^manning-2011]
- **Documentation nobody can trust.** The summary names "living, reliable documentation" as a benefit.[^manning-2011]

## What it does not solve

- **Examples are not the whole specification.** Fowler warned in 2004 that examples highlight only a few points, so readers must infer the general rule. The technique can lead, he wrote, but cannot be the only requirements technique a team uses.[^fowler-2004]
- **Our reading:** it does not show that the business goal at the start is the right one. Adzic's description takes that goal as set by customers or business users.[^hastie-2011]
- **Our reading:** exploratory testing is still needed, since it looks for what nobody thought to write as an example. Adzic advises against aiming to replace testing fully with examples in user stories.[^adzic-2014]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A product that will be changed for years | fits | **Our reading:** the kept examples are read and re-run at every later change. |
| Behaviour that must be traceable | fits | **Our reading:** checked examples show what was agreed and whether it still holds. |
| Outcomes hard to describe up front | strains | Adzic wrote in 2020 that in such cases "approval testing is much better than specification by example".[^adzic-gwt-2020] |
| Business people are out of reach | strains | **Our reading:** the collaboration loses the people who know the need. Adzic reports that some teams collaborate without business representatives and engage them later.[^adzic-2020] |

## Strengths and weaknesses

- **Strength:** in Adzic's 2020 survey, 22% of those using examples as acceptance criteria rated their quality great and 7% poor, against 8% and 14% of those not using them.[^adzic-2020]
- **Strength:** among users of examples, 26% of those who automated them rated quality great, against 13% of those who did not.[^adzic-2020]
- **Weakness:** he reports that the idea of keeping specifications and tests in a single document did not work out as expected. A task tracking tool was the primary source of truth for work requirements for 57% of all respondents, and 52% of those automating examples.[^adzic-2020]

The survey needs care. It reached Adzic's followers and forums, so it leans towards people already using the practice, and the quality ratings are self-estimates. Adzic calls the sample not representative of the industry, and says the link is a correlation and not necessarily a cause.[^adzic-2020]

## How it goes wrong

- **Starting from a tool.** In the 2011 interview, Adzic named focusing on a tool as a common mistake, and advised getting the process right before automating.[^hastie-2011]
- **Too many examples.** Adzic writes that complex specifications, such as long lists of scenarios, can lead to an "illusion of precision". He recommends a few key examples in small groups.[^adzic-2014]
- **Scripts instead of specifications.** He warns against technical language and scripts that describe how a thing is tested rather than what the system should do.[^hastie-2011]
- **Treating it as only testing.** He said that a testing-only view leads to examples swamped with data and combinations.[^hastie-2011]

## How to adopt it

1. Start from a goal and agree the scope that serves it.[^hastie-2011]
2. Illustrate the scope with examples in a conversation between delivery team and business, then cut them down to key examples.[^adzic-2014]
3. Refine each specification until it states what should happen, without how.[^hastie-2011]
4. **Our reading:** try the conversations for a few months before buying or building automation.
5. Automate validation without rewriting the specification, and run it often.[^hastie-2011]
6. Keep the living documentation consistent as the domain and its language change. Adzic says story cards are not meant to be kept for long, so a card will not help much six months later in understanding what the system does.[^hastie-2011]

## How it relates

[Behaviour-Driven Development](behaviour-driven-development.md) (BDD) and [Acceptance Test-Driven Development](acceptance-test-driven-development.md) (ATDD) are close neighbours. Agile Alliance's entry on ATDD says it may also be called SbE or BDD, and that the names stress some differences in approach that lead to similar outcomes.[^aa-atdd]

Adzic said he avoided the ATDD name for its focus on testing. In 2011 he called BDD a whole methodology that was still not precisely defined. Working with examples and automating tests from them was a key pillar of it, he said, but might not be all of it.[^hastie-2011] Aslak Hellesøy, creator of the Cucumber tool, treated the two as one and wrote that Adzic "gave BDD a new and better name".[^hellesoy-2014]

**Our reading:** this catalog separates them by what each puts at the centre. Specification by Example centres on keeping the examples as the long-lived description of the system. BDD centres on a shared language for behaviour, carried from conversation into code. ATDD centres on acceptance tests agreed before a story is built.

## What changes with AI

- A 2025 case study on one mobile app used language models in a pipeline that turns tickets and recent code changes into Gherkin scenarios and test code. Of 60 scenarios, 56 were syntactically valid; that check did not test whether they were right. In a survey, all nine practitioners involved with those tickets agreed that the scenarios captured the acceptance criteria accurately.[^fonseca-2025]
- In that study the scenarios served as documents for people to review rather than being run directly as tests.[^fonseca-2025]
- **Our reading:** an example generated from the code tends to describe what the code does. It cannot be the check on whether the code does what was asked.
- **Our reading:** a few agreed key examples are small enough to hand to a coding agent as its target and to read again after it finishes.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^adzic-book-2011]: Gojko Adzic (2011). [Specification by Example](https://gojko.net/books/specification-by-example/). Primary source, accessed 2026-12-27.

[^manning-2011]: Manning Publications (2011). [Specification by Example: How Successful Teams Deliver the Right Software](https://www.manning.com/books/specification-by-example). Primary source, accessed 2026-12-27.

[^hastie-2011]: Shane Hastie (2011). [Interview and Book Review: Specification by Example](https://www.infoq.com/articles/specification-by-example-book/). Commentary, accessed 2026-12-27.

[^adzic-2020]: Gojko Adzic (2020). [Specification by Example, 10 years later](https://gojko.net/2020/03/17/sbe-10-years/). Primary source, accessed 2026-12-27.

[^adzic-2014]: Gojko Adzic (2014). [Focus on key examples](https://gojko.net/2014/05/05/focus-on-key-examples/). Primary source, accessed 2026-12-27.

[^adzic-gwt-2020]: Gojko Adzic (2020). [Given-When-Then, tweak and try again](https://gojko.net/2020/11/02/given-when-then-tweak-try-again/). Primary source, accessed 2026-12-27.

[^fowler-2004]: Martin Fowler (2004). [Specification By Example](https://martinfowler.com/bliki/SpecificationByExample.html). Commentary, accessed 2026-12-27.

[^hellesoy-2014]: Aslak Hellesøy (2014). [The world's most misunderstood collaboration tool](https://cucumber.io/blog/collaboration/the-worlds-most-misunderstood-collaboration-tool/). Commentary, accessed 2026-12-27.

[^aa-atdd]: Agile Alliance (n.d.). [Acceptance Test Driven Development (ATDD)](https://agilealliance.org/glossary/atdd/). Commentary, accessed 2026-12-27.

[^fonseca-2025]: Pedro Luís Fonseca, Bruno Lima, João Pascoal Faria (2025). [Streamlining Acceptance Test Generation for Mobile Applications Through Large Language Models: An Industrial Case Study](https://arxiv.org/abs/2510.18861). Field study or report, accessed 2026-12-27.
