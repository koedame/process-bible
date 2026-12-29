---
type: Process
title: Team Topologies
description: An approach to designing teams of teams for fast flow of value, with four team types and three ways for teams to interact.
x-pb-id: team-topologies
x-pb-kind: framework
x-pb-layer: scaling
x-pb-origin:
  by: [Matthew Skelton, Manuel Pais]
  year: 2019
  source: book
x-pb-relations:
  - to: platform-engineering
    type: used-with
    note: Team Topologies names the platform as one of its four types of team.
x-pb-solves:
  - problem: team-overload
    how: It deliberately limits the cognitive load of a team and puts self-service internal platforms behind the teams that deliver.
    evidence: origin
    source: ai
  - problem: cross-team-dependencies
    how: Stream-aligned teams own a flow of work without hand-offs, and teams should interact in only three named modes.
    evidence: origin
    source: key
  - problem: dev-ops-wall
    how: Stream-aligned teams build what they ship and also run it.
    evidence: origin
    source: key
x-pb-does-not-solve:
  - problem: priorities-unaligned
    how: It shapes teams and how they interact; the proposers' page on key concepts does not say how to choose what the teams should work on.
    evidence: reading
  - problem: authority-unclear
    how: At Capra Consulting, which did not give team APIs early priority, responsibilities were overlapping or unclear until workshops later eased this.
    evidence: field
    source: capra
x-pb-fit:
  - when: { team-count: several }
    effect: fits
    why: The proposers aim it at keeping delivery fast while an organization scales.
    evidence: origin
    source: key
  - when: { release-cadence: continuous }
    effect: fits
    why: Its stated aim is a fast flow of value, with teams that both build and run their software.
    evidence: origin
    source: key
  - when: { team-count: one }
    effect: strains
    why: With one team there are no team interactions to design, although its view of cognitive load can still apply.
    evidence: reading
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: The approach assumes teams that keep looking after a flow of work, which a one-off contract may not allow.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: Its proposers now present it as a structure that prepares an organization for work with AI agents.
  source: ai
x-pb-sources:
  - key: key
    title: Key concepts and practices for applying a Team Topologies approach to team-of-teams org design
    author: Team Topologies
    year: n.d.
    url: https://teamtopologies.com/key-concepts
    kind: primary
    accessed: 2026-12-27
  - key: book
    title: Team Topologies book by Matthew Skelton and Manuel Pais
    author: Team Topologies
    year: n.d.
    url: https://teamtopologies.com/book
    kind: primary
    accessed: 2026-12-27
  - key: ai
    title: AI Success
    author: Team Topologies
    year: n.d.
    url: https://teamtopologies.com/ai-success
    kind: primary
    accessed: 2026-12-27
  - key: fowler-2023
    title: Team Topologies
    author: Martin Fowler
    year: 2023
    url: https://martinfowler.com/bliki/TeamTopologies.html
    kind: commentary
    accessed: 2026-12-27
  - key: leite-2021
    title: "The Organization of Software Teams in the Quest for Continuous Delivery: A Grounded Theory Approach"
    author: [Leonardo Leite, Gustavo Pinto, Fabio Kon, Paulo Meirelles]
    year: 2021
    url: https://arxiv.org/abs/2008.08652
    kind: field
    accessed: 2026-12-27
  - key: capra
    title: "Reorganizing for Success: Capra Consulting's Journey Applying Team Topologies Beyond IT Roles"
    author: Team Topologies
    year: n.d.
    url: https://teamtopologies.com/industry-examples/capra-consulting-applying-team-topologies
    kind: field
    accessed: 2026-12-27
  - key: creditas
    title: "Creditas: Managing Team Cognitive Load with Team Topologies for Fast Flow of Value"
    author: Team Topologies
    year: n.d.
    url: https://teamtopologies.com/industry-examples/creditas-managing-team-cognitive-load-with-team-topologies-for-fast-flow-of-value
    kind: field
    accessed: 2026-12-27
  - key: uswitch
    title: Organizational evolution for accelerating delivery of comparison services at Uswitch
    author: Team Topologies
    year: n.d.
    url: https://teamtopologies.com/industry-examples/organizational-evolution-accelerating-delivery-of-comparison-services-uswitch
    kind: field
    accessed: 2026-12-27
  - key: trademe
    title: Trade Me's Journey Towards a Thinnest Viable Platform (TVP)
    author: Team Topologies
    year: n.d.
    url: https://teamtopologies.com/industry-examples/trade-me-journey-towards-a-thinnest-viable-platform
    kind: field
    accessed: 2026-12-27
  - key: loveholidays
    title: Scaling Value Delivery and AI-Native Engineering through Team Topologies at loveholidays
    author: Team Topologies
    year: 2026
    url: https://teamtopologies.com/industry-examples/scaling-value-delivery-and-ai-native-engineering-through-team-topologies-at-loveholidays
    kind: field
    accessed: 2026-12-27
x-pb-kit: team-topologies
x-pb-reviewed: 2026-12-27
---
Team Topologies is an approach to designing organizations made of many teams, for a fast flow of value.[^key] It names four types of team and three ways for them to interact.[^key] Matthew Skelton and Manuel Pais wrote the book of the same name.[^book]

## At a glance

![A platform serves two stream-aligned teams as a service, after a period of collaboration with one of them, while an enabling team helps the other for a while](team-topologies.svg)

The figure shows interactions changing over time. A stream-aligned team owns a flow of work, usually one part of the business. A platform offers services that make those teams faster, and an enabling team helps one of them past an obstacle. Collaboration lasts a defined period. A fourth type, the complicated subsystem team, holds work that needs heavy specialist knowledge and is left out of the figure.[^key] The proposers call their diagram of team relationships a snapshot in time, and say the relationships will change.[^key]

## Words used here

| Word | What it means here |
|---|---|
| Flow | **Our reading:** the movement of work from an idea to something its users have, without waiting for other teams along the way. |
| Cognitive load | **Our reading:** how much a team has to understand and keep in mind to do its work. The approach limits what each team holds. |
| Platform | An internal product that other teams use, provided by a grouping of other team types.[^key] **Our reading:** it is more than a set of servers or tools. |
| Thinnest Viable Platform | The book's idea of keeping a platform deliberately small.[^trademe] |

## Where it comes from

The book by Skelton and Pais was published by IT Revolution Press in September 2019, and a second edition followed on 23 September 2025. The proposers' book page lists cognitive load as a design principle among the key themes of the new edition. It says the approach increasingly applies to transforming whole organizations, and that the authors now call a platform team a platform grouping.[^book] Martin Fowler describes it as "a model for describing the organization of software development teams", designed with Conway's Law in mind. He notes that splitting business-facing teams from technology support teams is as old as enterprise software. For him the bright insight is the attention to cognitive load.[^fowler-2023] This page uses the proposers' web pages, not the text of the book.

The four types are:[^key]

- **Stream-aligned:** aligned to a flow of work.
- **Enabling:** helps a stream-aligned team overcome obstacles and notices missing capabilities.
- **Complicated subsystem:** looks after a part that needs significant specialist expertise.
- **Platform:** a grouping of other team types that provides an internal product.

The three modes of interaction are collaboration, X-as-a-Service (one team provides and another consumes) and facilitation (one team helps and mentors another).[^key]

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

## How it goes wrong

- **A team holds more than it should.** At Uswitch, a price comparison company, the chief technology officer accepted that teams might at first have to hold more than they finally would, to get moving and refine over time. One platform team first took on wider domain responsibility, which helped it learn but proved to be the wrong boundary.[^uswitch]
- **Responsibilities fall between teams.** In September 2020 Capra dissolved its management team without a clear plan, on purpose, to force new teams to form. Teams at first worked without a designated leader, response times suffered and meetings lacked productivity. Most teams chose to appoint a leader monthly or quarterly.[^capra]
- **Load rises during the change.** Creditas, a Brazilian lender, expected cognitive load to increase. It tracked where the load hit hardest, and after two months of the new practice found it acceptable again.[^creditas]

## How to adopt it

**Our reading:** start from one flow of work that keeps waiting, not from a new org chart.

1. Follow how work flows today and find where teams, processes or architecture slow it.[^key]
2. Assess which things load the affected teams most. Creditas used conversations and a short survey.[^creditas]
3. Name the type of each team involved and the mode of each interaction.[^key]
4. For a gap in skills, set up an enabling team with a narrow aim and a measure. Creditas set up two: one to ease the process load of the change, and one to teach mobile development.[^creditas]
5. Build only the platform that teams need. Trade Me let teams opt out, but they then had to work through the production checklist by hand.[^trademe]
6. **Our reading:** set a date to review the boundaries, since the proposers expect them to change.[^key]

## How it relates

A platform team is one of the four types, so [platform engineering](platform-engineering.md) is a natural companion.[^key] Fowler points out that such a team may need to collaborate closely while it builds a service, and should move to X-as-a-Service once the platform is mature.[^fowler-2023]

## What changes with AI

The proposers say an organization structured this way is automatically prepared for agentic AI workflows, because a narrow scope helps an AI as well as a person. They also say the stewardship of a flow of value stays with a human team.[^ai] These are claims about their own approach.

- loveholidays, a travel agent, reports that its team structure, with automated code health checks, let it take up agentic coding quickly. It reports over 80% AI-assisted commits within twelve months of adding those checks. It also reports that monthly deployments doubled, to over 10,000, and credits this to its team design, an enabling team and its performance measures. Before the checks, early AI use made code health in hotspot areas dip.[^loveholidays]
- **Our reading:** that account is on the proposers' site and does not separate the effect of the team design from other changes.
- **Our reading:** if agents write more of the code, the load of owning and running it still falls on a team. Keeping that load small matters no less.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^key]: Team Topologies (n.d.). [Key concepts and practices for applying a Team Topologies approach to team-of-teams org design](https://teamtopologies.com/key-concepts). Primary source, accessed 2026-12-27.

[^book]: Team Topologies (n.d.). [Team Topologies book by Matthew Skelton and Manuel Pais](https://teamtopologies.com/book). Primary source, accessed 2026-12-27.

[^ai]: Team Topologies (n.d.). [AI Success](https://teamtopologies.com/ai-success). Primary source, accessed 2026-12-27.

[^fowler-2023]: Martin Fowler (2023). [Team Topologies](https://martinfowler.com/bliki/TeamTopologies.html). Commentary, accessed 2026-12-27.

[^leite-2021]: Leonardo Leite, Gustavo Pinto, Fabio Kon, Paulo Meirelles (2021). [The Organization of Software Teams in the Quest for Continuous Delivery: A Grounded Theory Approach](https://arxiv.org/abs/2008.08652). Field study or report, accessed 2026-12-27.

[^capra]: Team Topologies (n.d.). [Reorganizing for Success: Capra Consulting's Journey Applying Team Topologies Beyond IT Roles](https://teamtopologies.com/industry-examples/capra-consulting-applying-team-topologies). Field study or report, accessed 2026-12-27.

[^creditas]: Team Topologies (n.d.). [Creditas: Managing Team Cognitive Load with Team Topologies for Fast Flow of Value](https://teamtopologies.com/industry-examples/creditas-managing-team-cognitive-load-with-team-topologies-for-fast-flow-of-value). Field study or report, accessed 2026-12-27.

[^uswitch]: Team Topologies (n.d.). [Organizational evolution for accelerating delivery of comparison services at Uswitch](https://teamtopologies.com/industry-examples/organizational-evolution-accelerating-delivery-of-comparison-services-uswitch). Field study or report, accessed 2026-12-27.

[^trademe]: Team Topologies (n.d.). [Trade Me's Journey Towards a Thinnest Viable Platform (TVP)](https://teamtopologies.com/industry-examples/trade-me-journey-towards-a-thinnest-viable-platform). Field study or report, accessed 2026-12-27.

[^loveholidays]: Team Topologies (2026). [Scaling Value Delivery and AI-Native Engineering through Team Topologies at loveholidays](https://teamtopologies.com/industry-examples/scaling-value-delivery-and-ai-native-engineering-through-team-topologies-at-loveholidays). Field study or report, accessed 2026-12-27.
