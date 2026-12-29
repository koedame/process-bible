# Specification by Example

`specification-by-example` · practice · Building it right · also called SbE

A team derives scope from goals, specifies it with key examples worked out together, automates their validation and keeps them as living documentation.

* This page as Markdown: https://process-bible.koeda.me/processes/specification-by-example.md
* Origin: Gojko Adzic, 2011
* Starter kit: [Start Specification by Example](../kits/specification-by-example.md)
* With AI (re-evaluated): A 2025 industrial case study had language models write Gherkin scenarios from tickets and recent code changes; people reviewed them.[^fonseca-2025]

## Words used here

| Word | What it means here |
|---|---|
| Key examples | A small number of relatively simple scenarios that are easy to understand, check for gaps and criticise.[^adzic-2014] |
| Living documentation | The end product: documentation made from the examples, kept reliable as the system and its domain change.[^hastie-2011] |
| Specifying collaboratively | Adzic's name for working out the specification in conversation.[^adzic-2020] |
| Validation | Here, making a machine check the system against the specification without rewriting the specification.[^hastie-2011] |
| Scope | What the team will build to reach a business goal. It is derived from the goal.[^hastie-2011] |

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

## How to adopt it

1. Start from a goal and agree the scope that serves it.[^hastie-2011]
2. Illustrate the scope with examples in a conversation between delivery team and business, then cut them down to key examples.[^adzic-2014]
3. Refine each specification until it states what should happen, without how.[^hastie-2011]
4. **Our reading:** try the conversations for a few months before buying or building automation.
5. Automate validation without rewriting the specification, and run it often.[^hastie-2011]
6. Keep the living documentation consistent as the domain and its language change. Adzic says story cards are not meant to be kept for long, so a card will not help much six months later in understanding what the system does.[^hastie-2011]

## How it goes wrong

- **Starting from a tool.** In the 2011 interview, Adzic named focusing on a tool as a common mistake, and advised getting the process right before automating.[^hastie-2011]
- **Too many examples.** Adzic writes that complex specifications, such as long lists of scenarios, can lead to an "illusion of precision". He recommends a few key examples in small groups.[^adzic-2014]
- **Scripts instead of specifications.** He warns against technical language and scripts that describe how a thing is tested rather than what the system should do.[^hastie-2011]
- **Treating it as only testing.** He said that a testing-only view leads to examples swamped with data and combinations.[^hastie-2011]

## Problems it addresses

* `requirements-misread`: The publisher's summary of the book lists clearly defined expectations and less rework among the benefits. (the proposer's own material)[^manning-2011]
* `docs-out-of-date`: **Our reading:** Examples that are validated automatically and often are evolved into a documentation system.[^hastie-2011]
* `regressions`: **Our reading:** Frequent validation of the automated examples shows when behaviour and specification stop agreeing.[^hastie-2011]

## Problems it is named as not solving

* `user-needs-unknown`: **Our reading:** Scope is derived from goals, but examples cannot show that the goals are the right ones.[^hastie-2011]

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: **Our reading:** Documentation that is kept and re-checked pays back over many later changes.
* Strains `work-type=new-product`: **Our reading:** A new product may have outcomes nobody can yet describe, and for outcomes hard to describe upfront Adzic rates approval testing well above specification by example.[^adzic-gwt-2020]
* Fits `audit=traceability-required`: **Our reading:** Checked examples record what behaviour was agreed and whether the system still shows it.
* Strains `customer-access=milestones-only`: **Our reading:** The examples are meant to be worked out together with business people.[^adzic-2020]

## Relations

* this confused-with [Behaviour-Driven Development](behaviour-driven-development.md): Both work from examples agreed together; Adzic's book page says the book helps readers understand how successful teams implement Specification by Example, agile acceptance testing and behaviour driven development.
* this confused-with [Acceptance Test-Driven Development](acceptance-test-driven-development.md): Adzic said he avoided the name acceptance test-driven development because it put too much focus on testing.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^manning-2011]: Manning Publications (2011). [Specification by Example: How Successful Teams Deliver the Right Software](https://www.manning.com/books/specification-by-example). Primary source, accessed 2026-12-27.

[^hastie-2011]: Shane Hastie (2011). [Interview and Book Review: Specification by Example](https://www.infoq.com/articles/specification-by-example-book/). Commentary, accessed 2026-12-27.

[^adzic-2020]: Gojko Adzic (2020). [Specification by Example, 10 years later](https://gojko.net/2020/03/17/sbe-10-years/). Primary source, accessed 2026-12-27.

[^adzic-2014]: Gojko Adzic (2014). [Focus on key examples](https://gojko.net/2014/05/05/focus-on-key-examples/). Primary source, accessed 2026-12-27.

[^adzic-gwt-2020]: Gojko Adzic (2020). [Given-When-Then, tweak and try again](https://gojko.net/2020/11/02/given-when-then-tweak-try-again/). Primary source, accessed 2026-12-27.

[^fowler-2004]: Martin Fowler (2004). [Specification By Example](https://martinfowler.com/bliki/SpecificationByExample.html). Commentary, accessed 2026-12-27.

[^fonseca-2025]: Pedro Luís Fonseca, Bruno Lima, João Pascoal Faria (2025). [Streamlining Acceptance Test Generation for Mobile Applications Through Large Language Models: An Industrial Case Study](https://arxiv.org/abs/2510.18861). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
