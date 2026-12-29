---
type: Process
title: Mob Programming
description: A whole team builds one item together around a single computer, and its members take turns at the keyboard.
x-pb-id: mob-programming
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-aliases: [mobbing]
x-pb-origin:
  by: [Woody Zuill, Hunter Industries development team]
  year: 2011
  source: aa-mob
x-pb-relations:
  - to: pair-programming
    type: derived-from
    note: Zuill's 2014 report calls it an evolutionary step beyond the pair programming of Extreme Programming.
x-pb-solves:
  - problem: knowledge-silos
    how: In one team, developers who mobbed gained broader knowledge of the system.
    evidence: field
    source: buchan-2018
  - problem: too-much-wip
    how: The team delivers one work item at a time.
    evidence: origin
    source: zuill-2014
  - problem: review-queues
    how: One team did not require a pull request review for code written in a mob, since review had happened during the coding.
    evidence: field
    source: buchan-2018
  - problem: work-waits-in-queues
    how: Practitioners in one team said the mob cut waiting for input from domain experts.
    evidence: field
    source: stahl-2021
x-pb-does-not-solve:
  - problem: unplanned-work-interrupts
    how: One team found support requests unsuited to the mob and set a rotating pair aside to handle them.
    evidence: field
    source: stahl-2021
  - problem: cross-team-dependencies
    how: It concentrates one team on one item and says nothing about ordering work between teams.
    evidence: reading
  - problem: compliance-evidence
    how: Review by talking leaves no record of who checked which change unless the team writes one.
    evidence: reading
x-pb-fit:
  - when: { customer-access: continuous }
    effect: fits
    why: Zuill's team did almost all its work together with internal customers it calls Partners.
    evidence: origin
    source: zuill-2014
  - when: { cost-of-late-change: high }
    effect: fits
    why: One team chose the mob when code was very complex or an error would have a large impact.
    evidence: field
    source: buchan-2018
  - when: { work-type: maintenance-operations }
    effect: strains
    why: One team found customer support unsuited to the mob because it needs quick reaction.
    evidence: field
    source: stahl-2021
  - when: { team-count: many }
    effect: strains
    why: In one study the processes of a surrounding organization of many dozens of teams were not adapted to the mob.
    evidence: field
    source: stahl-2021
x-pb-ai-era:
  status: no-change-reported
  summary: The 2014 report and the 2018 and 2021 studies cited here do not discuss AI assistants.
  source: stahl-2021
x-pb-sources:
  - key: zuill-2014
    title: "Mob Programming – A Whole Team Approach"
    author: [Woody Zuill]
    year: 2014
    url: https://www.agilealliance.org/wp-content/uploads/2015/12/ExperienceReport.2014.Zuill_.pdf
    kind: primary
    accessed: 2026-12-27
  - key: aa-mob
    title: "Mob Programming (Agile Alliance glossary)"
    author: [Agile Alliance]
    year: n.d.
    url: https://agilealliance.org/glossary/mob-programming/
    kind: commentary
    accessed: 2026-12-27
  - key: buchan-2018
    title: "Leveraging the Mob Mentality: An Experience Report on Mob Programming"
    author: [Jim Buchan, Mark Pearl]
    year: 2018
    url: https://arxiv.org/abs/1907.11352
    kind: field
    accessed: 2026-12-27
  - key: stahl-2021
    title: "Mob Programming: From Avant-Garde Experimentation to Established Practice"
    author: [Daniel Ståhl, Torvald Mårtensson]
    year: 2021
    url: https://www.diva-portal.org/smash/get/diva2:1585906/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: mob-programming
x-pb-reviewed: 2026-12-27
---
Woody Zuill calls mob programming an approach "where the whole team works on the same thing, at the same time, in the same space, and at the same computer."[^zuill-2014] One person types while the others discuss and guide, and the keyboard passes on a timer.[^zuill-2014]

## At a glance

![Mob programming on a time axis: the keyboard steps from one of five people to the next while the others navigate, and below it one work item at a time is in progress, against five in progress if each person worked alone](mob-programming.svg)

Time runs from left to right. In the upper part one person types at a time and then hands the keyboard on. Zuill's team did this every 15 minutes.[^zuill-2014] In the lower part the height of the bars is the number of items started and not finished. The team delivers one item at a time.[^zuill-2014] **Our reading:** the five parallel bars are our comparison, with each person holding one item of their own.

## Words used here

| Word | What it means here |
|---|---|
| Drive | To do the typing. An idea reaches the computer only through the hands of someone other than its author.[^zuill-2014] |
| Navigate | **Our reading:** to discuss and decide what to do while the driver types. |
| Rotate | To pass the keyboard to the next person when the timer says so.[^zuill-2014] |
| One-piece flow | **Our reading:** finishing one item before starting the next. The term comes from lean work. |
| Retrospective | **Our reading:** a regular meeting where the team looks back at how it works and picks what to change. |

## Where it comes from

A team at Hunter Industries had been practicing test-driven development, pair programming and coding dojos, where one computer is shared and the keyboard passed around. In a meeting to restart a paused project, they began to write code together that way, and kept going.[^zuill-2014] The Agile Alliance dates this to 2011.[^aa-mob] Woody Zuill described it in an experience report at Agile2014.[^aa-mob]

The name has an earlier use. Ståhl and Mårtensson cite a paper by Hohman and Slocum, dated 2001, as its first appearance in the literature.[^stahl-2021] Buchan and Pearl date the coinage to Moses Hohman in 2003, and say Zuill began popularizing it from 2013.[^buchan-2018]

## What it solves

- **Recurring team problems.** Zuill reports that many problems faded without being targeted, and his categories include poor communication, poor decision making, technical debt and task switching.[^zuill-2014]
- **Too much started at once.** Zuill credits limited work in progress and one-piece flow for part of the gains.[^zuill-2014] A second team reports fewer items in progress with daily mobbing.[^buchan-2018]
- **Knowledge held in specialties.** That team's developers moved from a clear split between front end and back end to working in almost any area.[^buchan-2018]
- **Uneven habits.** The same team reports a consistent coding style and tool use, to the point that it became hard to tell who had written a piece of code.[^buchan-2018]

## What it does not solve

- **Reactive work.** In a study of one team, support was judged unsuited to the mob, and a rotating supporting pair took it on.[^stahl-2021]
- **A measured rise in output.** The interviewees rated productivity about the same or slightly higher, and the authors believe any gain was modest. Quantitative evidence was lacking.[^stahl-2021]
- **Our reading:** mobbing puts one team on one item and gives no method for work that crosses teams.
- **Our reading:** spoken review leaves no trace for an auditor.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Complex or risky code | fits | One team mobbed when code was highly complex or an error would have high impact, and not for a simple UI change.[^buchan-2018] |
| Refactoring, or a start where nobody knows how to begin | fits | The same team found mobbing effective for refactoring and used it to begin complex work.[^buchan-2018] |
| Small, contained tasks | strains | The interviewees in a second study unanimously judged these inefficient to do as a mob.[^stahl-2021] |
| Customer support | strains | The same study found support unsuited because it calls for quick reaction.[^stahl-2021] |
| A surrounding organization with processes not built for a mob | strains | A second study says this of an organization of many dozens of teams.[^stahl-2021] |
| Owners who expect several features at once | strains | In that team, such expectations from its feature owners clashed with the mob's focus on one task.[^stahl-2021] |
| Customers close at hand | fits | Zuill's team did almost all work together, including work with its internal customers.[^zuill-2014] |

## Strengths and weaknesses

- **Strength:** less waiting. In interviews, one team's members named the mob's shared competence as a reason for shorter lead times.[^stahl-2021]
- **Weakness:** speed at first. In one team code came more slowly at the start, for example when someone knew little of the area.[^buchan-2018]
- **Weakness:** size. Above four people, members of that team often left the mob because they felt they contributed little.[^buchan-2018]
- **Weakness:** the evidence is thin. A 2021 paper found that much of the literature was experience reports and that quantitative data was lacking.[^stahl-2021]

In an online survey of 82 mob programming practitioners, 89% picked learning from others as a benefit and 79% picked better code quality.[^buchan-2018] The respondents were invited mostly by word of mouth.[^buchan-2018] All of them practiced mobbing and reported their own views, so the survey does not show that it beats another way of working.

Zuill reports about ten times as many projects delivered in the year after adoption as in the year before. He does not claim this would repeat elsewhere. The earlier method was a phased waterfall with developers working alone on separate projects, and the count ignores project size.[^zuill-2014]

## How it goes wrong

- **Spectators.** When the expert drives too long, the others can easily turn passive. Buchan and Pearl note that it would also have been easy to keep the novice off the keyboard.[^buchan-2018]
- **A split team.** In one study conflicts rose, some members withdrew, and interviewees acknowledged that the team was "a mob with a number of satellites". Most did not see the conflicts as necessarily bad.[^stahl-2021]
- **Amplified friction.** Two people who had avoided each other could no longer do so.[^buchan-2018]
- **Exhaustion.** Accounts differ. Some interviewees were exhausted, others found it relaxing between rotations.[^stahl-2021]
- **Forced participation.** Zuill's team did not require anyone to join, and each member kept a private work area.[^zuill-2014]
- **Shallow learning.** One interview result raised the chance that being "spoon-fed" in a mob leads to a more passive way of learning. The authors leave this open.[^stahl-2021]

## How to adopt it

Steps 1, 3, 4 and 5 follow Zuill's report.[^zuill-2014] Step 2 follows the lessons of Buchan and Pearl, who also found two-hour sessions a good maximum.[^buchan-2018]

1. Ask the team, and leave each person free to work alone.
2. Set up one dedicated computer, a large screen everyone can see and room to sit.
3. Pick one item. One person drives; an idea reaches the computer only through someone else's hands.
4. Rotate on a timer. Zuill suggests much shorter turns than 15 minutes for beginners.
5. Hold regular retrospectives and change one or two things at a time.

## How it relates

Zuill describes mobbing as a step beyond the [pair programming](pair-programming.md) of [Extreme Programming](extreme-programming.md).[^zuill-2014] The team in Buchan and Pearl's study switched between pairs and the mob, using pairs when complexity was low and knowledge already shared.[^buchan-2018]

## What changes with AI

The 2014 report and the two studies cited here do not discuss AI assistants.[^zuill-2014] [^buchan-2018] [^stahl-2021]

**Our reading:** a mob already separates deciding from typing, so an agent can take the keyboard while the team navigates. That removes the rotation that kept each person involved, so watch for spectators.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^zuill-2014]: Woody Zuill (2014). [Mob Programming – A Whole Team Approach](https://www.agilealliance.org/wp-content/uploads/2015/12/ExperienceReport.2014.Zuill_.pdf). Primary source, accessed 2026-12-27.

[^aa-mob]: Agile Alliance (n.d.). [Mob Programming (Agile Alliance glossary)](https://agilealliance.org/glossary/mob-programming/). Commentary, accessed 2026-12-27.

[^buchan-2018]: Jim Buchan, Mark Pearl (2018). [Leveraging the Mob Mentality: An Experience Report on Mob Programming](https://arxiv.org/abs/1907.11352). Field study or report, accessed 2026-12-27.

[^stahl-2021]: Daniel Ståhl, Torvald Mårtensson (2021). [Mob Programming: From Avant-Garde Experimentation to Established Practice](https://www.diva-portal.org/smash/get/diva2:1585906/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.
