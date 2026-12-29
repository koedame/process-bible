---
type: Process
title: Scrum@Scale
description: Jeff Sutherland's framework that scales Scrum as a network of Scrum Teams with two linked leadership cycles.
x-pb-id: scrum-at-scale
x-pb-kind: framework
x-pb-layer: scaling
x-pb-origin:
  by: [Jeff Sutherland]
  year: 2014
  source: interview
x-pb-relations:
  - to: scrum
    type: derived-from
    note: The guide scales the Scrum framework and keeps its accountabilities, events and artifacts.
  - to: scrum-of-scrums
    type: derived-from
    note: It groups teams into a Scrum of Scrums that works as a team and holds a scaled Daily Scrum.
x-pb-solves:
  - problem: cross-team-dependencies
    how: A Scrum of Scrums, ideally of four or five teams, meets daily and coordinates how the work is done.
    evidence: origin
    source: guide
  - problem: priorities-unaligned
    how: A Product Owner team and a Chief Product Owner keep one ordered direction, with executives in a MetaScrum at least every Sprint.
    evidence: origin
    source: guide
  - problem: no-regular-improvement
    how: A scaled Retrospective runs every Sprint.
    evidence: origin
    source: guide
x-pb-does-not-solve:
  - problem: code-health-declines
    how: The guide describes organization and meetings and leaves engineering practice to the teams.
    evidence: reading
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: Scrum of Scrums groups can be nested into larger ones as the number of teams grows.
    evidence: origin
    source: guide
  - when: { team-count: one }
    effect: strains
    why: The guide says to run Scrum well before scaling.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page do not discuss AI.
  source: guide
x-pb-sources:
  - key: guide
    title: The Official Scrum@Scale Guide (English source file in the official repository)
    author: [Jeff Sutherland, Scrum Inc.]
    year: 2022
    url: https://raw.githubusercontent.com/scrumatscale/official-guide/master/guide-us-english.tex
    kind: primary
    accessed: 2026-12-27
  - key: interview
    title: "Scrum@Scale: An Interview with Agile Manifesto Co-Author and Scrum Co-Founder Jeff Sutherland"
    author: Shaaron A Alvares
    year: 2019
    url: https://www.infoq.com/articles/sutherland-scrum/
    kind: commentary
    accessed: 2026-12-27
  - key: conboy-2019
    title: "Implementing Large-Scale Agile Frameworks: Challenges and Recommendations"
    author: [Kieran Conboy, Noel Carroll]
    year: 2019
    url: https://arxiv.org/abs/1901.08130
    kind: field
    accessed: 2026-12-27
x-pb-kit: scrum-at-scale
x-pb-reviewed: 2026-12-27
---
Scrum@Scale is Jeff Sutherland's framework for scaling Scrum across an organization. It treats the organization as a network of Scrum Teams and builds larger units that behave like a team. Its guide names two problems of growth: each team delivers less, and management structures get in the way of agility.[^guide]

## At a glance

![Three meeting rhythms on one time axis: team Daily Scrums, a scaled Daily Scrum after them that passes impediments up to an Executive Action Team, and an Executive MetaScrum at least once per Sprint that sends direction back down](scrum-at-scale.svg)

Time runs from left to right across one Sprint. The lower row is each team's daily meeting. Above it, a short scaled meeting with a representative from each team takes what the teams cannot solve, and the Executive Action Team takes what that group cannot. Direction comes from the Executive MetaScrum, held at least once a Sprint.[^guide]

## Words used here

| Word | What it means here |
|---|---|
| Scrum of Scrums | A larger team made of several Scrum Teams, which operates as if it were one.[^guide] **Our reading:** elsewhere the name often means only a meeting of representatives. |
| Impediment | Something that blocks a team from meeting its commitment.[^guide] |
| Reference model | A small first set of teams that does Scrum well, which the organization copies as it scales.[^guide] |
| Executive Action Team | The leadership group that removes impediments the Scrum of Scrums cannot.[^guide] |
| Executive MetaScrum | The leadership forum that sets what is produced and in what priority.[^guide] |

## Where it comes from

Sutherland says that he started writing down a formal version and rolling out training in 2014. The interviewer dates the first guide to May 2018.[^interview] The guide names its foundations as Scrum, the theory of complex adaptive systems, game theory and Sutherland's work in biology. It credits IDX for the Scrum of Scrums and PatientKeeper for the MetaScrum.[^guide]

It has two cycles. The Scrum Master Cycle concerns how the product is made and runs through the Scrum of Scrums. The Product Owner Cycle concerns what is made and runs through Product Owner teams. They meet at team process and feedback.[^guide]

## What it solves

- **Dependencies between teams.** A Scrum of Scrums, ideally of four or five teams, holds a scaled Daily Scrum of at most fifteen minutes with a representative from each team.[^guide]
- **Impediments nobody can remove.** What the group cannot solve goes to the Executive Action Team, which keeps a backlog and works as a Scrum Team.[^guide]
- **No single view of priority.** A Product Owner team with a Chief Product Owner and an Executive MetaScrum, held at least once per Sprint, set direction.[^guide]

## What it does not solve

- **A weak Scrum underneath.** The guide says that an organization that cannot do Scrum cannot scale it, and that flaws in a Scrum are magnified.[^guide]
- **Our reading:** it does not say how to write code that several teams can change safely.
- **Our reading:** it asks for product feedback and gives no method for learning what users need.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many teams across an organization | fits | Scrum of Scrums groups can be nested as teams grow.[^guide] |
| One team | strains | **Our reading:** there is no coordination layer to build yet. |
| Executives who stay outside | strains | The guide wants an Executive Action Team of people able to remove impediments.[^guide] **Our reading:** if executives stay outside, nobody can act. |
| Teams new to Scrum | strains | The guide asks to start with a small reference model before scaling.[^guide] |

## Strengths and weaknesses

- The guide repeats the same team pattern at every level and asks for the least bureaucracy that works.[^guide]
- **Weakness:** the guide says that changing or leaving out components limits the benefits.[^guide]
- **Our reading:** its claims of linear growth and doubled value come from its proposer,[^guide] and we read no independent measurement of them.

## How it goes wrong

- **Leaders keep waterfall habits.** Sutherland says the most common problem he sees is managers who run waterfall above agile teams and use scaling to insulate themselves.[^interview]
- **Only a few Scrum practices are tried.** He says that teams doing so, for example with only the daily stand-up, find that it does not work well, and that the patterns have to be in place before scaling.[^interview]
- **The framework is chosen ad hoc.** A study of 13 implementations, some of them Scrum at Scale, found selection often based on one or two people reading a book or attending a talk.[^conboy-2019]
- **Our reading:** Scrum of Scrums meetings report progress and leave the impediments for next time.

## How to adopt it

Steps 1, 4 and 5 follow the guide. **Our reading:** steps 2, 3 and 6 are how we would carry out the rest.

1. Run Scrum well in a few teams first, as the reference model.[^guide]
2. Join a few teams, ideally four or five, into a Scrum of Scrums and name its Scrum of Scrums Master.
3. Hold a scaled Daily Scrum and a scaled Retrospective.
4. Form the Product Owner team and its Chief Product Owner.[^guide]
5. Set up the Executive Action Team and the Executive MetaScrum with leaders who will attend.[^guide]
6. Watch productivity, value delivery, quality and sustainability.

## How it relates

The [Scrum of Scrums](scrum-of-scrums.md) is its basic scaling unit. It is built from [Scrum](scrum.md). The [Scaled Agile Framework](scaled-agile-framework.md) and [Large-Scale Scrum](large-scale-scrum.md) solve the same coordination problem with different structures.

## What changes with AI

The sources read for this page do not discuss artificial intelligence.[^guide]

- **Our reading:** faster teams send more work to the Product Owner side, so the MetaScrum cadence may become the limit before coordination does.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^guide]: Jeff Sutherland, Scrum Inc (2022). [The Official Scrum@Scale Guide (English source file in the official repository)](https://raw.githubusercontent.com/scrumatscale/official-guide/master/guide-us-english.tex). Primary source, accessed 2026-12-27.

[^interview]: Shaaron A Alvares (2019). [Scrum@Scale: An Interview with Agile Manifesto Co-Author and Scrum Co-Founder Jeff Sutherland](https://www.infoq.com/articles/sutherland-scrum/). Commentary, accessed 2026-12-27.

[^conboy-2019]: Kieran Conboy, Noel Carroll (2019). [Implementing Large-Scale Agile Frameworks: Challenges and Recommendations](https://arxiv.org/abs/1901.08130). Field study or report, accessed 2026-12-27.
