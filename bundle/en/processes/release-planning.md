---
type: Process
title: Release Planning
description: Choose which stories go into each release, and roughly when, by negotiating scope and date.
x-pb-id: release-planning
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-origin:
  by: [Extreme Programming]
  year: 1999
  source: wells-planning
x-pb-relations:
  - to: extreme-programming
    type: part-of
    note: It is the XP meeting that creates the plan for the overall project.
  - to: user-stories
    type: used-with
    note: Stories are estimated and arranged into releases.
  - to: planning-poker
    type: used-with
    note: It was designed for estimating stories in this meeting.
  - to: spike
    type: used-with
    note: A spike can make a risky story estimate more reliable.
x-pb-solves:
  - problem: scope-priority-fights
    how: The customer decides priority and developers estimate, then developers, customers and managers negotiate until all can agree to the plan.
    evidence: origin
    source: wells-planning
  - problem: plan-cannot-change
    how: Iterations are planned in detail only just before each begins, not in advance.
    evidence: reading
    source: wells-planning
x-pb-does-not-solve:
  - problem: dates-slip
    how: A plan built on hopeful estimates slips however carefully the meeting is run.
    evidence: reading
  - problem: cross-team-dependencies
    how: The Wells page on release planning describes no step for coordinating several teams.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: periodic }
    effect: fits
    why: Each release is a natural unit to plan and then replan.
    evidence: reading
  - when: { release-cadence: continuous }
    effect: strains
    why: With no release boundary, the plan has little to hang on.
    evidence: reading
  - when: { team-count: many }
    effect: strains
    why: One meeting of one team cannot settle dependencies between teams.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The material read for this page does not discuss AI agents.
x-pb-sources:
  - key: wells-planning
    title: Release Planning (extremeprogramming.org)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/planninggame.html
    kind: primary
    accessed: 2026-12-26
  - key: grenning-2002
    title: "Planning Poker or How to avoid analysis paralysis while release planning"
    author: [James W. Grenning]
    year: 2002
    url: https://wingman-sw.com/papers/PlanningPoker-v1.1.pdf
    kind: primary
    accessed: 2026-12-26
  - key: diebold-2015
    title: What Do Practitioners Vary in Using Scrum?
    author: [Philipp Diebold, Jan-Peter Ostberg, Stefan Wagner, Ulrich Zendler]
    year: 2015
    url: https://arxiv.org/abs/1703.10361
    kind: field
    accessed: 2026-12-26
x-pb-kit: release-planning
x-pb-reviewed: 2026-12-26
---
Release planning creates a release plan, which lays out the overall project, including which user stories go into the first or next release.[^wells-planning] In Extreme Programming, the plan made at a release planning meeting is used to create the plans of the individual iterations.[^wells-planning]

## At a glance

![Three plans against time: three cards an iteration reach the release in three iterations; at two cards an iteration, keeping the date moves three cards to a later release, and keeping the cards takes five iterations](release-planning.svg)

Time runs from left to right, and the numbers are invented. The first release is planned from estimated story cards.[^wells-planning] Only the next iteration is planned in detail.[^wells-planning] A team can plan by time or by scope using its project velocity.[^wells-planning] **Our reading:** when the measured pace is slower than planned, planning by time moves cards to a later release, and planning by scope moves the date.

## Words used here

| Word | What it means here |
|---|---|
| Release | **Our reading:** a set of working software handed to its users. It usually spans several iterations. |
| User stories | The items that the developers estimate and the customer arranges into releases.[^wells-planning] |
| Iterations | Short periods of work, each planned in detail only just before it begins.[^wells-planning] **Our reading:** Scrum calls its version a Sprint. |
| Project velocity | The team's measured pace, used to turn iterations into scope or estimated weeks into a number of iterations.[^wells-planning] |
| Ideal programming weeks | The unit in which developers estimate each story.[^wells-planning] **Our reading:** it is not calendar time. |

## Where it comes from

Don Wells's 1999 page on XP describes a release planning meeting in which technical people make technical decisions and business people make business decisions. The developers estimate each story in ideal programming weeks, the customer chooses what matters most, and together they move cards on a table into the first or next release. The page says the meeting was called the planning game. 1999 is the date on the page, not a date it gives for the start of the practice.[^wells-planning]

James Grenning wrote Planning Poker in 2002 as a way to run the estimating step of this meeting.[^grenning-2002]

## What it solves

- **Who decides what.** The page separates business decisions from technical ones and gives rules for negotiating a schedule everyone can commit to.[^wells-planning]
- **Date or scope.** A team can plan by time, multiplying iterations by project velocity, or by scope, dividing estimated weeks by velocity.[^wells-planning]
- **A plan management dislikes.** The page forbids changing estimates to fit and asks the team to negotiate the plan instead.[^wells-planning]

## What it does not solve

- **Our reading:** it does not protect quality under deadline pressure. Wells warns that quality below excellent has unforeseen effects on the other three variables, which may not become obvious until the project slows badly just before the deadline.[^wells-planning]
- **Our reading:** a date stays uncertain, because the forecast rests on the current pace.
- **Our reading:** whether a release is worth shipping is a separate judgment.

## When it fits, when it strains

- **Our reading:** it fits when releases are periodic, because each one is a natural unit to plan.
- **Our reading:** it strains when every change ships as soon as it is ready, because there is no release to fill.
- **Our reading:** it strains with several dependent teams, which need to plan with each other too.

## Strengths and weaknesses

- **Our reading:** the trade between date and scope is made openly, with both sides in the room. The page names four variables (scope, resources, time and quality) and says no one can control all four.[^wells-planning]
- **Our reading:** it needs someone who can make business choices in the room, so a team without one will struggle.

## How it goes wrong

- **Estimates edited to please.** The page warns that underestimating now causes problems later.[^wells-planning]
- **Hiring into a deadline.** The page says to let developers moderate the customer's wish to have the project done at once by hiring too many people at one time.[^wells-planning]
- **Our reading:** the first plan is treated as fixed, and later learning is ignored.

## How to adopt it

1. Write the stories and get estimates from those who will build them.[^wells-planning]
2. Ask the customer to put them in order of importance.[^wells-planning]
3. Arrange cards into the first release, aiming at a usable and testable system.[^wells-planning]
4. Plan by time or by scope using your measured pace.[^wells-planning]
5. **Our reading:** revisit the later releases after each iteration with the pace you actually measured.

## How it relates

It is part of [Extreme Programming](extreme-programming.md), where Wells says it was called the [Planning Game](planning-game.md).[^wells-planning] It uses [User Stories](user-stories.md).[^wells-planning] Grenning's paper applies [Planning Poker](planning-poker.md) to its estimating.[^grenning-2002]

**Our reading:** a risky story may need a [Spike](spike.md) before you can place it.

Of ten German companies interviewed about their Scrum practice, seven had a release plan.[^diebold-2015] In comparing their results with an earlier survey, the authors write that the release plan was "used seldom and only in a very vague form".[^diebold-2015]

**Our reading:** it is easy to confuse with [Sprint Planning](sprint-planning.md), which plans one Sprint rather than a release.

## What changes with AI

- The XP page and the study read for this page do not discuss AI agents.[^wells-planning][^diebold-2015]
- **Our reading:** if agents shorten building, releases can be smaller and planned more often, and the limit moves to reviewing and accepting the work.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^wells-planning]: Don Wells (1999). [Release Planning (extremeprogramming.org)](http://www.extremeprogramming.org/rules/planninggame.html). Primary source, accessed 2026-12-26.

[^grenning-2002]: James W. Grenning (2002). [Planning Poker or How to avoid analysis paralysis while release planning](https://wingman-sw.com/papers/PlanningPoker-v1.1.pdf). Primary source, accessed 2026-12-26.

[^diebold-2015]: Philipp Diebold, Jan-Peter Ostberg, Stefan Wagner, Ulrich Zendler (2015). [What Do Practitioners Vary in Using Scrum?](https://arxiv.org/abs/1703.10361). Field study or report, accessed 2026-12-26.
