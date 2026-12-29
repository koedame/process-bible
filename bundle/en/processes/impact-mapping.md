---
type: Process
title: Impact Mapping
description: A collaborative planning technique that links deliverables to a goal through the people affected and the changes in what they do.
x-pb-id: impact-mapping
x-pb-kind: practice
x-pb-layer: deciding-what
x-pb-origin:
  by: [Mijo Balic, Ingrid Domingues]
  year: 2002
  source: adzic
x-pb-relations:
  - to: user-story-mapping
    type: used-with
    note: Adzic says impact maps can be combined with user story maps.
  - to: user-stories
    type: used-with
    note: An impact map can connect user stories, as deliverables, to business goals.
x-pb-solves:
  - problem: goals-disconnected-from-features
    how: Each deliverable is connected to a goal through actors and the impact wanted on them, which Adzic suggests describing as a change in behavior.
    evidence: origin
    source: adzic
  - problem: priorities-unaligned
    how: Where many decision makers compete for the same resources, stakeholders gather around one map to choose where to invest effort.
    evidence: origin
    source: infoq
  - problem: work-never-ends
    how: Work in an area of the map can stop once its impact has been achieved.
    evidence: origin
    source: adzic
  - problem: building-unwanted-things
    how: The map makes assumptions visible, so that research and small deliveries can test them.
    evidence: origin
    source: infoq
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: The map records assumptions about actors and their behavior, and checking them takes research or delivery.
    evidence: reading
  - problem: dates-slip
    how: Its four levels hold no estimate or date for a deliverable, so a team has to forecast separately.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: A map can be re-planned along the way, and Adzic names too little progress as one reason to do so.
    evidence: reading
  - when: { release-cadence: continuous }
    effect: fits
    why: Where being wrong costs little and investment is easy to decide, as with well-functioning consumer services that deploy small changes, real use tests ideas quickly and cheaply.
    evidence: origin
    source: infoq
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: The map treats deliverables as ways to reach an impact, and a fixed contract leaves no room to swap them.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: With no way to reach the actors or observe what they do, nobody can tell whether their behavior changed.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: Gojko Adzic's page on impact mapping, updated in April 2026, does not mention AI.
  source: adzic
x-pb-sources:
  - key: adzic
    title: Impact Mapping (knowledge base, published 2024, updated 2026)
    author: Gojko Adzic
    year: 2026
    url: https://gojko.net/knowledge-base/impact-mapping/
    kind: primary
    accessed: 2026-12-27
  - key: infoq
    title: Getting the most out of impact mapping
    author: [Gojko Adzic, Ingrid Domingues, Johan Berndtsson]
    year: 2014
    url: https://www.infoq.com/articles/most-impact-mapping
    kind: primary
    accessed: 2026-12-27
  - key: persson
    title: Impact Methods for Making a Change (IASDR 2019, preprint)
    author: [Jakob Persson, Mattias Arvola, Stefan Holmlid]
    year: 2019
    url: https://www.ida.liu.se/~matar63/impact_mapping_iasdr19-prepub.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: impact-mapping
x-pb-reviewed: 2026-12-27
---
Impact mapping is a light, visual way for a group to plan around outcomes, keeping several routes to the same outcome open. A map is a tree with four levels: a goal, the actors to be impacted in order to reach it, the impacts wanted on them, and the deliverables that might cause those impacts.[^adzic]

## At a glance

![One goal fans out into actors, then changes in their behavior, then possible deliverables. One branch is built, and a check leads back from its deliverables to the behavior change](impact-mapping.svg)

The figure is schematic. Height is the level, from the goal at the top to deliverables at the bottom, and each level has more options than the one above. Only one branch is highlighted: a team picks an impact, ships some of its deliverables, and measures whether the actors behave differently.[^adzic] The other branches are options that have not been built.

## Words used here

| Word | What it means here |
|---|---|
| Goal | The value for the organization or team doing the work, focused on one milestone.[^adzic] |
| Actors | Those to be impacted in order to reach the goal.[^adzic] **Our reading:** they need not be users of the software, and the word has a narrower sense in use cases. |
| Impacts | The changes wanted on the actors, ideally changes in their behavior that can be observed and measured.[^adzic] **Our reading:** the word does not mean the team's own effect or output. |
| Deliverables | Things that might cause an impact.[^adzic] **Our reading:** on a map they are options, and nobody has promised them by being there. |

## Where it comes from

Adzic writes that Mijo Balic and Ingrid Domingues developed impact maps in Sweden, within an IT project management process called Effect Managing. It was described as "Goal Cards" in 2002 and as "Effect Maps" in 2006. Craig Larman suggested the name Impact Maps, and Adzic's 2012 book *Impact Mapping* made the method more widely known.[^adzic] A 2014 article by Adzic, Domingues and Johan Berndtsson says the first paper appeared in 2002, by Domingues, Berndtsson and others.[^infoq]

Accounts of who made it differ. An author note on the 2014 article calls Berndtsson a co-creator.[^infoq] A 2019 study says Impact Mapping is an approach Adzic developed, inspired by Effect Managing.[^persson]

The website at impactmapping.org and the 2012 book were not read for this page.

## What it solves

- **Features with no stated purpose.** Following the levels in order gives each deliverable an explicit assumption about the value it delivers. A deliverable with no justifiable link to an impact and the goal stays out of the plan.[^adzic]
- **Choosing between alternatives.** People can discuss them more easily on the map, such as which group of customers to serve first.[^adzic]
- **Many decision makers, one budget.** The 2014 article says maps help such organizations align stakeholders and choose where to invest.[^infoq]
- **Large blocks of work.** The hierarchy helps cut work into smaller slices that still move toward the goal, for example by serving one group of users first.[^adzic]

## What it does not solve

- **Day-to-day tracking.** The maps deliberately carry little detail about deliverables, so Adzic says they are not useful for tracking daily work or managing a backlog.[^adzic]
- **Proof that the assumptions hold.** The map shows assumptions.[^infoq] **Our reading:** drawing a branch is not evidence for it. That takes research with the actors or a delivery that is measured.
- **Our reading:** its four levels hold no estimates or dates, so a forecast has to come from elsewhere. Participants in the 2019 study said deliverables on such maps can be cost-estimated.[^persson]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements keep changing | fits | **Our reading:** a map can be re-planned along the way. Adzic names too little progress as one reason to do so.[^adzic] |
| Mistakes are cheap, investment is easy, and small changes can reach users | fits | Real use tests the ideas on a map quickly and cheaply.[^infoq] |
| Scope is fixed by contract | strains | **Our reading:** a team cannot drop a deliverable that was sold, even when its impact is already reached. |
| The actors are out of reach and their behavior cannot be observed | strains | **Our reading:** nobody can tell whether it changed. |
| The goal arrives as a list of features | strains | **Our reading:** with no goal above them, the features are hard to weigh against each other. |

The 2014 article also sorts organizations building software by two questions, how much a wrong product decision costs and how readily the organization can decide to invest. It gives each case its own way of using the map.[^infoq]

- **Cheap mistakes, easy investment (Iterate):** small milestones, re-planned from real use.[^infoq]
- **Cheap mistakes, hard investment (Align):** larger milestones, with all stakeholders aligned on them.[^infoq]
- **Costly mistakes, easy investment (Experiment):** research with users compares a few solutions before the team picks one.[^infoq]
- **Costly mistakes, hard investment (Discover):** the map leads research and prototype tests before delivery.[^infoq]

## Strengths and weaknesses

A 2019 study interviewed three originators of this family of methods and seven design practitioners who used them, mostly in Sweden. Only one of the seven had worked with Impact Mapping.[^persson] **Our reading:** its findings say little about this method alone.

- Participants, who all used methods of this family, said the methods support collaboration and align stakeholders. One example in the study is tracking backlog items in Impact Mapping against larger goals.[^persson] With no comparison group, this does not show they do better than another way of working.
- **Our reading:** the research behind a map may be light. Comparing participants' views, the study says Impact Mapping is marked less by research and argument than by getting people to talk and agree quickly.[^persson]
- **Weakness, as seen by participants:** a table of their views reads "Offhand approach to UCD and can be seen as advocating manipulating users" (UCD is user-centered design).[^persson]

The authors call the study small, observed no one at work, and say actual practice may differ from what participants said.[^persson]

## How it goes wrong

- **Skipped levels.** A deliverable hung straight under the goal has no stated assumption about whose behavior it changes. Adzic calls following the sequence critical.[^adzic]
- **Impacts that are outputs.** "Release the new checkout" describes the team's work. Adzic asks for outcomes, ideally ones that can be observed and measured soon after delivery, and suggests changes in user behavior.[^adzic]
- **A goal that is a benefit to one person.** Adzic says the goal captures the value for the organization or team doing the work, and is focused on one milestone of work.[^adzic]
- **Our reading:** the map is drawn once as a picture of the backlog. The sign is that every branch gets built and no branch was ever closed because its target was met or missed.

## How to adopt it

1. Put one goal for one milestone at the center, such as reducing operating costs.[^adzic]
2. List actors, then the changes in their behavior you want, then deliverables.[^adzic]
3. Choose one or two impacts to work on first, and give each a target, such as buying tickets 10 to 20 percent faster.[^adzic]
4. Ship a few deliverables from that part of the map and measure whether the actors behave as expected. Move on once the target is met.[^adzic]

The 2019 study, describing Adzic's approach, has a first workshop that also defines how each goal is measured, including the current value, the minimum acceptable value and the target. Not every number has to be settled there.[^persson]

## How it relates

Adzic says impact maps can be combined with [user story maps](user-story-mapping.md) or another hierarchical backlog. He finds the maps most useful for a higher-level view.[^adzic] The 2014 article names [user stories](user-stories.md) as one kind of deliverable on a map.[^infoq]

## What changes with AI

Adzic's page on impact mapping, updated in April 2026, does not mention AI.[^adzic]

**Our reading:** when an agent can build several deliverables quickly, the limit moves to measuring them. Decide the target on the impact before building, and ship no more options than you can tell apart in the data.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^adzic]: Gojko Adzic (2026). [Impact Mapping (knowledge base, published 2024, updated 2026)](https://gojko.net/knowledge-base/impact-mapping/). Primary source, accessed 2026-12-27.

[^infoq]: Gojko Adzic, Ingrid Domingues, Johan Berndtsson (2014). [Getting the most out of impact mapping](https://www.infoq.com/articles/most-impact-mapping). Primary source, accessed 2026-12-27.

[^persson]: Jakob Persson, Mattias Arvola, Stefan Holmlid (2019). [Impact Methods for Making a Change (IASDR 2019, preprint)](https://www.ida.liu.se/~matar63/impact_mapping_iasdr19-prepub.pdf). Field study or report, accessed 2026-12-27.
