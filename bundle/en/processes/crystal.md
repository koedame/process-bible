---
type: Process
title: Crystal
description: A family of lightweight methods, chosen by how many people a project coordinates and what a defect could cost.
x-pb-id: crystal
x-pb-kind: framework
x-pb-layer: team-cadence
x-pb-aliases: [Crystal Clear, Crystal methods, Crystal family]
x-pb-origin:
  by: [Alistair Cockburn]
  year: 1998
  source: article
x-pb-relations:
  - to: extreme-programming
    type: used-with
    note: A 2002 review says Crystal allows practices from Extreme Programming to replace some of its own.
  - to: scrum
    type: used-with
    note: A 2002 review says Crystal allows practices from Scrum to replace some of its own.
x-pb-solves:
  - problem: one-size-process
    how: It adds methodology weight as a project grows in size and distance, and ceremony as its criticality rises.
    evidence: origin
    source: slides
  - problem: releases-rare
    how: Its first property is frequent delivery of running, tested functions to users.
    evidence: origin
    source: slides
  - problem: no-regular-improvement
    how: The team holds a reflection workshop about once a month to keep or change its working habits.
    evidence: origin
    source: slides
  - problem: stakeholder-feedback-late
    how: To get started it sets delivery every month or two, and one of its properties is easy access to expert users.
    evidence: origin
    source: slides
x-pb-does-not-solve:
  - problem: code-health-declines
    how: A 2002 review found that Crystal Clear and Crystal Orange define no specific development practices for the team's software tasks.
    evidence: field
    source: review
  - problem: cross-team-dependencies
    how: Its author's 2024 article describes three colors, for teams up to about 50 people, and leaves larger groups on their own.
    evidence: reading
x-pb-fit:
  - when: { team-count: one }
    effect: fits
    why: Crystal Clear is written for a single co-located team of 3 to 10 people.
    evidence: origin
    source: slides
  - when: { team-count: many }
    effect: strains
    why: The 2024 article describes Clear, Yellow and Orange for up to about 50 people and tells larger groups they are on their own.
    evidence: origin
    source: article
  - when: { customer-access: milestones-only }
    effect: strains
    why: The method expects expert users who answer questions within days.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The author's 2024 article on Crystal does not mention AI.
  source: article
x-pb-sources:
  - key: article
    title: Crystal, the Un-Methodology
    author: [Alistair Cockburn]
    year: 2024
    url: https://alistaircockburn.com/Articles/Crystal-the-un-methodology
    kind: primary
    accessed: 2026-12-26
  - key: slides
    title: "Crystal: The Un-Methodology (slides)"
    author: [Alistair Cockburn]
    year: 2020
    url: https://alistaircockburn.com/Talk%20Crystal%20the%20un-methodology.pdf
    kind: primary
    accessed: 2026-12-26
  - key: bio
    title: Bio
    author: [Alistair Cockburn]
    year: n.d.
    url: https://alistaircockburn.com/Bio
    kind: primary
    accessed: 2026-12-26
  - key: review
    title: "Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)"
    author: [Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta]
    year: 2002
    url: https://arxiv.org/abs/1709.08439
    kind: field
    accessed: 2026-12-26
  - key: jones
    title: Integrating Agile Development Methodologies into the Project Capstone – A Case Study
    author: [Christopher G. Jones]
    year: 2003
    url: https://iscap.us/proceedings/isecon//2003/2213/ISECON.2003.Jones.pdf
    kind: field
    accessed: 2026-12-26
x-pb-kit: crystal
x-pb-reviewed: 2026-12-26
---
Crystal is a family of methodologies that Alistair Cockburn designed, to be tuned to each project.[^slides] You pick a member by the number of people to coordinate and by what a defect could cost, then tune it as the team reflects on its work.[^slides] The 2020 slides give most detail on starting Crystal Clear, for one small team that sits together.[^slides]

## At a glance

![A grid of project types, with 1 to 6, up to 20, up to 40 and up to 100 people across and four levels of loss from comfort to life upward. Below it, a time axis for a small team: monthly reflection arcs inside one longer arc to a delivery, with integration dots at least twice a week](crystal.svg)

The upper part is the scale the author uses to classify a project. Moving right adds people, and the method gets heavier, from Clear through Yellow and Orange to Red. Moving up raises what a defect can lose, from comfort to money to life, and calls for more ceremony.[^slides] Red is on the 2020 scale, while the 2024 article names only the first three colors.[^slides][^article] The Life row is in the scale, but a 2002 review reports that the family did not then cover life-critical projects.[^review] The lower part shows the cycles of a small team over about two months. The slides set a delivery to users every month or two, a monthly reflection and integration at least twice a week.[^slides] The two user viewings in a release come from the 2002 review.[^review]

We opened one account of its use outside the author's own work, a university capstone course.[^jones] We opened no report of its use from a company.

## Words used here

| Word | What it means here |
|---|---|
| Methodology | The conventions people agree to follow.[^slides] **Our reading:** a reader may take it to mean a published rulebook. Here each team has its own and changes it. |
| Weight | **Our reading:** how much a methodology asks of a team, in roles, documents, rules and checks. The design principles treat weight as costly and add it with project size and distance.[^slides] |
| Ceremony | **Our reading:** the amount of formal checking and written proof the team takes on. It rises with criticality,[^slides] and the word does not mean ritual meetings here. |
| Criticality | What a defect could cost: comfort (C), discretionary money (D), essential money (E) or life (L).[^review] So E8 means a project of up to eight people at the essential money level. |
| Color | The mark of a family member: Clear, Yellow, Orange or Red.[^slides] The darker the color, the heavier the methodology.[^review] **Our reading:** a color does not rate how good a methodology is. |
| Reflection workshop | A meeting of about an hour a month that lists what to keep, what to try and the ongoing problems.[^slides] **Our reading:** Scrum teams know a similar event as a retrospective. |

## Where it comes from

Cockburn says he interviewed teams around the world for two years on what makes a project succeed. In 1993 he wrote an early agile methodology for the IBM Consulting Group. He says he designed the Crystal family while at the Central Bank of Norway. In 1998 he helped that bank deliver a mainframe project.[^bio] His 2024 article says Crystal has been used since 1998.[^article]

He describes Crystal as developed in the late 1990s, at the same time as Extreme Programming, and published as a book in 2005.[^article] The starting point is that every project is different, so a team needs a family of methods it can tune.[^slides]

## What it solves

- **One process forced on every project.** The design principles add methodology weight with project size and distance, and ceremony with criticality. They also treat weight as costly.[^slides]
- **Long waits for working software.** The first of seven properties of successful projects is frequent delivery. The check for it asks whether users received running, tested, usable functions at least twice in the last six months.[^slides]
- **Habits that nobody revisits.** A reflection workshop takes about an hour a month: list what to keep, what to try and the ongoing problems, then post the chart where people see it.[^slides]
- **Questions that wait.** The properties include close communication and easy access to expert users, with a check that an expert answers in less than three days.[^slides]

The other properties are personal safety, focus, and a technical environment with automated tests, configuration management and frequent integration.[^slides]

## What it does not solve

- **How to do the development work.** A 2002 review found that Crystal Clear and Crystal Orange define no specific practices or techniques for the team's software tasks.[^review] The 2020 slides leave techniques to the team's choice, with a starter set.[^slides] **Our reading:** a team has to bring its own skill in design, review and testing.
- **Large groups.** The author's 2024 article gives three colors, for up to about 50 people, and says that beyond this "you're on your own".[^article] His 2020 slides mark up to 100 people as Red on the scale.[^slides]
- **Life-critical systems.** The 2002 review says Crystal Clear lacks system validation elements and is not suitable for them.[^review]
- **Our reading:** the scale does not say what to build. You need to know how many people will do the work, and what is at stake, before you can use it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| One co-located team of 3 to 10 | fits | Crystal Clear is written for this: one room or adjacent offices, a sponsor, a senior designer, designer-programmers and a part-time user.[^slides] |
| Small team, loss limited to comfort or money | fits | The slides place Clear on the C, D and E levels, up to 10 people.[^slides] |
| Several teams, more than about 50 people | strains | The 2024 article describes no color for it.[^article] The 2020 scale marks up to 100 as Red.[^slides] |
| A defect can cost lives | strains | The family did not cover such projects in 2002.[^review] |
| Users or experts rarely available | strains | **Our reading:** viewings and quick answers both depend on them. |

The sources differ on the size of Clear. The 2002 review gives up to six developers at the discretionary-money level. It says that more communication and testing can stretch Clear to E8 or D10 projects.[^review] The 2020 slides give 3 to 10 co-located people.[^slides] For delivery, the review gives every two to three months,[^review] and the slides every month or two.[^slides]

## Strengths and weaknesses

- **Strength:** the 2002 review found Crystal the only one of the methods it analyzed to state design principles for tailoring by project size and criticality.[^review]
- The author writes that describing Crystal by properties lets a team follow its own path to them.[^article] This is his view of his own method, and we opened no study that tests it.
- **Weakness:** the 2002 review judged it too early to assess, with two of four suggested methods written. It found no research beyond the author's continuing work.[^review]
- **Our reading:** a new team has few accounts to learn from. The author writes that Crystal has been used successfully since 1998 and that its users don't have much to say except "It works."[^article]

## How it goes wrong

- **The documents feel heavy.** In a university course that used a slightly modified Crystal Clear, students found the structure of the work products helpful but somewhat burdensome at the analysis milestone. Some called the work products busy work.[^jones] The case's author says the course's 31 separately graded assignments could easily have been mistaken for excessive documentation.[^jones]
- **Missing examples.** Some students in the same course, working from a draft of the book and the instructor's slides, found too few examples of the work products.[^jones]
- **Our reading:** a team sets its level of checking by headcount and ignores criticality. The sign is a billing system run with the same checks as an internal tool.
- **Our reading:** the monthly workshop produces a chart and nobody changes anything. The sign is the same problem listed three months running.

The course is the one outside use we opened. It ran in spring 2003 with seven teams in two sections, and the case's author reports that all seven deployed working code that met or exceeded client expectations.[^jones] The suggestion to use Crystal Clear came from a monthly agile group that Cockburn hosted.[^jones] The case reports no comparison group.

## How to adopt it

1. Place the project on the scale: how many people, and what a defect can lose.[^slides]
2. For a small team, seat everyone in one room or adjacent offices and name a sponsor, a senior designer and a part-time user.[^slides]
3. Start with three properties: deliver every month or two, sit next to each other, and hold a reflection workshop monthly.[^slides]
4. Then add personal safety, focus, access to expert users, configuration management, automated tests and frequent integration.[^slides]
5. At each workshop, change the team's conventions to fit what you learned.[^slides]

## How it relates

A 2002 review says Crystal allows practices from [Extreme Programming](extreme-programming.md) and [Scrum](scrum.md) to replace some of its own, such as the reflection workshop.[^review]

**Our reading:** the [Manifesto for Agile Software Development](manifesto-for-agile-software-development.md) is the wider set of values Crystal shares. Cockburn's bio says he was one of the 17 people who wrote it.[^bio]

## What changes with AI

The author's 2024 article and 2020 slides on Crystal do not mention AI.[^article][^slides] We opened no study of Crystal with coding agents.

- **Our reading:** agents can shrink the number of people a project needs, which moves it left on the scale. What a defect can cost stays the same, so choose the level of checking from that axis.
- **Our reading:** the scale counts people to be coordinated. It gives no rule for counting agents, so decide who reads their output before you pick a color.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^article]: Alistair Cockburn (2024). [Crystal, the Un-Methodology](https://alistaircockburn.com/Articles/Crystal-the-un-methodology). Primary source, accessed 2026-12-26.

[^slides]: Alistair Cockburn (2020). [Crystal: The Un-Methodology (slides)](https://alistaircockburn.com/Talk%20Crystal%20the%20un-methodology.pdf). Primary source, accessed 2026-12-26.

[^bio]: Alistair Cockburn (n.d.). [Bio](https://alistaircockburn.com/Bio). Primary source, accessed 2026-12-26.

[^review]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)](https://arxiv.org/abs/1709.08439). Field study or report, accessed 2026-12-26.

[^jones]: Christopher G. Jones (2003). [Integrating Agile Development Methodologies into the Project Capstone – A Case Study](https://iscap.us/proceedings/isecon//2003/2213/ISECON.2003.Jones.pdf). Field study or report, accessed 2026-12-26.
