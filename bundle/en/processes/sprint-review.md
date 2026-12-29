---
type: Process
title: Sprint Review
description: A working session near the end of a Sprint where the Scrum Team and stakeholders inspect the result and work together on what to do next.
x-pb-id: sprint-review
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-origin:
  by: [Ken Schwaber, Jeff Sutherland]
  year: 1995
  source: guide
x-pb-relations:
  - to: scrum
    type: part-of
    note: It is one of the events the Scrum Guide defines.
  - to: sprint
    type: part-of
    note: It is the second to last event of a Sprint.
x-pb-solves:
  - problem: stakeholder-feedback-late
    how: Key stakeholders see the results of the work at least once every Sprint.
    evidence: origin
    source: guide
  - problem: plan-cannot-change
    how: Attendees collaborate on what to do next, and the Product Backlog may be adjusted.
    evidence: origin
    source: guide
x-pb-does-not-solve:
  - problem: defects-found-late
    how: Only work that already meets the Definition of Done may be presented, so checking has to happen earlier.
    evidence: origin
    source: guide
  - problem: user-needs-unknown
    how: Hearing opinions about a result is not the same as watching people use it.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: What has changed around the product is discussed with the result in view.
    evidence: origin
    source: guide
  - when: { release-cadence: continuous }
    effect: fits
    why: Work can be delivered before the Review, which should never be considered a gate to releasing it.
    evidence: origin
    source: guide
  - when: { customer-access: milestones-only }
    effect: strains
    why: Without stakeholders in the room, the session becomes a report inside the team.
    evidence: reading
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: Feedback that changes what to build has to pass through the contract first.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A proposal keeps the event and sets aside human time in it for acceptance and risk calls.
  source: sdad-2026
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
The Sprint Review is the Scrum event where the team and its key stakeholders look at what a Sprint produced and work together on what to do next. The guide calls it a working session and asks teams not to limit it to a presentation.[^guide]

## At a glance

![Two lanes, stakeholders above and the Scrum Team below: the result goes up at the Review and feedback comes down into the next planning](sprint-review.svg)

Time runs from left to right over two Sprints. The height shows who holds the work. At each Review the result crosses to the stakeholders, and what they say comes back as feedback and a changed backlog that shapes the next plan. The flags show that finished work may be released before the Review.

## Words used here

| Word | What it means here |
|---|---|
| Stakeholders | **Our reading:** people outside the Scrum Team with an interest in the product, such as users and those who pay for it. |
| Increment | A usable step toward the Product Goal.[^guide] **Our reading:** it is working product, and a slide about it does not count. |
| Product Goal | A future state of the product that the team plans against.[^guide] |
| Product Backlog | What the product still needs, listed in order.[^guide] |
| Definition of Done | The quality work must meet before it can be presented or released.[^guide] |

## Where it comes from

The Scrum Guide says that Ken Schwaber and Jeff Sutherland first presented Scrum together in 1995.[^guide] Schwaber's paper on the process follows every Sprint with a review attended by the whole team and product management. It can include customers, sales and marketing, covers working systems, and may add new backlog items that change the content and direction of the work.[^schwaber-1995]

The 2020 guide makes it the second to last event of a Sprint, limited to four hours for a one-month Sprint.[^guide]

## What it solves

- **Results seen too late.** The team presents its work to key stakeholders, and progress toward the Product Goal is discussed.[^guide]
- **A plan cut off from its surroundings.** Attendees go over what was done and what has changed around them, and collaborate on what to do next.[^guide]
- **A backlog that goes stale.** It may be adjusted there to meet new opportunities.[^guide]

## What it does not solve

- **Release approval.** An increment may be delivered before the Sprint ends, and the guide says the Review should never be considered a gate to releasing value.[^guide]
- **Unfinished work.** Items that do not meet the Definition of Done cannot be released or presented, and go back to the Product Backlog.[^guide]
- **Our reading:** it is not user research. Stakeholders say what they think of a result, which is not the same as watching the people who use it.

## When it fits, when it strains

- **Our reading:** it fits products whose direction is still being found, where the result itself changes what people want next.
- **Our reading:** it strains when stakeholders appear only at milestones, because there is nobody to answer.
- **Our reading:** it strains under a fixed-scope contract, where changing course means renegotiating.

## Strengths and weaknesses

- **Strength:** it gives every Sprint a set point for showing work to stakeholders.[^guide]
- **Our reading:** problems of direction can then surface within one Sprint.
- **Strength:** a paper built on 13 case studies found that letting stakeholders try the product themselves tended to draw out more constructive feedback than formal presentations.[^verwijs-2022]
- **Weakness:** in the same cases, only a few teams used it to reflect on the larger objective and inform the next steps.[^verwijs-2022]

## How it goes wrong

- **Nobody comes.** Some teams in the case studies never invited stakeholders.[^verwijs-2022]
- **Slides instead of software.** Teams that released less often frequently showed static presentations or release logs rather than a working increment.[^verwijs-2022]
- **Our reading:** it turns into acceptance by a manager, and the team stops showing anything uncertain.

## How to adopt it

The guide calls the Review a working session.[^guide] **Our reading:** these five steps are a routine for running it that way.

1. Invite the people who use or pay for the result, and keep the same time each Sprint.
2. Show working software, on an environment they can reach.
3. Let them try it, and write down what they do and say.
4. Report progress toward the Product Goal, and what changed around the product.
5. Reorder the Product Backlog before leaving, or name who will.

## How it relates

It is part of [Scrum](scrum.md) and comes near the end of each [Sprint](sprint.md), after the work planned in [Sprint Planning](sprint-planning.md).[^guide] The retrospective that follows looks at how the team worked, while the Review looks at the product.[^guide]

## What changes with AI

The 2020 guide does not mention AI.[^guide]

- A preprint on agent-based development keeps the event: inspect the increment, gather stakeholder feedback and reserve human capacity for decisions on acceptance and risk.[^sdad-2026]
- **Our reading:** when agents produce more in a Sprint than stakeholders can try in one session, choosing what to put in front of them becomes part of the work.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^schwaber-1995]: Ken Schwaber (1995). [SCRUM Development Process](http://www.jeffsutherland.org/oopsla/schwapub.pdf). Primary source, accessed 2026-12-26.

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^verwijs-2022]: Christiaan Verwijs, Daniel Russo (2022). [A Theory of Scrum Team Effectiveness](https://arxiv.org/abs/2105.12439). Field study or report, accessed 2026-12-26.

[^sdad-2026]: Vu Hung Nguyen, Thanh Nguyen (2026). [SDAD: Spec-Driven Agentic Development for the AI-Native SDLC](https://arxiv.org/abs/2608.20341). Commentary, accessed 2026-12-26.
