---
type: Process
title: Design System Contribution Model
description: An agreed path by which people outside a design system's core team propose, build and get a change published.
x-pb-id: design-system-contribution-model
x-pb-kind: workflow
x-pb-layer: scaling
x-pb-origin:
  by: [Design system practitioners (no single author established)]
  year: 2018
  source: gov-2018
x-pb-relations:
  - to: pull-request-review
    type: used-with
    note: GOV.UK asks for contributed code to be ready to merge into GOV.UK Frontend, its code library.
x-pb-solves:
  - problem: shared-practice-lost
    how: Teams add to one shared set of patterns, which GOV.UK says can reduce duplicated effort across departments.
    evidence: field
    source: gov-2018
  - problem: outside-contributions
    how: Anyone can propose a component or pattern, and published criteria say what it has to meet.
    evidence: field
    source: gov-propose
x-pb-does-not-solve:
  - problem: review-queues
    how: A finished contribution still waits for the system team to check it and vote.
    evidence: reading
    source: gov-develop
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: Service teams across government hold knowledge about their users that a central team can draw on.
    evidence: field
    source: gov-2018
  - when: { team-count: one }
    effect: strains
    why: With one team, the people who need a component are the people who maintain the system.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A December 2025 post by Brad Frost describes AI that generates interfaces from a design system's own components.
  source: frost-2025
x-pb-sources:
  - key: gov-2018
    title: Opening up the GOV.UK Design System for contributions
    author: [Amy Hupe, Ignacia Orellana]
    year: 2018
    url: https://designnotes.blog.gov.uk/2018/09/26/opening-up-the-gov-uk-design-system-for-contributions/
    kind: field
    accessed: 2026-12-27
  - key: gov-2023
    title: Iterating the GOV.UK Design System contribution model
    author: Chris Ballantine-Thomas
    year: 2023
    url: https://designnotes.blog.gov.uk/2023/05/31/iterating-the-gov-uk-design-system-contribution-model/
    kind: primary
    accessed: 2026-12-27
  - key: gov-tasklist
    title: Working as a community to iterate the task list pattern
    author: Frankie Roberto
    year: 2023
    url: https://designnotes.blog.gov.uk/2023/12/15/working-as-a-community-to-iterate-the-task-list-pattern/
    kind: field
    accessed: 2026-12-27
  - key: gov-propose
    title: Propose a component or pattern
    author: GOV.UK Design System
    year: n.d.
    url: https://design-system.service.gov.uk/community/propose-a-component-or-pattern/
    kind: field
    accessed: 2026-12-27
  - key: gov-develop
    title: Develop a component or pattern
    author: GOV.UK Design System
    year: n.d.
    url: https://design-system.service.gov.uk/community/develop-a-component-or-pattern/
    kind: primary
    accessed: 2026-12-27
  - key: gov-criteria
    title: Contribution criteria
    author: GOV.UK Design System
    year: n.d.
    url: https://design-system.service.gov.uk/community/contribution-criteria/
    kind: primary
    accessed: 2026-12-27
  - key: frost-2019
    title: A Design System Governance Process
    author: Brad Frost
    year: 2019
    url: https://bradfrost.com/blog/post/a-design-system-governance-process/
    kind: commentary
    accessed: 2026-12-27
  - key: lamine
    title: Understanding and Supporting the Design Systems Practice
    author: [Yassine Lamine, Jinghui Cheng]
    year: 2022
    url: https://arxiv.org/abs/2205.10713
    kind: field
    accessed: 2026-12-27
  - key: frost-2025
    title: Agentic Design Systems in 2026
    author: Brad Frost
    year: 2025
    url: https://bradfrost.com/blog/post/agentic-design-systems-in-2026/
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: design-system-contribution-model
x-pb-reviewed: 2026-12-27
---
A design system contribution model says how someone outside the team that runs a design system can get a component, pattern or fix into it. **Our reading:** it names who may propose, what a proposal must show, who checks the work and when it is published.

## At a glance

![The GOV.UK path for a contribution on a time axis: a proposal passes a first gate, waits or is picked up, is developed with weekly catch-ups, passes a review gate with a loop back for changes, and is published](design-system-contribution-model.svg)

The figure follows the GOV.UK Design System's published path. A proposal has to show the component would be useful and unique.[^gov-criteria] Development runs with a weekly catch-up with the system team.[^gov-develop] The team then checks the work and votes: publish as it is, or address recommendations first.[^gov-develop] Publication comes after the work is usable, consistent and versatile.[^gov-criteria] **Our reading:** records of how such models perform are thin, and many of those cited here are GOV.UK's own accounts.

## Words used here

| Word | What it means here |
|---|---|
| Design system | **Our reading:** a shared set of components, patterns and guidance that several product teams build from. |
| System team | **Our reading:** the people who run the design system, review what others send and publish it. |
| Contribution | **Our reading:** a component, pattern or fix that someone outside that team gets into the system, including the research and writing that go with it. |
| One-off | Work made for a single product, which stays outside the shared system.[^frost-2019] Frost calls it a "snowflake".[^frost-2019] |

## Where it comes from

The sources cited here name no single originator. A Government Digital Service post of September 2018 describes a model piloted since February 2018, with a cross-government working group that reviewed contributions monthly.[^gov-2018] Pilot feedback led the team to cut the criteria from 8 to 5.[^gov-2018]

In 2019 Brad Frost published a ten-step governance process used in work with large organizations. It builds on a flow chart from Inayaili de León Persson's work on Canonical's Vanilla system.[^frost-2019] In 2023 GOV.UK announced a loose model to trial, in which it announces the next priority and then asks the community to take part.[^gov-2023]

## What it solves

- **The same component built many times.** Inviting service teams to add to patterns everyone can use can reduce duplication across departments.[^gov-2018]
- **Knowledge that sits with product teams.** Service teams in departments hold valuable knowledge about their users.[^gov-2018]
- **Not knowing what counts as good enough.** Published criteria say what a proposal and a finished contribution must show.[^gov-criteria]
- **A team that cannot find what it needs.** In Frost's process, a product team that cannot find a component contacts the system team. If new work is needed, they decide whether it is a one-off "snowflake" or part of the system.[^frost-2019]

GOV.UK wrote in 2023 that most major additions to its design system come from outside the team.[^gov-2023]

## What it does not solve

- **Our reading:** a published path does not by itself give people time or permission to contribute. Through user research, GOV.UK learned that people need time, confidence, motivation and permission, and most lack at least one.[^gov-2018]
- **Our reading:** it does not remove work from the central team. GOV.UK says its team needs to play an active role, helping with research, content design and accessible code.[^gov-2018]
- **Our reading:** the question of what belongs in the system stays open. Six of nine design system leaders in a 2022 study named the balance between customizability and standardization as a challenge.[^lamine]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many product teams share one system | fits | Each team has knowledge of its own users to add.[^gov-2018] |
| One team owns system and product | strains | **Our reading:** a formal proposal path adds steps and no new knowledge. |
| A product needs the component this week | strains | **Our reading:** review and release take longer than building it locally. Frost's process lets the product team own one-off work.[^frost-2019] |

## Strengths and weaknesses

- **Strength:** GOV.UK's 2018 authors report that the model was working well, though they still wanted improvements.[^gov-2018]
- **Weakness:** they called balancing quality against ease of contribution their toughest challenge, because each added check makes contributing harder.[^gov-2018]
- **Weakness:** one collaboration on a task list pattern took two years. Its account says work was not always fast because it had to fit around people's main roles.[^gov-tasklist]

A 2022 study interviewed leaders of nine company design systems. Many stressed building components bottom-up, from products that already exist. The study does not compare contribution models.[^lamine]

## How it goes wrong

- **Waiting for proposals.** GOV.UK reported that waiting for teams to bring proposals did not always match what the community needed.[^gov-2023]
- **Teams work around the system.** Frost warns that product teams that cannot get what they need may hack styles, build one-offs or abandon the system.[^frost-2019]
- **A review turns into a breaking change.** The working group asked for a tag change to apply more widely. That made it a breaking change, which had to wait for version 5 of GOV.UK Frontend.[^gov-tasklist]
- **Our reading:** proposals collect in a backlog with no date and no answer. Watch for authors who stop asking.

## How to adopt it

1. Write two short lists: what a proposal must show, and what a finished change must meet.[^gov-criteria]
2. Give one place to check for existing ideas and to add evidence before anyone designs anything.[^gov-propose]
3. When someone takes on work, agree its scope, timing and a contact on the system team.[^gov-develop]
4. Decide early whether a request is a one-off for one product or part of the system.[^frost-2019]
5. Say who reviews, how often, and what the possible outcomes are.[^gov-develop][^gov-2018]

## How it relates

GOV.UK asks for contributed code to be ready to merge into GOV.UK Frontend.[^gov-criteria] **Our reading:** that final step is an ordinary [pull request review](pull-request-review.md), and the model adds the gates before it. It also shares its central problem with [InnerSource](innersource.md), where a team changes something another team maintains.

## What changes with AI

A December 2025 post by Brad Frost describes pairing AI with a design system so that the AI generates interfaces from the system's own components.[^frost-2025] The post does not discuss who may contribute to the system.[^frost-2025]

**Our reading:** generated screens can show gaps in a system sooner, and can produce many look-alike components. A proposal should still carry evidence of use by real teams.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^gov-2018]: Amy Hupe, Ignacia Orellana (2018). [Opening up the GOV.UK Design System for contributions](https://designnotes.blog.gov.uk/2018/09/26/opening-up-the-gov-uk-design-system-for-contributions/). Field study or report, accessed 2026-12-27.

[^gov-2023]: Chris Ballantine-Thomas (2023). [Iterating the GOV.UK Design System contribution model](https://designnotes.blog.gov.uk/2023/05/31/iterating-the-gov-uk-design-system-contribution-model/). Primary source, accessed 2026-12-27.

[^gov-tasklist]: Frankie Roberto (2023). [Working as a community to iterate the task list pattern](https://designnotes.blog.gov.uk/2023/12/15/working-as-a-community-to-iterate-the-task-list-pattern/). Field study or report, accessed 2026-12-27.

[^gov-propose]: GOV.UK Design System (n.d.). [Propose a component or pattern](https://design-system.service.gov.uk/community/propose-a-component-or-pattern/). Field study or report, accessed 2026-12-27.

[^gov-develop]: GOV.UK Design System (n.d.). [Develop a component or pattern](https://design-system.service.gov.uk/community/develop-a-component-or-pattern/). Primary source, accessed 2026-12-27.

[^gov-criteria]: GOV.UK Design System (n.d.). [Contribution criteria](https://design-system.service.gov.uk/community/contribution-criteria/). Primary source, accessed 2026-12-27.

[^frost-2019]: Brad Frost (2019). [A Design System Governance Process](https://bradfrost.com/blog/post/a-design-system-governance-process/). Commentary, accessed 2026-12-27.

[^lamine]: Yassine Lamine, Jinghui Cheng (2022). [Understanding and Supporting the Design Systems Practice](https://arxiv.org/abs/2205.10713). Field study or report, accessed 2026-12-27.

[^frost-2025]: Brad Frost (2025). [Agentic Design Systems in 2026](https://bradfrost.com/blog/post/agentic-design-systems-in-2026/). Commentary, accessed 2026-12-27.
