---
type: Process
title: Feature-Driven Development
description: A process that models the domain and lists small client-valued features first, then designs and builds them in short cycles with inspections.
x-pb-id: feature-driven-development
x-pb-aliases: [FDD]
x-pb-kind: framework
x-pb-layer: team-cadence
x-pb-origin:
  by: [Jeff De Luca, Peter Coad]
  year: 1997
  source: ambler
x-pb-relations:
  - to: extreme-programming
    type: alternative-to
    note: FDD gives each class an owner, where Extreme Programming lets any developer change any code.
  - to: code-review
    type: used-with
    note: FDD requires a design inspection and a code inspection for its features.
x-pb-solves:
  - problem: progress-invisible
    how: Each feature is tracked against milestones, and weekly reports roll progress up to business activities and subject areas.
    evidence: origin
    source: implementations
  - problem: design-flaws-found-in-code
    how: A design package has to pass a design inspection before its features are built.
    evidence: origin
    source: processes
  - problem: domain-not-shared
    how: Domain experts and developers model each area of the domain together before the features are listed.
    evidence: origin
    source: processes
x-pb-does-not-solve:
  - problem: building-unwanted-things
    how: It breaks a known scope into features and has no step that tests whether anyone will use them.
    evidence: reading
  - problem: knowledge-silos
    how: Each class has one owner, so a change to it waits for that person.
    evidence: reading
x-pb-fit:
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: De Luca's company proposes fixing the price of construction after the model, list and plan are done.
    evidence: origin
    source: overview
  - when: { requirements: unknown }
    effect: strains
    why: The first process needs domain experts who can already walk the team through the system's scope.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: Domain experts are mandatory while the overall model is built.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A preprint first posted in 2025 and revised in 2026 takes FDD as the inspiration for a framework of coding agents.
  source: evodev
x-pb-sources:
  - key: processes
    title: "The FDD processes, five process sheets (archived copy of 2009)"
    author: [Nebulon]
    year: n.d.
    url: https://web.archive.org/web/20090306055433id_/http://www.nebulon.com/articles/fdd/download/fddprocessesA4.pdf
    kind: primary
    accessed: 2026-12-26
  - key: latest
    title: "The Latest FDD Processes (archived copy of 2011)"
    author: [Jeff De Luca]
    year: n.d.
    url: https://web.archive.org/web/20110104032434/http://www.nebulon.com/articles/fdd/latestfdd.html
    kind: primary
    accessed: 2026-12-26
  - key: overview
    title: Feature Driven Development overview (slides, archived copy)
    author: [Nebulon]
    year: 2005
    url: https://web.archive.org/web/20090612074832id_/http://www.nebulon.com/articles/fdd/download/fddoverview.pdf
    kind: primary
    accessed: 2026-12-26
  - key: implementations
    title: "FDD Implementations (archived copy of 2009)"
    author: [Jeff De Luca]
    year: n.d.
    url: https://web.archive.org/web/20090429021333id_/http://www.nebulon.com/articles/fdd/fddimplementations.html
    kind: primary
    accessed: 2026-12-26
  - key: ambler
    title: Feature Driven Development (FDD) and Agile Modeling
    author: [Scott W. Ambler]
    year: n.d.
    url: https://agilemodeling.com/essays/fdd.htm
    kind: commentary
    accessed: 2026-12-26
  - key: abrahamsson
    title: "Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)"
    author: [Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta]
    year: 2002
    url: https://arxiv.org/abs/1709.08439
    kind: field
    accessed: 2026-12-26
  - key: licorish
    title: Adoption and Suitability of Software Development Methods and Practices
    author: [Sherlock A. Licorish, Johannes Holvitie, Sami Hyrynsalmi, Ville Leppänen, Rodrigo O. Spínola, Thiago S. Mendes, Stephen G. MacDonell, Jim Buchan]
    year: 2016
    url: https://arxiv.org/abs/2103.10653
    kind: field
    accessed: 2026-12-26
  - key: vishnubhotla
    title: "Understanding the Perceived Relevance of Capability Measures: A Survey of Agile Software Development Practitioners"
    author: [Sai Datta Vishnubhotla, Emilia Mendes, Lars Lundberg]
    year: 2021
    url: https://arxiv.org/abs/2105.09523
    kind: field
    accessed: 2026-12-26
  - key: evodev
    title: "Towards Iterative End-to-End Software Development: A Feature-Driven Multi-Agent Framework (preprint)"
    author: [Junwei Liu, Chen Xu, Chong Wang, Tong Bai, Weitong Chen, Kaseng Wong, Yiling Lou, Xin Peng]
    year: 2026
    url: https://arxiv.org/abs/2511.02399
    kind: field
    accessed: 2026-12-26
x-pb-kit: feature-driven-development
x-pb-reviewed: 2026-12-26
---
Feature-Driven Development (FDD) is a software process in five steps: develop an overall model, build a features list, plan by feature, design by feature and build by feature.[^processes] A feature is a small function the client values, named as an action, a result and an object, such as "calculate the total of a sale".[^processes]

## At a glance

![Feature-Driven Development on a time axis: three processes run first, then two feature teams take small sets of features through a design inspection and a code inspection into the main build, while designs add content to the object model and a release meeting recurs weekly](feature-driven-development.svg)

Time runs from left to right. The overall model, the features list and the plan come first. After that, several feature teams can work at the same time.[^abrahamsson] Each set of features is designed, passes a design inspection, is built, passes a code inspection and joins the main build. The object model starts in the first process and gains content from the designs. The project's cycle is the weekly release meeting, where many features are at different stages of development.[^processes][^latest]

**Our reading:** the record of use outside its authors is thin. Two surveys of practitioners count people who use FDD (see below), and this catalog opened no detailed account of an FDD project by a team independent of De Luca's company.

## Words used here

| Word | What it means here |
|---|---|
| Feature | A small function the client values, named as an action, a result and an object.[^processes] **Our reading:** many product teams use the word for something far larger. |
| Class | A unit of the object-oriented code and object model, which has one developer as its owner.[^processes][^ambler] |
| Chief Programmers | Developers who select features, form feature teams and refine the design.[^processes] |
| Feature team | A team formed around a small set of features, made of the owners of the classes those features touch.[^processes][^ambler] **Our reading:** it is not a standing team. |
| Inspection | A check that a design or code has to pass before the work moves on.[^processes] **Our reading:** it is a gate, and more formal than a casual pull request review. |

## Where it comes from

Scott Ambler dates the first use to a 15-month project with 50 people for a large Singapore bank in 1997, followed by an 18-month effort with 250 people. He describes FDD as the process of Jeff De Luca's company combined with Peter Coad's concept of features, first published in 1999 in the book Java Modeling in Color.[^ambler] A 2002 review says FDD was first reported in Coad and co-authors' book, which it dates to 2000.[^abrahamsson]

De Luca later republished the processes with corrections to the book's version and more detail from training people.[^latest] This page follows that later version.

## What it solves

- **Progress nobody can check.** The features list breaks subject areas into business activities and their steps, and each step is a feature.[^processes] Plan and summary views show milestones per feature and roll them up, and De Luca reads the summary after each weekly release meeting.[^implementations]
- **Design objections that arrive late.** The feature team draws sequence diagrams, the Chief Programmer refines the object model, and developers write class and method prologues. The design package must pass inspection before building starts.[^processes]
- **A domain only some people understand.** Domain experts walk the team through each area, small mixed groups model it, and the team picks or merges a model by consensus.[^processes]
- **Defects that slip into the build.** Code is inspected and unit tested, and classes reach the build only after a successful code inspection.[^processes]

## What it does not solve

- **Finding the requirements.** A 2002 review says FDD does not explicitly address gathering and managing requirements, and focuses on design and building.[^abrahamsson]
- **Our reading:** it does not test whether the features are worth building. The list comes from decomposing the domain. De Luca says costly or pervasive functions of low value get challenged during modeling,[^latest] but no step we read tests whether anyone will use a feature.
- **Our reading:** the process sheets give little on system testing, deployment or operations. They name unit tests and inspections, and end each feature at promotion to the build.
- **A scope that stays put.** Nebulon's slides show a project whose feature count went from 823 in May 1998 to 1,122 in October 1998.[^overview] **Our reading:** the list measures progress against a scope that can move, so report the total beside the percentage.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A fixed price has to be committed | fits | Nebulon's slides propose setting a fixed price for construction after the first three processes.[^overview] |
| Nobody can yet describe the system | strains | **Our reading:** the first process starts from a walkthrough of the scope, which someone has to be able to give. |
| Domain experts are rarely available | strains | De Luca calls their participation in the first process crucial and mandatory.[^latest] |
| A stream of small fixes and support work | strains | **Our reading:** a model, a list and a plan are a heavy way into work that arrives one request at a time. |

## Strengths and weaknesses

- **Our reading:** tracking is fine-grained. De Luca writes that most features take less than a week and pass six milestones each.[^latest] That is his account of his own process, and we opened no study comparing its tracking with another's.
- **Our reading:** each process is written with entry criteria, tasks, verification and exit criteria.[^processes]
- **Our reading:** a few people carry much of it. The Chief Architect guides the model, and Chief Programmers select features, form teams and refine the design.[^processes]
- **Our reading:** evidence is thin. The 2002 review found reliable experience reports hard to find, either of success or of failure.[^abrahamsson]

Two surveys record use outside the authors, and neither measures how well FDD worked. In a 2015 survey in Brazil, Finland and New Zealand, 12 of 184 practitioners reported systematic use of FDD.[^licorish] In a survey of 60 practitioners, 85% of them in Sweden, one reported FDD alone and 5% reported Scrum combined with FDD.[^vishnubhotla] De Luca also writes that Sausage Interactive, a team his company trained, adapted FDD to building websites.[^implementations]

## How it goes wrong

**Our reading:** this catalog opened no independent report of FDD failing, so take the list as warnings. The first three draw on what De Luca wrote, and the last two are ours.

- **The features list is treated as part of modeling.** De Luca keeps them apart, since one is modeling and the other is eliciting features, and says the second process is often hard to grasp, though very easy once demonstrated.[^latest]
- **Features are weighted against each other.** De Luca reports that weighting cost much Chief Programmer time and made the reporting less accurate.[^latest]
- **Two weeks becomes the iteration length.** Two weeks is the upper limit for one feature, and De Luca says FDD does not run in rigid two-week cycles.[^latest] Ambler describes construction in iterations of two weeks or less.[^ambler]
- **Our reading:** class owners become the queue. The sign is Chief Programmers waiting for the same developer to join several feature teams.
- **Our reading:** inspections turn into sign-offs. The sign is a design inspection that produces no to-do items for any class.

## How to adopt it

1. Name a Chief Architect, the domain experts and the Chief Programmers.[^processes]
2. Walk through the scope, then model each area in groups of no more than three.[^processes]
3. List features as action, result and object, and split any that would take more than two weeks.[^processes]
4. Plan: give each business activity a completion month and a Chief Programmer, and give the classes owners.[^processes]
5. Take one small set of features through design, design inspection, unit test, code inspection and the build.[^processes]
6. **Our reading:** hold the weekly release meeting from that first set on, and report finished features against the current total.

## How it relates

Ambler contrasts FDD with [Extreme Programming](extreme-programming.md): XP's collective ownership lets any developer update code, while FDD assigns classes to individuals who then form a team for each feature.[^ambler] FDD builds [code review](code-review.md) into its fourth and fifth processes as design and code inspections.[^processes]

## What changes with AI

The process sheets describe people: developers own classes, and teams inspect designs and code.[^processes]

- A preprint borrows FDD's shape for coding agents. It plans a map of features and their dependencies and builds them in iterations, passing context along the dependencies.[^evodev]
- Its authors replaced the domain object model with a design of the data and user interface, because language models struggled to produce a usable object model in their early experiments.[^evodev]
- On 15 Android apps, they report a function completeness score 57.3% higher than Claude Code's, both running Claude 4 Sonnet and rated by people.[^evodev] A single agent of theirs on the same model scored 3.07 out of 4, between Claude Code's 2.27 and EvoDev's 3.57.[^evodev]
- The method includes no testing, and the authors say the results may not carry over beyond Android and Kotlin.[^evodev]
- **Our reading:** the preprint tests an agent pipeline, without class owners or inspections, so it says nothing about how a human FDD team should change. The part worth trying is a feature list with explicit dependencies as the agent's work queue.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^processes]: Nebulon (n.d.). [The FDD processes, five process sheets (archived copy of 2009)](https://web.archive.org/web/20090306055433id_/http://www.nebulon.com/articles/fdd/download/fddprocessesA4.pdf). Primary source, accessed 2026-12-26.

[^latest]: Jeff De Luca (n.d.). [The Latest FDD Processes (archived copy of 2011)](https://web.archive.org/web/20110104032434/http://www.nebulon.com/articles/fdd/latestfdd.html). Primary source, accessed 2026-12-26.

[^overview]: Nebulon (2005). [Feature Driven Development overview (slides, archived copy)](https://web.archive.org/web/20090612074832id_/http://www.nebulon.com/articles/fdd/download/fddoverview.pdf). Primary source, accessed 2026-12-26.

[^implementations]: Jeff De Luca (n.d.). [FDD Implementations (archived copy of 2009)](https://web.archive.org/web/20090429021333id_/http://www.nebulon.com/articles/fdd/fddimplementations.html). Primary source, accessed 2026-12-26.

[^ambler]: Scott W. Ambler (n.d.). [Feature Driven Development (FDD) and Agile Modeling](https://agilemodeling.com/essays/fdd.htm). Commentary, accessed 2026-12-26.

[^abrahamsson]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)](https://arxiv.org/abs/1709.08439). Field study or report, accessed 2026-12-26.

[^licorish]: Sherlock A. Licorish, Johannes Holvitie, Sami Hyrynsalmi, Ville Leppänen, Rodrigo O. Spínola, Thiago S. Mendes, Stephen G. MacDonell, Jim Buchan (2016). [Adoption and Suitability of Software Development Methods and Practices](https://arxiv.org/abs/2103.10653). Field study or report, accessed 2026-12-26.

[^vishnubhotla]: Sai Datta Vishnubhotla, Emilia Mendes, Lars Lundberg (2021). [Understanding the Perceived Relevance of Capability Measures: A Survey of Agile Software Development Practitioners](https://arxiv.org/abs/2105.09523). Field study or report, accessed 2026-12-26.

[^evodev]: Junwei Liu, Chen Xu, Chong Wang, Tong Bai, Weitong Chen, Kaseng Wong, Yiling Lou, Xin Peng (2026). [Towards Iterative End-to-End Software Development: A Feature-Driven Multi-Agent Framework (preprint)](https://arxiv.org/abs/2511.02399). Field study or report, accessed 2026-12-26.
