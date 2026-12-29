---
type: Process
title: Synchronize-and-stabilize
description: A way of building a product in several milestones, with frequent builds that bring developers' work together and debugging at the end of each milestone.
x-pb-id: synchronize-and-stabilize
x-pb-aliases: ["Synch-and-stabilize"]
x-pb-kind: lifecycle-model
x-pb-layer: whole-effort
x-pb-origin:
  by: [Michael A. Cusumano, Richard W. Selby]
  year: 1996
  source: cusumano-selby-1996
x-pb-relations:
  - to: iterative-and-incremental-development
    type: implements
    note: A 2003 survey article names it as an example of the newer development styles based on iterative methods.
  - to: waterfall-model
    type: alternative-to
    note: The same article contrasts it with conventional waterfall-style development models.
x-pb-solves:
  - problem: late-integration
    how: Developers synchronize their work with techniques such as daily or weekly builds and tests, to find and correct problems between components at the earliest opportunity.
    evidence: origin
    source: cusumano-2003
  - problem: defects-found-late
    how: The team debugs the code at the end of each milestone, without leaving it all to the end of the project.
    evidence: reading
    source: cusumano-2003
  - problem: stakeholder-feedback-late
    how: At the end of a milestone the team might release an early beta version for feedback from selected customers.
    evidence: origin
    source: cusumano-2003
x-pb-does-not-solve:
  - problem: code-health-declines
    how: The description cited here names builds, tests and debugging, and no step for reworking the design.
    evidence: reading
    source: cusumano-2003
  - problem: decisions-forgotten
    how: A 2003 article recalls that Microsoft programmers generally did not write detailed designs.
    evidence: reading
    source: cusumano-2003
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: A 2003 survey article names the model among newer, iterative styles, which it says emphasize adapting to potentially uncertain and evolving requirements.
    evidence: origin
    source: cusumano-2003
  - when: { team-count: several }
    effect: fits
    why: Frequent builds are aimed at problems between components that different people wrote.
    evidence: reading
    source: cusumano-2003
  - when: { release-cadence: continuous }
    effect: strains
    why: The team debugs the code at the end of each milestone, so the product may not be kept releasable every day.
    evidence: reading
    source: cusumano-2003
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: A 2003 article recalls Microsoft programmers expecting that teams might later delete features, which a fixed scope does not allow for.
    evidence: reading
    source: cusumano-2003
x-pb-ai-era:
  status: no-change-reported
  summary: The articles cited here, from 2001 to 2003, do not mention AI coding assistants.
  source: cusumano-2003
x-pb-sources:
  - key: cusumano-selby-1996
    title: "Synchronize-and-stabilize : an approach for balancing flexibility and structure in software product development"
    author: Michael A. Cusumano and Richard W. Selby
    year: 1996
    url: https://ideas.repec.org/p/mit/sloanp/2636.html
    kind: primary
    accessed: 2026-12-27
  - key: cusumano-2003
    title: "Software Development Worldwide: The State of the Practice"
    author: Michael Cusumano, Alan MacCormack, Chris F. Kemerer and William Crandall
    year: 2003
    url: https://sites.pitt.edu/~ckemerer/CK%20research%20papers/SwDevelopmentWorldwide_CusumanoMacCormackKemerer03.pdf
    kind: primary
    accessed: 2026-12-27
  - key: maccormack-2003
    title: "Trade-offs between Productivity and Quality in Selecting Software Development Practices"
    author: Alan MacCormack, Chris F. Kemerer, Michael Cusumano and Bill Crandall
    year: 2003
    url: https://sites.pitt.edu/~ckemerer/CK%20research%20papers/TradeoffProductivityQuality_MacCormackKemererCusumanoCrandall03.pdf
    kind: field
    accessed: 2026-12-27
  - key: maccormack-2001
    title: "Developing Products on “Internet Time”: The Anatomy of a Flexible Development Process"
    author: Alan MacCormack, Roberto Verganti and Marco Iansiti
    year: 2001
    url: https://www.verganti.com/wp-content/uploads/2017/01/ManagementScienceshort.pdf
    kind: field
    accessed: 2026-12-27
  - key: larman-2003
    title: "Iterative and Incremental Development: A Brief History"
    author: Craig Larman and Victor R. Basili
    year: 2003
    url: https://www.craiglarman.com/wiki/downloads/misc/history-of-iterative-larman-and-basili-ieee-computer.pdf
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: synchronize-and-stabilize
x-pb-reviewed: 2026-12-27
---
Synchronize-and-stabilize builds a product in several milestones. Developers bring their work together often, with techniques such as daily or weekly builds and tests, and the team debugs at the end of each milestone.[^cusumano-2003] Michael Cusumano, co-author of a 1996 paper with the name in its title, co-wrote the survey article that describes it this way.[^cusumano-2003][^cusumano-selby-1996]

## At a glance

![Two developers' lines of work joining a shared build again and again across three milestones, each milestone ending in a stabilization period, with an early beta after the first two](synchronize-and-stabilize.svg)

The project is split into milestones or subcycles, each geared to delivering a subset of the product's final functionality. Developers synchronize their work through builds. At the end of a milestone the team "stabilizes", or debugs, the code and might release an early beta version to selected customers.[^cusumano-2003]

**Our reading:** records of the whole model in use, outside accounts of Microsoft, are thin. The studies cited here measure single practices or a wider family of flexible processes.[^maccormack-2003][^maccormack-2001]

## Words used here

| Word | What it means here |
|---|---|
| Build | Putting the developers' work together into the product, often daily or weekly, with tests.[^cusumano-2003] |
| Milestone | A subcycle that delivers a subset of the final functionality.[^cusumano-2003] **Our reading:** elsewhere the word often means only a date. |
| Stabilization | **Our reading:** the period at the end of a milestone in which the team debugs the code.[^cusumano-2003] |

## Where it comes from

The name is in the title of a 1996 working paper from the MIT Sloan School of Management by Cusumano and Richard W. Selby. Its abstract says the paper is based on their 1995 book *Microsoft Secrets*.[^cusumano-selby-1996] Of that paper this page uses the title and the abstract.

A 2003 survey article that Cusumano co-wrote cites Cusumano and Selby's 1997 article "How Microsoft Builds Software" for the model. It also recalls their earlier observation that Microsoft programmers generally did not write detailed designs. They went straight from a functional specification to code, to save time and to avoid writing specifications for features that teams might later delete.[^cusumano-2003]

A 2003 history of iterative development calls the public promotion of the daily build and smoke test a 1995 milestone, and says Microsoft institutionalized the practice.[^larman-2003]

## What it solves

- **Parts that do not fit, found late.** Daily or weekly builds, with tests, aim to find and correct problems between components at the earliest opportunity.[^cusumano-2003]
- **Our reading:** it keeps defects from all waiting for the end of the project, because the team debugs the code at the end of each milestone.[^cusumano-2003]
- **Feedback that waits for the final release.** The team might release an early beta version at the end of a milestone.[^cusumano-2003]

## What it does not solve

- **Our reading:** it does not by itself keep the design in good shape. The description cited here names builds, tests and debugging, and no step for reworking the design.[^cusumano-2003]
- **Our reading:** it leaves little record of why the code was built as it was, if detailed designs are skipped as the 2003 survey article recalls of Microsoft.[^cusumano-2003]
- **Fewer defects from compiling alone.** In a 2003 study of 29 projects, daily builds did not predict the defect rate. The authors say this suggests that the rate depends on integration or regression tests at code check-in, not on daily compiling.[^maccormack-2003]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements are still changing | fits | A 2003 survey article names the model among newer, iterative styles, which it says emphasize adapting to potentially uncertain and evolving requirements.[^cusumano-2003] |
| Several people write components that must work together | fits | **Our reading:** frequent builds are aimed at the problems between their components.[^cusumano-2003] |
| The product must be releasable every day | strains | **Our reading:** the team debugs the code at the end of each milestone, so the product may not be kept releasable every day.[^cusumano-2003] |
| Scope is fixed by a contract | strains | **Our reading:** a 2003 survey article recalls Microsoft programmers expecting that teams might later delete features, which a fixed scope does not allow for.[^cusumano-2003] |

## Strengths and weaknesses

The first two points below are about single practices. The study of 29 projects at Hewlett-Packard and Agilent did not test the model as a whole.[^maccormack-2003]

- **Subcycles.** Dividing work into subcycles, taken alone, had a weak relationship with a lower defect rate (p = 0.060) and no significant one with productivity. In a multivariate model with other practices, it no longer predicted the defect rate.[^maccormack-2003]
- **Daily builds.** About a third of the projects built daily throughout development. Taken alone, this predicted neither defect rate nor productivity. In a multivariate model with other practices, it was associated with higher productivity.[^maccormack-2003]
- **Flexible processes in general.** A 2001 study of 29 Internet-software projects found that constructs supporting a more flexible process were associated with better-performing projects. They are more investment in architectural design, earlier market feedback and teams with experience of more project generations. The study does not name this model.[^maccormack-2001]

## How it goes wrong

- **Builds without tests.** A build that only compiles gives no feedback on what the design does. The 2003 study argues that the tests, not the mere submission of code, generate that feedback.[^maccormack-2003]
- **Taking single practices.** The same authors warn that, to the degree a flexible process relies on a coherent system of practices, adopting it piecemeal is likely to lead to disappointment.[^maccormack-2003]
- **Our reading:** watch for daily builds that start only near the end. In a survey of 104 projects, 22% used daily builds at the start and 36% at the end. The article reports no harm from this.[^cusumano-2003]
- **Our reading:** watch the stabilization period. If it grows from one milestone to the next, defects are piling up faster than the builds catch them.

## How to adopt it

**Our reading:** a small version has five steps.

1. Write a functional specification, and split the features into a few subsets, one for each milestone.
2. Set up a build of the whole product that runs every day, with integration and regression tests.
3. Fix a broken build before adding more code to it.
4. Plan a stabilization period at the end of each milestone, and agree beforehand which defects may wait.
5. Give an early beta to selected customers, and plan the next milestone with what they report.

## How it relates

The 2003 survey article names it among the newer styles based on iterative methods, and contrasts those with the [waterfall model](waterfall-model.md) family.[^cusumano-2003]

## What changes with AI

The articles cited here, from 2001 to 2003, do not mention AI coding assistants.[^cusumano-2003][^maccormack-2003][^maccormack-2001][^larman-2003]

**Our reading:** when assistants write code faster, more changes meet in each build. Watch how long the build and its tests take, because a build that no longer finishes overnight cannot run daily.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^cusumano-selby-1996]: Michael A. Cusumano and Richard W. Selby (1996). [Synchronize-and-stabilize : an approach for balancing flexibility and structure in software product development](https://ideas.repec.org/p/mit/sloanp/2636.html). Primary source, accessed 2026-12-27.

[^cusumano-2003]: Michael Cusumano, Alan MacCormack, Chris F. Kemerer and William Crandall (2003). [Software Development Worldwide: The State of the Practice](https://sites.pitt.edu/~ckemerer/CK%20research%20papers/SwDevelopmentWorldwide_CusumanoMacCormackKemerer03.pdf). Primary source, accessed 2026-12-27.

[^maccormack-2003]: Alan MacCormack, Chris F. Kemerer, Michael Cusumano and Bill Crandall (2003). [Trade-offs between Productivity and Quality in Selecting Software Development Practices](https://sites.pitt.edu/~ckemerer/CK%20research%20papers/TradeoffProductivityQuality_MacCormackKemererCusumanoCrandall03.pdf). Field study or report, accessed 2026-12-27.

[^maccormack-2001]: Alan MacCormack, Roberto Verganti and Marco Iansiti (2001). [Developing Products on “Internet Time”: The Anatomy of a Flexible Development Process](https://www.verganti.com/wp-content/uploads/2017/01/ManagementScienceshort.pdf). Field study or report, accessed 2026-12-27.

[^larman-2003]: Craig Larman and Victor R. Basili (2003). [Iterative and Incremental Development: A Brief History](https://www.craiglarman.com/wiki/downloads/misc/history-of-iterative-larman-and-basili-ieee-computer.pdf). Commentary, accessed 2026-12-27.
