---
type: Process
title: Behaviour-Driven Development
description: Business and technical people agree concrete examples of behaviour, write them in a shared language, and automate them one at a time to guide the code.
x-pb-id: behaviour-driven-development
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-aliases: [BDD, Behavior-Driven Development]
x-pb-origin:
  by: [Dan North]
  year: 2003
  source: north-2006
x-pb-relations:
  - to: test-driven-development
    type: derived-from
    note: North describes it as his response to confusion he kept meeting while using and teaching agile practices such as test-driven development.
x-pb-solves:
  - problem: requirements-misread
    how: Product owner, developer and tester talk through concrete examples of a story before it is built.
    evidence: field
    source: cucumber-discovery
  - problem: regressions
    how: Each implemented example stays as an automated check, which Cucumber says helps people change the system without breaking things unintentionally.
    evidence: field
    source: cucumber-bdd
  - problem: docs-out-of-date
    how: It produces documentation of the system that is checked by machine against what the system does.
    evidence: field
    source: cucumber-bdd
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: The examples record what the people in the conversation expect. They do not show that users need it.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: Cucumber describes small, rapid iterations on one story at a time, going back a level whenever more information is needed.
    evidence: field
    source: cucumber-bdd
  - when: { customer-access: continuous }
    effect: fits
    why: Discovery and review of the scenarios both need somebody from the business side.
    evidence: reading
    source: cucumber-who
  - when: { customer-access: milestones-only }
    effect: strains
    why: Unless a product owner or business analyst can speak for the absent customer, what is left is test automation written from the team's own reading.
    evidence: reading
    source: hellesoy-2014
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Work that changes no behaviour a business person can describe gives the conversations little to discuss, although Cucumber says existing automated examples help later maintenance.
    evidence: reading
    source: cucumber-bdd
x-pb-ai-era:
  status: re-evaluated
  summary: In a 2026 preprint, scenarios that three language models wrote from user stories alone scored lower than those written from requirement descriptions, as judged by another model.
  source: rathnayake-2026
x-pb-sources:
  - key: north-2006
    title: Introducing BDD
    author: [Dan North]
    year: 2006
    url: https://dannorth.net/blog/introducing-bdd/
    kind: primary
    accessed: 2026-12-27
  - key: north-story-2007
    title: "What's in a Story?"
    author: [Dan North]
    year: 2007
    url: https://dannorth.net/blog/whats-in-a-story/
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
  - key: cucumber-myths
    title: Myths about BDD
    author: [Cucumber]
    year: n.d.
    url: https://cucumber.io/docs/bdd/myths/
    kind: primary
    accessed: 2026-12-27
  - key: cucumber-gherkin
    title: Writing better Gherkin
    author: [Cucumber]
    year: n.d.
    url: https://cucumber.io/docs/bdd/better-gherkin/
    kind: primary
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
  - key: bjarnason-2016
    title: A Multi-Case Study of Agile Requirements Engineering and the Use of Test Cases as Requirements
    author: [Elizabeth Bjarnason, Michael Unterkalmsteiner, Markus Borg, Emelie Engström]
    year: 2016
    url: https://arxiv.org/abs/2308.11747
    kind: field
    accessed: 2026-12-27
  - key: binamungu-2018
    title: "Maintaining behaviour driven development specifications: Challenges and opportunities"
    author: [Leonard Peter Binamungu, Suzanne M. Embury, Nikolaos Konstantinou]
    year: 2018
    url: https://api.openalex.org/works/doi:10.1109/saner.2018.8330207
    kind: field
    accessed: 2026-12-27
  - key: binamungu-2023
    title: "Behaviour Driven Development: A Systematic Mapping Study"
    author: [Leonard Peter Binamungu, Salome Maro]
    year: 2023
    url: https://arxiv.org/abs/2305.05567
    kind: field
    accessed: 2026-12-27
  - key: rathnayake-2026
    title: Behaviour Driven Development Scenario Generation with Large Language Models
    author: [Amila Rathnayake, Mojtaba Shahin, Golnoush Abaei]
    year: 2026
    url: https://arxiv.org/abs/2603.04729
    kind: field
    accessed: 2026-12-27
x-pb-kit: behaviour-driven-development
x-pb-reviewed: 2026-12-27
---
Behaviour-Driven Development (BDD) is a way of working in which business and technical people agree what software should do through concrete examples. Cucumber's documentation describes three repeated practices: discovering the examples, formulating them as readable scenarios, and automating them to guide the code.[^cucumber-bdd]

## At a glance

![Three levels, Discovery, Formulation and Automation, with one example of a user story stepping down through them, arrows going back up when more information is needed, and the next example starting again](behaviour-driven-development.svg)

Time runs from left to right, and lower levels are closer to running code. A small change, a user story, is first talked through with examples. An example is then written so that people and a computer can read it, and then automated as a failing test that the code is written to pass. The team goes back up a level whenever it needs more information.[^cucumber-bdd]

## What people mean by it

Using Cucumber is often mistaken for doing BDD. Aslak Hellesøy, who created Cucumber, wrote in 2014 that he was saddened to see it misused and misunderstood, and that it is not a testing tool.[^hellesoy-2014] Cucumber's page of myths says that using Cucumber does not mean a team is doing BDD.[^cucumber-myths]

| What "we do BDD" can mean | How to tell | What to expect |
|---|---|---|
| Examples discovered together, written as scenarios and automated to guide the code | Business and technical people talk before the code exists | What Cucumber describes[^cucumber-bdd] |
| Automated tests written in Cucumber | Business analysts had no input | Hellesøy says scenarios tend to become step-by-step scripts that are slow, brittle and poor documentation. He writes that many Rails developers, and later testers in larger organisations, fell into largely the same trap.[^hellesoy-2014] |
| Scenarios automated after the code is written | Scenarios appear once the feature exists | Cucumber calls this a reasonable way to automate tests, "but it's not BDD".[^cucumber-myths] |

**Our reading:** ask who was in the conversation about the last scenario, and whether the scenario existed before the code.

## Words used here

| Word | What it means here |
|---|---|
| Discovery | A structured conversation about real examples of how the system should behave, before anything is built.[^cucumber-bdd] **Our reading:** this is narrower than product discovery, which asks what is worth building. |
| Formulation | Writing an agreed example as structured documentation that people and a computer can read.[^cucumber-bdd] |
| Automation | Turning a written example into a failing test, then writing code that makes it pass.[^cucumber-bdd] **Our reading:** it is more than running existing tests by machine. |
| Scenario | One example of behaviour, written in the Given, When and Then form.[^north-2006] |
| Story | A user story: the small upcoming change that the examples are about.[^cucumber-bdd] |

## Where it comes from

Dan North writes that BDD was his response to confusion he kept meeting while using and teaching agile practices such as test-driven development (TDD). Programmers wanted to know where to start, what to test, what to call their tests and why a test failed.[^north-2006]

He replaced the word "test" with "behaviour", and at the end of 2003 began writing JBehave, a replacement for the JUnit testing tool built on that vocabulary.[^north-2006] Towards the end of 2004 he and business analyst Chris Matts applied the idea to requirements. They wrote acceptance criteria as Given, When and Then scenarios. North relates this work to the ubiquitous language of Domain-Driven Design: they saw that they were trying to define one for analysis.[^north-2006]

In 2007 North described BDD as working "outside-in": it starts from business outcomes and drills down to the features that achieve them.[^north-story-2007] Aslak Hellesøy writes that he created the Cucumber tool in 2008.[^hellesoy-2014]

## What it solves

- **Different readings of one requirement.** In a discovery workshop, people from the business and technical sides talk over a story and settle as much as they can about how it should behave. Cucumber advises at least a product owner, a developer and a tester.[^cucumber-discovery]
- **Words that differ between business and code.** North wanted a consistent vocabulary for analysts, testers, developers and the business, to remove some of the ambiguity between technical and business people.[^north-2006] Cucumber says writing the specification together establishes a shared language that helps the team use problem-domain terms down into the code.[^cucumber-bdd]
- **Documentation that drifts.** Cucumber lists, as part of BDD, producing "system documentation that is automatically checked against the system's behaviour".[^cucumber-bdd]
- **Breaking what worked.** Cucumber says the automated examples help people understand the system later and change it without unintentionally breaking anything.[^cucumber-bdd]

## What it does not solve

- **Our reading:** it does not show that the behaviour is worth building for users. The examples come from the people in the room. Cucumber's answer is to work in small iterations that bring feedback.[^cucumber-bdd]
- **Our reading:** a scenario says what should happen in one case. It does not stand in for exploratory testing or for checks of load and security. Cucumber says automated examples free people for exploratory testing.[^cucumber-bdd] North writes that a BDD story can describe a non-functional requirement if the work can be scoped, estimated and agreed.[^north-story-2007]
- **It does not replace the team's agile process.** Cucumber assumes the team already plans work in small increments, and presents BDD as an addition to that process.[^cucumber-bdd]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements keep changing | fits | Cucumber describes small iterations on one story at a time, going back a level when more information is needed.[^cucumber-bdd] |
| Business people are available all the time | fits | **Our reading:** discovery and the review of scenarios both need them.[^cucumber-who] |
| Customers appear only at milestones | strains | **Our reading:** unless a product owner or business analyst can speak for them, the scenarios record the team's own guesses, and the collaboration Hellesøy says the tool is for is missing.[^hellesoy-2014] |
| Maintenance and operations work | strains | **Our reading:** where no behaviour a business person can describe is changing, there is little to discover. Cucumber does say the existing automated examples help with later maintenance.[^cucumber-bdd] |
| Complex interactions and quality requirements | strains | A company using a behaviour-driven approach found complex interactions and dependencies between requirements, for example in user interfaces and quality requirements, a challenge to capture as acceptance tests.[^bjarnason-2016] |

## Strengths and weaknesses

- **Reported by one company:** in a case study, one of three companies used a behaviour-driven approach supported by tools such as Cucumber and FitNesse. Three of its consultants, interviewed in 2009 or 2010, reported better communication between roles, aligned goals, discussion that turned more to needs and goals than to solutions, and support for regression testing.[^bjarnason-2016]
- **Reported by practitioners:** the abstract of a survey of 75 practitioners from 26 countries names among the main benefits the use of domain terms, better communication among stakeholders and executable specifications.[^binamungu-2018]
- **Weakness:** the same abstract reports that BDD specifications have the same maintenance challenges as automated test suites in general.[^binamungu-2018]
- **Weakness:** the company in the case study found it hard to get business roles to write or revise the user stories or acceptance tests, particularly directly in the tools.[^bjarnason-2016]

A mapping study of 166 papers published from 2006 to 2021 found little research with insights from industry, and a serious lack of metrics for BDD specifications and the processes that produce them.[^binamungu-2023] **Our reading:** the case study and the survey above report what practitioners perceive. The case study compares no outcomes against a team without BDD, and the survey abstract names no comparison group.

## How it goes wrong

- **One person writes them all.** Cucumber says that leaving discovery and formulation to a single individual is not BDD.[^cucumber-myths]
- **Scenarios that describe clicks.** Cucumber advises describing behaviour rather than implementation, so that wording need not change when the implementation does. It allows that imperative tests, which spell out the steps, suit some contexts.[^cucumber-gherkin]

## How to adopt it

1. Start with discovery. Cucumber says the other two practices bring little joy until discovery is mastered.[^cucumber-bdd]
2. Just before building a story, hold a short conversation with a product owner, a developer and a tester. [Example Mapping](example-mapping.md) is one format.[^cucumber-discovery]
3. Write one agreed example as a scenario, in the terms of the problem domain.[^cucumber-bdd] Cucumber recommends that the whole team writes while the style is new. Later a developer and a tester can, if the product owner or a business representative actively reviews the result.[^cucumber-who]
4. Automate that example, see it fail, and write the code that makes it pass, using lower-level tests inside as needed.[^cucumber-bdd]
5. Take the next example. Move back up a level whenever you need more information.[^cucumber-bdd]
6. **Our reading:** from the start, merge duplicate scenarios and delete ones nobody reads, before the suite grows costly.

## How it relates

BDD grew out of [Test-Driven Development](test-driven-development.md).[^north-2006] In Cucumber's account, each example starts as a failing test.[^cucumber-bdd] [Example Mapping](example-mapping.md) is one way to run its discovery conversation.[^cucumber-discovery]

[Acceptance Test-Driven Development](acceptance-test-driven-development.md) (ATDD) and [Specification by Example](specification-by-example.md) overlap with BDD. Agile Alliance says ATDD may also be referred to as Specification by Example or BDD, and that the terms stress some differences in approach that lead to similar outcomes.[^aa-atdd] Hellesøy wrote in 2014 that Gojko Adzic had given BDD "a new and better name", Specification by Example.[^hellesoy-2014]

**Our reading:** this catalog separates them by what each puts at the centre. BDD centres on a shared language for behaviour, carried from conversation into code. ATDD centres on acceptance tests agreed before a story is built. Specification by Example centres on keeping the examples as the long-lived description of the system.

## What changes with AI

- A 2026 preprint had three language models write BDD scenarios from a dataset of user stories and descriptions from four proprietary products of one company. Each model was asked for one scenario covering the main success path. On a five-point scale, the three models scored 3.99 to 4.35 from requirement descriptions alone and 3.16 to 3.37 from user stories alone. Giving both scored highest.[^rathnayake-2026]
- The comparison of inputs in that study was scored by another language model, not by people. The authors chose that model because its ratings tracked their human ratings most closely, with rank correlations of 0.53 to 0.72.[^rathnayake-2026]
- The preprint's authors warn that teams risk losing stakeholder conversations if models simply replace them, and advise that people refine the drafts.[^rathnayake-2026]
- **Our reading:** a draft that nobody discussed has skipped discovery, so bring it to the discovery conversation as a starting point.
- **Our reading:** when an agent writes the code, an approved scenario gives it a target. Keep the agent from editing the scenario to make it pass.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^north-2006]: Dan North (2006). [Introducing BDD](https://dannorth.net/blog/introducing-bdd/). Primary source, accessed 2026-12-27.

[^north-story-2007]: Dan North (2007). [What's in a Story?](https://dannorth.net/blog/whats-in-a-story/). Primary source, accessed 2026-12-27.

[^cucumber-bdd]: Cucumber (n.d.). [Behaviour-Driven Development](https://cucumber.io/docs/bdd/). Primary source, accessed 2026-12-27.

[^cucumber-discovery]: Cucumber (2026). [Discovery workshop](https://cucumber.io/docs/bdd/discovery-workshop/). Primary source, accessed 2026-12-27.

[^cucumber-who]: Cucumber (n.d.). [Who does what?](https://cucumber.io/docs/bdd/who-does-what/). Primary source, accessed 2026-12-27.

[^cucumber-myths]: Cucumber (n.d.). [Myths about BDD](https://cucumber.io/docs/bdd/myths/). Primary source, accessed 2026-12-27.

[^cucumber-gherkin]: Cucumber (n.d.). [Writing better Gherkin](https://cucumber.io/docs/bdd/better-gherkin/). Primary source, accessed 2026-12-27.

[^hellesoy-2014]: Aslak Hellesøy (2014). [The world's most misunderstood collaboration tool](https://cucumber.io/blog/collaboration/the-worlds-most-misunderstood-collaboration-tool/). Commentary, accessed 2026-12-27.

[^aa-atdd]: Agile Alliance (n.d.). [Acceptance Test Driven Development (ATDD)](https://agilealliance.org/glossary/atdd/). Commentary, accessed 2026-12-27.

[^bjarnason-2016]: Elizabeth Bjarnason, Michael Unterkalmsteiner, Markus Borg, Emelie Engström (2016). [A Multi-Case Study of Agile Requirements Engineering and the Use of Test Cases as Requirements](https://arxiv.org/abs/2308.11747). Field study or report, accessed 2026-12-27.

[^binamungu-2018]: Leonard Peter Binamungu, Suzanne M. Embury, Nikolaos Konstantinou (2018). [Maintaining behaviour driven development specifications: Challenges and opportunities](https://api.openalex.org/works/doi:10.1109/saner.2018.8330207). Field study or report, accessed 2026-12-27.

[^binamungu-2023]: Leonard Peter Binamungu, Salome Maro (2023). [Behaviour Driven Development: A Systematic Mapping Study](https://arxiv.org/abs/2305.05567). Field study or report, accessed 2026-12-27.

[^rathnayake-2026]: Amila Rathnayake, Mojtaba Shahin, Golnoush Abaei (2026). [Behaviour Driven Development Scenario Generation with Large Language Models](https://arxiv.org/abs/2603.04729). Field study or report, accessed 2026-12-27.
