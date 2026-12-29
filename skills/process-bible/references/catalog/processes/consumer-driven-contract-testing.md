# Consumer-Driven Contract Testing

`consumer-driven-contract-testing` · practice · Building it right

Each consumer of a service writes down the requests and responses it relies on, and the provider checks them all before it releases a change.

* This page as Markdown: https://process-bible.koeda.me/processes/consumer-driven-contract-testing.md
* Origin: Ian Robinson, 2006
* Starter kit: [Start consumer-driven contract testing](../kits/consumer-driven-contract-testing.md)
* With AI (no-change-reported): Pact's documentation describes a skill that lets an AI coding assistant write consumer tests and verification settings.[^pact-ai]

## Words used here

| Word | What it means here |
|---|---|
| Consumer | An application that uses the data or functions of another. With HTTP it is the side that sends the request.[^pact-how] |
| Provider | The application or service that supplies the data or functions, for example the side that returns the response.[^pact-how] |
| Contract | The record of what a consumer expects from a provider, which tests can check. Pact calls its contract a pact.[^pact-how] |
| Verification | The step that replays the requests in a contract against the provider and checks the responses.[^pact-how] **Our reading:** a reader from systems engineering may use the word for any proof that requirements are met. |
| Test double | **Our reading:** a stand-in that a test calls in place of a real service. |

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

## How to adopt it

1. **Our reading:** pick one consumer and one provider whose teams can talk to each other and that have broken each other before.
2. In the consumer, write tests for the code that makes the calls, against a mock provider, asserting only what the consumer uses.[^pact-consumer]
3. Publish the generated contract where the provider can fetch it, and have the provider's build verify it with the data each case needs.[^pact-how][^pact-faq]
4. Turn on pending pacts so that new expectations do not break the provider's build.[^pact-pending]
5. Before each deployment, check that the version is verified against what runs in that environment, and record the deployment afterwards.[^pact-deploy]
6. **Our reading:** add the next consumer only after the first pair has caught or cleared a real change.

**Our reading:** the smallest version that is still the practice needs no broker: one consumer's expectations, checked automatically in the provider's build. Robinson names unit tests that assert each expectation, run with every build, as one form.[^robinson-2006]

## How it goes wrong

- **Contracts that pin down too much.** Pact's guidance warns that unnecessarily strict tests are brittle, and advises asserting only what would affect the consumer if it changed.[^pact-consumer]
- **Functional tests in disguise.** The same guidance says tests of whether the provider does the right thing with a request belong in the provider's codebase, and are not the consumer team's job to write.[^pact-consumer]
- **Contract tests through the user interface.** The guidance expects consumer tests that are very hard to debug, and many redundant calls.[^pact-consumer]
- **A new expectation that blocks the provider.** Without Pact's "pending pacts" setting, a consumer's pact for a feature that does not exist yet fails the provider's build, even when the provider still works with what consumers have deployed.[^pact-pending]
- **A field the provider silently ignores.** A misnamed field in a write request can still get a success response. Pact's guidance suggests expecting the updated values in the response.[^pact-consumer]
- **Our reading:** a team starts to treat the contract as a replacement for conversation. Pact's own FAQ says "contracts are not a substitute for good communication between teams".[^pact-faq]

## Problems it addresses

* `services-break-each-other`: The provider holds each consumer's expectations, so it can see which consumers a proposed change would break. (the proposer's own material)[^robinson-2006]
* `slow-pipeline`: **Our reading:** Pact's documentation says contract tests run faster than the integration tests they replace and reduce the number of tests that need a deployed environment.[^pact-convince]

## Problems it is named as not solving

* `regressions`: **Our reading:** Pact's documentation leaves functional testing of the provider to the provider's own tests.[^pact-when]
* `cross-team-dependencies`: **Our reading:** Robinson writes that the pattern does not necessarily reduce coupling; it exposes some hidden coupling so the two sides can manage it.[^robinson-2006]

## The rows the chooser weighs

* Fits `team-count=several`: **Our reading:** Pact's documentation says a contract can be fully tested without starting the two services together.[^pact-how]
* Fits `work-type=ongoing-product`: **Our reading:** Pact's documentation names consumer and provider both under active development as a condition where it is most valuable.[^pact-when]
* Fits `release-cadence=continuous`: **Our reading:** A recorded verification result can be checked before each deployment.[^pact-deploy]
* Strains `work-type=maintenance-operations`: **Our reading:** Pact's documentation advises against it where particular consumers' needs do not drive or alter the provider, such as a completely stable public API.[^pact-when]
* Fits `who-writes-code=mostly-agents`: **Our reading:** A contract gives an agent that changes a provider a check on callers whose code it may not have read.

## Relations

* this used-with [Continuous Integration](continuous-integration.md): Pact's documentation advises using the Pact Broker to integrate Pact with continuous integration.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^robinson-2006]: Ian Robinson (2006). [Consumer-Driven Contracts: A Service Evolution Pattern](https://martinfowler.com/articles/consumerDrivenContracts.html). Primary source, accessed 2026-12-27.

[^pact-intro]: Pact Foundation (2026). [Introduction](https://docs.pact.io/). Primary source, accessed 2026-12-27.

[^pact-how]: Pact Foundation (2024). [How Pact works](https://docs.pact.io/getting_started/how_pact_works). Primary source, accessed 2026-12-27.

[^pact-when]: Pact Foundation (2022). [When to use Pact](https://docs.pact.io/getting_started/what_is_pact_good_for). Primary source, accessed 2026-12-27.

[^pact-faq]: Pact Foundation (2025). [FAQ](https://docs.pact.io/faq). Primary source, accessed 2026-12-27.

[^pact-consumer]: Pact Foundation (2025). [Writing Consumer tests](https://docs.pact.io/consumer). Primary source, accessed 2026-12-27.

[^pact-deploy]: Pact Foundation (2022). [Can I Deploy](https://docs.pact.io/pact_broker/can_i_deploy). Primary source, accessed 2026-12-27.

[^pact-pending]: Pact Foundation (2023). [Pending pacts](https://docs.pact.io/pact_broker/advanced_topics/pending_pacts). Primary source, accessed 2026-12-27.

[^pact-convince]: Pact Foundation (2022). [Convince me](https://docs.pact.io/faq/convinceme). Primary source, accessed 2026-12-27.

[^pact-ai]: Pact Foundation (2026). [PactFlow AI Assistant Skill](https://docs.pact.io/ai_tools/pactflow-skill). Primary source, accessed 2026-12-27.

[^bogner-2019]: Justus Bogner, Jonas Fritzsch, Stefan Wagner, Alfred Zimmermann (2019). [Assuring the Evolvability of Microservices: Insights into Industry Practices and Challenges](https://arxiv.org/abs/1906.05013). Field study or report, accessed 2026-12-27.

[^waseem-2021]: Muhammad Waseem, Peng Liang, Mojtaba Shahin, Amleto Di Salle, Gastón Márquez (2021). [Design, Monitoring, and Testing of Microservices Systems: The Practitioners' Perspective](https://arxiv.org/abs/2108.03384). Field study or report, accessed 2026-12-27.

[^schwarz-2025]: Georg-Daniel Schwarz, Felix Quast, Dirk Riehle (2025). [Ensuring Syntactic Interoperability Using Consumer-Driven Contract Testing](https://oss.cs.fau.de/2025/08/01/research-paper-ensuring-syntactic-interoperability-using-consumer-driven-contract-testing/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
