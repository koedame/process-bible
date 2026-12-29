---
type: Process
title: Wardley Mapping
description: Draw the components a user need depends on, by how visible they are and how far they have evolved.
x-pb-id: wardley-mapping
x-pb-kind: framework
x-pb-layer: steering-improving
x-pb-aliases: [Wardley map]
x-pb-origin:
  by: [Simon Wardley]
  year: 2005
  source: must-die
x-pb-relations:
  - to: ooda-loop
    type: derived-from
    note: Wardley says the cycle he uses with maps is John Boyd's OODA loop.
  - to: cynefin-framework
    type: used-with
    note: Wardley calls the two different but complementary and warns against merging their terms.
x-pb-solves:
  - problem: strategy-blind
    how: A map shows the position of components and how they are moving, so choices about where to act can be argued from it.
    evidence: origin
    source: must-die
  - problem: one-size-process
    how: Methods are chosen component by component, according to how evolved each one is.
    evidence: origin
    source: must-die
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: The map starts from the user need, and Wardley says users and experts are usually wrong about needs where a component is changing stage or is still uncharted.
    evidence: origin
    source: doctrine
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: Maps from several groups can be compared to find the same thing being built more than once.
    evidence: origin
    source: intro
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Day-to-day fixes rarely turn on a choice about how components are evolving.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The 2015 and 2016 posts read for this page do not say how mapping changes with AI.
  source: intro
x-pb-sources:
  - key: must-die
    title: Why Agile, Lean and Six Sigma must die (Bits or pieces?)
    author: Simon Wardley
    year: 2015
    url: https://blog.gardeviance.org/2015/06/why-agile-lean-and-six-sigma-must-die.html
    kind: primary
    accessed: 2026-12-27
  - key: intro
    title: An introduction to Wardley (value chain) mapping
    author: Simon Wardley
    year: 2015
    url: https://blog.gardeviance.org/2015/02/an-introduction-to-wardley-value-chain.html
    kind: primary
    accessed: 2026-12-27
  - key: exploring
    title: Exploring the map (Bits or pieces?)
    author: Simon Wardley
    year: 2016
    url: https://blog.gardeviance.org/2016/08/exploring-map.html
    kind: primary
    accessed: 2026-12-27
  - key: doctrine
    title: Doctrine (Bits or pieces?)
    author: Simon Wardley
    year: 2016
    url: https://blog.gardeviance.org/2016/08/doctrine.html
    kind: primary
    accessed: 2026-12-27
  - key: findlay
    title: "Guest post: mapping the way to a strategy (Government technology blog)"
    author: James Findlay
    year: 2014
    url: https://governmenttechnology.blog.gov.uk/2014/04/16/guest-post-mapping-the-way-to-a-strategy/
    kind: field
    accessed: 2026-12-27
  - key: with-cynefin
    title: "Bits or pieces? (post of 10 January 2024 on combining maps with Cynefin)"
    author: Simon Wardley
    year: 2024
    url: https://blog.gardeviance.org/2024/01/i-am-occasionally-asked-how-to-combine.html
    kind: primary
    accessed: 2026-12-27
x-pb-kit: wardley-mapping
x-pb-reviewed: 2026-12-27
---
A Wardley map draws what a user needs and the things that need depends on. Position up and down shows how visible a component is to the user. Position left to right shows how far it has evolved.[^intro]

## At a glance

![A map with visibility to the user on the vertical axis and evolution on the horizontal axis, marked genesis, custom built, product and commodity. A user need at the top is linked down to the components it depends on, and an arrow shows one of them moving toward commodity](wardley-mapping.svg)

The map is schematic and its components are invented. Wardley draws the user need at the top and, below it, a chain of components that are less and less visible. Components move from genesis toward commodity as supply and demand compete.[^intro][^exploring] He says evolution cannot be measured over time, though it can be measured over certainty.[^intro]

## Words used here

| Word | What it means here |
|---|---|
| Component | Something a need depends on, placed as one item on the map. For a cup of tea, the author names the kettle, water, cup, electricity and tea.[^intro] |
| Value chain | The chain of needs from the user's need down to the components that meet it.[^intro] **Our reading:** it is not a sequence of work steps, as a value stream is. |
| Evolution | How a component changes under supply and demand competition, from uncertain and rare toward common and stable.[^intro] **Our reading:** it does not mean new versions of a product. |
| Genesis | The left end of the axis, where things are uncertain, rare and constantly changing.[^intro][^exploring] |
| Commodity | Toward the right end, where things are common, well understood and stable.[^intro] |

## Where it comes from

Simon Wardley wrote in June 2015 that he had been mapping for over a decade and had invented the technique.[^must-die] This page takes 2005 as the year, which is our reading of that statement. A 2014 government guest post says it was created almost eight years earlier by Wardley and James A. Duncan, when they ran a software company in London.[^findlay] The two accounts differ by a year or two.

In 2016 posts Wardley describes climatic patterns, which are changes a player cannot stop but can anticipate, and doctrine, meaning principles that apply to all industries.[^exploring][^doctrine]

## What it solves

- **Strategy without a picture of the ground.** Wardley says maps give position and movement, which he calls essential for strategic play.[^must-die]
- **One method for a whole project.** Significant projects have components at every stage, he says, so they need a mix of methods.[^must-die]
- **The same thing built many times.** Comparing maps from across an organisation exposes duplication and bias.[^intro]
- **No shared language.** Sharing a map lets others challenge its assumptions.[^doctrine]

## What it does not solve

- **Knowing what users need.** The map is anchored on the user need, and Wardley calls finding it extremely tricky.[^doctrine]
- **Proof that the strategy is right.** He makes no grand claim about how much it will improve strategic play and suggests trying it for a few days.[^intro]
- **Our reading:** it does not place components for you. Two people can put the same one in different stages, and the argument that follows is part of the work.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many groups building similar things | fits | Comparing maps shows duplication.[^intro] |
| A choice between building and buying | fits | Wardley says different methods, including insourcing and outsourcing, apply to different areas of a map.[^must-die] |
| One small maintenance team | strains | **Our reading:** there is little choice of position to argue about. |
| A group unwilling to be challenged | strains | Wardley says there is little point in sharing maps if nobody will challenge them.[^doctrine] |

## Strengths and weaknesses

James Findlay, who wrote as a technology leader at the Department for Transport and as chief information officer of HS2, describes using maps to compare value to users with evolution. He says it helped him talk with technical and non-technical stakeholders. He adds that it was early, and probably too early to see the full benefits.[^findlay]

- **Our reading:** a claim such as "this is our advantage" gets a place on a chart where it can be disputed.
- **Our reading:** placement looks precise. A dot drawn at one point can be a guess.

## How it goes wrong

- **A diagram with no evolution.** Wardley says that a value chain alone is of almost no use for understanding an environment, since it shows nothing about how things change.[^intro]
- **Confusing other diagrams with maps.** He lists value stream maps and system diagrams as useful but not maps in his sense.[^must-die]
- **One component, two placements.** Wardley calls it bias when one group believes a component should be custom built and a larger group treats it as a commodity.[^intro]
- **Our reading:** the map is drawn once for a presentation and never updated, although the components keep moving.

## How to adopt it

Wardley's steps run from user need to action.[^intro]

1. Name the user and what they need, not what you want to sell.
2. List the value chain the need depends on, from visible to hidden.
3. Place each component on the evolution axis.
4. Challenge the map for bias and duplication, and share it.
5. Decide where you could act before asking why.
6. Choose methods by component, act, and draw it again.

He advises spending at most a couple of days to reach the first action.[^intro]

## How it relates

Wardley says the cycle he follows is John Boyd's OODA loop.[^intro] On [Cynefin](cynefin-framework.md), he warns that its terms cannot be transported onto the evolution axis, and calls the two different but complementary.[^with-cynefin]

## What changes with AI

The 2015 and 2016 mapping posts read for this page do not discuss how mapping changes with AI.[^intro][^must-die]

- **Our reading:** what an assistant can now produce may move some components from custom built toward product. A map is a place to argue which ones.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^must-die]: Simon Wardley (2015). [Why Agile, Lean and Six Sigma must die (Bits or pieces?)](https://blog.gardeviance.org/2015/06/why-agile-lean-and-six-sigma-must-die.html). Primary source, accessed 2026-12-27.

[^intro]: Simon Wardley (2015). [An introduction to Wardley (value chain) mapping](https://blog.gardeviance.org/2015/02/an-introduction-to-wardley-value-chain.html). Primary source, accessed 2026-12-27.

[^exploring]: Simon Wardley (2016). [Exploring the map (Bits or pieces?)](https://blog.gardeviance.org/2016/08/exploring-map.html). Primary source, accessed 2026-12-27.

[^doctrine]: Simon Wardley (2016). [Doctrine (Bits or pieces?)](https://blog.gardeviance.org/2016/08/doctrine.html). Primary source, accessed 2026-12-27.

[^findlay]: James Findlay (2014). [Guest post: mapping the way to a strategy (Government technology blog)](https://governmenttechnology.blog.gov.uk/2014/04/16/guest-post-mapping-the-way-to-a-strategy/). Field study or report, accessed 2026-12-27.

[^with-cynefin]: Simon Wardley (2024). [Bits or pieces? (post of 10 January 2024 on combining maps with Cynefin)](https://blog.gardeviance.org/2024/01/i-am-occasionally-asked-how-to-combine.html). Primary source, accessed 2026-12-27.
