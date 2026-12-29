---
type: Process
title: Consumer-Driven Contract Testing
description: Each consumer of a service writes down the requests and responses it relies on, and the provider checks them all before it releases a change.
x-pb-id: consumer-driven-contract-testing
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-origin:
  by: [Ian Robinson]
  year: 2006
  source: robinson-2006
x-pb-relations:
  - to: continuous-integration
    type: used-with
    note: Pact's documentation advises using the Pact Broker to integrate Pact with continuous integration.
x-pb-solves:
  - problem: services-break-each-other
    how: The provider holds each consumer's expectations, so it can see which consumers a proposed change would break.
    evidence: origin
    source: robinson-2006
  - problem: slow-pipeline
    how: Pact's documentation says contract tests run faster than the integration tests they replace and reduce the number of tests that need a deployed environment.
    evidence: reading
    source: pact-convince
x-pb-does-not-solve:
  - problem: regressions
    how: Pact's documentation leaves functional testing of the provider to the provider's own tests.
    evidence: reading
    source: pact-when
  - problem: cross-team-dependencies
    how: Robinson writes that the pattern does not necessarily reduce coupling; it exposes some hidden coupling so the two sides can manage it.
    evidence: reading
    source: robinson-2006
x-pb-fit:
  - when: { team-count: several }
    effect: fits
    why: Pact's documentation says a contract can be fully tested without starting the two services together.
    evidence: reading
    source: pact-how
  - when: { work-type: ongoing-product }
    effect: fits
    why: Pact's documentation names consumer and provider both under active development as a condition where it is most valuable.
    evidence: reading
    source: pact-when
  - when: { release-cadence: continuous }
    effect: fits
    why: A recorded verification result can be checked before each deployment.
    evidence: reading
    source: pact-deploy
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Pact's documentation advises against it where particular consumers' needs do not drive or alter the provider, such as a completely stable public API.
    evidence: reading
    source: pact-when
  - when: { who-writes-code: mostly-agents }
    effect: fits
    why: A contract gives an agent that changes a provider a check on callers whose code it may not have read.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: Pact's documentation describes a skill that lets an AI coding assistant write consumer tests and verification settings.
  source: pact-ai
x-pb-sources:
  - key: robinson-2006
    title: "Consumer-Driven Contracts: A Service Evolution Pattern"
    author: [Ian Robinson]
    year: 2006
    url: https://martinfowler.com/articles/consumerDrivenContracts.html
    kind: primary
    accessed: 2026-12-27
  - key: fowler-2011
    title: Contract Test
    author: [Martin Fowler]
    year: 2011
    url: https://martinfowler.com/bliki/ContractTest.html
    kind: commentary
    accessed: 2026-12-27
  - key: pact-intro
    title: Introduction
    author: [Pact Foundation]
    year: 2026
    url: https://docs.pact.io/
    kind: primary
    accessed: 2026-12-27
  - key: pact-how
    title: How Pact works
    author: [Pact Foundation]
    year: 2024
    url: https://docs.pact.io/getting_started/how_pact_works
    kind: primary
    accessed: 2026-12-27
  - key: pact-when
    title: When to use Pact
    author: [Pact Foundation]
    year: 2022
    url: https://docs.pact.io/getting_started/what_is_pact_good_for
    kind: primary
    accessed: 2026-12-27
  - key: pact-faq
    title: FAQ
    author: [Pact Foundation]
    year: 2025
    url: https://docs.pact.io/faq
    kind: primary
    accessed: 2026-12-27
  - key: pact-consumer
    title: Writing Consumer tests
    author: [Pact Foundation]
    year: 2025
    url: https://docs.pact.io/consumer
    kind: primary
    accessed: 2026-12-27
  - key: pact-deploy
    title: Can I Deploy
    author: [Pact Foundation]
    year: 2022
    url: https://docs.pact.io/pact_broker/can_i_deploy
    kind: primary
    accessed: 2026-12-27
  - key: pact-pending
    title: Pending pacts
    author: [Pact Foundation]
    year: 2023
    url: https://docs.pact.io/pact_broker/advanced_topics/pending_pacts
    kind: primary
    accessed: 2026-12-27
  - key: pact-convince
    title: Convince me
    author: [Pact Foundation]
    year: 2022
    url: https://docs.pact.io/faq/convinceme
    kind: primary
    accessed: 2026-12-27
  - key: pact-compare
    title: Comparisons with other tools
    author: [Pact Foundation]
    year: 2023
    url: https://docs.pact.io/getting_started/comparisons
    kind: primary
    accessed: 2026-12-27
  - key: pact-history
    title: History
    author: [Pact Foundation]
    year: 2020
    url: https://docs.pact.io/history
    kind: primary
    accessed: 2026-12-27
  - key: pact-ai
    title: PactFlow AI Assistant Skill
    author: [Pact Foundation]
    year: 2026
    url: https://docs.pact.io/ai_tools/pactflow-skill
    kind: primary
    accessed: 2026-12-27
  - key: bogner-2019
    title: "Assuring the Evolvability of Microservices: Insights into Industry Practices and Challenges"
    author: [Justus Bogner, Jonas Fritzsch, Stefan Wagner, Alfred Zimmermann]
    year: 2019
    url: https://arxiv.org/abs/1906.05013
    kind: field
    accessed: 2026-12-27
  - key: waseem-2021
    title: "Design, Monitoring, and Testing of Microservices Systems: The Practitioners' Perspective"
    author: [Muhammad Waseem, Peng Liang, Mojtaba Shahin, Amleto Di Salle, Gastón Márquez]
    year: 2021
    url: https://arxiv.org/abs/2108.03384
    kind: field
    accessed: 2026-12-27
  - key: schwarz-2025
    title: Ensuring Syntactic Interoperability Using Consumer-Driven Contract Testing
    author: [Georg-Daniel Schwarz, Felix Quast, Dirk Riehle]
    year: 2025
    url: https://oss.cs.fau.de/2025/08/01/research-paper-ensuring-syntactic-interoperability-using-consumer-driven-contract-testing/
    kind: field
    accessed: 2026-12-27
x-pb-kit: consumer-driven-contract-testing
x-pb-reviewed: 2026-12-27
---
Consumer-Driven Contract Testing is a way of testing services that talk to each other. Each consumer states, as tests, what it expects from a provider, and the provider verifies all of those expectations before it changes what it sends.

The name covers a pattern and a way of testing. Ian Robinson's 2006 article describes a pattern for evolving services, called Consumer-Driven Contracts, and leaves open how the expectations are written down and checked.[^robinson-2006] Pact's documentation calls Pact a consumer-driven contract testing tool.[^pact-intro] **Our reading:** tools of this kind are one way to carry Robinson's pattern out.

## At a glance

![A table of five fields in a search result showing which of two consumers reads each, and below it two time lines: in our picture, with contracts the provider build stops a breaking change soon after it is made, and without them a consumer breaks after release](consumer-driven-contract-testing.svg)

The table uses the example in Robinson's article: two consumers read different fields of a product search result, and neither reads `InStock`. Once each validates only what it uses, the provider can remove that field without breaking them.[^robinson-2006] In the middle lines, a consumer's test writes a contract, and verification replays its requests against the provider.[^pact-how] **Our reading:** running that check in the provider's build shortens the wait to learn that a change breaks someone, compared with the bottom line, where a consumer breaks after release.

## Words used here

| Word | What it means here |
|---|---|
| Consumer | An application that uses the data or functions of another. With HTTP it is the side that sends the request.[^pact-how] |
| Provider | The application or service that supplies the data or functions, for example the side that returns the response.[^pact-how] |
| Contract | The record of what a consumer expects from a provider, which tests can check. Pact calls its contract a pact.[^pact-how] |
| Verification | The step that replays the requests in a contract against the provider and checks the responses.[^pact-how] **Our reading:** a reader from systems engineering may use the word for any proof that requirements are met. |
| Test double | **Our reading:** a stand-in that a test calls in place of a real service. |

## Where it comes from

Ian Robinson, then a principal consultant with Thoughtworks, published "Consumer-Driven Contracts: A Service Evolution Pattern" on Martin Fowler's site on 12 June 2006.[^robinson-2006] He was answering a problem of service-oriented systems: a consumer that validates a whole document against its schema breaks when the provider changes a part it never uses.[^robinson-2006]

One remedy he discusses, next to extension points in the schema, is for consumers to validate only what they need, which he illustrates with Schematron assertions. That protects consumers but, by itself, tells the provider nothing about how it is used.[^robinson-2006]

The pattern goes a step further and brings those expectations to the provider. The expectations of one consumer that the provider accepts form a consumer contract. A provider contract that is derived from all of them is a consumer-driven contract: complete for what existing consumers demand, and changing as their demands come and go.[^robinson-2006]

The article notes that the assertions look much like tests a provider could run, and it lists a spreadsheet, unit tests run with each build and checks at runtime as possible forms. It adds that, in a suitable organization, teams could pass expectations on by talking or by email.[^robinson-2006]

The term "contract test" is also used for tests of a test double. A 2011 entry by Fowler, first titled "Integration Contract Test", describes tests that check whether a test double still answers as the real external service does. It says moving to consumer-driven contracts is useful for reducing unexpected breaks.[^fowler-2011] Pact's documentation notes that others also use "contract testing" for checking a provider against its own documented interface, such as an OpenAPI document.[^pact-intro]

Pact, a tool for the practice, was first written by a team at realestate.com.au in 2013 to test integration between new Ruby microservices.[^pact-history]

## What it solves

- **A provider that cannot tell who depends on what.** A provider that runs its consumers' expectations as tests sees at once that a proposed change would break one of them, and can take it up with that team.[^robinson-2006]
- **Fields nobody dares to remove.** In Pact, only the parts that consumers use are tested, so behavior that no current consumer uses can change without breaking a test.[^pact-intro]
- **Waiting for a shared environment to learn about integration.** Pact verifies each side on its own, without starting the services together.[^pact-how]
- **Not knowing whether a version is safe to deploy.** The Pact Broker records which consumer and provider versions passed verification, and `can-i-deploy` checks that record against what is already in the target environment.[^pact-deploy]

## What it does not solve

- **The breaking change itself.** Robinson writes that the pattern is no cure-all for breaking changes: "a breaking change is still a breaking change".[^robinson-2006]
- **Coupling.** He also says it does not necessarily reduce coupling between services; it brings some hidden coupling into view.[^robinson-2006]
- **Whether the provider does its job.** Pact checks the contents and format of requests and responses. Functional testing belongs in the provider's own tests, and performance testing is outside its scope.[^pact-when]
- **The end-to-end question.** Pact's FAQ says how many end-to-end tests a team still needs depends on the organization's risk profile. Contract tests do not replace tests of the services' core business logic.[^pact-faq]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| One organization, or partners, control both sides | fits | Pact's documentation names this among the conditions where it is most valuable.[^pact-when] |
| Provider features follow what consumers need | fits | This is another of Pact's conditions.[^pact-when] |
| A closed community of known services | fits | Robinson limits the pattern to one enterprise or such a community, where the provider has some influence over how consumers set up contracts.[^robinson-2006] |
| A public API with consumers you cannot identify | strains | Pact's documentation says it is not good for this.[^pact-when] |
| The other team will not use the tool, or the two teams communicate badly | strains | Pact's documentation lists both as poor cases.[^pact-when] |
| You cannot control the provider's test data | strains | Pact's documentation lists this as a poor case.[^pact-when] |
| Very many consumers for one provider | strains | Pact's documentation says the approach needs a direct relationship with each consumer team.[^pact-faq] |
| Releases are continuous | fits | **Our reading:** a machine-readable yes or no before each deployment suits frequent release. |

## Strengths and weaknesses

- Robinson argues that providers end up exposing a "lean contract" tied to what consumers need, and get quick feedback for judging the effect of a change on applications in production.[^robinson-2006] This is his case for his own pattern, and the article reports no measured results.[^robinson-2006]
- **Weakness:** he warns that both sides must agree on channels and conventions, which adds complexity, and that letting consumers drive the specification may undermine the provider's conceptual integrity.[^robinson-2006]
- **Our reading:** a consumer that writes no contract is invisible to the check, so a passing build says nothing about it.

**Our reading:** the field evidence is thin on effects. A 2025 paper combines a literature review with action research. Its abstract concludes that the practice "can ensure syntactic interoperability between microservices" and complement other testing, and that introducing it can promote better APIs and code.[^schwarz-2025] **Our reading:** syntactic compatibility is narrower than correct behavior.

In a survey of 106 microservice practitioners, 47 of them in Pakistan, 34.9% used consumer-driven contract testing very often or often, 19.8% sometimes, and 45.2% rarely or never.[^waseem-2021] The authors give two reasons for the limited use: communication obstacles when many people (over 8, for example) work on one service, and heavy use of third-party resources.[^waseem-2021] **Our reading:** the survey did not test either as a cause.

In interviews with 17 software professionals in Germany, from 10 companies, two reported using consumer-driven contracts to make service interfaces evolve more safely.[^bogner-2019]

## How it goes wrong

- **Contracts that pin down too much.** Pact's guidance warns that unnecessarily strict tests are brittle, and advises asserting only what would affect the consumer if it changed.[^pact-consumer]
- **Functional tests in disguise.** The same guidance says tests of whether the provider does the right thing with a request belong in the provider's codebase, and are not the consumer team's job to write.[^pact-consumer]
- **Contract tests through the user interface.** The guidance expects consumer tests that are very hard to debug, and many redundant calls.[^pact-consumer]
- **A new expectation that blocks the provider.** Without Pact's "pending pacts" setting, a consumer's pact for a feature that does not exist yet fails the provider's build, even when the provider still works with what consumers have deployed.[^pact-pending]
- **A field the provider silently ignores.** A misnamed field in a write request can still get a success response. Pact's guidance suggests expecting the updated values in the response.[^pact-consumer]
- **Our reading:** a team starts to treat the contract as a replacement for conversation. Pact's own FAQ says "contracts are not a substitute for good communication between teams".[^pact-faq]

## How to adopt it

1. **Our reading:** pick one consumer and one provider whose teams can talk to each other and that have broken each other before.
2. In the consumer, write tests for the code that makes the calls, against a mock provider, asserting only what the consumer uses.[^pact-consumer]
3. Publish the generated contract where the provider can fetch it, and have the provider's build verify it with the data each case needs.[^pact-how][^pact-faq]
4. Turn on pending pacts so that new expectations do not break the provider's build.[^pact-pending]
5. Before each deployment, check that the version is verified against what runs in that environment, and record the deployment afterwards.[^pact-deploy]
6. **Our reading:** add the next consumer only after the first pair has caught or cleared a real change.

**Our reading:** the smallest version that is still the practice needs no broker: one consumer's expectations, checked automatically in the provider's build. Robinson names unit tests that assert each expectation, run with every build, as one form.[^robinson-2006]

## How it relates

Pact's documentation advises using the Pact Broker to connect Pact with [continuous integration](continuous-integration.md), and calls this a major win for safe and successful deployment.[^pact-how]

Pact generates the contract from consumer tests. Its documentation says Spring Cloud Contract started from the provider side, with contracts written by hand, and can also be used in a consumer-driven way.[^pact-compare]

A schema such as an OpenAPI document describes what a provider offers. A Pact contract is a set of concrete request and response examples that are executed.[^pact-intro]

## What changes with AI

Pact's documentation now describes a PactFlow skill for AI coding assistants, which writes consumer tests and verification settings and also works with the open-source broker. The features it lists as AI-assisted test generation and review need a PactFlow Cloud account.[^pact-ai]

**Our reading:** an agent that edits a provider usually works in one repository. Verification in that build tells it which callers with a contract it would break, including callers whose code it cannot see.

**Our reading:** review contracts that an agent writes. A test generated from the provider's current response can assert every field, which freezes fields the consumer never reads. An agent can also delete an expectation to turn a build green. Pact's page says its skill flags over-specified response bodies.[^pact-ai]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^robinson-2006]: Ian Robinson (2006). [Consumer-Driven Contracts: A Service Evolution Pattern](https://martinfowler.com/articles/consumerDrivenContracts.html). Primary source, accessed 2026-12-27.

[^fowler-2011]: Martin Fowler (2011). [Contract Test](https://martinfowler.com/bliki/ContractTest.html). Commentary, accessed 2026-12-27.

[^pact-intro]: Pact Foundation (2026). [Introduction](https://docs.pact.io/). Primary source, accessed 2026-12-27.

[^pact-how]: Pact Foundation (2024). [How Pact works](https://docs.pact.io/getting_started/how_pact_works). Primary source, accessed 2026-12-27.

[^pact-when]: Pact Foundation (2022). [When to use Pact](https://docs.pact.io/getting_started/what_is_pact_good_for). Primary source, accessed 2026-12-27.

[^pact-faq]: Pact Foundation (2025). [FAQ](https://docs.pact.io/faq). Primary source, accessed 2026-12-27.

[^pact-consumer]: Pact Foundation (2025). [Writing Consumer tests](https://docs.pact.io/consumer). Primary source, accessed 2026-12-27.

[^pact-deploy]: Pact Foundation (2022). [Can I Deploy](https://docs.pact.io/pact_broker/can_i_deploy). Primary source, accessed 2026-12-27.

[^pact-pending]: Pact Foundation (2023). [Pending pacts](https://docs.pact.io/pact_broker/advanced_topics/pending_pacts). Primary source, accessed 2026-12-27.

[^pact-convince]: Pact Foundation (2022). [Convince me](https://docs.pact.io/faq/convinceme). Primary source, accessed 2026-12-27.

[^pact-compare]: Pact Foundation (2023). [Comparisons with other tools](https://docs.pact.io/getting_started/comparisons). Primary source, accessed 2026-12-27.

[^pact-history]: Pact Foundation (2020). [History](https://docs.pact.io/history). Primary source, accessed 2026-12-27.

[^pact-ai]: Pact Foundation (2026). [PactFlow AI Assistant Skill](https://docs.pact.io/ai_tools/pactflow-skill). Primary source, accessed 2026-12-27.

[^bogner-2019]: Justus Bogner, Jonas Fritzsch, Stefan Wagner, Alfred Zimmermann (2019). [Assuring the Evolvability of Microservices: Insights into Industry Practices and Challenges](https://arxiv.org/abs/1906.05013). Field study or report, accessed 2026-12-27.

[^waseem-2021]: Muhammad Waseem, Peng Liang, Mojtaba Shahin, Amleto Di Salle, Gastón Márquez (2021). [Design, Monitoring, and Testing of Microservices Systems: The Practitioners' Perspective](https://arxiv.org/abs/2108.03384). Field study or report, accessed 2026-12-27.

[^schwarz-2025]: Georg-Daniel Schwarz, Felix Quast, Dirk Riehle (2025). [Ensuring Syntactic Interoperability Using Consumer-Driven Contract Testing](https://oss.cs.fau.de/2025/08/01/research-paper-ensuring-syntactic-interoperability-using-consumer-driven-contract-testing/). Field study or report, accessed 2026-12-27.
