# Continuous Integration

`continuous-integration` · practice · Delivery and operations · also called CI

Each developer merges their work into a shared mainline at least daily, and an automated build with tests checks every integration.

* This page as Markdown: https://process-bible.koeda.me/processes/continuous-integration.md
* Origin: Kent Beck, 1999
* Starter kit: [Start Continuous Integration](../kits/continuous-integration.md)
* With AI (no-change-reported): Fowler's 2024 revision of the article does not mention AI coding agents.[^fowler-ci]

## What people mean by it

The name is used for a daily habit and also for the server that runs the builds. Fowler calls it a common confusion to think that running such a tool is what Continuous Integration is about, and traces it to the name "Continuous Integration Services".[^fowler-ci]

| What "we do CI" can mean | How to tell | What to expect |
|---|---|---|
| Everyone merges into the mainline at least daily | Nobody holds more than about a day of unmerged work | Conflicts show up while they are small.[^fowler-ci] |
| A service builds every feature branch | Branches pull from the mainline and build green, but stay unmerged until the feature is done | Changes are tested, but branches can still drift apart. Fowler calls this semi-integration.[^fowler-ci] |

Humble offers a three-part check: everyone pushes to trunk daily, every commit runs the unit tests, and a broken build is typically fixed within 10 minutes. In his experience, less than 20% of teams that think they do Continuous Integration pass it.[^humble-ci]

**Our reading:** ask how long a finished line of code waits before it is on the mainline. If the answer is a week, the build service is still worth keeping, but the daily merge is the part left to add.

## Words used here

| Word | What it means here |
|---|---|
| Mainline | The one branch that everybody shares, holding the product as it stands now.[^fowler-ci] |
| Trunk | Another name some teams give the mainline branch.[^fowler-ci] Humble's check uses this word.[^humble-ci] |
| Integrate | To combine your work with your colleagues' work in the shared codebase, here at least daily.[^fowler-ci] |
| Build | An automated run that compiles the product and tests it, to detect integration errors.[^fowler-ci] **Our reading:** it is more than compiling. |
| Self-testing code | Code that comes with a test suite comprehensive enough to catch many bugs before each integration.[^fowler-ci] |
| Broken build | **Our reading:** a build in which compiling or a test fails. Fowler asks for a broken mainline build to be fixed immediately.[^fowler-ci] |

## What it solves

- **Integration that nobody can estimate.** Small, frequent integrations replace a phase at the end whose length nobody knows.[^fowler-ci]
- **Conflicts found weeks late.** When developers commit a few hours apart, a clash shows up hours after it arises, while it is still easy to fix.[^fowler-ci]
- **Hard-to-trace failures.** Each push is built, so a failed build points at the latest push.[^fowler-ci]
- **Refactoring that collides.** Fowler argues that frequent integration lets one person restructure code without leaving others with weeks of merging.[^fowler-ci]

## What it does not solve

- **The quality of the tests.** Fowler calls self-testing code a necessary prerequisite, and says that without a strong test suite a team will run into all sorts of trouble.[^fowler-ci]
- **The path to production.** Continuous Integration usually means integrating, building and testing in the development environment. Continuous Delivery deals with the final stages before production.[^fowler-cd]
- **Faster delivery by itself.** A study looked at 87 GitHub projects that adopted the Travis CI service. Delivery time of merged pull requests changed significantly in 72, and they were delivered more quickly in only 37 of those.[^bernardo] The study measured the adoption of a service, which is not the whole practice.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A team working full-time on one product | fits | Fowler says it suits this better than an open-source project with many part-time contributors.[^fowler-ci] |
| An open-source project with one or two maintainers and many occasional contributors | strains | Fowler says Continuous Integration is not plausible there, though integrating more often can still help.[^fowler-ci] |
| A team without automated tests | strains | Fowler says it will not work without self-testing code.[^fowler-ci] |
| A build that must talk to services outside the pipeline | strains | In a study of three software-as-a-service companies, one of them had some projects where this could lengthen the build considerably.[^elazhary] |

## Strengths and weaknesses

- **Strength:** it lowers the risk that integration delays a release, because little unintegrated work is left at the end.[^fowler-ci]
- **Weakness:** large features have to be broken into small steps, and Humble says they take longer to complete.[^humble-ci]
- **Weakness:** unfinished code reaches the mainline, so the team needs ways to keep it from taking effect, such as adding the interface last or using feature flags.[^fowler-ci]
- **Our reading:** the daily push is the part that is easiest to skip, because a build server can run without it.

## How to adopt it

1. Keep everything needed to build the product in version control, with one mainline.[^fowler-ci]
2. Make one command build and test it.[^fowler-ci]
3. Run that build on every push to the mainline, and fix or revert a failure at once.[^fowler-ci]
4. Keep the build fast. Fowler cites the Extreme Programming guideline of ten minutes.[^fowler-ci]
5. If branches live for ten days, first cut them to five.[^fowler-ci]

## How it goes wrong

- **A server stands in for the practice.** Building feature branches on a CI service leaves work unintegrated. Fowler calls that semi-integration.[^fowler-ci]
- **Commits are rare.** A study of 1,270 open-source projects using Travis CI counted 748, about 60%, with fewer commits per weekday than the average of 2.36.[^felidre]
- **The build stays broken.** In the same study, 85% of the projects had at least one build break that stayed unfixed for over four days.[^felidre]
- **Tests are dropped as unreliable.** One company in the three-company study stopped running end-to-end and smoke tests in its build because of false positives.[^elazhary]

## Problems it addresses

* `late-integration`: Work reaches the mainline at least daily, so a conflict is found while little has changed. (a study or report)[^fowler-ci]
* `regressions`: Every push to the mainline is built and tested, so a failure points at the latest push. (a study or report)[^fowler-ci]

## Problems it is named as not solving

* `test-coverage-unknown`: A green build reports on the tests that exist, and the practice relies on the team to write good ones. (a study or report)[^fowler-ci]

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: Fowler says it suits a team that works full-time on a product. (a study or report)[^fowler-ci]
* Fits `work-type=maintenance-operations`: A review of 69 papers reports that continuous practices have been applied to maintenance projects as well as new ones. (a study or report)[^shahin-slr]

## Relations

* this part-of [Extreme Programming](extreme-programming.md): A 2002 review lists it among the practices of Extreme Programming, following Kent Beck.
* [Consumer-Driven Contract Testing](consumer-driven-contract-testing.md) used-with this: Pact's documentation advises using the Pact Broker to integrate Pact with continuous integration.
* [Continuous Delivery](continuous-delivery.md) derived-from this: Fowler says it builds on Continuous Integration and adds the final stages needed for production.
* [Feature branch workflow](feature-branch-workflow.md) alternative-to this: Continuous integration puts unfinished work into the main line often, not at the end of a feature.
* [Feature toggles](feature-toggles.md) used-with this: A flag keeps a half-built feature hidden while the team keeps integrating it into the main line.
* [Merge queue](merge-queue.md) used-with this: The queue runs the required CI checks on each change as it will be after the merge.
* [Pair Programming](pair-programming.md) used-with this: Böckeler and Siessegger say the two practices go hand in hand.
* [Ship / Show / Ask](ship-show-ask.md) used-with this: The article relies on Continuous Integration and Continuous Delivery techniques to keep the mainline releasable.
* [Trunk-Based Development](trunk-based-development.md) used-with this: The documenting site says the two overlap widely, and DORA calls trunk-based development a required practice for continuous integration.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^fowler-ci]: Martin Fowler (2024). [Continuous Integration](https://martinfowler.com/articles/continuousIntegration.html). Field study or report, accessed 2026-12-27.

[^fowler-cd]: Martin Fowler (2013). [Continuous Delivery](https://martinfowler.com/bliki/ContinuousDelivery.html). Primary source, accessed 2026-12-27.

[^humble-ci]: Jez Humble (n.d.). [Continuous Integration](https://continuousdelivery.com/foundations/continuous-integration/). Primary source, accessed 2026-12-27.

[^shahin-slr]: Mojtaba Shahin, Muhammad Ali Babar, Liming Zhu (2017). [Continuous Integration, Delivery and Deployment: A Systematic Review on Approaches, Tools, Challenges and Practices](https://arxiv.org/abs/1703.07019). Field study or report, accessed 2026-12-27.

[^felidre]: Wagner Felidré, Leonardo Furtado, Daniel A. da Costa, Bruno Cartaxo, Gustavo Pinto (2019). [Continuous Integration Theater](https://arxiv.org/abs/1907.01602). Field study or report, accessed 2026-12-27.

[^elazhary]: Omar Elazhary, Colin Werner, Ze Shi Li, Derek Lowlind, Neil A. Ernst, Margaret-Anne Storey (2021). [Uncovering the Benefits and Challenges of Continuous Integration Practices](https://arxiv.org/abs/2103.04251). Field study or report, accessed 2026-12-27.

[^bernardo]: João Helis Bernardo, Daniel Alencar da Costa, Uirá Kulesza, Christoph Treude (2023). [The Impact of a Continuous Integration Service on the Delivery Time of Merged Pull Requests](https://arxiv.org/abs/2305.16365). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
