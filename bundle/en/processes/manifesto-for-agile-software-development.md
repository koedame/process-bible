---
type: Process
title: Manifesto for Agile Software Development
description: Four value statements and twelve principles that seventeen practitioners agreed on in 2001 for building software.
x-pb-id: manifesto-for-agile-software-development
x-pb-kind: value-set
x-pb-layer: team-cadence
x-pb-aliases: [Agile Manifesto]
x-pb-origin:
  by: [Kent Beck, Mike Beedle, Arie van Bennekum, Alistair Cockburn, Ward Cunningham, Martin Fowler, James Grenning, Jim Highsmith, Andrew Hunt, Ron Jeffries, Jon Kern, Brian Marick, Robert C. Martin, Steve Mellor, Ken Schwaber, Jeff Sutherland, Dave Thomas]
  year: 2001
  source: manifesto
x-pb-relations:
  - to: extreme-programming
    type: derived-from
    note: Its history names representatives of Extreme Programming among those at the meeting that produced it.
  - to: scrum
    type: derived-from
    note: Its history names representatives of Scrum among those at the meeting that produced it.
  - to: dynamic-systems-development-method
    type: derived-from
    note: Its history names representatives of this method among those at the meeting that produced it.
  - to: adaptive-software-development
    type: derived-from
    note: Its history names representatives of this approach among those at the meeting that produced it.
  - to: crystal
    type: derived-from
    note: Its history names representatives of Crystal among those at the meeting that produced it.
  - to: feature-driven-development
    type: derived-from
    note: Its history names representatives of this method among those at the meeting that produced it.
x-pb-solves:
  - problem: plan-cannot-change
    how: It asks teams to welcome changing requirements, even late in development.
    evidence: origin
    source: principles
  - problem: stakeholder-feedback-late
    how: It asks for working software every few weeks or months and for daily work with business people.
    evidence: origin
    source: principles
  - problem: no-regular-improvement
    how: It asks the team to reflect at regular intervals and change how it works.
    evidence: origin
    source: principles
x-pb-does-not-solve:
  - problem: process-inconsistent
    how: It states values and principles and defines no process that an organization could compare or assess.
    evidence: reading
  - problem: cross-team-dependencies
    how: It speaks of a team and gives no way to coordinate several.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: Changing requirements are welcomed, even late.
    evidence: origin
    source: principles
  - when: { customer-access: continuous }
    effect: fits
    why: Business people and developers are asked to work together daily.
    evidence: origin
    source: principles
  - when: { customer-access: milestones-only }
    effect: strains
    why: Daily work with business people is not available.
    evidence: reading
  - when: { cost-of-late-change: high }
    effect: strains
    why: Where a late change is dangerous or costly, welcoming it needs checks that the statement does not describe.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A vision paper by authors at Ericsson proposes new value statements for large-scale work where AI takes part.
  source: britto-2026
x-pb-sources:
  - key: manifesto
    title: Manifesto for Agile Software Development
    author: [Kent Beck, Mike Beedle, Arie van Bennekum, Alistair Cockburn, Ward Cunningham, Martin Fowler, James Grenning, Jim Highsmith, Andrew Hunt, Ron Jeffries, Jon Kern, Brian Marick, Robert C. Martin, Steve Mellor, Ken Schwaber, Jeff Sutherland, Dave Thomas]
    year: 2001
    url: https://agilemanifesto.org/
    kind: primary
    accessed: 2026-12-26
  - key: principles
    title: Principles behind the Agile Manifesto
    author: The authors of the Agile Manifesto
    year: 2001
    url: https://agilemanifesto.org/principles.html
    kind: primary
    accessed: 2026-12-26
  - key: history
    title: "History: The Agile Manifesto"
    author: Jim Highsmith
    year: 2001
    url: https://agilemanifesto.org/history.html
    kind: primary
    accessed: 2026-12-26
  - key: hohl-2018
    title: "Back to the future: origins and directions of the Agile Manifesto, views of the originators"
    author: [Philipp Hohl, Jil Klünder, Arie van Bennekum, Ryan Lockard, James Gifford, Jürgen Münch, Michael Stupperich, Kurt Schneider]
    year: 2018
    url: https://repo.uni-hannover.de/bitstream/123456789/5023/1/Hohl2018_Article_BackToTheFutureOriginsAndDirec.pdf
    kind: field
    accessed: 2026-12-26
  - key: britto-2026
    title: The AI-Native Large-Scale Agile Software Development Manifesto
    author: [Ricardo Britto, Fredrik Palmgren, Nishrith Saini, Marcus Ohlin]
    year: 2026
    url: https://arxiv.org/abs/2605.07717
    kind: commentary
    accessed: 2026-12-26
x-pb-kit: { none: "It states values and principles rather than steps; start with a method that applies them." }
x-pb-reviewed: 2026-12-26
---
The Manifesto for Agile Software Development is a short statement of what its authors had come to value in building software, followed by twelve principles. It defines no roles, events or artifacts.[^manifesto][^principles]

## At a glance

![Delivery once at the end gives one long wait, while delivery every couple of weeks to months gives many short ones](manifesto-for-agile-software-development.svg)

Time runs from left to right. The top row delivers once, so nobody can judge the software until the end. The bottom row delivers every couple of weeks to months, as the principles ask, with a preference for the shorter end.[^principles] In the figure, each delivery is judged when it arrives, and a changed requirement goes into the next one. The figure shows only one of the twelve principles.

## What people mean by it

Teams that say they are "agile" can mean different things. Arie van Bennekum, one of the authors, distinguishes "doing agile", rituals without real change, from being agile.[^hohl-2018]

| What "we are agile" can mean | How to tell | What to expect |
|---|---|---|
| The people and the organization have changed how they work | Someone can point to a decision made differently because of the values | What van Bennekum calls being agile[^hohl-2018] |
| Rituals without real change | The meetings happen, and priorities and hand-offs are as before | What van Bennekum calls doing agile[^hohl-2018] |
| A management approach | Managers adopt it as a programme from above | Ron Jeffries, another author, claims agile has become this, sold at the highest management levels[^hohl-2018] |

**Our reading:** ask when a changed requirement last altered what the team built next, and who decided.

## Words used here

| Word | What it means here |
|---|---|
| Value | To hold something worthwhile. The manifesto finds value in both sides of each pair and values the left side more.[^manifesto] |
| Working software | **Our reading:** software that runs, so that people can use and judge it. The principles call it the primary measure of progress.[^principles] |
| Business people | **Our reading:** those on the business side who know what the software is for. The principles ask them to work with developers daily.[^principles] |

## Where it comes from

Seventeen people met from 11 to 13 February 2001 at Snowbird in Utah. They came from Extreme Programming, Scrum, DSDM, Adaptive Software Development, Crystal, Feature-Driven Development, Pragmatic Programming and elsewhere, with an interest in an alternative to heavyweight, documentation-driven processes.[^history]

The manifesto sets four pairs side by side: people and their interactions over processes and tools, working software over thorough documentation, collaboration with customers over negotiating contracts, and answering change over following a plan. It closes: "That is, while there is value in the items on the right, we value the items on the left more."[^manifesto]

Jim Highsmith's account says the movement is not against methodology, documentation or planning, but wants balance.[^history]

## What it solves

- **Plans that cannot take in news.** The principles welcome changing requirements, even late in development.[^principles]
- **Judgement that comes too late.** They ask for working software frequently and treat it as the main measure of progress.[^principles]
- **Distance from the business.** Business people and developers are to work together daily.[^principles]
- **No habit of adjusting.** At regular intervals the team reflects and changes its behaviour.[^principles]
- **Overwork.** The principles ask for a pace that sponsors, developers and users can keep indefinitely.[^principles]

## What it does not solve

- **Our reading:** it gives no step-by-step method. A team needs a method such as [Scrum](scrum.md) or [Extreme Programming](extreme-programming.md) to act on it.
- **Management.** An author, unnamed in the study, notes that it does not claim to support executives and business owners.[^hohl-2018]
- **Our reading:** coordinating several teams, writing contracts and running software after release are outside what it covers.

## When it fits, when it strains

- **Our reading:** it fits when what is wanted will change and people who can judge the result are close by. The principles welcome changing requirements and ask business people and developers to work together daily.[^principles]
- **Our reading:** it strains where failure is dangerous. Jon Kern, one of the authors, hoped that software that can kill would not follow the same process as a start-up web page. He still asked for as much agility as the work allows.[^hohl-2018]
- **Our reading:** it strains when customers can be reached only at milestones, because daily collaboration cannot happen.

## Strengths and weaknesses

- A majority of its authors, asked years later, would not change the wording.[^hohl-2018] That is their view of their own text. It does not show that the text works better than another approach.
- **Weakness:** Mike Beedle and Arie van Bennekum say many people misread it, and give documentation as the example. It does not forbid documents; it values them less than working software.[^hohl-2018]
- **Our reading:** because it gives no steps, many different practices can claim to follow it.
- **Our reading:** a strength is that it is short and names priorities instead of steps, so teams that use very different methods can test their habits against it.

## How it goes wrong

- **Testing pushed back.** Van Bennekum also reports teams that deliver and then test in the next sprint.[^hohl-2018]

The study behind this point, and behind those under What people mean by it, gathered the views of the authors themselves, with 11 survey answers, 14 interviews and a workshop with van Bennekum, who also co-wrote the study. It reports their views and does not measure how often these failures happen.[^hohl-2018]

## How to adopt it

**Our reading:** read the twelve principles with the team, pick the one the team breaks most often, choose a practice that serves it, and look again after a few weeks.

## How it relates

The history page lists the methods whose representatives wrote it, among them [Extreme Programming](extreme-programming.md), [Scrum](scrum.md), [DSDM](dynamic-systems-development-method.md), [Adaptive Software Development](adaptive-software-development.md), [Crystal](crystal.md) and [Feature-Driven Development](feature-driven-development.md).[^history]

## What changes with AI

- Authors at Ericsson propose a manifesto of their own for large-scale development in which AI takes part. Its pairs include shared context and living knowledge over meetings and static documents, and parallel, continuous verification over sequential phase gates. The paper sets out a vision and reports no trial results.[^britto-2026]
- **Our reading:** agents make it cheaper to deliver often. A team still has to find time for face-to-face conversation itself.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^manifesto]: Kent Beck, Mike Beedle, Arie van Bennekum, Alistair Cockburn, Ward Cunningham, Martin Fowler, James Grenning, Jim Highsmith, Andrew Hunt, Ron Jeffries, Jon Kern, Brian Marick, Robert C. Martin, Steve Mellor, Ken Schwaber, Jeff Sutherland, Dave Thomas (2001). [Manifesto for Agile Software Development](https://agilemanifesto.org/). Primary source, accessed 2026-12-26.

[^principles]: The authors of the Agile Manifesto (2001). [Principles behind the Agile Manifesto](https://agilemanifesto.org/principles.html). Primary source, accessed 2026-12-26.

[^history]: Jim Highsmith (2001). [History: The Agile Manifesto](https://agilemanifesto.org/history.html). Primary source, accessed 2026-12-26.

[^hohl-2018]: Philipp Hohl, Jil Klünder, Arie van Bennekum, Ryan Lockard, James Gifford, Jürgen Münch, Michael Stupperich, Kurt Schneider (2018). [Back to the future: origins and directions of the Agile Manifesto, views of the originators](https://repo.uni-hannover.de/bitstream/123456789/5023/1/Hohl2018_Article_BackToTheFutureOriginsAndDirec.pdf). Field study or report, accessed 2026-12-26.

[^britto-2026]: Ricardo Britto, Fredrik Palmgren, Nishrith Saini, Marcus Ohlin (2026). [The AI-Native Large-Scale Agile Software Development Manifesto](https://arxiv.org/abs/2605.07717). Commentary, accessed 2026-12-26.
