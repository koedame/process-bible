# Platform engineering

`platform-engineering` · practice · Many teams together

Building an internal platform as a product, so that software teams can get shared capabilities by self-service.

* This page as Markdown: https://process-bible.koeda.me/processes/platform-engineering.md
* Origin: Platform practitioners (no single author established), 2023
* Starter kit: [Starting platform engineering](../kits/platform-engineering.md)
* With AI (re-evaluated): DORA now presents the internal platform as the layer that helps turn individual gains from AI into organizational ones.[^dora-capability]

## Words used here

| Word | What it means here |
|---|---|
| Platform | Here an internal product of self-service APIs, tools, services, knowledge and support.[^bottcher-2018] Bottcher calls the word "just about the most ambiguous term we could use", and notes that definitions of software and hardware platforms abound.[^bottcher-2018] |
| Capability | Something the platform lets a team obtain or do, such as deploying an application.[^cncf-whitepaper] |
| Self-service | Getting it yourself when you need it, without filing a ticket and waiting for another team.[^bottcher-2018] |
| Cognitive load | **Our reading:** how much a team has to understand and keep in mind to do its work. |
| Platform team | The team that builds and runs the platform and treats its users as customers of a product.[^cncf-whitepaper] |

## What it solves

- It aims to lower the cognitive load on product teams by hiding implementation details behind the platform.[^cncf-whitepaper]
- It aims to reduce waiting between teams. Bottcher reports that at an Australian telecommunications company, colleagues studied hundreds of tasks. Those that had to wait for another team were 10 to 12 times slower in elapsed time.[^bottcher-2018] That measures the cost of waiting, not the effect of a platform.
- Its shared templates and capabilities can embed governance and controls.[^cncf-whitepaper]
- It is meant to reduce duplicated effort, with a few platform teams serving many product teams.[^cncf-whitepaper]
- DORA's summary of its 2024 report says that an internal developer platform raises productivity for individuals and performance for teams and the organization.[^dora-2024] The report's infographic gives a 5% improvement in productivity when platform users can complete tasks without an enabling team.[^dora-2024-infographic]

## What it does not solve

- It does not guarantee faster or more stable delivery. DORA's summary of its 2024 report says a platform can also lead to decreased change stability and throughput.[^dora-2024] Its infographic reports 8% lower throughput among platform users than among non-users.[^dora-2024-infographic]
- **Our reading:** It helps teams deliver, and it does not tell them whether users want what they deliver.
- Its effect on business value is indirect. The white paper's authors believe platforms significantly affect an organization's value streams, "but only indirectly".[^cncf-whitepaper]
- A platform may not cover specialized needs. In a study of 37 interviews, one participant said each team will still have "something very specialized", which the authors use to explain infrastructure staff inside teams.[^leite-2021]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many product teams | Fits | A few platform teams serve many product teams, which multiplies their impact.[^cncf-whitepaper] |
| Developers working with AI assistants | Fits | Where platform quality was high, DORA found a strong positive effect of AI adoption on organizational performance, and a negligible one where quality was low.[^dora-capability] |
| One product team | Strains | **Our reading:** A platform team needs its own people, and there are no other teams to share their work with. |
| Small organization | Strains | In one interview study, none of the four organizations with platform teams had fewer than 200 employees. The authors infer that the structure does not suit small companies.[^leite-2021] |
| Mandated use | Strains | DORA's infographic says throughput and stability may drop particularly when the platform is mandated for the entire application lifecycle.[^dora-2024-infographic] |

## Strengths and weaknesses

### Strengths

- The white paper wants it to be optional and composable: teams can use only parts and provide their own capabilities where needed.[^cncf-whitepaper]
- In the interview study, all four organizations that had fully embraced platform teams were high delivery performers by the authors' thresholds, and no other structure reached that level.[^leite-2021] The sample is small and interview-based, and the study does not show that the structure caused the performance.
- The maturity model lets an organization judge five aspects separately: investment, adoption, interfaces, operations and measurement.[^cncf-maturity]

### Weaknesses

- Higher maturity costs more funding and people's time, and the maturity model says the highest level "should not be a goal in itself".[^cncf-maturity]
- Leaders may see it as an infrastructure expense and limit its funding, which the white paper warns leads to poor implementation.[^cncf-whitepaper]
- DORA says platform work often follows a J-curve: organizations may see early gains, then a dip as complexity grows, before recovery as the platform matures.[^dora-capability]

## How to adopt it

1. Treat the platform as a product: give it a product manager and research what developers need.[^cncf-whitepaper][^dora-capability]
2. Start with the thinnest viable platform. The white paper notes it can be as simple as a wiki page linking to procedures.[^cncf-whitepaper]
3. Choose a first capability that teams need often and that does not set them apart, such as pipelines, databases or observability, with a few engaged application teams.[^cncf-whitepaper]
4. Make it self-service, with documentation and a golden path (a template with documentation for a common task).[^cncf-whitepaper]
5. Give clear feedback on the outcome of tasks. In DORA's 2025 data, this capability correlated most with a positive user experience.[^dora-capability]
6. Measure adoption and retention, user satisfaction, the time to fulfil requests and delivery performance.[^cncf-whitepaper][^dora-capability]

## How it goes wrong

- **Building without users.** A team builds on assumptions without user research, and adoption stays poor.[^dora-capability]
- **Mandates instead of value.** The white paper says teams that rely on top-down mandates, or release without feedback, "are almost certain to find resistance and resentment".[^cncf-whitepaper]
- **Ticket-ops.** A platform team that acts as a vending machine for infrastructure tickets stays trapped in manual work and becomes a bottleneck.[^dora-capability]
- **One size for all.** A rigid platform ignores that teams differ, for example data science and mobile development.[^dora-capability]
- **Big-bang release.** Developer needs are likely to have changed by the time an all-encompassing platform launches.[^dora-capability]
- **Relabelling.** Bottcher warns against calling an existing, locked-down hosting service a platform.[^bottcher-2018]
- **Copy drift.** At level 2 of the maturity model's interfaces aspect, teams may customize templates and then be unable to merge central changes.[^cncf-maturity]

## Problems it addresses

* `team-overload`: The platform is meant to take over infrastructure concerns so that product teams carry less cognitive load. (the proposer's own material)[^cncf-whitepaper]
* `cross-team-dependencies`: Bottcher reports that at one company, moving product teams to self-run infrastructure on AWS removed their backlog coupling to a central infrastructure team. (a study or report)[^bottcher-2018]
* `security-late`: A platform is meant to be secure by default and to offer compliance checks based on the organization's rules. (the proposer's own material)[^cncf-whitepaper]

## Problems it is named as not solving

* `building-unwanted-things`: **Our reading:** A platform helps teams deliver software, and it does not tell them whether users want what they deliver.

## The rows the chooser weighs

* Fits `team-count=many`: The white paper says benefits accrue in part because a few platform teams serve many product teams. (the proposer's own material)[^cncf-whitepaper]
* Fits `who-writes-code=people-with-ai-assistants`: DORA reports that AI adoption had a strong positive effect on organizational performance where platform quality was high. (a study or report)[^dora-capability]
* Strains `team-count=one`: **Our reading:** A platform team needs people of its own, and one product team has no other teams to share their work with.

## Relations

* this derived-from [DevOps](devops.md): The CNCF white paper calls platform engineering an explicit form of the cooperation that DevOps promised.
* [Team Topologies](team-topologies.md) used-with this: Team Topologies names the platform as one of its four types of team.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^cncf-whitepaper]: CNCF TAG App Delivery (2023). [CNCF Platforms White Paper](https://tag-app-delivery.cncf.io/whitepapers/platforms/). Primary source, accessed 2026-12-27.

[^cncf-maturity]: CNCF TAG App Delivery (2023). [Platform Engineering Maturity Model](https://tag-app-delivery.cncf.io/whitepapers/platform-eng-maturity-model/). Primary source, accessed 2026-12-27.

[^bottcher-2018]: Evan Bottcher (2018). [What I Talk About When I Talk About Platforms](https://martinfowler.com/articles/talk-about-platforms.html). Commentary, accessed 2026-12-27.

[^leite-2021]: Leonardo Leite, Gustavo Pinto, Fabio Kon, Paulo Meirelles (2021). [The Organization of Software Teams in the Quest for Continuous Delivery: A Grounded Theory Approach](https://arxiv.org/abs/2008.08652). Field study or report, accessed 2026-12-27.

[^dora-capability]: DORA (2026). [Capabilities: Platform engineering](https://dora.dev/capabilities/platform-engineering/). Field study or report, accessed 2026-12-27.

[^dora-2024]: DORA (2024). [DORA Research: 2024](https://dora.dev/research/2024/dora-report/). Field study or report, accessed 2026-12-27.

[^dora-2024-infographic]: DORA (2024). [2024 DORA Report infographic](https://dora.dev/research/2024/2024-DORA-Report-Infographic.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
