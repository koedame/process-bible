# Team Topologies

`team-topologies` · framework · Many teams together

An approach to designing teams of teams for fast flow of value, with four team types and three ways for teams to interact.

* This page as Markdown: https://process-bible.koeda.me/processes/team-topologies.md
* Origin: Matthew Skelton, Manuel Pais, 2019
* Starter kit: [Start with Team Topologies](../kits/team-topologies.md)
* With AI (re-evaluated): Its proposers now present it as a structure that prepares an organization for work with AI agents.[^ai]

## Words used here

| Word | What it means here |
|---|---|
| Flow | **Our reading:** the movement of work from an idea to something its users have, without waiting for other teams along the way. |
| Cognitive load | **Our reading:** how much a team has to understand and keep in mind to do its work. The approach limits what each team holds. |
| Platform | An internal product that other teams use, provided by a grouping of other team types.[^key] **Our reading:** it is more than a set of servers or tools. |
| Thinnest Viable Platform | The book's idea of keeping a platform deliberately small.[^trademe] |

## What it solves

- **A team that must know too much.** Fowler writes that the main benefit of a platform is to lower the cognitive load on stream-aligned teams.[^fowler-2023] Trade Me, an online marketplace, moved part of its code from large applications into smaller services, and found that running them raised developers' load. It built a platform kept deliberately small, following the book's idea of a Thinnest Viable Platform.[^trademe]
- **Waiting between teams.** The proposers say stream-aligned teams own a slice of the business from end to end, build and run it, and hand off to no one.[^key]
- **Unclear ways of working together.** The proposers say teams should interact in only three ways.[^key]

## What it does not solve

- **Drawing the organization chart.** The proposers say that if your aim is a new org chart, you should consider other methods.[^key]
- **Who owns what.** A Norwegian IT consultancy, Capra Consulting, found that more teams meant more points of contact and questions about whose job something was. It had not given priority early enough to each team's published description of how to work with it, and later eased the overlap through workshops.[^capra]
- **Our reading:** it does not choose what the teams build. The proposers' page on key concepts is about team shapes, load and interaction, not about setting product priorities.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| An organization that is scaling and wants to keep its speed | fits | The proposers aim it at keeping the speed of value creation while scaling.[^key] |
| A small organization that needs a platform | fits | Fowler says smaller organizations can work with a single platform team providing a thin layer.[^fowler-2023] |
| One team | strains | **Our reading:** there are no interactions between teams to design. |
| You want only the team type names | strains | The proposers say that using only one part is unlikely to achieve much.[^key] |
| A one-off contract with a fixed scope | strains | **Our reading:** it assumes teams that stay with a flow of work. |

## Strengths and weaknesses

- **Our reading:** the shared vocabulary is small. Four types and three modes are easy to state, and Fowler argues that such constraints are what make the model useful, even though real organizations cannot be broken down so simply.[^fowler-2023]
- A study of 37 interviews about how software teams are organized, not a study of Team Topologies, found a structure it calls platform teams. All four organizations that had fully taken up that structure were high performers. It also reports limits, such as a platform that may not handle a product's particular requirements.[^leite-2021]
- **Weakness:** adoption takes time. Capra reports that getting teams familiar with the new contexts, roles and responsibilities took a lot of time and added pressure and cognitive load.[^capra]
- **Our reading:** the evidence about the approach itself is thin. The cases cited here are published on the proposers' own site, and they describe single organizations.

## How to adopt it

**Our reading:** start from one flow of work that keeps waiting, not from a new org chart.

1. Follow how work flows today and find where teams, processes or architecture slow it.[^key]
2. Assess which things load the affected teams most. Creditas used conversations and a short survey.[^creditas]
3. Name the type of each team involved and the mode of each interaction.[^key]
4. For a gap in skills, set up an enabling team with a narrow aim and a measure. Creditas set up two: one to ease the process load of the change, and one to teach mobile development.[^creditas]
5. Build only the platform that teams need. Trade Me let teams opt out, but they then had to work through the production checklist by hand.[^trademe]
6. **Our reading:** set a date to review the boundaries, since the proposers expect them to change.[^key]

## How it goes wrong

- **A team holds more than it should.** At Uswitch, a price comparison company, the chief technology officer accepted that teams might at first have to hold more than they finally would, to get moving and refine over time. One platform team first took on wider domain responsibility, which helped it learn but proved to be the wrong boundary.[^uswitch]
- **Responsibilities fall between teams.** In September 2020 Capra dissolved its management team without a clear plan, on purpose, to force new teams to form. Teams at first worked without a designated leader, response times suffered and meetings lacked productivity. Most teams chose to appoint a leader monthly or quarterly.[^capra]
- **Load rises during the change.** Creditas, a Brazilian lender, expected cognitive load to increase. It tracked where the load hit hardest, and after two months of the new practice found it acceptable again.[^creditas]

## Problems it addresses

* `team-overload`: It deliberately limits the cognitive load of a team and puts self-service internal platforms behind the teams that deliver. (the proposer's own material)[^ai]
* `cross-team-dependencies`: Stream-aligned teams own a flow of work without hand-offs, and teams should interact in only three named modes. (the proposer's own material)[^key]
* `dev-ops-wall`: Stream-aligned teams build what they ship and also run it. (the proposer's own material)[^key]

## Problems it is named as not solving

* `priorities-unaligned`: **Our reading:** It shapes teams and how they interact; the proposers' page on key concepts does not say how to choose what the teams should work on.
* `authority-unclear`: At Capra Consulting, which did not give team APIs early priority, responsibilities were overlapping or unclear until workshops later eased this. (a study or report)[^capra]

## The rows the chooser weighs

* Fits `team-count=several`: The proposers aim it at keeping delivery fast while an organization scales. (the proposer's own material)[^key]
* Fits `release-cadence=continuous`: Its stated aim is a fast flow of value, with teams that both build and run their software. (the proposer's own material)[^key]
* Strains `team-count=one`: **Our reading:** With one team there are no team interactions to design, although its view of cognitive load can still apply.
* Strains `work-type=fixed-scope-contract`: **Our reading:** The approach assumes teams that keep looking after a flow of work, which a one-off contract may not allow.

## Relations

* this used-with [Platform engineering](platform-engineering.md): Team Topologies names the platform as one of its four types of team.
* [Spotify Model](spotify-model.md) alternative-to this: Both give a vocabulary for arranging teams; one former Spotify product manager lists the Team Topologies book among his recommendations.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^key]: Team Topologies (n.d.). [Key concepts and practices for applying a Team Topologies approach to team-of-teams org design](https://teamtopologies.com/key-concepts). Primary source, accessed 2026-12-27.

[^ai]: Team Topologies (n.d.). [AI Success](https://teamtopologies.com/ai-success). Primary source, accessed 2026-12-27.

[^fowler-2023]: Martin Fowler (2023). [Team Topologies](https://martinfowler.com/bliki/TeamTopologies.html). Commentary, accessed 2026-12-27.

[^leite-2021]: Leonardo Leite, Gustavo Pinto, Fabio Kon, Paulo Meirelles (2021). [The Organization of Software Teams in the Quest for Continuous Delivery: A Grounded Theory Approach](https://arxiv.org/abs/2008.08652). Field study or report, accessed 2026-12-27.

[^capra]: Team Topologies (n.d.). [Reorganizing for Success: Capra Consulting's Journey Applying Team Topologies Beyond IT Roles](https://teamtopologies.com/industry-examples/capra-consulting-applying-team-topologies). Field study or report, accessed 2026-12-27.

[^creditas]: Team Topologies (n.d.). [Creditas: Managing Team Cognitive Load with Team Topologies for Fast Flow of Value](https://teamtopologies.com/industry-examples/creditas-managing-team-cognitive-load-with-team-topologies-for-fast-flow-of-value). Field study or report, accessed 2026-12-27.

[^uswitch]: Team Topologies (n.d.). [Organizational evolution for accelerating delivery of comparison services at Uswitch](https://teamtopologies.com/industry-examples/organizational-evolution-accelerating-delivery-of-comparison-services-uswitch). Field study or report, accessed 2026-12-27.

[^trademe]: Team Topologies (n.d.). [Trade Me's Journey Towards a Thinnest Viable Platform (TVP)](https://teamtopologies.com/industry-examples/trade-me-journey-towards-a-thinnest-viable-platform). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
