---
type: Process
title: Scrum
description: A framework in which a small team works in Sprints of one month or less and adapts from what each one shows.
x-pb-id: scrum
x-pb-kind: framework
x-pb-layer: team-cadence
x-pb-origin:
  by: [Ken Schwaber, Jeff Sutherland]
  year: 1995
  source: guide
x-pb-relations:
  - to: lean
    type: derived-from
    note: The 2020 Scrum Guide says Scrum is founded on empiricism and lean thinking.
x-pb-solves:
  - problem: plan-cannot-change
    how: Every Sprint ends with an inspection that can change what is built next.
    evidence: origin
    source: guide
  - problem: stakeholder-feedback-late
    how: The Sprint Review puts the result in front of stakeholders at least once a Sprint.
    evidence: origin
    source: guide
  - problem: no-regular-improvement
    how: The Sprint Retrospective ends every Sprint with a look at how the team worked.
    evidence: origin
    source: guide
x-pb-does-not-solve:
  - problem: code-health-declines
    how: It asks for a Definition of Done and names no engineering technique that would meet it.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: The plan is remade every Sprint from what was just learned.
    evidence: origin
    source: guide
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Urgent requests arrive inside a Sprint and compete with its goal.
    evidence: reading
  - when: { team-count: many }
    effect: strains
    why: Teams on one product share a goal, a backlog, an owner and a Definition of Done, and the guide says little about their day-to-day coordination.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: A Sprint Review without stakeholders turns into a status report inside the team.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: The 2020 guide does not mention AI, and later unofficial work and field reports propose different changes.
  source: expansion
x-pb-sources:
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
  - key: expansion
    title: Scrum Guide Expanded (version 2026.1, not the official Scrum Guide)
    author: [John Coleman, Ralph Jocham, Jeff Sutherland]
    year: 2026
    url: https://scrumexpansion.org/scrum-guide-expanded/
    kind: commentary
    accessed: 2026-12-26
  - key: jansen-2026
    title: "Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market"
    author: [Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden]
    year: 2026
    url: https://arxiv.org/abs/2612.15607
    kind: field
    accessed: 2026-12-26
x-pb-kit: scrum
x-pb-reviewed: 2026-12-26
---
Scrum is a framework in which one small team turns a list of wanted changes into usable increments, one fixed-length Sprint at a time. The 2020 Scrum Guide calls it lightweight and purposefully incomplete: it defines a few accountabilities, events and artifacts and leaves the techniques to the team.[^guide]

## At a glance

![Scrum on a time axis: one-day arcs from each Daily Scrum to the next sit between Sprint-long arcs from Sprint Planning to the Review and to the Retrospective, and an arrow carries both into the next Sprint Planning](scrum.svg)

Time runs from left to right across one Sprint and the start of the next. Each arc starts where work is planned and ends where it is judged, so a wider arc means a longer wait. The Daily Scrum arcs span one working day. The arcs to the Sprint Review and the Retrospective span the whole Sprint, so a wrong idea about what to build can live that long before the Review catches it. What those two events teach cannot change the Sprint that is ending: the squared arrow carries it into the next Sprint Planning. The flags show that finished work may be released without waiting for the Review.

## What people mean by it

The guide is strict: using only parts of Scrum is possible, but "the result is not Scrum".[^guide] Practice is wider. Interviews with 45 people from 30 companies found significant variations in how work is broken down, estimated and assigned, and in roles and artifacts. The authors claim that not every variation is misuse, and sort them into standard, necessary, contextual and clear deviations.[^masood-2020]

| What "we do Scrum" can mean | How to tell | What to expect |
|---|---|---|
| All of the framework in the guide | Every event happens and has an outcome, and the team picks its own work | What the guide describes[^guide] |
| Scrum with changes the team can explain | Someone can say what was changed, and why it suits this work | **Our reading:** the change may be sound. Ask what the dropped part was for, and what does that job now. |
| The meetings and the vocabulary | A lead assigns the tasks, or a manager decides how much goes into a Sprint | The study calls a lead who regularly assigns work, with no effort to move to self-assignment, a clear departure from Scrum[^masood-2020] |

**Our reading:** ask who decides how much goes into the next Sprint, and what the last Sprint Review changed. The answers say more than a list of meetings does.

## Words used here

| Word | What it means here |
|---|---|
| Sprint | An event of fixed length, one month or less, that contains all the other events. The next one starts as soon as the last ends.[^guide] **Our reading:** the word does not ask anyone to work faster. |
| Product Backlog | What the product still needs, listed in order. It is the only source of work for the team. It changes as the team learns.[^guide] |
| Increment | A usable step toward the Product Goal that works together with all earlier ones. A Sprint can create several.[^guide] |
| Definition of Done | A formal description of the quality an Increment must reach. Work that does not meet it is not part of the Increment.[^guide] |
| Accountability | What one of the three, Product Owner, Scrum Master or Developers, answers for.[^guide] **Our reading:** it is not a job title. |
| Developers | Everyone on the team who creates any part of the Increment,[^guide] so a tester or a designer is one too. |

## Where it comes from

Ken Schwaber and Jeff Sutherland first presented Scrum together at the OOPSLA conference in 1995, and published the first Scrum Guide in 2010. The current guide is the revision of November 2020.[^guide]

The guide grounds Scrum in empiricism, the idea that knowledge comes from experience, and in lean thinking, which cuts waste. Three things make empiricism work: the work is visible, people inspect it, and they adapt.[^guide]

One team, typically of ten or fewer people, holds three accountabilities: a Product Owner who orders the Product Backlog, a Scrum Master who is accountable for the team's effectiveness, and Developers who build the increment.[^guide]

## What it solves

- **A plan that cannot take in what was learned.** Each Sprint is planned when it starts, and the Product Backlog may be adjusted at the Sprint Review to meet new opportunities.[^guide]
- **Results seen too late.** At the Sprint Review the team and stakeholders inspect what was done and decide what to do next. The guide calls it a working session, not only a presentation.[^guide]
- **No habit of improvement.** The Retrospective ends each Sprint by asking how to raise quality and effectiveness.[^guide]

## What it does not solve

- **Engineering practice.** The guide says that various processes, techniques and methods can be employed within the framework.[^guide] **Our reading:** a team that adopts only the events can ship code that gets harder to change every Sprint. Testing, review and integration have to come from elsewhere.
- **Our reading:** it does not decide what is worth building. It gives the Product Owner the order of the backlog, and says little about how to study users.
- **Our reading:** date forecasts are left to you. The guide names burn-downs, burn-ups and cumulative flows as practices that exist, and says they do not replace empiricism.[^guide]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements keep changing | fits | Each Sprint replans from what was just learned.[^guide] |
| Mostly support and operations | strains | **Our reading:** urgent requests arrive mid-Sprint and compete with the Sprint Goal. |
| Many teams on one product | strains | **Our reading:** the teams share a Product Goal, Product Backlog, Product Owner and Definition of Done, and the guide says little about their day-to-day coordination. |
| Stakeholders appear only at milestones | strains | **Our reading:** without them the Review becomes a status meeting. |

## Strengths and weaknesses

- **Strength:** every Sprint has set events for inspection, which the guide uses to create regularity.[^guide]
- **Weakness:** the guide states that using only parts of Scrum is possible but the result is not Scrum.[^guide]
- **Our reading:** for two people, or for a queue of small requests, five events and three accountabilities are a lot of process to run.

A survey of 1,978 Scrum teams supports a model of what makes such a team effective. It names responsiveness, concern for stakeholders, continuous improvement, team autonomy and management support. Every team in the survey used Scrum, so it does not show that Scrum does better than another way of working.[^verwijs-2022]

## How it goes wrong

- **A lead hands out the tasks.** A study with 45 participants from 30 companies classed team leads assigning work on a regular basis, with no move toward self-assignment, as a clear departure from Scrum.[^masood-2020]
- **Someone other than the Developers sets the load.** The same study reports Product Owners, business consultants or project managers deciding how much work, and which, the team delivers in a Sprint.[^masood-2020]
- **The Review has no audience.** A paper built on 13 case studies reports that in three of them there were teams that never invited stakeholders to it.[^verwijs-2022]
- **Our reading:** the Sprint turns into a small waterfall, with testing squeezed into its last days. Splitting items until they can be finished within a few days avoids this.

The study of task assignment is limited to people who answered its call, and Reviews and Retrospectives are outside its scope. Its authors do not claim that the findings generalize.[^masood-2020]

## How to adopt it

**Our reading:** a team new to Scrum could begin with these six steps. The order is ours, and so are the Sprint length and the single change after the first Retrospective.

1. Name one Product Owner, one Scrum Master and the Developers.
2. Write one Product Goal and order a short Product Backlog toward it.
3. Pick a Sprint length of one or two weeks and keep it.
4. Agree on a Definition of Done that includes the tests and review you expect.
5. Invite the people who will use the result to the first Sprint Review.
6. End the first Sprint with a Retrospective and make one change.

## How it relates

The guide says Scrum draws on [Lean](lean.md) thinking, which reduces waste and keeps attention on the essentials.[^guide] Its events leave room for other practices: a team can limit work in progress with the [Kanban Method](kanban-method.md) without changing its Sprints.

## What changes with AI

The 2020 guide does not mention AI.[^guide]

- An unofficial expansion, written with one of the two authors of the guide, states that a Product Developer may be human or automated. It also says that the Product Owner must be human and that at least one Product Developer should be.[^expansion]
- One industrial report describes a London insurance project that replaced estimation and Sprint Planning with continuous pull-based flow once coding agents made building cheap. Its abstract reports delivery about twelve months ahead of the original plan, at about sixty percent of the cost of the larger team it replaced. Its authors call these single-case, uncontrolled observations.[^jansen-2026]
- **Our reading:** one project can show that such a change is possible. It cannot show that the same change will work for another team. When agents build in hours, the Sprint Review is the first loop to shorten.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^masood-2020]: Zainab Masood, Rashina Hoda, Kelly Blincoe (2020). [Real World Scrum: A Grounded Theory of Variations in Practice](https://arxiv.org/abs/2103.15268). Field study or report, accessed 2026-12-26.

[^verwijs-2022]: Christiaan Verwijs, Daniel Russo (2022). [A Theory of Scrum Team Effectiveness](https://arxiv.org/abs/2105.12439). Field study or report, accessed 2026-12-26.

[^expansion]: John Coleman, Ralph Jocham, Jeff Sutherland (2026). [Scrum Guide Expanded (version 2026.1, not the official Scrum Guide)](https://scrumexpansion.org/scrum-guide-expanded/). Commentary, accessed 2026-12-26.

[^jansen-2026]: Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden (2026). [Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market](https://arxiv.org/abs/2612.15607). Field study or report, accessed 2026-12-26.
