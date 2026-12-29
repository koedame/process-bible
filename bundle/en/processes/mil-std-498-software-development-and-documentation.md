---
type: Process
title: MIL-STD-498 Software Development and Documentation
description: A US Department of Defense standard of 1994 for developing and documenting software under contract, cancelled in 1998.
x-pb-id: mil-std-498-software-development-and-documentation
x-pb-kind: standard
x-pb-layer: whole-effort
x-pb-origin:
  by: [US Department of Defense]
  year: 1994
  source: mil-std-498
x-pb-relations:
  - to: iso-iec-ieee-12207-software-life-cycle-processes
    type: implements
    note: The standard says it implements the development and documentation processes of the draft international standard ISO/IEC DIS 12207.
  - to: waterfall-model
    type: reaction-to
    note: A 2003 history reports that it replaced DOD-STD-2167A, which many read as preferring the waterfall model, after a 1994 task force asked for iterative development.
x-pb-solves:
  - problem: process-inconsistent
    how: It merged two earlier standards into one set of activities and documentation for both weapon systems and automated information systems.
    evidence: origin
    source: mil-std-498
  - problem: requirements-unstatable
    how: It allows development in builds, and notes that in multiple builds requirements may not be fully defined until the final build.
    evidence: origin
    source: mil-std-498
x-pb-does-not-solve:
  - problem: one-size-process
    how: The acquirer is expected to tailor it, but if a contract invokes it without saying which software it applies to, it applies in its entirety to all deliverable software.
    evidence: reading
    source: mil-std-498
x-pb-fit:
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: It is invoked by citing it on a contract, so the activities a developer owes can be written down there.
    evidence: reading
    source: mil-std-498
  - when: { audit: traceability-required }
    effect: fits
    why: It asks the developer to record traceability between requirements and design.
    evidence: origin
    source: mil-std-498
  - when: { requirements: evolving }
    effect: fits
    why: Under an evolutionary strategy, requirements are partly defined at the start and refined in each build.
    evidence: origin
    source: mil-std-498
  - when: { release-cadence: continuous }
    effect: strains
    why: It interprets planning, evaluation and reviews for each build, though some activities may run only in selected builds; more builds would mean repeating that work more often.
    evidence: reading
    source: mil-std-498
x-pb-ai-era:
  status: no-change-reported
  summary: The standard was cancelled in 1998, long before AI coding assistants.
  source: notice-1
x-pb-sources:
  - key: mil-std-498
    title: "Military Standard: Software Development and Documentation (MIL-STD-498)"
    author: US Department of Defense
    year: 1994
    url: https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=114847
    kind: primary
    accessed: 2026-12-27
  - key: notice-1
    title: "MIL-STD-498, Notice 1, Notice of cancellation"
    author: US Department of Defense
    year: 1998
    url: https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=114847
    kind: primary
    accessed: 2026-12-27
  - key: larman-2003
    title: "Iterative and Incremental Development: A Brief History"
    author: Craig Larman and Victor R. Basili
    year: 2003
    url: https://www.craiglarman.com/wiki/downloads/misc/history-of-iterative-larman-and-basili-ieee-computer.pdf
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: { none: "The standard was cancelled in 1998; for new work, start from the standard your contract names." }
x-pb-reviewed: 2026-12-27
---
MIL-STD-498 is a US Department of Defense standard, dated 5 December 1994, for developing and documenting software under contract.[^mil-std-498] The department cancelled it on 27 May 1998.[^notice-1]

## At a glance

![Three program strategies on one time axis: grand design delivers once, incremental defines all requirements, then builds, and may field interim software, evolutionary defines in part, refines in every build and fields interim software](mil-std-498-software-development-and-documentation.svg)

The standard lists the major activities a developer's process includes, and says they may overlap, may be applied iteratively and need not be performed in the order listed.[^mil-std-498] Appendix G, which is guidance only, shows it under three basic program strategies that a US defense instruction describes. Grand design defines all requirements first and fields no interim software. Incremental also defines them first, builds in steps and may field interim software. Evolutionary defines them in part, refines them in each build and fields interim software. The acquirer selects the strategy, and developers may propose one.[^mil-std-498]

## Words used here

| Word | What it means here |
|---|---|
| Build | **Our reading:** a version of the software that meets part of the requirements, developed as one step of several.[^mil-std-498] It is not a compile. |
| Acquirer | **Our reading:** the organization that orders the software under contract. It selects the program strategy and tailors the standard.[^mil-std-498] |
| Developer | The organization that develops software under the contract.[^mil-std-498] **Our reading:** it does not mean one programmer. |
| Data item description | **Our reading:** the description of what one deliverable document or set of data has to contain. A contract can tailor it.[^mil-std-498] |
| Software product | The information that a data item description calls for, which need not be a printed document.[^mil-std-498] **Our reading:** it is not a product on sale. |

## Where it comes from

The standard merges DOD-STD-2167A, on defense system software development, and DOD-STD-7935A, on documentation for automated information systems, into one set for both weapon systems and such information systems. It supersedes both, along with DOD-STD-1703 (NS). Among other changes, its foreword lists improved compatibility with incremental and evolutionary development, more flexibility in preparing documents, and clearer requirements for incorporating reusable software.[^mil-std-498]

A 2003 history by Craig Larman and Victor Basili reports that many read DOD-STD-2167A, of 1988, as preferring the waterfall model because it kept document-driven milestones, although its authors had meant it to allow iterative work. In June 1994 a Defense Science Board task force wrote that "DoD must manage programs using iterative development". MIL-STD-498 replaced 2167A that December.[^larman-2003]

The 1998 notice says the information is now in IEEE/EIA 12207, published in three parts.[^notice-1]

## What it solves

- **Two sets of rules for two kinds of system.** It defines one set of activities and documentation for both weapon systems and automated information systems.[^mil-std-498]
- **Requirements that cannot all be written first.** Software may be developed in builds, and notes in the standard say that in multiple builds, requirements and design may not be fully defined until the final build.[^mil-std-498]
- **Imposing the same steps on every contract.** The acquirer is told to tailor the standard and its data item descriptions, taking care to remove tasks that add unnecessary cost and data that adds no value.[^mil-std-498]

## What it does not solve

- **Which development method to use.** The standard says it is not intended to specify or discourage any method. The developer selects methods that support the contract's requirements.[^mil-std-498]
- **A careless citation.** If a contract invokes it without saying which software it applies to, it applies in its entirety to all deliverable software.[^mil-std-498]
- **Our reading:** it does not say how to run a team day to day. Its activities are defined for a developer organization under contract.[^mil-std-498]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Work is done under contract for an acquirer | fits | **Our reading:** a contract can cite the standard and state what the developer owes.[^mil-std-498] |
| Requirements and design must be traceable | fits | The developer records traceability between requirements and design.[^mil-std-498] |
| Needs are only partly understood | fits | In the evolutionary strategy, requirements are partly defined up front and refined in each build.[^mil-std-498] |
| Releases are needed every few days | strains | **Our reading:** planning, evaluating and reviewing for each build would recur often, though some activities may run only in selected builds.[^mil-std-498] |

## Strengths and weaknesses

- **Our reading:** paper is optional in places. The standard says a software product is the information its data item description calls for, and need not be a printed document.[^mil-std-498]
- **Our reading:** it was short-lived, from December 1994 to May 1998, so teams working from it today are working from a cancelled standard.[^mil-std-498][^notice-1]

## How it goes wrong

- **Our reading:** a reader can take the appendix figures for a waterfall. The appendix says Figures 9 to 12 are simplified; for example, activities drawn in sequence might be ongoing, overlapping or iterative.[^mil-std-498]
- **Our reading:** a team may write a document for every data item description out of habit. The standard asks for the information to be recorded, and the contract's list of deliverables says what must be delivered.[^mil-std-498]

## How to adopt it

**Our reading:** do not adopt it for new work, since it was cancelled. To read or take over an old contract:

1. Find the Statement of Work, where tailoring of the standard is specified, and the Contract Data Requirements List, which names the deliverables and tailors their data item descriptions.[^mil-std-498]
2. Check which software the contract says the standard applies to.
3. Map the activities onto the current standard your new contract names.

In 1998 the notice pointed to IEEE/EIA 12207.[^notice-1] **Our reading:** for new work today, start from the current edition of ISO/IEC/IEEE 12207.

## How it relates

It implements the development and documentation processes of ISO/IEC DIS 12207, a draft international standard.[^mil-std-498] **Our reading:** it is an ancestor of today's [ISO/IEC/IEEE 12207](iso-iec-ieee-12207-software-life-cycle-processes.md). Unlike a strict [waterfall model](waterfall-model.md), it lets activities overlap, be applied iteratively and be performed in another order.[^mil-std-498]

## What changes with AI

**Our reading:** the standard was cancelled in 1998, long before AI coding assistants, so it gives no guidance on them.[^notice-1]

**Our reading:** where an old contract still names it, work done with AI tools still has to meet the traceability and evaluation activities that the contract keeps.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^mil-std-498]: US Department of Defense (1994). [Military Standard: Software Development and Documentation (MIL-STD-498)](https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=114847). Primary source, accessed 2026-12-27.

[^notice-1]: US Department of Defense (1998). [MIL-STD-498, Notice 1, Notice of cancellation](https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=114847). Primary source, accessed 2026-12-27.

[^larman-2003]: Craig Larman and Victor R. Basili (2003). [Iterative and Incremental Development: A Brief History](https://www.craiglarman.com/wiki/downloads/misc/history-of-iterative-larman-and-basili-ieee-computer.pdf). Commentary, accessed 2026-12-27.
