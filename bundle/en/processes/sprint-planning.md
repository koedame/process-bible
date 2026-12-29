---
type: Process
title: Sprint Planning
description: The Scrum event that opens a Sprint by setting its goal, choosing the work and planning how to do it.
x-pb-id: sprint-planning
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-origin:
  by: [Mike Beedle, Martine Devos, Yonat Sharon, Ken Schwaber, Jeff Sutherland]
  year: 1998
  source: beedle-1998
x-pb-relations:
  - to: scrum
    type: part-of
    note: It is one of the events the Scrum Guide defines.
  - to: sprint
    type: part-of
    note: It is the event that starts each Sprint.
  - to: product-backlog-refinement
    type: used-with
    note: Items are broken down and made clearer before and during planning.
  - to: release-planning
    type: confused-with
    note: Release planning looks ahead to a release, while Sprint Planning plans one Sprint.
x-pb-solves:
  - problem: goals-disconnected-from-features
    how: The team writes a Sprint Goal that says why the Sprint is valuable to stakeholders.
    evidence: origin
    source: guide
  - problem: requirements-misread
    how: Developers choose items through discussion with the Product Owner, and the team may refine them while doing so.
    evidence: origin
    source: guide
x-pb-does-not-solve:
  - problem: estimates-unreliable
    how: The guide says that selecting how much can be completed may be challenging.
    evidence: origin
    source: guide
  - problem: work-starts-unready
    how: One event at the start of a Sprint cannot clear up every open question.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: The work is chosen again at the start of every Sprint.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: The goal is meant to say why the Sprint is valuable, which is hard to judge without the people it serves.
    evidence: reading
  - when: { work-type: maintenance-operations }
    effect: strains
    why: A plan made at the start cannot hold requests that have not arrived.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: In one project, the team replaced estimation and sprint planning with continuous pull-based flow.
  source: jansen-2026
x-pb-sources:
  - key: beedle-1998
    title: "SCRUM: An extension pattern language for hyperproductive software development"
    author: [Mike Beedle, Martine Devos, Yonat Sharon, Ken Schwaber, Jeff Sutherland]
    year: 1998
    url: http://jeffsutherland.org/scrum/scrum_plop.pdf
    kind: primary
    accessed: 2026-12-26
  - key: guide
    title: The Scrum Guide (November 2020)
    author: [Ken Schwaber, Jeff Sutherland]
    year: 2020
    url: https://scrumguides.org/scrum-guide.html
    kind: primary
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
  - key: jansen-2026
    title: "Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market"
    author: [Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden]
    year: 2026
    url: https://arxiv.org/abs/2612.15607
    kind: field
    accessed: 2026-12-26
x-pb-kit: { see: scrum }
x-pb-reviewed: 2026-12-26
---
Sprint Planning is the event that opens a Sprint in Scrum. The whole Scrum Team defines why the Sprint is valuable, the Developers select what goes into it, and they plan how that work will be done.[^guide]

## At a glance

![Many backlog items narrow to a few chosen for one goal, and each chosen item splits into several small tasks](sprint-planning.svg)

Time runs from left to right, and each line is a separate piece of work. A long Product Backlog narrows to a few items chosen for one goal. The rest stay where they were. Each chosen item then spreads into smaller tasks, often of one day or less, which the Developers work on during the Sprint.

## Words used here

| Word | What it means here |
|---|---|
| Sprint Goal | The single objective for the Sprint, saying why it is valuable to stakeholders.[^guide] |
| Product Backlog | What the product still needs, listed in order. Items for the Sprint are selected from it.[^guide] |
| Developers | The people in the Scrum Team who create the Increment.[^guide] **Our reading:** the word covers testers and designers who do that work. |
| Sprint Backlog | The Sprint Goal, the selected items and the plan for delivering them.[^guide] |
| Forecasts | The Developers' view of how much they can complete.[^guide] **Our reading:** it is not a promise. |

## Where it comes from

A 1998 pattern-language paper by five authors, among them Schwaber and Sutherland, describes the step before a Sprint. The team meets the product manager, selects the backlog it believes it can complete in about thirty days, states the objective of the Sprint and breaks the backlog into tasks that members sign up for. It is the earliest description of this step read for this page.[^beedle-1998]

The 2020 Scrum Guide names the event and gives it three topics: why, what and how. It limits it to eight hours for a one-month Sprint, usually less for a shorter one.[^guide]

## What it solves

- **Work without a purpose.** The team must finish a Sprint Goal before the event ends, saying why the Sprint is valuable to stakeholders.[^guide]
- **A load set by someone else.** The Developers select the items through discussion with the Product Owner, and nobody else tells them how to turn items into increments.[^guide]
- **Items too vague to start.** The Scrum Team may refine items during the event, and the Developers often break them into pieces of one day or less.[^guide]

## What it does not solve

- **Knowing how much fits.** The guide says this can be challenging, and that knowing their past performance, upcoming capacity and Definition of Done makes Developers more confident in their forecasts.[^guide]
- **Our reading:** it does not replace refinement. A team that first reads its items in this event spends it on questions that only someone absent can answer.
- **Our reading:** the order of the Product Backlog is decided before the meeting.

## When it fits, when it strains

- **Our reading:** it fits when priorities move, because the work is chosen again at the start of every Sprint.
- **Our reading:** it strains when the people the work serves are reachable only at milestones, because the goal is a guess about what they value.
- **Our reading:** it strains for support work, where the requests of the coming weeks do not exist yet.

## Strengths and weaknesses

- **Strength:** the Sprint Goal, the chosen items and the plan together form the Sprint Backlog, which the guide calls a highly visible picture of the work.[^guide]
- **Strength:** others may be invited to give advice, so knowledge outside the team can be brought in.[^guide]
- **Our reading:** it takes the whole team's time at once, and a poorly prepared backlog makes it long.

## How it goes wrong

- **No goal.** A study of practice reports some teams with no Sprint Goal, because they did not understand its purpose or their scattered priorities made a common one hard to find.[^masood-2020]
- **One person fills the Sprint.** The same study reports Sprint backlogs put together by a single person, such as a Product Owner, a business consultant or a project manager.[^masood-2020]
- **It drags on.** A paper built on 13 case studies observed that planning tended to go faster for teams that refined their backlog during the Sprint.[^verwijs-2022]
- **Our reading:** the team fills every hour of capacity, and the first surprise breaks the plan.

## How to adopt it

The Sprint Goal and the Developers' selection of items come from the Scrum Guide.[^guide] **Our reading:** these five steps are a way to prepare and run the event.

1. Before the meeting, order the top of the Product Backlog and make its first items clear enough to discuss.
2. Agree on one Sprint Goal in one sentence.
3. Let the Developers pull items toward that goal until they judge the Sprint full.
4. **Our reading:** break the first few days of work into small tasks. Leave the rest rougher.
5. Keep the goal, the items and the plan where everyone can see them.

## How it relates

It is part of [Scrum](scrum.md) and starts every [Sprint](sprint.md). Its plan is inspected each day in the [Daily Scrum](daily-scrum.md) and adapted as necessary.[^guide]

**Our reading:** it is easy to confuse with release planning, which looks several Sprints ahead toward a date.

## What changes with AI

The 2020 guide does not mention AI.[^guide]

- One industrial report says a team used prompt-driven prototypes as requirements and replaced estimation and sprint planning with continuous pull-based flow. It is a single, uncontrolled case.[^jansen-2026]
- **Our reading:** where agents build in hours, the part of planning worth keeping is the choice of goal and of the checks that will show it was met.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^beedle-1998]: Mike Beedle, Martine Devos, Yonat Sharon, Ken Schwaber, Jeff Sutherland (1998). [SCRUM: An extension pattern language for hyperproductive software development](http://jeffsutherland.org/scrum/scrum_plop.pdf). Primary source, accessed 2026-12-26.

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^masood-2020]: Zainab Masood, Rashina Hoda, Kelly Blincoe (2020). [Real World Scrum: A Grounded Theory of Variations in Practice](https://arxiv.org/abs/2103.15268). Field study or report, accessed 2026-12-26.

[^verwijs-2022]: Christiaan Verwijs, Daniel Russo (2022). [A Theory of Scrum Team Effectiveness](https://arxiv.org/abs/2105.12439). Field study or report, accessed 2026-12-26.

[^jansen-2026]: Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden (2026). [Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market](https://arxiv.org/abs/2612.15607). Field study or report, accessed 2026-12-26.
