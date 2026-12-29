---
type: Process
title: Large-Scale Scrum
description: Scrum for several teams on one product, with one Product Owner, one Product Backlog and one Sprint.
x-pb-id: large-scale-scrum
x-pb-kind: framework
x-pb-layer: scaling
x-pb-aliases: [LeSS]
x-pb-origin:
  by: [Craig Larman, Bas Vodde]
  year: 2005
  source: intro
x-pb-relations:
  - to: scrum
    type: derived-from
    note: Its authors describe it as Scrum for a number of teams that build a single product together.
  - to: scaled-agile-framework
    type: alternative-to
    note: It keeps one Product Owner and one backlog and adds no program level above the teams.
  - to: scrum-of-scrums
    type: alternative-to
    note: Its rules prefer decentralized and informal coordination over centralized coordination.
x-pb-solves:
  - problem: cross-team-dependencies
    how: Feature teams share one Sprint and one code base and coordinate directly with each other.
    evidence: origin
    source: intro
  - problem: priorities-unaligned
    how: One Product Owner orders one Product Backlog for the whole product.
    evidence: origin
    source: rules
  - problem: late-integration
    how: All teams integrate continuously and each Sprint ends in an integrated whole product.
    evidence: origin
    source: intro
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: It asks teams to clarify work with users and names no research method.
    evidence: reading
x-pb-fit:
  - when: { team-count: several }
    effect: fits
    why: The smaller form is defined for two to about eight teams on one product.
    evidence: origin
    source: rules
  - when: { team-count: many }
    effect: fits
    why: LeSS Huge adds Requirement Areas of four to eight teams each.
    evidence: origin
    source: rules
  - when: { team-count: one }
    effect: strains
    why: One team needs only Scrum.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page do not discuss AI.
  source: intro
x-pb-sources:
  - key: intro
    title: "LeSS framework introduction (a chapter of Large-Scale Scrum: More with LeSS)"
    author: [Craig Larman, Bas Vodde]
    year: n.d.
    url: https://less.works/less/framework/introduction
    kind: primary
    accessed: 2026-12-27
  - key: rules
    title: LeSS Rules (April 2018), in the LeSS complete picture
    author: The LeSS Company
    year: 2018
    url: https://less.works/resources/LeSS-complete-picture.pdf
    kind: primary
    accessed: 2026-12-27
  - key: less-guide
    title: Scrum Guide (LeSS Version)
    author: [Craig Larman, Bas Vodde]
    year: 2024
    url: https://less.works/less/scrum-guide
    kind: primary
    accessed: 2026-12-27
  - key: verwijs-2023
    title: Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches
    author: [Christiaan Verwijs, Daniel Russo]
    year: 2023
    url: https://arxiv.org/abs/2310.06599
    kind: field
    accessed: 2026-12-27
  - key: conboy-2019
    title: "Implementing Large-Scale Agile Frameworks: Challenges and Recommendations"
    author: [Kieran Conboy, Noel Carroll]
    year: 2019
    url: https://arxiv.org/abs/1901.08130
    kind: field
    accessed: 2026-12-27
x-pb-kit: large-scale-scrum
x-pb-reviewed: 2026-12-27
---
Large-Scale Scrum (LeSS) is Scrum for several teams that build one product together. Its authors call it Scrum applied to many teams, as simply as possible, and not a layer of something different on top.[^intro]

## At a glance

![Three feature teams share one Sprint on a time axis: they plan together, integrate into one trunk throughout, hold one Sprint Review and then an Overall Retrospective](large-scale-scrum.svg)

Time runs from left to right across one Sprint. All teams start and end it together,[^rules] and their changes meet on one shared line many times a day.[^intro] **Our reading:** the single arc from the common planning to the common Review shows that the whole product is judged once per Sprint, while integration shows breakage much sooner.

## Words used here

| Word | What it means here |
|---|---|
| Sprint | One Sprint for the whole product, which all teams start and end together.[^rules] |
| Feature team | A cross-functional, cross-component team that does everything needed to create done items.[^intro] The rules call it customer-focused.[^rules] |
| Component team | **Our reading:** a team that owns one part of the code or system, so a customer feature passes through several such teams. |
| Requirement Area | In LeSS Huge, a group of customer requirements that belong together, with its own teams and Area Product Owner.[^rules] |
| Overall Retrospective | A meeting after the team Retrospectives about issues across teams and the whole system.[^rules] |

## Where it comes from

Craig Larman and Bas Vodde began working with clients to scale Scrum in 2005. They published books on it in 2008 and 2010, and More with LeSS followed as a third.[^intro] A guide in Scrum's own format states the Scrum that LeSS assumes, updated in July 2024.[^less-guide]

There are two forms. LeSS is for two to about eight teams. LeSS Huge is for eight or more, grouped into Requirement Areas with an Area Product Owner each.[^rules]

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

## How it goes wrong

- **Our reading:** a team-level Product Owner and backlog creep back. In a story in the authors' chapter, a newcomer asks why teams have no Product Owner and backlog of their own, and a Scrum Master explains that this would lose the overview.[^intro]
- **Too many teams for one person.** The authors name the signs: the Product Owner cannot keep an overview, cannot balance outside and inside work, or finds the Product Backlog too large for one person.[^intro]
- **Terms read differently.** A study of 13 implementations of several frameworks, LeSS among them, found that abstract terms were understood inconsistently.[^conboy-2019]
- **Our reading:** component teams are renamed feature teams and keep passing work to each other.

## How to adopt it

**Our reading:** this is a starting order built on the structure described above, with the product and its teams first, then the shared Sprint and integration.

1. Define the product broadly enough that one Product Owner can own it.
2. Make real, long-lived, cross-functional teams, and give them one backlog.
3. Put the complete structure in place for the product group at the start.
4. Agree on one Definition of Done and one Sprint for all teams.
5. Hold the common planning, common Review and Overall Retrospective.
6. Build continuous integration early and improve the Definition of Done from there.

## How it relates

It keeps the events of [Scrum](scrum.md) and changes them for several teams. A [Scrum of Scrums](scrum-of-scrums.md) is one possible way to coordinate, and the authors' own story has a group that found it not very effective and agreed to try an open space.[^intro] The [Scaled Agile Framework](scaled-agile-framework.md) adds a program level instead.

## What changes with AI

The sources read for this page do not discuss artificial intelligence.[^intro]

- **Our reading:** agents that commit often raise the load on shared integration. The one trunk and its tests then decide how far the teams can go in parallel.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^intro]: Craig Larman, Bas Vodde (n.d.). [LeSS framework introduction (a chapter of Large-Scale Scrum: More with LeSS)](https://less.works/less/framework/introduction). Primary source, accessed 2026-12-27.

[^rules]: The LeSS Company (2018). [LeSS Rules (April 2018), in the LeSS complete picture](https://less.works/resources/LeSS-complete-picture.pdf). Primary source, accessed 2026-12-27.

[^less-guide]: Craig Larman, Bas Vodde (2024). [Scrum Guide (LeSS Version)](https://less.works/less/scrum-guide). Primary source, accessed 2026-12-27.

[^verwijs-2023]: Christiaan Verwijs, Daniel Russo (2023). [Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches](https://arxiv.org/abs/2310.06599). Field study or report, accessed 2026-12-27.

[^conboy-2019]: Kieran Conboy, Noel Carroll (2019). [Implementing Large-Scale Agile Frameworks: Challenges and Recommendations](https://arxiv.org/abs/1901.08130). Field study or report, accessed 2026-12-27.
