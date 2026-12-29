---
type: Process
title: Product Backlog Refinement
description: The ongoing work of splitting and detailing Product Backlog items until they are small and clear enough to take into a Sprint.
x-pb-id: product-backlog-refinement
x-pb-aliases: [Backlog refinement, Backlog grooming]
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-origin:
  by: [Scrum practitioners]
  year: 2005
  source: aa-refine
x-pb-relations:
  - to: scrum
    type: part-of
    note: The Scrum Guide describes it as an ongoing activity and does not list it among the events.
  - to: sprint
    type: part-of
    note: The Product Backlog is refined as needed during the Sprint.
x-pb-solves:
  - problem: work-starts-unready
    how: Items usually become ready for selection after being broken down and further defined.
    evidence: origin
    source: guide
  - problem: plan-cannot-change
    how: Order, size and description keep being added to items, so later work can reflect what is known now.
    evidence: reading
x-pb-does-not-solve:
  - problem: flat-backlog-loses-big-picture
    how: Splitting items makes the list longer and does not by itself show how the pieces fit into what a user does.
    evidence: reading
  - problem: user-needs-unknown
    how: It makes an item clearer to the team and does not check the item with users.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: Detail is added as items get closer, so little is spent on items that may be dropped.
    evidence: reading
  - when: { requirements: fixed-upfront }
    effect: strains
    why: When scope is already specified and agreed, reordering and rewriting items has little room to act.
    evidence: reading
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Requests that must be handled on arrival cannot be prepared ahead.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: In a 2026 preprint, most interviewed teams preferred to use AI backlog suggestions during refinement.
  source: airaldi-2026
x-pb-sources:
  - key: guide
    title: The Scrum Guide (November 2020)
    author: [Ken Schwaber, Jeff Sutherland]
    year: 2020
    url: https://scrumguides.org/scrum-guide.html
    kind: primary
    accessed: 2026-12-26
  - key: guide-2017
    title: The Scrum Guide (November 2017)
    author: [Ken Schwaber, Jeff Sutherland]
    year: 2017
    url: https://scrumguides.org/docs/scrumguide/v2017/2017-Scrum-Guide-US.pdf
    kind: primary
    accessed: 2026-12-26
  - key: revisions
    title: Scrum Guide Revisions
    author: ScrumGuides.org
    year: n.d.
    url: https://scrumguides.org/revisions.html
    kind: primary
    accessed: 2026-12-26
  - key: aa-refine
    title: "Agile Alliance Glossary: Backlog Refinement"
    author: Agile Alliance
    year: n.d.
    url: https://agilealliance.org/glossary/backlog-refinement/
    kind: commentary
    accessed: 2026-12-26
  - key: masood-2020
    title: "Real World Scrum: A Grounded Theory of Variations in Practice"
    author: [Zainab Masood, Rashina Hoda, Kelly Blincoe]
    year: 2020
    url: https://arxiv.org/abs/2103.15268
    kind: field
    accessed: 2026-12-26
  - key: verwijs-2022
    title: A Theory of Scrum Team Effectiveness
    author: [Christiaan Verwijs, Daniel Russo]
    year: 2022
    url: https://arxiv.org/abs/2105.12439
    kind: field
    accessed: 2026-12-26
  - key: airaldi-2026
    title: How Well Can AI Generate Backlogs from App Mockups?
    author: [Andrea Lezcano Airaldi, Lourdes Romera, Walid Maalej]
    year: 2026
    url: https://arxiv.org/abs/2607.22902
    kind: field
    accessed: 2026-12-26
x-pb-kit: product-backlog-refinement
x-pb-reviewed: 2026-12-26
---
Product Backlog refinement is, in the words of the 2020 Scrum Guide, "the act of breaking down and further defining Product Backlog items into smaller more precise items". It is an ongoing activity, not one of the Scrum events.[^guide]

## At a glance

![One large backlog item is split at successive refinement talks into smaller ones, and only the small clear pieces pass into Sprint Planning while the rest stays coarse](product-backlog-refinement.svg)

Time runs from left to right, and the height of a card shows the size of an item. Each time the team refines, the part it expects to need soonest is split into smaller pieces. By Sprint Planning those pieces are small enough to finish within one Sprint. The rest stays large, because detail added now might be thrown away.

## Words used here

| Word | What it means here |
|---|---|
| Product Backlog | What the product still needs, listed in order.[^guide] **Our reading:** it is wider than a list of bugs or tickets. |
| Done | Meeting the Definition of Done, the description of the quality required.[^guide] |
| Ready | Deemed fit for selection because the team can get the item Done within one Sprint.[^guide] |
| Size | A detail the Developers who will do the work are responsible for adding to an item.[^guide] The guide names no unit.[^guide] |

## Where it comes from

The older name is "backlog grooming". The Agile Alliance glossary gives the earliest recorded use of that term to Mike Cohn, on the Scrum development mailing list in 2005. It says Kane Mar gave one of the first formal descriptions in 2008, under the name "Story Time".[^aa-refine]

Scrum took it in with the 2011 guide, which added the practice of Product Backlog Grooming. The 2013 guide changed the word to "refined".[^revisions] The glossary links the move away from "grooming" to the word's increasingly negative connotation.[^aa-refine]

The 2017 guide said refinement usually consumes no more than 10% of the Development Team's capacity.[^guide-2017] The 2020 text does not give that figure.[^guide]

## What it solves

- **Items too big to take on.** Items that can be Done within one Sprint are deemed ready for selection, and they usually reach that state after refining.[^guide]
- **Items nobody has sized.** Refining adds details such as description, order and size, and the Developers who will do the work are responsible for the sizing.[^guide]
- **A list that no longer matches the product.** The glossary lists removing stories that look irrelevant, adding new ones and reassessing priority among its activities.[^aa-refine]

## What it does not solve

- **Our reading:** it does not tell the team whether an item is worth building. A precisely written item can still answer a need nobody has checked.
- **Our reading:** it works item by item, so a long, well-split list can hide which pieces a user needs together.
- **Our reading:** some questions only show up once someone starts the work.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements keep changing | fits | **Our reading:** detail is added as items get closer, so less of it is wasted. |
| Scope specified and agreed at the start | strains | **Our reading:** there is little left to reorder or rewrite. |
| Mostly support and operations | strains | **Our reading:** requests that must be handled on arrival cannot be prepared ahead. |

## Strengths and weaknesses

- **Strength:** observations of Scrum teams showed Sprint Planning tending to go faster for those that refined during the Sprint.[^verwijs-2022]
- A model tested on survey data from 1,978 Scrum teams treats refinement, together with release frequency, as part of a team's responsiveness. All of the teams used Scrum, so it is not a comparison with other ways of working.[^verwijs-2022]
- **Weakness:** the guide leaves open when to do it, who attends and how much time it gets.[^guide] **Our reading:** it is then easy to drop in a busy Sprint.

## How it goes wrong

- **Teams do less of it than they want.** Most observed teams refined, yet felt they should do more. Most teams also often raised refinement, or the lack of it, in retrospectives.[^verwijs-2022]
- **Some do not see the point.** Some teams saw Sprints as artificial boxes, where unfinished work could be carried into the next one, and struggled to see why to refine.[^verwijs-2022]
- **Our reading:** when only two people refine, watch for Developers meeting an item for the first time at Sprint Planning. One study reports that the whole team typically took part, and that sometimes only the Product Owner and the team lead did, to handle a scope change or because not everyone was needed. It reports no harm from this.[^masood-2020]
- **Our reading:** refining too far ahead is a waste. Hours spent detailing items months away are lost when priorities move.

## How to adopt it

The Scrum Guide leaves open when refinement happens, who attends and how long it takes.[^guide] **Our reading:** the six steps below are one routine a team could try.

1. Set aside one or two short sessions in each Sprint, or agree another way, and keep an eye on the time they take.
2. Start at the top of the Product Backlog and stop when the next Sprint or two are covered.
3. Split each large item into pieces that can be Done within a Sprint.
4. Write down what is still unknown and who will find out.
5. Let the Developers size the items.
6. Remove items that nobody expects to build.

## How it relates

It is part of [Scrum](scrum.md) and goes on during each [Sprint](sprint.md).[^guide] [Sprint Planning](sprint-planning.md) draws on its results, and the team may refine further while planning.[^guide] Studied teams did it in weekly workshops or mainly inside Sprint Planning.[^verwijs-2022]

## What changes with AI

The 2020 guide does not mention AI.[^guide]

- A 2026 preprint had GPT-4o propose backlog items from app mock-ups for seven projects and interviewed the teams, four of them student teams. Most preferred to use such a tool during refinement, where it could help find missing items or refine tasks.[^airaldi-2026]
- Its authors conclude that results vary by item type and that developer oversight remains necessary.[^airaldi-2026]
- **Our reading:** a model can draft splits and questions before the session. The session is still where the people who will do the work find out whether they understand the item.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^guide-2017]: Ken Schwaber, Jeff Sutherland (2017). [The Scrum Guide (November 2017)](https://scrumguides.org/docs/scrumguide/v2017/2017-Scrum-Guide-US.pdf). Primary source, accessed 2026-12-26.

[^revisions]: ScrumGuides.org (n.d.). [Scrum Guide Revisions](https://scrumguides.org/revisions.html). Primary source, accessed 2026-12-26.

[^aa-refine]: Agile Alliance (n.d.). [Agile Alliance Glossary: Backlog Refinement](https://agilealliance.org/glossary/backlog-refinement/). Commentary, accessed 2026-12-26.

[^masood-2020]: Zainab Masood, Rashina Hoda, Kelly Blincoe (2020). [Real World Scrum: A Grounded Theory of Variations in Practice](https://arxiv.org/abs/2103.15268). Field study or report, accessed 2026-12-26.

[^verwijs-2022]: Christiaan Verwijs, Daniel Russo (2022). [A Theory of Scrum Team Effectiveness](https://arxiv.org/abs/2105.12439). Field study or report, accessed 2026-12-26.

[^airaldi-2026]: Andrea Lezcano Airaldi, Lourdes Romera, Walid Maalej (2026). [How Well Can AI Generate Backlogs from App Mockups?](https://arxiv.org/abs/2607.22902). Field study or report, accessed 2026-12-26.
