---
type: Process
title: Sprint
description: A fixed-length period of one month or less that contains all the work and events of one Scrum cycle.
x-pb-id: sprint
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-origin:
  by: [Ken Schwaber, Jeff Sutherland]
  year: 1995
  source: guide
x-pb-relations:
  - to: scrum
    type: part-of
    note: The Sprint is the event that contains every other Scrum event.
  - to: timeboxing
    type: implements
    note: A Sprint has a fixed length, and unfinished work does not move its end.
x-pb-solves:
  - problem: plan-cannot-change
    how: Each Sprint is short, and the plan for the next one can use what this one showed.
    evidence: origin
    source: guide
  - problem: stakeholder-feedback-late
    how: Every Sprint, one month or less, has a review near its end where stakeholders see the result.
    evidence: origin
    source: guide
  - problem: progress-invisible
    how: Every Sprint is a point where progress toward the product goal is inspected.
    evidence: origin
    source: guide
x-pb-does-not-solve:
  - problem: estimates-unreliable
    how: A fixed length does not tell how much work fits in it.
    evidence: reading
  - problem: unplanned-work-interrupts
    how: A Sprint protects its goal, and offers no way to handle a steady stream of urgent requests.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: A shorter Sprint can limit the cost and effort at risk when a goal turns invalid.
    evidence: origin
    source: guide
  - when: { release-cadence: continuous }
    effect: fits
    why: Finished work may be delivered before the Sprint ends.
    evidence: origin
    source: guide
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Urgent requests do not wait for the next Sprint.
    evidence: reading
  - when: { who-writes-code: mostly-agents }
    effect: strains
    why: Agents may finish work far sooner than the period lasts, so the boundary can interrupt it.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: In one project, the team stopped committing to sprints and moved to continuous pull-based flow.
  source: jansen-2026
x-pb-sources:
  - key: schwaber-1995
    title: SCRUM Development Process
    author: Ken Schwaber
    year: 1995
    url: http://www.jeffsutherland.org/oopsla/schwapub.pdf
    kind: primary
    accessed: 2026-12-26
  - key: guide
    title: The Scrum Guide (November 2020)
    author: [Ken Schwaber, Jeff Sutherland]
    year: 2020
    url: https://scrumguides.org/scrum-guide.html
    kind: primary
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
  - key: sdad-2026
    title: "SDAD: Spec-Driven Agentic Development for the AI-Native SDLC"
    author: [Vu Hung Nguyen, Thanh Nguyen]
    year: 2026
    url: https://arxiv.org/abs/2608.20341
    kind: commentary
    accessed: 2026-12-26
x-pb-kit: { see: scrum }
x-pb-reviewed: 2026-12-26
---
A Sprint is a period of fixed length, one month or less, in which a Scrum Team turns selected work into a usable Increment. A new Sprint starts as soon as the previous one ends, and the planning, daily, review and retrospective events all happen inside it.[^guide]

## At a glance

![Two rows cover the same two months: two one-month Sprints with long arcs, and eight one-week Sprints with short arcs](sprint.svg)

Time runs from left to right. Both rows cover the same two months and differ only in where the Sprints are cut. Each arc runs from the planning of a Sprint to the point where its result is judged, so a long Sprint lets a wrong idea live longer. The end date does not move, and what is not finished goes back to the list of wanted work.

## Words used here

| Word | What it means here |
|---|---|
| Increment | A usable step toward the Product Goal that works with the earlier ones.[^guide] |
| Goal | The Sprint Goal, the single objective for the Sprint.[^guide] No change may endanger it during the Sprint.[^guide] |
| Product Owner | The one person accountable for maximizing the value of the product.[^guide] **Our reading:** it is not the same as a project manager. |
| Empiricism | Deciding from what has been observed. The guide says Scrum is founded on it.[^guide] |
| Cancel | To end a Sprint because its goal has become obsolete, which only the Product Owner may do.[^guide] |

## Where it comes from

The Scrum Guide says that Ken Schwaber and Jeff Sutherland first presented Scrum together at the OOPSLA conference in 1995.[^guide] Schwaber's paper on the process describes a Sprint as a set of development activities over a set period, usually one to four weeks, chosen from the complexity of the product, the risk and the oversight wanted. The copy read for this page cites work from 1996.[^schwaber-1995]

In that paper, Sprints sit between a planning phase and a closure phase, and the team runs them until the product is judged ready.[^schwaber-1995] The current guide drops those outer phases. It caps a Sprint at one month and says each one may be considered a short project.[^guide]

## What it solves

- **A horizon that is too long.** When it is, the guide says, the goal may become invalid and complexity and risk may rise. Shorter Sprints can give more cycles of learning and limit the cost and effort at risk.[^guide]
- **No regular point of inspection.** Progress toward the product goal is inspected and adapted at least once every calendar month.[^guide]
- **A moving target.** During a Sprint, no change may endanger its goal, while what is in scope can be made clearer and agreed again with the Product Owner as the team learns.[^guide]

## What it does not solve

- **Forecasting.** The guide names burn-downs, burn-ups and cumulative flows as ways to forecast, and says that, while useful, they do not replace empiricism.[^guide]
- **Our reading:** a fixed length does not tell how much fits inside it. That takes past results and judgement.
- **Our reading:** it does not build quality in. The guide says quality does not decrease during a Sprint,[^guide] and the practices that keep it from decreasing have to come from elsewhere.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements keep changing | fits | A shorter Sprint can limit the cost and effort at risk when a goal turns invalid.[^guide] |
| Releases go out continuously | fits | Finished work may be delivered before the Sprint ends.[^guide] |
| Mostly support and operations | strains | **Our reading:** urgent requests do not wait for the next Sprint. |
| Agents write most of the code | strains | **Our reading:** agents may finish work far sooner than the period lasts. A preprint proposal argues that the two-week boundary then interrupts them.[^sdad-2026] |

## Strengths and weaknesses

- **Strength:** fixed length creates consistency, and the set events inside reduce the need for other meetings.[^guide]
- **Strength:** only the Product Owner has the authority to cancel a Sprint, which may happen when its goal becomes obsolete.[^guide]
- **Our reading:** the same fixed end date invites a rush in the last days when work is large.

## How it goes wrong

- **An end date that means nothing.** A paper built on 13 case studies reports that in some of them teams saw Sprints as artificial boxes, where unfinished work could be carried into the next one.[^verwijs-2022]
- **Our reading:** testing is left to the last days, and the Sprint turns into a small waterfall.
- **Our reading:** the length is stretched whenever work runs late, so there is no longer a regular point to compare plan with result.

## How to adopt it

**Our reading:** these five steps are a way to start running Sprints. Shorter is safer at first, because a team learns how the events work by running them more often.

1. Choose a length of one or two weeks to start with, and fix the weekday it begins.
2. Hold to the end date. Return unfinished items to the list and reorder it.
3. State one goal for each Sprint.
4. Put the planning, daily, review and retrospective events in the calendar for several Sprints ahead.
5. Change the length only between Sprints, and give a new length a few Sprints before judging it.

## How it relates

The Sprint is part of [Scrum](scrum.md) and contains [Sprint Planning](sprint-planning.md), the [Daily Scrum](daily-scrum.md), the [Sprint Review](sprint-review.md) and the retrospective.[^guide]

**Our reading:** a team that wants flow without fixed periods can look at the [Kanban Method](kanban-method.md).

## What changes with AI

The 2020 guide does not mention AI.[^guide]

- One industrial report says a team stopped committing to sprints and moved to continuous pull once coding agents made building cheap. It kept a monthly retrospective. Its authors call the results single-case, uncontrolled observations.[^jansen-2026]
- A table in one preprint keeps a time-box, reframed so that it does not interrupt the continuous work of agents.[^sdad-2026]
- **Our reading:** agents shorten building far more than they shorten asking people whether the result is right. The length of a Sprint should follow how often those people can answer.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^schwaber-1995]: Ken Schwaber (1995). [SCRUM Development Process](http://www.jeffsutherland.org/oopsla/schwapub.pdf). Primary source, accessed 2026-12-26.

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^verwijs-2022]: Christiaan Verwijs, Daniel Russo (2022). [A Theory of Scrum Team Effectiveness](https://arxiv.org/abs/2105.12439). Field study or report, accessed 2026-12-26.

[^jansen-2026]: Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden (2026). [Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market](https://arxiv.org/abs/2612.15607). Field study or report, accessed 2026-12-26.

[^sdad-2026]: Vu Hung Nguyen, Thanh Nguyen (2026). [SDAD: Spec-Driven Agentic Development for the AI-Native SDLC](https://arxiv.org/abs/2608.20341). Commentary, accessed 2026-12-26.
