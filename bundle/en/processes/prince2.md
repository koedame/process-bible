---
type: Process
title: PRINCE2
description: A structured project management method in which a project board authorizes one stage at a time and steps in when an agreed tolerance limit is reached.
x-pb-id: prince2
x-pb-kind: framework
x-pb-layer: steering-improving
x-pb-aliases: [Projects IN Controlled Environments]
x-pb-origin:
  by: [UK Civil Service]
  year: 1996
  source: what
x-pb-relations:
  - to: scrum
    type: used-with
    note: Researchers have proposed running Scrum for delivery inside the PRINCE2 processes.
  - to: stage-gate
    type: confused-with
    note: Both stop at stage boundaries to decide on going on, but PRINCE2 manages any kind of project and the Stage-Gate® process manages new products.
x-pb-solves:
  - problem: investment-unchecked
    how: A project must keep a business justification, and the board decides at each stage boundary whether to continue.
    evidence: reading
    source: principles
  - problem: authority-unclear
    how: Roles, responsibilities and relationships are defined and agreed, with a project board that makes the key decisions.
    evidence: reading
    source: principles
x-pb-does-not-solve:
  - problem: defects-found-late
    how: It sets how a project is directed and leaves engineering practice to the delivery method.
    evidence: reading
x-pb-fit:
  - when: { audit: traceability-required }
    effect: fits
    why: Stages, products and decisions are written down and reviewed.
    evidence: reading
  - when: { team-count: one }
    effect: strains
    why: A thesis on research software argues that the documents and processes outweigh the benefit in small projects.
    evidence: field
    source: przedzinski-2020
  - when: { requirements: evolving }
    effect: strains
    why: The same thesis says it is not suited to constant change of requirements without a modified version.
    evidence: field
    source: przedzinski-2020
x-pb-ai-era:
  status: no-change-reported
  summary: The training provider's pages cited here do not mention AI.
  source: principles
x-pb-sources:
  - key: cabinet-office-2013
    title: New deal will market government professional qualifications
    author: [Cabinet Office]
    year: 2013
    url: https://www.gov.uk/government/news/new-deal-will-market-government-professional-qualifications
    kind: primary
    accessed: 2026-12-27
  - key: what
    title: What is PRINCE2?
    author: [PRINCE2.com (ILX Group)]
    year: n.d.
    url: https://www.prince2.com/uk/what-is-prince2
    kind: commentary
    accessed: 2026-12-27
  - key: principles
    title: The 7 principles, practices and processes of PRINCE2
    author: [ILX Marketing Team]
    year: 2016
    url: https://www.prince2.com/uk/blog/the-7-principles-themes-and-processes-of-prince2
    kind: commentary
    accessed: 2026-12-27
  - key: tomanek-2014
    title: A Conceptual Framework for Web Development Projects Based on Project Management and Agile Development Principles
    author: [Martin Tomanek, Radim Cermak, Zdenek Smutny]
    year: 2014
    url: https://arxiv.org/abs/1502.04297
    kind: commentary
    accessed: 2026-12-27
  - key: przedzinski-2020
    title: Methodology for development of scientific software and test frameworks in function of precision of the expected results
    author: [Tomasz Przedziński]
    year: 2020
    url: https://arxiv.org/abs/2203.11650
    kind: field
    accessed: 2026-12-27
x-pb-kit: { none: "The official manual is sold and was not read for this page, and a training provider's summary does not say what a project must keep for it to count as PRINCE2." }
x-pb-reviewed: 2026-12-27
---
PRINCE2, short for Projects IN Controlled Environments, is a structured project management method whose trademark now belongs to the PeopleCert group.[^what] The official manual was not read, so this page rests on a training provider's descriptions and on research that uses the method.

## At a glance

![PRINCE2 on a time axis: the project runs in stages, the board decides at each stage boundary, and an exception goes up to the board only when an agreed tolerance limit is reached](prince2.svg)

Time runs from left to right. A bar is a stage boundary, where the project board decides whether to continue. Inside a stage the project manager runs the work and reports progress, and an exception goes to the board when an agreed tolerance limit is reached.[^principles] The drawing is schematic: the number and length of stages differ by project.

## Words used here

| Word | What it means here |
|---|---|
| Project board | The group that makes the key decisions and authorizes each stage, while the project manager runs the work.[^principles] |
| Stage | A manageable part of the project that is planned, monitored and controlled, and that the board must authorize.[^principles] |
| Tolerance | An agreed limit, for example on time or cost. Reaching it is what brings the board in.[^principles] |
| Exception | A matter that goes to the board because an agreed tolerance limit is reached.[^principles] **Our reading:** it is not a software error. |
| Business case | The case used to support decisions, by checking that the project is still desirable, viable and achievable.[^principles] |
| Tailoring | Adapting the method, including its roles and documents, to the size and setting of the project.[^principles] |

## Where it comes from

The UK Civil Service developed a portfolio of standards called Best Management Practice, which included PRINCE2. In 2013 the Cabinet Office, which then managed the portfolio, announced a joint venture with Capita to own and trade on it.[^cabinet-office-2013]

A provider of PRINCE2 training says the method was first developed in 1996 and has been updated several times.[^what] A 2020 thesis says it goes back to an earlier method called PROMPT2 from 1989 and was updated in 2009 and 2017.[^przedzinski-2020] The provider's current courses are on version 7.[^what]

The method is described in sevens: seven principles, seven practices (called themes in older versions) and seven processes.[^principles][^tomanek-2014] The principles include continued business justification, managing by stages, managing by exception and tailoring to the project.[^principles]

## What it solves

- **Projects that continue by habit.** At each stage boundary the board reviews and decides whether to continue.[^principles]
- **Unclear decisions.** The board makes the key decisions, and the project manager runs the project.[^principles]
- **Managers pulled into every detail.** The board should only need to step in when an agreed tolerance limit is reached.[^principles]

## What it does not solve

- **Our reading:** it does not say how to design, build or test the product. A delivery method has to do that, which is why some authors place Scrum inside it.[^tomanek-2014]
- **Our reading:** a business case written at the start does not check itself. Someone has to question it at each boundary.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Regulated work or fixed scope | fits | **Our reading:** written stages and decisions give auditors a trail. |
| Small projects | strains | The thesis says the documents and processes can outweigh the benefits.[^przedzinski-2020] |
| Requirements that keep changing | strains | The thesis says the method is not suited to this without a modified version.[^przedzinski-2020] |
| Research with unknown payoff | strains | The same author argues that a business case cannot be estimated for such work.[^przedzinski-2020] |

## Strengths and weaknesses

- **Strength:** tailoring is one of the principles, so the method is meant to be scaled to the project.[^principles]
- **Strength:** the amount of detail spares teams from defining stages and documents themselves, according to the thesis.[^przedzinski-2020]
- **Weakness:** the same detail becomes overhead where the project is small.[^przedzinski-2020]

The statements about small and research projects come from one author judging the method against one kind of work. They are not a measurement of PRINCE2 projects.[^przedzinski-2020]

## How it goes wrong

- **Our reading:** every document is produced and nobody tailors. The method then costs more than the project needs.
- **Our reading:** the board signs off each stage without asking whether the business case still holds.
- **Our reading:** tolerances are so tight that almost everything becomes an exception.

## How to adopt it

**Our reading:** steps 1 and 2 are where we would start. The later steps carry their sources.

1. Write a short business case and name the project board and project manager.
2. Plan the project in stages and plan only the next one in detail.
3. Agree tolerances for time, cost, quality, scope, benefits and risk.[^przedzinski-2020]
4. Tailor the method to the project.[^principles] **Our reading:** drop documents it does not need.
5. At each boundary, ask the board to authorize the next stage or stop.[^principles]

## How it relates

A 2014 paper proposes letting [Scrum](scrum.md) replace the PRINCE2 process for managing delivery, and notes that the two have different cultures, so the combination needs care.[^tomanek-2014] It differs from the [Stage-Gate®](stage-gate.md) process, which is built for new products.

## What changes with AI

- Neither of the two pages from the training provider mentions AI.[^what][^principles]
- **Our reading:** if agents shorten delivery, a stage can end sooner, and boards need to meet at that pace.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^cabinet-office-2013]: Cabinet Office (2013). [New deal will market government professional qualifications](https://www.gov.uk/government/news/new-deal-will-market-government-professional-qualifications). Primary source, accessed 2026-12-27.

[^what]: PRINCE2.com (ILX Group) (n.d.). [What is PRINCE2?](https://www.prince2.com/uk/what-is-prince2). Commentary, accessed 2026-12-27.

[^principles]: ILX Marketing Team (2016). [The 7 principles, practices and processes of PRINCE2](https://www.prince2.com/uk/blog/the-7-principles-themes-and-processes-of-prince2). Commentary, accessed 2026-12-27.

[^tomanek-2014]: Martin Tomanek, Radim Cermak, Zdenek Smutny (2014). [A Conceptual Framework for Web Development Projects Based on Project Management and Agile Development Principles](https://arxiv.org/abs/1502.04297). Commentary, accessed 2026-12-27.

[^przedzinski-2020]: Tomasz Przedziński (2020). [Methodology for development of scientific software and test frameworks in function of precision of the expected results](https://arxiv.org/abs/2203.11650). Field study or report, accessed 2026-12-27.
