# MIL-STD-498 Software Development and Documentation

`mil-std-498-software-development-and-documentation` · standard · The whole effort

A US Department of Defense standard of 1994 for developing and documenting software under contract, cancelled in 1998.

* This page as Markdown: https://process-bible.koeda.me/processes/mil-std-498-software-development-and-documentation.md
* Origin: US Department of Defense, 1994
* Starter kit: nothing to start: The standard was cancelled in 1998; for new work, start from the standard your contract names.
* With AI (no-change-reported): The standard was cancelled in 1998, long before AI coding assistants.[^notice-1]

## Words used here

| Word | What it means here |
|---|---|
| Build | **Our reading:** a version of the software that meets part of the requirements, developed as one step of several.[^mil-std-498] It is not a compile. |
| Acquirer | **Our reading:** the organization that orders the software under contract. It selects the program strategy and tailors the standard.[^mil-std-498] |
| Developer | The organization that develops software under the contract.[^mil-std-498] **Our reading:** it does not mean one programmer. |
| Data item description | **Our reading:** the description of what one deliverable document or set of data has to contain. A contract can tailor it.[^mil-std-498] |
| Software product | The information that a data item description calls for, which need not be a printed document.[^mil-std-498] **Our reading:** it is not a product on sale. |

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

## How to adopt it

**Our reading:** do not adopt it for new work, since it was cancelled. To read or take over an old contract:

1. Find the Statement of Work, where tailoring of the standard is specified, and the Contract Data Requirements List, which names the deliverables and tailors their data item descriptions.[^mil-std-498]
2. Check which software the contract says the standard applies to.
3. Map the activities onto the current standard your new contract names.

In 1998 the notice pointed to IEEE/EIA 12207.[^notice-1] **Our reading:** for new work today, start from the current edition of ISO/IEC/IEEE 12207.

## How it goes wrong

- **Our reading:** a reader can take the appendix figures for a waterfall. The appendix says Figures 9 to 12 are simplified; for example, activities drawn in sequence might be ongoing, overlapping or iterative.[^mil-std-498]
- **Our reading:** a team may write a document for every data item description out of habit. The standard asks for the information to be recorded, and the contract's list of deliverables says what must be delivered.[^mil-std-498]

## Problems it addresses

* `process-inconsistent`: It merged two earlier standards into one set of activities and documentation for both weapon systems and automated information systems. (the proposer's own material)[^mil-std-498]
* `requirements-unstatable`: It allows development in builds, and notes that in multiple builds requirements may not be fully defined until the final build. (the proposer's own material)[^mil-std-498]

## Problems it is named as not solving

* `one-size-process`: **Our reading:** The acquirer is expected to tailor it, but if a contract invokes it without saying which software it applies to, it applies in its entirety to all deliverable software.[^mil-std-498]

## The rows the chooser weighs

* Fits `work-type=fixed-scope-contract`: **Our reading:** It is invoked by citing it on a contract, so the activities a developer owes can be written down there.[^mil-std-498]
* Fits `audit=traceability-required`: It asks the developer to record traceability between requirements and design. (the proposer's own material)[^mil-std-498]
* Fits `requirements=evolving`: Under an evolutionary strategy, requirements are partly defined at the start and refined in each build. (the proposer's own material)[^mil-std-498]
* Strains `release-cadence=continuous`: **Our reading:** It interprets planning, evaluation and reviews for each build, though some activities may run only in selected builds; more builds would mean repeating that work more often.[^mil-std-498]

## Relations

* this implements [ISO/IEC/IEEE 12207 Software life cycle processes](iso-iec-ieee-12207-software-life-cycle-processes.md): The standard says it implements the development and documentation processes of the draft international standard ISO/IEC DIS 12207.
* this reaction-to [Waterfall model](waterfall-model.md): A 2003 history reports that it replaced DOD-STD-2167A, which many read as preferring the waterfall model, after a 1994 task force asked for iterative development.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^mil-std-498]: US Department of Defense (1994). [Military Standard: Software Development and Documentation (MIL-STD-498)](https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=114847). Primary source, accessed 2026-12-27.

[^notice-1]: US Department of Defense (1998). [MIL-STD-498, Notice 1, Notice of cancellation](https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=114847). Primary source, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
