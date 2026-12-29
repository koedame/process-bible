---
type: Comparison
title: Test-Driven, Behaviour-Driven and Acceptance Test-Driven Development
description: All three write a test before the code, but they differ in who writes it, how large a piece of work it covers, and what passing it proves.
x-pb-id: test-first-approaches
x-pb-items: [test-driven-development, behaviour-driven-development, acceptance-test-driven-development]
x-pb-sources:
  - key: fowler-tdd
    title: Test Driven Development
    author: [Martin Fowler]
    year: 2023
    url: https://martinfowler.com/bliki/TestDrivenDevelopment.html
    kind: commentary
    accessed: 2026-12-27
  - key: wells-unit
    title: Unit Tests
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/unittests.html
    kind: primary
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
  - key: north-2006
    title: Introducing BDD
    author: [Dan North]
    year: 2006
    url: https://dannorth.net/blog/introducing-bdd/
    kind: primary
    accessed: 2026-12-27
  - key: cucumber-bdd
    title: Behaviour-Driven Development
    author: [Cucumber]
    year: n.d.
    url: https://cucumber.io/docs/bdd/
    kind: primary
    accessed: 2026-12-27
  - key: cucumber-discovery
    title: Discovery workshop
    author: [Cucumber]
    year: 2026
    url: https://cucumber.io/docs/bdd/discovery-workshop/
    kind: primary
    accessed: 2026-12-27
  - key: cucumber-who
    title: Who does what?
    author: [Cucumber]
    year: n.d.
    url: https://cucumber.io/docs/bdd/who-does-what/
    kind: primary
    accessed: 2026-12-27
  - key: hellesoy-2014
    title: "The world's most misunderstood collaboration tool"
    author: [Aslak Hellesøy]
    year: 2014
    url: https://cucumber.io/blog/collaboration/the-worlds-most-misunderstood-collaboration-tool/
    kind: commentary
    accessed: 2026-12-27
  - key: binamungu-2018
    title: "Maintaining behaviour driven development specifications: Challenges and opportunities"
    author: [Leonard Peter Binamungu, Suzanne M. Embury, Nikolaos Konstantinou]
    year: 2018
    url: https://api.openalex.org/works/doi:10.1109/saner.2018.8330207
    kind: field
    accessed: 2026-12-27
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
x-pb-reviewed: 2026-12-27
---
In [Test-Driven Development](../processes/test-driven-development.md) (TDD) a failing test comes before the code that makes it pass.[^fowler-tdd] In [Behaviour-Driven Development](../processes/behaviour-driven-development.md) (BDD) business and technical people agree concrete examples, write them as readable scenarios and automate them.[^cucumber-bdd] In [Acceptance Test-Driven Development](../processes/acceptance-test-driven-development.md) (ATDD) customer, development and testing write the acceptance tests before the functionality is built.[^aa-atdd] **Our reading:** choose by what keeps going wrong. If working code breaks or the design decays, use TDD. If people read one requirement in different ways, use BDD. If work is called done before the customer accepts it, use ATDD. The second and third overlap so much that one team needs only one of them, and either can have TDD inside.

## At a glance

![One story drawn three times on one time axis. Under TDD a developer runs many short test-and-code cycles. Under BDD three people talk first, then each agreed example is written and made to pass. Under ATDD three roles write the tests first and the same tests form one gate at the end](test-first-approaches.svg)

**Our reading:** the three rows follow one story, with the coding drawn equally long and the counts of tests invented. An arc runs from a test being written to the code passing it, so its width is how long the work goes on before that test answers. Under TDD the arcs are short and many, one per test on the list.[^fowler-tdd] Under BDD a conversation comes first,[^cucumber-discovery] and then one example at a time is automated as a failing test and made to pass.[^cucumber-bdd] Under ATDD the tests are agreed before the work,[^aa-atdd] and in Extreme Programming the story is complete only when they pass.[^wells-1999]

## Side by side

| Question | TDD | BDD | ATDD |
|---|---|---|---|
| Who writes the test? | **Our reading:** the programmer, since the test is written just before the code it checks. | For the scenarios, Cucumber recommends the whole team while the style is new. Later a developer and a tester can, if a product owner or business representative actively reviews the result.[^cucumber-who] | People with customer, development and testing views.[^aa-atdd] |
| What does one test cover? | The next piece of behaviour in the code.[^fowler-tdd] | One agreed example of a user story.[^cucumber-bdd] | A piece of functionality, before it is implemented.[^aa-atdd] |
| In what words? | **Our reading:** the programming language of the code. | Scenarios that people and a computer can read.[^cucumber-bdd] North and Chris Matts wrote acceptance criteria as Given, When and Then.[^north-2006] | **Our reading:** examples the customer accepts, automated or not.[^aa-atdd] |
| What says the work is done? | All unit tests pass. Wells's rules release no code before that.[^wells-unit] | **Our reading:** each agreed example passes. The sources here set no rule for the story as a whole. | In Extreme Programming, the story passes its acceptance tests.[^wells-1999] |
| What has been observed? | Four industrial teams had lower defect densities than comparable teams or releases without it.[^nagappan-2008] In a family of 12 experiments, novices did slightly better with iterative test-last, not significantly.[^santos-2020] | In a case study, three consultants of one company reported better communication between roles.[^bjarnason-2016] | The same study saw frequent direct communication between business and technical roles in all three of its companies. It covers test cases as requirements more widely than ATDD.[^bjarnason-2016] |
| What does it cost, or how does it go hollow? | Managers in those four teams estimated 15 to 35% more initial development time.[^nagappan-2008] | Adopted only to automate tests, with no input from business analysts, scenarios tend to become slow, brittle scripts, Hellesøy says.[^hellesoy-2014] The abstract of a survey of 75 practitioners reports the maintenance challenges of automated test suites.[^binamungu-2018] | James Shore, a former coordinator of the Fit project, wrote in 2010 that in his experience the tools cost more than they were worth.[^shore-problems-2010] |

## Which one to pick

- **Our reading:** pick TDD when the trouble is regressions or code that resists change, and the programmers can decide what each piece should do. It needs nobody else's time.
- **Our reading:** pick BDD when business and technical people use different words for the same thing and someone from the business will talk before each story. Its sources give the vocabulary and the conversation the most weight.
- **Our reading:** pick ATDD when the argument is whether a story is finished, and a customer can help write the tests that settle it.
- **Our reading:** do not adopt BDD and ATDD as two practices. Agile Alliance says ATDD may also be called BDD, and that the terms stress some differences in approach that lead to similar outcomes.[^aa-atdd] Pick the words your business people will use.
- **Our reading:** do not pick BDD to get a test automation tool. Without the conversation, you get Cucumber files that no business person reads.[^hellesoy-2014]

## How they relate

North writes that BDD was his response to confusion he kept meeting while teaching practices such as TDD.[^north-2006] In Cucumber's account each example starts as a failing test and lower-level tests can be used inside.[^cucumber-bdd] Shore and Warden advise building a story with TDD inside and not using customer tests as a substitute for it.[^shore-2008] Their customer tests are close to ATDD, though the authors keep them apart from acceptance testing.[^shore-2008]

**Our reading:** so the practices can be nested. The examples or acceptance tests say when the story is right, and TDD shapes the code on the way there. [Specification by Example](../processes/specification-by-example.md) and [Example Mapping](../processes/example-mapping.md) are two neighbours for the conversation itself.

## What the choice leaves open

- **Our reading:** none of the three shows that the thing was worth building. A passing test shows that behaviour someone stated is there.
- **Our reading:** none replaces exploratory testing or checks of load and security.
- **Our reading:** none of the sources cited here compares the three with each other. The TDD numbers come from TDD alone, and the BDD and ATDD reports are what practitioners and case companies described.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^fowler-tdd]: Martin Fowler (2023). [Test Driven Development](https://martinfowler.com/bliki/TestDrivenDevelopment.html). Commentary, accessed 2026-12-27.

[^wells-unit]: Don Wells (1999). [Unit Tests](http://www.extremeprogramming.org/rules/unittests.html). Primary source, accessed 2026-12-27.

[^nagappan-2008]: Nachiappan Nagappan, E. Michael Maximilien, Thirumalesh Bhat, Laurie Williams (2008). [Realizing quality improvement through test driven development: results and experiences of four industrial teams](https://www.microsoft.com/en-us/research/wp-content/uploads/2009/10/Realizing-Quality-Improvement-Through-Test-Driven-Development-Results-and-Experiences-of-Four-Industrial-Teams-nagappan_tdd.pdf). Field study or report, accessed 2026-12-27.

[^santos-2020]: Adrian Santos, Sira Vegas, Oscar Dieste, Fernando Uyaguari, Ayşe Tosun, Davide Fucci, Burak Turhan, Giuseppe Scanniello, Simone Romano, Itir Karac, Marco Kuhrmann, Vladimir Mandić, Robert Ramač, Dietmar Pfahl, Christian Engblom, Jarno Kyykka, Kerli Rungi, Carolina Palomeque, Jaroslav Spisak, Markku Oivo, Natalia Juristo (2020). [A Family of Experiments on Test-Driven Development](https://arxiv.org/abs/2011.11942). Field study or report, accessed 2026-12-27.

[^north-2006]: Dan North (2006). [Introducing BDD](https://dannorth.net/blog/introducing-bdd/). Primary source, accessed 2026-12-27.

[^cucumber-bdd]: Cucumber (n.d.). [Behaviour-Driven Development](https://cucumber.io/docs/bdd/). Primary source, accessed 2026-12-27.

[^cucumber-discovery]: Cucumber (2026). [Discovery workshop](https://cucumber.io/docs/bdd/discovery-workshop/). Primary source, accessed 2026-12-27.

[^cucumber-who]: Cucumber (n.d.). [Who does what?](https://cucumber.io/docs/bdd/who-does-what/). Primary source, accessed 2026-12-27.

[^hellesoy-2014]: Aslak Hellesøy (2014). [The world's most misunderstood collaboration tool](https://cucumber.io/blog/collaboration/the-worlds-most-misunderstood-collaboration-tool/). Commentary, accessed 2026-12-27.

[^binamungu-2018]: Leonard Peter Binamungu, Suzanne M. Embury, Nikolaos Konstantinou (2018). [Maintaining behaviour driven development specifications: Challenges and opportunities](https://api.openalex.org/works/doi:10.1109/saner.2018.8330207). Field study or report, accessed 2026-12-27.

[^aa-atdd]: Agile Alliance (n.d.). [Acceptance Test Driven Development (ATDD)](https://agilealliance.org/glossary/atdd/). Commentary, accessed 2026-12-27.

[^wells-1999]: Don Wells (1999). [Acceptance Tests](http://www.extremeprogramming.org/rules/functionaltests.html). Primary source, accessed 2026-12-27.

[^shore-2008]: James Shore, Shane Warden (2008). [The Art of Agile Development: Customer Tests](https://www.jamesshore.com/v2/books/aoad1/customer_tests). Primary source, accessed 2026-12-27.

[^shore-problems-2010]: James Shore (2010). [The Problems With Acceptance Testing](https://www.jamesshore.com/v2/blog/2010/the-problems-with-acceptance-testing). Commentary, accessed 2026-12-27.

[^bjarnason-2016]: Elizabeth Bjarnason, Michael Unterkalmsteiner, Markus Borg, Emelie Engström (2016). [A Multi-Case Study of Agile Requirements Engineering and the Use of Test Cases as Requirements](https://arxiv.org/abs/2308.11747). Field study or report, accessed 2026-12-27.
