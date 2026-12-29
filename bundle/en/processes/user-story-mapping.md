---
type: Process
title: User Story Mapping
description: Stories arranged by what users do, left to right and then downward in detail, and sliced across into releases.
x-pb-id: user-story-mapping
x-pb-kind: practice
x-pb-layer: deciding-what
x-pb-aliases: [Story mapping]
x-pb-origin:
  by: [Jeff Patton]
  year: 2005
  source: backlog-2008
x-pb-relations:
  - to: user-stories
    type: used-with
    note: The cards on the map are user stories and the larger tasks they belong to.
  - to: release-planning
    type: used-with
    note: Lines across the map group stories into releases.
x-pb-solves:
  - problem: flat-backlog-loses-big-picture
    how: Stories hang under the activities and tasks they belong to, so the map can be walked from start to finish.
    evidence: origin
    source: backlog-2008
  - problem: goals-disconnected-from-features
    how: Each release slice is given named target outcomes.
    evidence: origin
    source: quickref
  - problem: requirements-misread
    how: Patton uses stories and the map to build shared understanding, which he says shared documents alone do not give.
    evidence: origin
    source: plugin-2026
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: A map can be filled from the team's own guesses, and nothing in its shape shows which cards anyone checked with a user.
    evidence: reading
  - problem: dates-slip
    how: A slice says what belongs together and gives no forecast of when it will be done.
    evidence: reading
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: With no existing product, the map is a way to look for missing stories and to cut a first release.
    evidence: reading
  - when: { requirements: evolving }
    effect: fits
    why: The map changes as the team's understanding of users and the solution changes.
    evidence: origin
    source: quickref
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Unrelated small requests do not form one story that can be told from left to right.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: The order of tasks and the gaps in it cannot be checked with a user while the map is being built.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: In 2026 Patton released a story mapping plugin for Claude and asked who shares understanding when Claude builds a map from a long document.
  source: plugin-2026
x-pb-sources:
  - key: backlog-2008
    title: The New User Story Backlog is a Map
    author: [Jeff Patton]
    year: 2008
    url: https://jpattonassociates.com/the-new-backlog/
    kind: primary
    accessed: 2026-12-27
  - key: quickref
    title: Story Map Concepts (quick reference)
    author: [Comakers]
    year: 2013
    url: https://jpattonassociates.com/wp-content/uploads/2015/03/story_mapping.pdf
    kind: primary
    accessed: 2026-12-27
  - key: plugin-2026
    title: I taught Claude to map my way, time will tell if I regret it
    author: [Jeff Patton]
    year: 2026
    url: https://jpattonassociates.com/story-mapping-claude-plugin/
    kind: primary
    accessed: 2026-12-27
  - key: crispin
    title: Story Mapping the Wrong Way (experience report)
    author: [Lisa Crispin]
    year: 2011
    url: https://lisacrispin.com/wp-content/uploads/2020/03/Story-Mapping-the-Wrong-Way.pdf
    kind: field
    accessed: 2026-12-27
  - key: basham-2017
    title: Scaling up the software development process, a case study highlighting the complexities of large team software development
    author: [Mark Basham]
    year: 2017
    url: https://arxiv.org/abs/1703.00958
    kind: field
    accessed: 2026-12-27
  - key: lasitskaya-2022
    title: "The efficient way of building an MVP with user story-mapping technique (master's thesis, Tallinn University of Technology)"
    author: [Lizaveta Lasitskaya]
    year: 2022
    url: https://digikogu.taltech.ee/en/Download/d79a144e-d2e0-4f6c-a294-449d1cf0c4a7
    kind: field
    accessed: 2026-12-27
x-pb-kit: user-story-mapping
x-pb-reviewed: 2026-12-27
---
A user story map arranges the stories for a product as a grid: what users do runs from left to right in the order you would tell it, and smaller details hang below.[^backlog-2008] Lines drawn across the grid group the stories into releases.[^backlog-2008] Jeff Patton calls the practice story mapping.[^backlog-2008]

## At a glance

![A backbone of user tasks grouped under three activities, story cards hanging below each task, a green line through the top cards, and two lines across the map that mark releases](user-story-mapping.svg)

Read from left to right for the order in which the story is told, and from top to bottom for detail and necessity.[^backlog-2008] Activities group tasks, and together they form the backbone.[^quickref] Stories hang beneath it like ribs, with the most necessary highest.[^backlog-2008] The top cards form the smallest system that works from end to end.[^backlog-2008] Each line across the map closes a release.[^backlog-2008] The product and the number of releases in the picture are invented.

## Words used here

| Word | What it means here |
|---|---|
| Activities | Groups of tasks that work together to support a common goal.[^quickref] |
| Backbone | The row of activities and tasks across the map, in the order you would tell what users do.[^backlog-2008][^quickref] It is not prioritized.[^backlog-2008] |
| Stories | The smaller details that hang below the backbone, the most necessary highest.[^backlog-2008] |
| Release | A group of stories, marked off by a line across the map.[^backlog-2008] A viable one covers the smallest number of tasks that lets the target users reach their goal.[^quickref] |

## Where it comes from

Patton's 2008 article answers the flat backlog, a single list of stories in build order. He argued that such a list explains poorly what a system does and makes release planning tedious, and that for a new system it is poor at showing whether all the stories are there.[^backlog-2008]

The article says he first wrote about the approach in "How You Slice It", published in January 2005, and had by then used it for a couple of years.[^backlog-2008] This page gives 2005, the year of that first article, which we did not open. In 2008 Patton wrote that others had arrived at similar models and called it a pattern, not an invention of his own.[^backlog-2008]

## What it solves

- **Losing the whole.** With the map on a wall or table, a team can walk it with users, stakeholders and developers, at a high level or in detail.[^backlog-2008]
- **Missing steps.** Patton reports that users often point out missing steps as he talks them through it.[^backlog-2008]
- **Tedious release choices.** The backbone is not prioritized. Stories move up and down under it, into one lane per release.[^backlog-2008]
- **A first release that does half a task.** The quick reference defines a viable release by "the smallest number of tasks that allow your specific target users to reach their goal".[^quickref]

## What it does not solve

- **A precise process model.** The quick reference says that for "the precision of a workflow model, flow chart, or UML model," a story map "isn't your best choice."[^quickref]
- **Our reading:** it does not tell you whether users want any of it. Patton walks the map with users,[^backlog-2008] but a team can fill one without having asked any.
- **Our reading:** sizing and forecasting need another practice.
- **Qualities that cut across tasks.** A master's thesis warns that a team mapping stories can overlook non-functional requirements such as performance and maintainability.[^lasitskaya-2022] The quick reference does say to start validating performance and scalability once a first working version exists.[^quickref]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new product | fits | **Our reading:** the whole can be laid out before the first release is cut. |
| Understanding is still changing | fits | The map evolves with what the team learns about users and the solution.[^quickref] |
| Mostly unrelated fixes and requests | strains | **Our reading:** they do not form one story to read across. |
| Users reachable only at milestones | strains | **Our reading:** no user is there to check the order or find the gaps while the map is built. |

For a few features added to a large product, Patton reports it has sometimes been hard to persuade people to map at all. In those cases he ranks the new features and builds a small map for each, perhaps with ten or so cards.[^backlog-2008]

## Strengths and weaknesses

- **Overview and detail on one surface.** Patton writes that while his projects run, the map becomes the sprint or iteration planning board, with the next stories marked on it.[^backlog-2008]
- **Strength:** in the thesis's case, a mobile app for a sports club taken as far as a tested clickable prototype, the author found mapping a more powerful way than a product requirement document to show the full picture for scoping. The author also judges the approach mostly suitable for small user-centric applications and startups.[^lasitskaya-2022]
- **Weakness:** the same author found the map hard to build from stories that were too detailed or too broad.[^lasitskaya-2022]
- **Our reading:** the thesis is one student's comparison on one app, and no software was developed. It does not show how mapping performs in a delivering team.[^lasitskaya-2022]

A case study from Diamond Light Source, a UK research facility, reports that a work package about five months behind schedule was one month behind after a two-month trial.[^basham-2017] The trial also freed the people from most other work and gave them their own room, besides adopting story mapping.[^basham-2017] **Our reading:** the recovery cannot be credited to the map alone.

## How it goes wrong

- **Starting too low.** Lisa Crispin reports that in a first attempt her group started with user tasks and went on to the details of each screen before it had written down the user activities.[^crispin]
- **One person writes for everyone.** In the same session ten people did not split into small groups, and only the ScrumMaster got up to join Crispin, who wrote the notes. Crispin also did not walk the finished map with stakeholders.[^crispin]
- **Confusion can remain.** Her team felt it started the stories with a better shared understanding than it sometimes had, yet confusion about part of the underlying model still cost hours. Her teammates still thought mapping worth trying again.[^crispin]
- **Our reading:** the map is moved into a tracker as a list, and the order and grouping that made it useful are lost.

## How to adopt it

1. Write a short brief: what the product or feature is, who uses it and why the organization wants it.[^quickref]
2. Lay out the activities and main tasks left to right, broad and shallow, starting with the most important user.[^quickref]
3. Break tasks down, look for variations and failures, have people who understand the users find holes, and have developers point out risky or expensive parts.[^quickref]
4. Draw lines for releases, and give each a target outcome and a measure.[^quickref]
5. Slice the first release again into three or more delivery phases, beginning with the simplest working version from end to end.[^quickref]
6. **Our reading:** keep the first session to one user goal, so that the group can finish walking it.

## How it relates

The map holds [User Stories](user-stories.md) in context: large ones at the top as activities, smaller ones below.[^backlog-2008] **Our reading:** the lines across it are a form of [Release Planning](release-planning.md). **Our reading:** it can take the solutions a team chose through [Continuous Discovery](continuous-discovery.md) and lay them out as something to build.

## What changes with AI

- Patton wrote in 2026 that Claude, given a long document, can produce a map, and asks who then shares understanding with whom. He also reports that a friend used such a map with a client to build that understanding. He released a plugin for Claude that takes its user through framing the idea and examining the users before the map, though the user can tell it to move on.[^plugin-2026]
- **Our reading:** an AI can list tasks and exceptions that a team missed. Have the people who will build the product tell the story aloud and move the cards themselves. None of the sources on this page studies AI-built story maps.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^backlog-2008]: Jeff Patton (2008). [The New User Story Backlog is a Map](https://jpattonassociates.com/the-new-backlog/). Primary source, accessed 2026-12-27.

[^quickref]: Comakers (2013). [Story Map Concepts (quick reference)](https://jpattonassociates.com/wp-content/uploads/2015/03/story_mapping.pdf). Primary source, accessed 2026-12-27.

[^plugin-2026]: Jeff Patton (2026). [I taught Claude to map my way, time will tell if I regret it](https://jpattonassociates.com/story-mapping-claude-plugin/). Primary source, accessed 2026-12-27.

[^crispin]: Lisa Crispin (2011). [Story Mapping the Wrong Way (experience report)](https://lisacrispin.com/wp-content/uploads/2020/03/Story-Mapping-the-Wrong-Way.pdf). Field study or report, accessed 2026-12-27.

[^basham-2017]: Mark Basham (2017). [Scaling up the software development process, a case study highlighting the complexities of large team software development](https://arxiv.org/abs/1703.00958). Field study or report, accessed 2026-12-27.

[^lasitskaya-2022]: Lizaveta Lasitskaya (2022). [The efficient way of building an MVP with user story-mapping technique (master's thesis, Tallinn University of Technology)](https://digikogu.taltech.ee/en/Download/d79a144e-d2e0-4f6c-a294-449d1cf0c4a7). Field study or report, accessed 2026-12-27.
