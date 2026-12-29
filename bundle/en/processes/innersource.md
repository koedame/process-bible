---
type: Process
title: InnerSource
description: Open source ways of working used inside one organization, so that one team can change another team's code.
x-pb-id: innersource
x-pb-kind: practice
x-pb-layer: scaling
x-pb-aliases: [Inner source]
x-pb-origin:
  by: [Tim O'Reilly]
  year: 2000
  source: capraro-riehle
x-pb-relations:
  - to: pull-request-review
    type: used-with
    note: In the InnerSource Commons outline, the guest team's change reaches the host team as a pull request.
  - to: rfc-process
    type: used-with
    note: The InnerSource Patterns book lists a pattern for making cross-team decisions with RFCs.
x-pb-solves:
  - problem: outside-contributions
    how: The team that needs a change writes it in the owning team's code, and the owning team reviews it and accepts it.
    evidence: origin
    source: isc-intro
  - problem: cross-team-dependencies
    how: A team whose request is not prioritized in time can implement the feature itself in the other team's software.
    evidence: origin
    source: isc-intro
  - problem: knowledge-silos
    how: A literature survey lists community-based learning and open availability of knowledge among reported benefits.
    evidence: field
    source: capraro-riehle
x-pb-does-not-solve:
  - problem: review-queues
    how: Patch queues are among the adoption challenges a literature survey collected.
    evidence: field
    source: capraro-riehle
  - problem: priorities-unaligned
    how: The owning team is never required to accept a contribution that does not fit its mission, so the two teams can still disagree.
    evidence: reading
    source: isc-intro
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: The case InnerSource Commons describes is a producing team with more feature requests from consuming teams than it can take on.
    evidence: origin
    source: isc-intro
  - when: { team-count: one }
    effect: strains
    why: There is no other team to receive a change from or send one to.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The InnerSource Commons introduction does not mention AI agents.
  source: isc-intro
x-pb-sources:
  - key: isc-intro
    title: Introduction (InnerSource Commons Learning Path)
    author: InnerSource Commons
    year: n.d.
    url: https://innersourcecommons.org/learn/learning-path/introduction/
    kind: primary
    accessed: 2026-12-27
  - key: patterns
    title: InnerSource Patterns (book introduction)
    author: InnerSource Commons
    year: n.d.
    url: https://patterns.innersourcecommons.org/
    kind: primary
    accessed: 2026-12-27
  - key: about
    title: About ISC Foundation
    author: InnerSource Commons
    year: n.d.
    url: https://innersourcecommons.org/about-isc-foundation/
    kind: primary
    accessed: 2026-12-27
  - key: contracted
    title: Contracted Contributor (InnerSource Patterns)
    author: InnerSource Commons
    year: n.d.
    url: https://patterns.innersourcecommons.org/p/contracted-contributor
    kind: primary
    accessed: 2026-12-27
  - key: warranty
    title: 30 Day Warranty (InnerSource Patterns)
    author: InnerSource Commons
    year: n.d.
    url: https://patterns.innersourcecommons.org/p/30-day-warranty
    kind: primary
    accessed: 2026-12-27
  - key: trusted-committer
    title: Trusted Committer (InnerSource Patterns)
    author: InnerSource Commons
    year: n.d.
    url: https://patterns.innersourcecommons.org/p/trusted-committer
    kind: primary
    accessed: 2026-12-27
  - key: capraro-riehle
    title: Inner Source Definition, Benefits, and Challenges (author's manuscript of the ACM Computing Surveys article)
    author: [Maximilian Capraro, Dirk Riehle]
    year: 2016
    url: https://dirkriehle.com/wp-content/uploads/2016/12/capraro-riehle-survey.pdf
    kind: field
    accessed: 2026-12-27
  - key: huawei
    title: "Knights and Gold Stars: A Tale of InnerSource Incentivization"
    author: [Tapajit Dey, Willem Jiang, Brian Fitzgerald]
    year: 2022
    url: https://arxiv.org/abs/2207.08475
    kind: field
    accessed: 2026-12-27
  - key: ericsson
    title: "Large scale reuse of microservices using DevOps and InnerSource practices -- A longitudinal case study"
    author: [Deepika Badampudi, Muhammad Usman, Xingru Chen]
    year: 2023
    url: https://arxiv.org/abs/2309.15175
    kind: field
    accessed: 2026-12-27
  - key: usman-2026
    title: "Adopting InnerSource in a Public Sector Organization: A Case Study"
    author: [Muhammad Usman, Johan Linåker, Deepika Badampudi, Hannes Salin]
    year: 2026
    url: https://arxiv.org/abs/2610.05947
    kind: field
    accessed: 2026-12-27
x-pb-kit: innersource
x-pb-reviewed: 2026-12-27
---
InnerSource is "the use of open source principles and practices for software development within the confines of an organization".[^patterns] The software stays proprietary to the company, and inside it anyone may use it and contribute to it.[^isc-intro]

## At a glance

![A guest team branches from the host team's code, writes a change with a trusted committer's help, sends a pull request through the host team's review gate, and fixes bugs during an optional warranty period](innersource.svg)

Time runs from left to right. The lower lane is the host team's code, and the upper lane is the guest team's work on a change to it. The host team's product owner first decides what it is willing to accept. A trusted committer from the host team supports and mentors the contributor, and the change returns as a pull request that the host team reviews.[^isc-intro] The bar after release is the optional warranty pattern, in which the guest team fixes bugs for a period such as 30 days.[^warranty] The dashed line shows the other path: a feature request that waits for the host team.[^isc-intro]

## Words used here

| Word | What it means here |
|---|---|
| Host team | The team that owns the code being changed.[^isc-intro] |
| Guest team | The team that writes a change to another team's code.[^isc-intro] |
| Trusted committer | A person from the host team who supports and mentors contributors.[^isc-intro] **Our reading:** the name does not only mean someone with permission to commit. |
| Contribution | A change sent from outside the host team, which the host team may decline.[^isc-intro] |
| Pattern | In InnerSource Commons, a written solution to a recurring problem in doing InnerSource.[^patterns] **Our reading:** it is not a software design pattern. |

## Where it comes from

A 2016 literature survey by Capraro and Riehle says Tim O'Reilly first mentioned inner source in 2000, in an archived email discussion on open source and OpenGL.[^capraro-riehle] InnerSource Commons was founded as a community in 2015.[^about] It collects patterns, and the ones published in its book have at least one known use.[^patterns]

The InnerSource Commons introduction names four principles: openness, transparency, prioritized mentorship and voluntary code contribution.[^isc-intro] The team that sends the change is the guest team and the team that owns the code is the host team.[^isc-intro]

## What it solves

- **A feature that another team cannot get to in time.** The guest team implements it in the host team's software and submits a pull request. The guest team gets the function when it needs it, without taking on its long-term maintenance.[^isc-intro]
- **A host team buried in requests.** The people for extra features come from the teams that want them, so capacity rises in times of high demand.[^isc-intro]
- **Knowledge that stays in one team.** Contributors learn the host system and can answer questions about it, which takes some of that load off the host team.[^isc-intro]

## What it does not solve

- **Our reading:** it does not set priorities between teams. The host team is never required to accept a contribution that does not fit its mission.[^isc-intro]
- **Our reading:** it assumes teams already have a way to organize their own work, as the InnerSource Commons introduction says. It gives no planning cycle.[^isc-intro]
- **Our reading:** ownership of shared code afterwards can stay unsettled. In a 2026 study of a Swedish public sector organization, interviewees and workshop participants raised ownership and maintenance of reusable assets as a potential challenge to adopting InnerSource.[^usman-2026]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many teams that consume each other's software | fits | A consuming team that cannot get a feature has a fourth option beside waiting, working around and escalating.[^isc-intro] |
| One team | strains | **Our reading:** nobody is outside the team to contribute. |
| No time allowed for work outside a team's own backlog | strains | A pattern describes line managers who discourage contributions, and offers formal contracts as relief.[^contracted] |

## Strengths and weaknesses

- **Strength:** the survey groups reported benefits into seven kinds, among them more efficient development, more successful reuse and overcoming the boundaries between organizational units.[^capraro-riehle]
- **Weakness:** the same survey says most of the literature neither validated those benefits nor discussed how far they generalize.[^capraro-riehle]
- **Weakness:** it groups adoption challenges into eight kinds. They include resistance to change and the local interests of organizational units, such as fear of losing resources.[^capraro-riehle]

Huawei first proposed an incentive program for InnerSource in the second half of 2020 and saw large increases in departments, contributors and code after introducing it. The authors say they cannot yet determine cause and effect for every aspect of the program, which would need a randomized trial, but they are inclined to believe it had a positive effect.[^huawei]

## How it goes wrong

- **Few people contribute.** At Ericsson, an architect reported too few contributions to shared microservices. The study names funding and a steep learning curve among the barriers. The authors report that the number of contributions rose over the years after several steps Ericsson took.[^ericsson]
- **Teams refuse changes from outside.** The warranty pattern describes a receiving team that resists or rejects contributions, out of distrust of half-finished code and fear of maintaining it.[^warranty]
- **Work stays in silos.** Siloed practices and limited time for contributions were challenges in the Swedish public sector study, which rests on nine interviews and a 13-person workshop.[^usman-2026]
- **Our reading:** the organization opens repositories and names no one to help outsiders. Watch for pull requests that nobody answers.

## How to adopt it

Step 1 is our reading of where a first trial is easiest to justify.

1. Pick one shared component that other teams already ask for changes in.
2. Add a `README.md` and a `CONTRIBUTING.md` at the root of its repository, as the InnerSource Commons introduction suggests.[^isc-intro]
3. Name a trusted committer on the host team and write down what the role covers.[^trusted-committer]
4. Agree on the change with the host team's product owner before the guest team writes it.[^isc-intro]
5. Set a warranty period in which the guest team fixes what it sent.[^warranty]

## How it relates

A guest contribution arrives through [pull request review](pull-request-review.md), and the patterns book also offers [RFCs](rfc-process.md) for decisions that cross teams.[^isc-intro][^patterns] **Our reading:** the [forking workflow](forking-workflow.md) is one way to give the guest team somewhere to work without permission to push.

## What changes with AI

The InnerSource Commons introduction does not mention AI agents.[^isc-intro]

**Our reading:** if an agent lets a guest team write a change in unfamiliar code quickly, the host team's review and mentoring become the scarce part. Plan who reviews before inviting more contributions.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^isc-intro]: InnerSource Commons (n.d.). [Introduction (InnerSource Commons Learning Path)](https://innersourcecommons.org/learn/learning-path/introduction/). Primary source, accessed 2026-12-27.

[^patterns]: InnerSource Commons (n.d.). [InnerSource Patterns (book introduction)](https://patterns.innersourcecommons.org/). Primary source, accessed 2026-12-27.

[^about]: InnerSource Commons (n.d.). [About ISC Foundation](https://innersourcecommons.org/about-isc-foundation/). Primary source, accessed 2026-12-27.

[^contracted]: InnerSource Commons (n.d.). [Contracted Contributor (InnerSource Patterns)](https://patterns.innersourcecommons.org/p/contracted-contributor). Primary source, accessed 2026-12-27.

[^warranty]: InnerSource Commons (n.d.). [30 Day Warranty (InnerSource Patterns)](https://patterns.innersourcecommons.org/p/30-day-warranty). Primary source, accessed 2026-12-27.

[^trusted-committer]: InnerSource Commons (n.d.). [Trusted Committer (InnerSource Patterns)](https://patterns.innersourcecommons.org/p/trusted-committer). Primary source, accessed 2026-12-27.

[^capraro-riehle]: Maximilian Capraro, Dirk Riehle (2016). [Inner Source Definition, Benefits, and Challenges (author's manuscript of the ACM Computing Surveys article)](https://dirkriehle.com/wp-content/uploads/2016/12/capraro-riehle-survey.pdf). Field study or report, accessed 2026-12-27.

[^huawei]: Tapajit Dey, Willem Jiang, Brian Fitzgerald (2022). [Knights and Gold Stars: A Tale of InnerSource Incentivization](https://arxiv.org/abs/2207.08475). Field study or report, accessed 2026-12-27.

[^ericsson]: Deepika Badampudi, Muhammad Usman, Xingru Chen (2023). [Large scale reuse of microservices using DevOps and InnerSource practices -- A longitudinal case study](https://arxiv.org/abs/2309.15175). Field study or report, accessed 2026-12-27.

[^usman-2026]: Muhammad Usman, Johan Linåker, Deepika Badampudi, Hannes Salin (2026). [Adopting InnerSource in a Public Sector Organization: A Case Study](https://arxiv.org/abs/2610.05947). Field study or report, accessed 2026-12-27.
