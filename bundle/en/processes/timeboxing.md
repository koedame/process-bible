---
type: Process
title: Timeboxing
description: Fix how long the work may take, stop when the time is up and review what was achieved.
x-pb-id: timeboxing
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-aliases: [Timebox]
x-pb-origin:
  by: [Scott Schultz]
  year: 1988
  source: glossary
x-pb-relations:
  - to: sprint
    type: used-with
    note: A Sprint is a period of fixed length, and each Scrum event inside it has a maximum time.
x-pb-solves:
  - problem: work-never-ends
    how: Work stops at the agreed time whether or not the goal is met, and the result is then reviewed.
    evidence: reading
  - problem: dates-slip
    how: In one company's account of DSDM Atern, the dates stayed fixed while the scope varied, ranked with MoSCoW.
    evidence: field
    source: caine-2011
x-pb-does-not-solve:
  - problem: unfinished-counted-done
    how: A box that ends on time can end with half-finished work unless done is defined.
    evidence: reading
  - problem: scope-priority-fights
    how: A fixed end forces something to be cut but does not say who decides what.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: A regular end point gives a place to change direction.
    evidence: reading
  - when: { release-cadence: periodic }
    effect: fits
    why: A release can be built from boxes that end on known dates.
    evidence: reading
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Urgent requests arrive in the middle of a box and do not wait for the next one.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The material read for this page does not discuss timeboxes and AI agents.
x-pb-sources:
  - key: glossary
    title: "Agile Alliance Glossary: Timebox"
    author: [Agile Alliance]
    year: n.d.
    url: https://agilealliance.org/glossary/timebox/
    kind: commentary
    accessed: 2026-12-26
  - key: guide
    title: The Scrum Guide (November 2020)
    author: [Ken Schwaber, Jeff Sutherland]
    year: 2020
    url: https://scrumguides.org/scrum-guide.html
    kind: primary
    accessed: 2026-12-26
  - key: review-2002
    title: "Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)"
    author: [Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta]
    year: 2002
    url: https://arxiv.org/abs/1709.08439
    kind: commentary
    accessed: 2026-12-26
  - key: caine-2011
    title: DSDM Atern Enables More than Just Agility
    author: [Matthew Caine]
    year: 2011
    url: https://www.agilealliance.org/wp-content/uploads/2016/01/DSDM-Enables-More-than-Just-Agility-Final-EN-2-For-Viewing.pdf
    kind: field
    accessed: 2026-12-26
  - key: diebold-2015
    title: What Do Practitioners Vary in Using Scrum?
    author: [Philipp Diebold, Jan-Peter Ostberg, Stefan Wagner, Ulrich Zendler]
    year: 2015
    url: https://arxiv.org/abs/1703.10361
    kind: field
    accessed: 2026-12-26
x-pb-kit: timeboxing
x-pb-reviewed: 2026-12-26
---
A timebox is a period agreed in advance during which a person or team works toward a goal. When the time is up, work stops and what was achieved is reviewed, instead of carrying on until the goal is reached.[^glossary]

## At a glance

![A fixed-length box on a time axis holds ranked work, the most important pieces finish inside it and the rest are cut off at the end; in our reading they go to the list for a later box](timeboxing.svg)

Time runs from left to right. The box has a fixed width, so its end does not move. A 2011 account says DSDM Atern controls its variable scope with MoSCoW priorities: Must, Should, Could and Won't.[^caine-2011] **Our reading:** leave out the lowest-ranked work first. What is not done when the box closes waits on the list for a later box.

## Words used here

| Word | What it means here |
|---|---|
| Iterations | Repeated passes of work. DSDM treats them as timeboxes.[^review-2002] |
| Scope | What gets delivered. In a DSDM account it varies while the dates stay fixed.[^caine-2011] |
| MoSCoW | A ranking of work into Must, Should, Could and Won't.[^caine-2011] |
| Sprint Goal | The single objective of a Scrum Sprint.[^guide] |

## Where it comes from

The Agile Alliance glossary says that in 1988 the timebox was described as a cornerstone of Scott Schultz's "Rapid Iterative Production Prototyping". That approach was in use at Information Engineering Associates, a Du Pont spin-off. One chapter of James Martin's 1991 book Rapid Application Development describes the details at length.[^glossary] The glossary does not say who first used the idea, and the 1988 description was not read for this page.

The glossary calls timeboxed iterations a distinctive feature of the early agile approaches, notably Scrum and Extreme Programming.[^glossary] A 2002 review says DSDM treats iterations as timeboxes that typically last from a few days to a few weeks.[^review-2002] The 2020 Scrum Guide gives Sprints a fixed length of one month or less and caps each event inside them.[^guide]

## What it solves

- **Work that runs on.** The glossary's critical rule is that work should stop when the box ends. A review of progress follows: was the goal met, or partly met where it held several tasks?[^glossary]
- **Meetings without an end.** Scrum caps Sprint Planning at eight hours, the Sprint Review at four and the Sprint Retrospective at three, for a one-month Sprint.[^guide]
- **Dates that move.** A 2011 account of one company says its DSDM timeboxes were set to three weeks and the dates never changed.[^caine-2011]

## What it does not solve

- **Our reading:** it does not make the work fit. If the goal is too large, the box only shows it earlier.
- **Our reading:** deciding what gets cut needs an order of importance agreed before the box begins.
- **Our reading:** a team can still count unfinished work as done.

## When it fits, when it strains

- **Our reading:** it fits when priorities change, because every end is a chance to choose again.
- **Our reading:** it fits releases that leave on known dates.
- **Our reading:** it strains in support work, where an urgent request cannot wait until the box ends.

## Strengths and weaknesses

- **Our reading:** the same idea suits many scales. The glossary gives seven-minute speed dating and 25-minute Pomodoro work as examples, and says scales from one day to several months have been used.[^glossary]
- A 2015 study interviewed one person from each of ten German companies that used Scrum. All reported fixed-length Sprints, with rare exceptions. It does not show that a time box does better than working without one.[^diebold-2015]
- **Our reading:** a hard stop can interrupt a task that was nearly done.

## How it goes wrong

- **Defects lose to new features.** A 2011 account says building only new functions in each timebox may not suit a software vendor: bugs stay unfixed unless escalated, and the whole product suite never gets tested as one unit. The company planned a quality timebox at the start of a release and a regression timebox at its end.[^caine-2011]
- **Our reading:** the team extends the box "just this once" and puts off the review.
- **Our reading:** teams stretch estimates to fill it, or cut testing to make the end look met.

## How to adopt it

1. **Our reading:** pick a length short enough that you can tell early whether you are on track.
2. Say what the box is for when it starts, as Scrum does with a Sprint Goal.[^guide]
3. Rank the work so the most important parts come first. DSDM uses MoSCoW: Must, Should, Could and Won't.[^caine-2011]
4. Stop at the end and look at what was achieved.[^glossary]
5. **Our reading:** keep the length the same for a while before changing it.

## How it relates

[Sprint](sprint.md) and [DSDM](dynamic-systems-development-method.md) both use it. Sprints have a fixed length,[^guide] and DSDM treats iterations as timeboxes.[^review-2002] **Our reading:** a time limit on a [Spike](spike.md) is a timebox too.

## What changes with AI

- The glossary entry, the Scrum Guide, the review and the company account read for this page do not discuss AI agents.[^glossary][^guide][^review-2002][^caine-2011]
- **Our reading:** agents can fill a box faster than people can review the result. Count the review time inside the box.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^glossary]: Agile Alliance (n.d.). [Agile Alliance Glossary: Timebox](https://agilealliance.org/glossary/timebox/). Commentary, accessed 2026-12-26.

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^review-2002]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)](https://arxiv.org/abs/1709.08439). Commentary, accessed 2026-12-26.

[^caine-2011]: Matthew Caine (2011). [DSDM Atern Enables More than Just Agility](https://www.agilealliance.org/wp-content/uploads/2016/01/DSDM-Enables-More-than-Just-Agility-Final-EN-2-For-Viewing.pdf). Field study or report, accessed 2026-12-26.

[^diebold-2015]: Philipp Diebold, Jan-Peter Ostberg, Stefan Wagner, Ulrich Zendler (2015). [What Do Practitioners Vary in Using Scrum?](https://arxiv.org/abs/1703.10361). Field study or report, accessed 2026-12-26.
