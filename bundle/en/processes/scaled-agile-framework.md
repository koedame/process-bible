---
type: Process
title: Scaled Agile Framework
description: A published framework that puts many agile teams on one cadence, grouped into an Agile Release Train.
x-pb-id: scaled-agile-framework
x-pb-kind: framework
x-pb-layer: scaling
x-pb-aliases: [SAFe]
x-pb-origin:
  by: [Dean Leffingwell]
  year: 2011
  source: leff-intro
x-pb-relations:
  - to: scrum
    type: used-with
    note: Replying to a comment in 2011, Leffingwell wrote that about 95 percent of the teams he worked with used Scrum inside the train.
x-pb-solves:
  - problem: cross-team-dependencies
    how: The Agile Release Train puts the teams on one cadence and forces their work to synchronize at two-week points.
    evidence: origin
    source: leff-art
  - problem: priorities-unaligned
    how: The train is meant to align teams to a common mission.
    evidence: origin
    source: leff-art
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: The posts read for this page describe how teams plan and integrate, and give no method for studying users.
    evidence: reading
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: Its author recommended the train for 5 to 15 agile teams with one mission.
    evidence: origin
    source: leff-art
  - when: { team-count: one }
    effect: strains
    why: A program level above a single team has nothing to coordinate.
    evidence: reading
  - when: { audit: traceability-required }
    effect: fits
    why: Its author writes that in high assurance environments teams will probably have to finalize traceability artifacts in the hardening sprint.
    evidence: origin
    source: leff-posts
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page do not discuss AI.
  source: leff-intro
x-pb-sources:
  - key: leff-intro
    title: Introducing the Scaled Agile Framework
    author: Dean Leffingwell
    year: 2011
    url: https://scalingsoftwareagility.wordpress.com/2011/10/23/introducing-the-scaled-agile-framework%E2%84%A2/
    kind: primary
    accessed: 2026-12-27
  - key: leff-bp
    title: Scaled Agile Framework Big Picture Update
    author: Dean Leffingwell
    year: 2011
    url: https://scalingsoftwareagility.wordpress.com/2011/10/21/scaled-agile-framework-big-picture-update/
    kind: primary
    accessed: 2026-12-27
  - key: leff-art
    title: "Scaling Software Agility, posts in the category Agile Release Train"
    author: Dean Leffingwell
    year: 2011
    url: https://scalingsoftwareagility.wordpress.com/category/agile-release-train/
    kind: primary
    accessed: 2026-12-27
  - key: leff-posts
    title: "Scaling Software Agility, posts in the category Scaled Agile Framework/Big Picture"
    author: Dean Leffingwell
    year: 2011
    url: https://scalingsoftwareagility.wordpress.com/category/scaled-agile-frameworkbig-picture/
    kind: primary
    accessed: 2026-12-27
  - key: tengstrand
    title: Challenges of Adopting SAFe in the Banking Industry, A Study Two Years after its Introduction
    author: [Sara Nilsson Tengstrand, Piotr Tomaszewski, Markus Borg, Ronald Jabangwe]
    year: 2021
    url: https://arxiv.org/abs/2104.13992
    kind: field
    accessed: 2026-12-27
  - key: scaling
    title: "Scaling Agile Software Development: Disciplined Agility at Scale"
    author: [Scott Ambler, Mark Lines]
    year: 2014
    url: https://web.archive.org/web/20140618022031id_/http://disciplinedagileconsortium.org:80/Resources/Documents/ScalingAgileSoftwareDevelopment.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: verwijs-2023
    title: Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches
    author: [Christiaan Verwijs, Daniel Russo]
    year: 2023
    url: https://arxiv.org/abs/2310.06599
    kind: field
    accessed: 2026-12-27
  - key: conboy-2019
    title: "Implementing Large-Scale Agile Frameworks: Challenges and Recommendations"
    author: [Kieran Conboy, Noel Carroll]
    year: 2019
    url: https://arxiv.org/abs/1901.08130
    kind: field
    accessed: 2026-12-27
x-pb-kit: scaled-agile-framework
x-pb-reviewed: 2026-12-27
---
The Scaled Agile Framework (SAFe) is a published description of how many agile teams can work as one program. Dean Leffingwell announced it in October 2011 as a framework for applying lean and agile practices at enterprise scale.[^leff-intro] This page describes what his posts of 2011 say. We did not read the current framework site, so later versions are not covered.

## At a glance

![Two levels on one time axis: a team plans and reviews every two weeks, while the whole train plans once and inspects the system at the end of an increment of about eight to twelve weeks, with releases between those points when release criteria are met](scaled-agile-framework.svg)

Time runs from left to right across one program increment. The short arcs are one team's two-week iterations, and the long arc runs from the plan for the increment to the Inspect and Adapt workshop at its end.[^leff-art][^leff-bp] **Our reading:** the formal judgement of the whole program comes at that workshop, about ten weeks in here, while releases may leave whenever they meet the quality and governance criteria.

## Words used here

| Word | What it means here |
|---|---|
| Program | The level above a team, where several teams work toward one mission.[^leff-art] |
| Agile Release Train | The teams of a program working on a shared fixed cadence.[^leff-art] **Our reading:** despite the name, releases need not wait for the train. |
| Potentially Shippable Increment | Shortened to PSI. Each longer interval, of about eight to twelve weeks, ends in one or in a release.[^leff-art] |
| Program Increment | Shortened to PI. The longer interval itself, opened by a planning event. A study reports ten weeks of five sprints at one bank.[^tengstrand] |
| Iteration | A team's short cycle, also called a sprint, of two weeks in the figure.[^leff-art][^leff-bp] |
| Hardening sprint | A sprint that may close the longer interval, where applicable.[^leff-art] It is not meant to absorb work that was due earlier.[^leff-posts] |

## Where it comes from

Leffingwell had described the ideas in his books Agile Software Requirements and Scaling Software Agility and on his blog. In October 2011 he and Drew Jemilo, Colin O'Neill, Alex Yakyma and Mauricio Zamora set out to publish them as one website.[^leff-intro]

Its centre is the Agile Release Train. Teams work on a fixed cadence of about eight to twelve weeks, often four development sprints and, where applicable, a hardening sprint. Each interval ends in a release or a Potentially Shippable Increment.[^leff-art] The same plan, commit, execute, demo and adapt pattern that a team runs is repeated one level up.[^leff-art]

A later study describes the framework as also having a portfolio level above the programs.[^verwijs-2023]

## What it solves

- **Teams pulling in different directions.** The train aims to get the teams to a common mission and keep them there.[^leff-art]
- **Integration left to the end.** It brings continuous system integration to the program, with forced synchronization at the two-week points.[^leff-art]
- **No point to look at the whole.** A post recommends a workshop called Inspect and Adapt, with a program demo, a review and problem solving, at increment boundaries.[^leff-bp]

## What it does not solve

- **Problems with old systems.** A study at a large bank, which adopted a later version, found that complex, interdependent legacy systems made it hard to deliver customer value every sprint.[^tengstrand]
- **Resistance to change.** The same study reports that people were not used to change and that there was no support for managing it.[^tengstrand]
- **Our reading:** the train plans and integrates what it is given. Finding out what users need has to happen somewhere else.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| 5 to 15 agile teams with one mission | fits | Its author recommended the train for this size.[^leff-art] |
| One team | strains | **Our reading:** there is nothing above the team to coordinate. |
| Heavy external regulation | strains | A bank that adopted a later version lists regulation among its challenges.[^tengstrand] |
| Traceability required | fits | The author writes that in high assurance environments teams will probably finalize traceability artifacts in the hardening sprint.[^leff-posts] |
| Releases needed more often than the increment | fits | The cadence is for development; teams may release at any time, subject to quality and governance criteria.[^leff-art] |

## Strengths and weaknesses

- **Strength:** development synchronizes while release timing stays a separate choice.[^leff-art]
- **Weakness:** the literature review of a 2023 paper says some practitioners perceive the framework as complex, citing an opinion website.[^verwijs-2023]
- **Our reading:** the fixed increment makes dates visible to leadership, and it also makes a change of direction wait for the next planning.

A survey of 4,013 teams compared SAFe, LeSS, Scrum of Scrums, home-grown methods and no scaling. It found some differences in team effectiveness and stakeholder satisfaction, but too small to matter in practice. It is a cross-sectional survey and cannot show cause.[^verwijs-2023]

## How it goes wrong

- **The calendar becomes the release plan.** Some assume they may release only at increment boundaries, which Leffingwell calls a common misunderstanding.[^leff-art]
- **Hardening absorbs unfinished work.** He lists work that should have been done earlier and warns against deferring it to the hardening sprint.[^leff-posts]
- **Adherence replaces value.** A study of 13 large-scale implementations, of this and other frameworks, found progress often measured as how closely the framework was followed.[^conboy-2019]
- **Our reading:** planning events turn into reporting, and the teams stop changing the plan from what they learn.

## How to adopt it

**Our reading:** these six steps are how we would start one train, using the cadence that Leffingwell described in 2011.[^leff-art]

1. Get each team working in short iterations before joining them into a train.
2. Pick the teams that share one product or mission.
3. Choose the increment length and plan the first one with all of them in the room.
4. Integrate the whole system at every two-week point, and demonstrate it.
5. Hold Inspect and Adapt at the end and change one thing about how the train works.
6. Decide release dates separately from the increment.

## How it relates

In a reply to a comment on his post, Leffingwell places [Scrum](scrum.md) inside the train for most teams, and kanban for a few.[^leff-bp] [Large-Scale Scrum](large-scale-scrum.md) takes the other route, keeping one Product Owner and one backlog and adding no level above them. The authors of [Disciplined Agile](disciplined-agile.md) say that choices made with it can to a large degree mirror this framework.[^scaling]

## What changes with AI

The sources read for this page are from 2011 and later research, and they do not discuss artificial intelligence.[^leff-intro]

- **Our reading:** if agents shorten the time to build, the increment-long wait for a system judgement becomes the slowest loop, so the integrated demo is the first thing to move earlier.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^leff-intro]: Dean Leffingwell (2011). [Introducing the Scaled Agile Framework](https://scalingsoftwareagility.wordpress.com/2011/10/23/introducing-the-scaled-agile-framework%E2%84%A2/). Primary source, accessed 2026-12-27.

[^leff-bp]: Dean Leffingwell (2011). [Scaled Agile Framework Big Picture Update](https://scalingsoftwareagility.wordpress.com/2011/10/21/scaled-agile-framework-big-picture-update/). Primary source, accessed 2026-12-27.

[^leff-art]: Dean Leffingwell (2011). [Scaling Software Agility, posts in the category Agile Release Train](https://scalingsoftwareagility.wordpress.com/category/agile-release-train/). Primary source, accessed 2026-12-27.

[^leff-posts]: Dean Leffingwell (2011). [Scaling Software Agility, posts in the category Scaled Agile Framework/Big Picture](https://scalingsoftwareagility.wordpress.com/category/scaled-agile-frameworkbig-picture/). Primary source, accessed 2026-12-27.

[^tengstrand]: Sara Nilsson Tengstrand, Piotr Tomaszewski, Markus Borg, Ronald Jabangwe (2021). [Challenges of Adopting SAFe in the Banking Industry, A Study Two Years after its Introduction](https://arxiv.org/abs/2104.13992). Field study or report, accessed 2026-12-27.

[^scaling]: Scott Ambler, Mark Lines (2014). [Scaling Agile Software Development: Disciplined Agility at Scale](https://web.archive.org/web/20140618022031id_/http://disciplinedagileconsortium.org:80/Resources/Documents/ScalingAgileSoftwareDevelopment.pdf). Commentary, accessed 2026-12-27.

[^verwijs-2023]: Christiaan Verwijs, Daniel Russo (2023). [Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches](https://arxiv.org/abs/2310.06599). Field study or report, accessed 2026-12-27.

[^conboy-2019]: Kieran Conboy, Noel Carroll (2019). [Implementing Large-Scale Agile Frameworks: Challenges and Recommendations](https://arxiv.org/abs/1901.08130). Field study or report, accessed 2026-12-27.
