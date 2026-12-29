# InnerSource

`innersource` · practice · Many teams together · also called Inner source

Open source ways of working used inside one organization, so that one team can change another team's code.

* This page as Markdown: https://process-bible.koeda.me/processes/innersource.md
* Origin: Tim O'Reilly, 2000
* Starter kit: [Start InnerSource](../kits/innersource.md)
* With AI (no-change-reported): The InnerSource Commons introduction does not mention AI agents.[^isc-intro]

## Words used here

| Word | What it means here |
|---|---|
| Host team | The team that owns the code being changed.[^isc-intro] |
| Guest team | The team that writes a change to another team's code.[^isc-intro] |
| Trusted committer | A person from the host team who supports and mentors contributors.[^isc-intro] **Our reading:** the name does not only mean someone with permission to commit. |
| Contribution | A change sent from outside the host team, which the host team may decline.[^isc-intro] |
| Pattern | In InnerSource Commons, a written solution to a recurring problem in doing InnerSource.[^patterns] **Our reading:** it is not a software design pattern. |

## What it solves

- **A feature that another team cannot get to in time.** The guest team implements it in the host team's software and submits a pull request. The guest team gets the function when it needs it, without taking on its long-term maintenance.[^isc-intro]
- **A host team buried in requests.** The people for extra features come from the teams that want them, so capacity rises in times of high demand.[^isc-intro]
- **Knowledge that stays in one team.** Contributors learn the host system and can answer questions about it, which takes some of that load off the host team.[^isc-intro]

## What it does not solve

- **Our reading:** it does not set priorities between teams. The host team is never required to accept a contribution that does not fit its mission.[^isc-intro]
- **Our reading:** it assumes teams already have a way to organize their own work, as the InnerSource Commons introduction says. It gives no planning cycle.[^isc-intro]
- **Our reading:** ownership of shared code afterwards can stay unsettled. In a 2026 study of a Swedish public sector organization, interviewees and workshop participants raised ownership and maintenance of reusable assets as a potential challenge to adopting InnerSource.[^usman-2026]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many teams that consume each other's software | fits | A consuming team that cannot get a feature has a fourth option beside waiting, working around and escalating.[^isc-intro] |
| One team | strains | **Our reading:** nobody is outside the team to contribute. |
| No time allowed for work outside a team's own backlog | strains | A pattern describes line managers who discourage contributions, and offers formal contracts as relief.[^contracted] |

## Strengths and weaknesses

- **Strength:** the survey groups reported benefits into seven kinds, among them more efficient development, more successful reuse and overcoming the boundaries between organizational units.[^capraro-riehle]
- **Weakness:** the same survey says most of the literature neither validated those benefits nor discussed how far they generalize.[^capraro-riehle]
- **Weakness:** it groups adoption challenges into eight kinds. They include resistance to change and the local interests of organizational units, such as fear of losing resources.[^capraro-riehle]

Huawei first proposed an incentive program for InnerSource in the second half of 2020 and saw large increases in departments, contributors and code after introducing it. The authors say they cannot yet determine cause and effect for every aspect of the program, which would need a randomized trial, but they are inclined to believe it had a positive effect.[^huawei]

## How to adopt it

Step 1 is our reading of where a first trial is easiest to justify.

1. Pick one shared component that other teams already ask for changes in.
2. Add a `README.md` and a `CONTRIBUTING.md` at the root of its repository, as the InnerSource Commons introduction suggests.[^isc-intro]
3. Name a trusted committer on the host team and write down what the role covers.[^trusted-committer]
4. Agree on the change with the host team's product owner before the guest team writes it.[^isc-intro]
5. Set a warranty period in which the guest team fixes what it sent.[^warranty]

## How it goes wrong

- **Few people contribute.** At Ericsson, an architect reported too few contributions to shared microservices. The study names funding and a steep learning curve among the barriers. The authors report that the number of contributions rose over the years after several steps Ericsson took.[^ericsson]
- **Teams refuse changes from outside.** The warranty pattern describes a receiving team that resists or rejects contributions, out of distrust of half-finished code and fear of maintaining it.[^warranty]
- **Work stays in silos.** Siloed practices and limited time for contributions were challenges in the Swedish public sector study, which rests on nine interviews and a 13-person workshop.[^usman-2026]
- **Our reading:** the organization opens repositories and names no one to help outsiders. Watch for pull requests that nobody answers.

## Problems it addresses

* `outside-contributions`: The team that needs a change writes it in the owning team's code, and the owning team reviews it and accepts it. (the proposer's own material)[^isc-intro]
* `cross-team-dependencies`: A team whose request is not prioritized in time can implement the feature itself in the other team's software. (the proposer's own material)[^isc-intro]
* `knowledge-silos`: A literature survey lists community-based learning and open availability of knowledge among reported benefits. (a study or report)[^capraro-riehle]

## Problems it is named as not solving

* `review-queues`: Patch queues are among the adoption challenges a literature survey collected. (a study or report)[^capraro-riehle]
* `priorities-unaligned`: **Our reading:** The owning team is never required to accept a contribution that does not fit its mission, so the two teams can still disagree.[^isc-intro]

## The rows the chooser weighs

* Fits `team-count=many`: The case InnerSource Commons describes is a producing team with more feature requests from consuming teams than it can take on. (the proposer's own material)[^isc-intro]
* Strains `team-count=one`: **Our reading:** There is no other team to receive a change from or send one to.

## Relations

* this used-with [Pull request review](pull-request-review.md): In the InnerSource Commons outline, the guest team's change reaches the host team as a pull request.
* this used-with [RFC process](rfc-process.md): The InnerSource Patterns book lists a pattern for making cross-team decisions with RFCs.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^isc-intro]: InnerSource Commons (n.d.). [Introduction (InnerSource Commons Learning Path)](https://innersourcecommons.org/learn/learning-path/introduction/). Primary source, accessed 2026-12-27.

[^patterns]: InnerSource Commons (n.d.). [InnerSource Patterns (book introduction)](https://patterns.innersourcecommons.org/). Primary source, accessed 2026-12-27.

[^contracted]: InnerSource Commons (n.d.). [Contracted Contributor (InnerSource Patterns)](https://patterns.innersourcecommons.org/p/contracted-contributor). Primary source, accessed 2026-12-27.

[^warranty]: InnerSource Commons (n.d.). [30 Day Warranty (InnerSource Patterns)](https://patterns.innersourcecommons.org/p/30-day-warranty). Primary source, accessed 2026-12-27.

[^trusted-committer]: InnerSource Commons (n.d.). [Trusted Committer (InnerSource Patterns)](https://patterns.innersourcecommons.org/p/trusted-committer). Primary source, accessed 2026-12-27.

[^capraro-riehle]: Maximilian Capraro, Dirk Riehle (2016). [Inner Source Definition, Benefits, and Challenges (author's manuscript of the ACM Computing Surveys article)](https://dirkriehle.com/wp-content/uploads/2016/12/capraro-riehle-survey.pdf). Field study or report, accessed 2026-12-27.

[^huawei]: Tapajit Dey, Willem Jiang, Brian Fitzgerald (2022). [Knights and Gold Stars: A Tale of InnerSource Incentivization](https://arxiv.org/abs/2207.08475). Field study or report, accessed 2026-12-27.

[^ericsson]: Deepika Badampudi, Muhammad Usman, Xingru Chen (2023). [Large scale reuse of microservices using DevOps and InnerSource practices -- A longitudinal case study](https://arxiv.org/abs/2309.15175). Field study or report, accessed 2026-12-27.

[^usman-2026]: Muhammad Usman, Johan Linåker, Deepika Badampudi, Hannes Salin (2026). [Adopting InnerSource in a Public Sector Organization: A Case Study](https://arxiv.org/abs/2610.05947). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
