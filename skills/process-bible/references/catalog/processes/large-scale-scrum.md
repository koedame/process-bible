# Large-Scale Scrum

`large-scale-scrum` · framework · Many teams together · also called LeSS

Scrum for several teams on one product, with one Product Owner, one Product Backlog and one Sprint.

* This page as Markdown: https://process-bible.koeda.me/processes/large-scale-scrum.md
* Origin: Craig Larman, Bas Vodde, 2005
* Starter kit: [Start Large-Scale Scrum](../kits/large-scale-scrum.md)
* With AI (no-change-reported): The sources read for this page do not discuss AI.[^intro]

## Words used here

| Word | What it means here |
|---|---|
| Sprint | One Sprint for the whole product, which all teams start and end together.[^rules] |
| Feature team | A cross-functional, cross-component team that does everything needed to create done items.[^intro] The rules call it customer-focused.[^rules] |
| Component team | **Our reading:** a team that owns one part of the code or system, so a customer feature passes through several such teams. |
| Requirement Area | In LeSS Huge, a group of customer requirements that belong together, with its own teams and Area Product Owner.[^rules] |
| Overall Retrospective | A meeting after the team Retrospectives about issues across teams and the whole system.[^rules] |

## What it solves

- **Separate backlogs that hide priorities.** One Product Owner and one backlog cover the whole product, so the group can move to the most valuable work.[^intro]
- **Teams that each own a part.** Most teams are customer-focused feature teams, and they plan the Sprint from the same backlog.[^rules]
- **Integration at the end.** Each Sprint ends in an integrated whole product.[^rules] Teams integrate continuously, and in the authors' story one developer pushes a small change to the shared line about every ten minutes.[^intro]
- **Coordination through a central office.** The teams decide how to coordinate, preferring direct talk, component mentors, travelers, scouts and open spaces.[^rules]

## What it does not solve

- **Our reading:** it does not decide what is worth building. It gives the order of work to one Product Owner.
- **Our reading:** strong engineering is still needed. Continuous integration across teams depends on automated tests that the organization has to build.
- **Our reading:** changing the wider organization is left to gradual work. The rules ask for LeSS to be adopted evolutionarily beyond the first product group.[^rules]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Two to about eight teams on one product | fits | This is what the smaller form is defined for.[^rules] |
| Eight or more teams on one product | fits | LeSS Huge adds Requirement Areas.[^rules] |
| Component teams that cannot change | strains | **Our reading:** the rules want most teams to take whole customer features. |
| Several unrelated products | strains | **Our reading:** one backlog and one Sprint need one product. |

## Strengths and weaknesses

- Its principles aim for fewer roles and artifacts and more responsible teams.[^intro]
- **Weakness:** the authors say a single Product Owner eventually cannot keep an overview, and they have not seen the smaller form work beyond eight teams.[^intro]
- **Our reading:** the change asks managers and teams to give up roles they hold now, which is slow work.

A survey of 4,013 teams compared LeSS with SAFe, Scrum of Scrums, home-grown methods and no scaling. It found some differences in team effectiveness and stakeholder satisfaction, but too small to matter in practice.[^verwijs-2023]

## How to adopt it

**Our reading:** this is a starting order built on the structure described above, with the product and its teams first, then the shared Sprint and integration.

1. Define the product broadly enough that one Product Owner can own it.
2. Make real, long-lived, cross-functional teams, and give them one backlog.
3. Put the complete structure in place for the product group at the start.
4. Agree on one Definition of Done and one Sprint for all teams.
5. Hold the common planning, common Review and Overall Retrospective.
6. Build continuous integration early and improve the Definition of Done from there.

## How it goes wrong

- **Our reading:** a team-level Product Owner and backlog creep back. In a story in the authors' chapter, a newcomer asks why teams have no Product Owner and backlog of their own, and a Scrum Master explains that this would lose the overview.[^intro]
- **Too many teams for one person.** The authors name the signs: the Product Owner cannot keep an overview, cannot balance outside and inside work, or finds the Product Backlog too large for one person.[^intro]
- **Terms read differently.** A study of 13 implementations of several frameworks, LeSS among them, found that abstract terms were understood inconsistently.[^conboy-2019]
- **Our reading:** component teams are renamed feature teams and keep passing work to each other.

## Problems it addresses

* `cross-team-dependencies`: Feature teams share one Sprint and one code base and coordinate directly with each other. (the proposer's own material)[^intro]
* `priorities-unaligned`: One Product Owner orders one Product Backlog for the whole product. (the proposer's own material)[^rules]
* `late-integration`: All teams integrate continuously and each Sprint ends in an integrated whole product. (the proposer's own material)[^intro]

## Problems it is named as not solving

* `user-needs-unknown`: **Our reading:** It asks teams to clarify work with users and names no research method.

## The rows the chooser weighs

* Fits `team-count=several`: The smaller form is defined for two to about eight teams on one product. (the proposer's own material)[^rules]
* Fits `team-count=many`: LeSS Huge adds Requirement Areas of four to eight teams each. (the proposer's own material)[^rules]
* Strains `team-count=one`: **Our reading:** One team needs only Scrum.

## Relations

* this derived-from [Scrum](scrum.md): Its authors describe it as Scrum for a number of teams that build a single product together.
* this alternative-to [Scaled Agile Framework](scaled-agile-framework.md): It keeps one Product Owner and one backlog and adds no program level above the teams.
* this alternative-to [Scrum of Scrums](scrum-of-scrums.md): Its rules prefer decentralized and informal coordination over centralized coordination.
* [Nexus](nexus.md) alternative-to this: Both keep one Product Backlog for several teams; Nexus adds a team that owns integration.

## Comparisons, combinations and tools

* Comparison: [SAFe, LeSS, Nexus and Scrum@Scale](../compare/scaling-scrum.md)

## Sources

[^intro]: Craig Larman, Bas Vodde (n.d.). [LeSS framework introduction (a chapter of Large-Scale Scrum: More with LeSS)](https://less.works/less/framework/introduction). Primary source, accessed 2026-12-27.

[^rules]: The LeSS Company (2018). [LeSS Rules (April 2018), in the LeSS complete picture](https://less.works/resources/LeSS-complete-picture.pdf). Primary source, accessed 2026-12-27.

[^verwijs-2023]: Christiaan Verwijs, Daniel Russo (2023). [Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches](https://arxiv.org/abs/2310.06599). Field study or report, accessed 2026-12-27.

[^conboy-2019]: Kieran Conboy, Noel Carroll (2019). [Implementing Large-Scale Agile Frameworks: Challenges and Recommendations](https://arxiv.org/abs/1901.08130). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
