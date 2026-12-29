---
type: Process
title: ISO/IEC 29110 Life cycle profiles for Very Small Entities
description: A series of standards and guides that selects a smaller set of life cycle processes for enterprises, organizations, departments or projects of up to 25 people.
x-pb-id: iso-iec-29110-life-cycle-profiles-for-very-small-entities
x-pb-aliases: ["ISO/IEC 29110"]
x-pb-kind: standard
x-pb-layer: whole-effort
x-pb-origin:
  by: [ISO, IEC]
  year: 2011
  source: iso-data
x-pb-relations:
  - to: iso-iec-ieee-12207-software-life-cycle-processes
    type: derived-from
    note: The software Basic profile selects project management and software implementation process elements from ISO/IEC/IEEE 12207.
x-pb-solves:
  - problem: process-inconsistent
    how: It selects a defined subset of international standards for very small entities and gives them management and engineering guides.
    evidence: origin
    source: iso-data
  - problem: compliance-evidence
    how: A start-up pilot linked user stories, components and test cases in a traceability matrix. The start-up also obtained an ISO/IEC 29110 certificate.
    evidence: field
    source: laporte-pilots
x-pb-does-not-solve:
  - problem: cross-team-dependencies
    how: The 2025 Basic profile guide applies to a single product developed by a single work team.
    evidence: reading
    source: iso-data
x-pb-fit:
  - when: { team-count: one }
    effect: fits
    why: The 2025 Basic profile guide applies to very small entities developing a single product by a single work team.
    evidence: origin
    source: iso-data
  - when: { team-count: several }
    effect: strains
    why: The Basic profile does not cover coordination between work teams.
    evidence: reading
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: The Basic profile runs from a customer's statement of work to the customer's acceptance.
    evidence: reading
    source: laporte-overview
x-pb-ai-era:
  status: no-change-reported
  summary: None of the ISO scope statements published for the ISO/IEC 29110 parts mentions AI.
  source: iso-data
x-pb-sources:
  - key: iso-data
    title: "ISO Open Data, deliverables metadata (the records for the ISO/IEC 29110 series)"
    author: ISO
    year: 2026
    url: https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv
    kind: primary
    accessed: 2026-12-27
  - key: laporte-overview
    title: "Systems and Software Engineering Standards for Very Small Entities: Implementation and Initial Results"
    author: Claude Y. Laporte and Rory V. O'Connor
    year: 2014
    url: https://doras.dcu.ie/20273/1/PID3323607.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: laporte-cases
    title: "A Multi-Case Study Analysis of Software Process Improvement in Very Small Companies using ISO/IEC 29110"
    author: Claude Y. Laporte and Rory V. O'Connor
    year: 2016
    url: https://doras.dcu.ie/21401/1/Published.pdf
    kind: field
    accessed: 2026-12-27
  - key: laporte-pilots
    title: "The Implementation of ISO/IEC 29110 Software Engineering Standards and Guides in Very Small Entities"
    author: Claude Y. Laporte, Rory V. O'Connor and Luis Hernán García Paucar
    year: 2016
    url: https://doras.dcu.ie/21121/1/AuthorCopy.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: { none: "A standard states requirements and recommendations; start from the activities and apply them inside the way of working you already use." }
x-pb-reviewed: 2026-12-27
---
ISO/IEC 29110 is a series of standards and guides on life cycle profiles for Very Small Entities (VSEs). ISO's records define a VSE as an enterprise, organization, department or project with up to 25 people. A profile is a selected subset of international standards that suits their context.[^iso-data]

Of the series itself we have read only the scope statements that ISO publishes in its open data. On its use, this page draws on three papers by Laporte and O'Connor, one of them written with García Paucar.

## At a glance

![Three tracks against time: the customer appears at the statement of work and at acceptance, project management runs between them and assesses progress against its plan, and software implementation splits off to build the software and rejoins for delivery](iso-iec-29110-life-cycle-profiles-for-very-small-entities.svg)

The Generic profile group has four profiles that build on each other: Entry, Basic, Intermediate and Advanced. It is meant for VSEs that do not develop critical systems or critical software.[^laporte-overview] The software Basic profile has two processes, project management and software implementation.[^laporte-cases]

A customer's statement of work starts project management, and the project plan guides software implementation. At closure, project management delivers the software and obtains the customer's acceptance.[^laporte-overview] In between, it carries out the plan, assesses progress and controls the project.[^laporte-pilots] The number of assessments and the widths in the figure are invented, and it fixes no life cycle.[^iso-data]

ISO's current guide for the Entry profile is for start-ups, for example under three years old, and for small projects, for example under six person-months. The Basic guide is for a single product developed by a single work team.[^iso-data]

## Words used here

| Word | What it means here |
|---|---|
| Profile group | A family of profiles for one kind of VSE. The Generic group has Entry, Basic, Intermediate and Advanced.[^laporte-overview] |
| Statement of work | The customer's document that starts project management.[^laporte-overview] |
| Deployment Packages | Separate packages that explain the processes, each usable without the whole framework.[^laporte-cases] |
| Work products | **Our reading:** what the processes produce, such as a project plan or test cases. The series takes its descriptions of them from ISO/IEC/IEEE 15289.[^laporte-overview] |

## Where it comes from

ISO's records date the Basic profile specification, ISO/IEC 29110-4-1, to 6 January 2011, with a second edition on 12 April 2018. In 2024, ISO/IEC 29110-1-1 (overview) and 29110-1-2 (vocabulary) replaced the 2016 overview. New software Entry and Basic guides followed on 18 February 2025.[^iso-data] The dates and scope statements come from the ISO Open Data deliverables metadata, made available by ISO under the [ODC Attribution License (ODC-By) 1.0](https://opendatacommons.org/licenses/by/1-0/).

A working group of ISO/IEC JTC 1 built the software profiles from existing standards. It took process subsets from ISO/IEC/IEEE 12207 and descriptions of work products from ISO/IEC/IEEE 15289, then wrote guidelines, checklists, templates and examples.[^laporte-overview]

Laporte and O'Connor report that small and very small companies often did not adopt standards, which were perceived as developed for large ones.[^laporte-overview]

## What it solves

- **A process sized for a very small entity.** It gives a selected set of processes with management and engineering guides.[^iso-data]
- **Standards seen as made for large organizations.** A 2016 paper describes the Basic profile as a subset of 12207 and 15289 appropriate for VSEs.[^laporte-cases] ISO's scope statement for the 2018 specification names only 12207.[^iso-data]
- **Standing apart from competitors.** A Peruvian start-up obtained an ISO/IEC 29110 certificate, which the authors report became a major differentiator against its competitors.[^laporte-pilots]

## What it does not solve

- **Safety-critical software.** The 2025 Entry and Basic guides apply to VSEs that do not develop safety-critical software.[^iso-data]
- **Work across several teams.** The 2025 Basic guide applies to a single product developed by a single work team.[^iso-data] The 2017 Intermediate guide is for VSEs that run several projects at once with several work teams.[^iso-data]
- **Choosing a life cycle.** The 2018 profile specification is not meant to rule out any life cycle, whether waterfall, iterative, incremental, evolutionary or agile.[^iso-data]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| One work team building one product | fits | The 2025 Basic guide is written for that case.[^iso-data] |
| Several teams that depend on each other | strains | **Our reading:** the Basic profile does not cover coordination between teams. |
| A customer orders against a statement of work | fits | **Our reading:** the profile starts from that statement and ends with acceptance.[^laporte-overview] |
| The software is safety-critical | strains | The 2025 Entry and Basic guides are for VSEs that do not develop it.[^iso-data] |

## Strengths and weaknesses

- **Strength:** you can take it in parts. Nine Deployment Packages explain the processes, and they were designed so that a VSE can apply one without applying the whole framework. The authors said they were freely available in 2016.[^laporte-cases]
- **Strength:** it has been adopted nationally. A 2014 paper reports that Peru, Brazil, Uruguay and Japan translated parts or all of the series and adopted them as national standards.[^laporte-overview]
- The 2018 profile specification does not intend to preclude or discourage organizations larger than VSEs from using the series' processes.[^iso-data]
- **Our reading:** the evidence is limited. The three papers share two authors and report some of the same trials. Each says it is not a detailed methodological approach to validating the standard.[^laporte-overview][^laporte-cases][^laporte-pilots]
- **Our reading:** a weakness is its narrow reach. The Basic profile is written for one team and one product, so a growing company soon has work it does not cover.

## How it goes wrong

- **The agile version asks more of users.** In a Canadian financial institution's agile adaptation, users had to be more available, which was a challenge at first. In some cases the representative they appointed to head the backlog lacked business knowledge. That person also could not answer developers quickly, and user stories were not documented far enough ahead to keep the team's pace.[^laporte-cases]
- **First-time cost.** A Peruvian start-up's first real project with the processes had extra rework because of the learning curve. Rework was still 18% of total effort, which the authors call close to the about 15% to 25% of a CMM level 3 organization.[^laporte-pilots]
- **Our reading:** quoting estimates as results. An engineering division's net benefit of 785,500 dollars over three years was estimated by the project's own sponsors.[^laporte-cases]

## How to adopt it

**Our reading:** take four steps, drawn from parts of what two case organizations did.

1. Pick the profile from the size of your projects and teams.
2. Compare what you do now with the tasks of that profile, and note the gaps.
3. Adapt your process to close them, using the matching guide or package.
4. Try it on pilot projects and adjust before you spread it.

The financial institution compared its maintenance activities with the Basic profile, added a few Scrum tasks and tested the result on three pilot projects. The engineering division documented its project management processes with the Entry and Basic profiles, tested them on three pilot projects and collected lessons.[^laporte-cases]

## How it relates

It is derived from [ISO/IEC/IEEE 12207](iso-iec-ieee-12207-software-life-cycle-processes.md): the Basic profile selects its project management and software implementation elements.[^iso-data] A separate set of 29110 profiles for systems engineering draws on [ISO/IEC/IEEE 15288](iso-iec-ieee-15288-system-life-cycle-processes.md).[^laporte-overview]

Two of the seven pilot cases report agile work with it. A financial institution added Scrum tasks. A Peruvian start-up that used agile practices implemented the Basic profile and then ran a project in six one-week sprints.[^laporte-pilots]

## What changes with AI

None of the ISO scope statements published for the parts of the series mentions AI.[^iso-data]

**Our reading:** a team of a few people may hand whole tasks to AI assistants. Keep the profile's work products, and write down which person answers for each.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^iso-data]: ISO (2026). [ISO Open Data, deliverables metadata (the records for the ISO/IEC 29110 series)](https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv). Primary source, accessed 2026-12-27.

[^laporte-overview]: Claude Y. Laporte and Rory V. O'Connor (2014). [Systems and Software Engineering Standards for Very Small Entities: Implementation and Initial Results](https://doras.dcu.ie/20273/1/PID3323607.pdf). Commentary, accessed 2026-12-27.

[^laporte-cases]: Claude Y. Laporte and Rory V. O'Connor (2016). [A Multi-Case Study Analysis of Software Process Improvement in Very Small Companies using ISO/IEC 29110](https://doras.dcu.ie/21401/1/Published.pdf). Field study or report, accessed 2026-12-27.

[^laporte-pilots]: Claude Y. Laporte, Rory V. O'Connor and Luis Hernán García Paucar (2016). [The Implementation of ISO/IEC 29110 Software Engineering Standards and Guides in Very Small Entities](https://doras.dcu.ie/21121/1/AuthorCopy.pdf). Field study or report, accessed 2026-12-27.
