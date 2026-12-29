# ISO/IEC 29110 Life cycle profiles for Very Small Entities

`iso-iec-29110-life-cycle-profiles-for-very-small-entities` · standard · The whole effort · also called ISO/IEC 29110

A series of standards and guides that selects a smaller set of life cycle processes for enterprises, organizations, departments or projects of up to 25 people.

* This page as Markdown: https://process-bible.koeda.me/processes/iso-iec-29110-life-cycle-profiles-for-very-small-entities.md
* Origin: ISO, IEC, 2011
* Starter kit: nothing to start: A standard states requirements and recommendations; start from the activities and apply them inside the way of working you already use.
* With AI (no-change-reported): None of the ISO scope statements published for the ISO/IEC 29110 parts mentions AI.[^iso-data]

## Words used here

| Word | What it means here |
|---|---|
| Profile group | A family of profiles for one kind of VSE. The Generic group has Entry, Basic, Intermediate and Advanced.[^laporte-overview] |
| Statement of work | The customer's document that starts project management.[^laporte-overview] |
| Deployment Packages | Separate packages that explain the processes, each usable without the whole framework.[^laporte-cases] |
| Work products | **Our reading:** what the processes produce, such as a project plan or test cases. The series takes its descriptions of them from ISO/IEC/IEEE 15289.[^laporte-overview] |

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

## How to adopt it

**Our reading:** take four steps, drawn from parts of what two case organizations did.

1. Pick the profile from the size of your projects and teams.
2. Compare what you do now with the tasks of that profile, and note the gaps.
3. Adapt your process to close them, using the matching guide or package.
4. Try it on pilot projects and adjust before you spread it.

The financial institution compared its maintenance activities with the Basic profile, added a few Scrum tasks and tested the result on three pilot projects. The engineering division documented its project management processes with the Entry and Basic profiles, tested them on three pilot projects and collected lessons.[^laporte-cases]

## How it goes wrong

- **The agile version asks more of users.** In a Canadian financial institution's agile adaptation, users had to be more available, which was a challenge at first. In some cases the representative they appointed to head the backlog lacked business knowledge. That person also could not answer developers quickly, and user stories were not documented far enough ahead to keep the team's pace.[^laporte-cases]
- **First-time cost.** A Peruvian start-up's first real project with the processes had extra rework because of the learning curve. Rework was still 18% of total effort, which the authors call close to the about 15% to 25% of a CMM level 3 organization.[^laporte-pilots]
- **Our reading:** quoting estimates as results. An engineering division's net benefit of 785,500 dollars over three years was estimated by the project's own sponsors.[^laporte-cases]

## Problems it addresses

* `process-inconsistent`: It selects a defined subset of international standards for very small entities and gives them management and engineering guides. (the proposer's own material)[^iso-data]
* `compliance-evidence`: A start-up pilot linked user stories, components and test cases in a traceability matrix. The start-up also obtained an ISO/IEC 29110 certificate. (a study or report)[^laporte-pilots]

## Problems it is named as not solving

* `cross-team-dependencies`: **Our reading:** The 2025 Basic profile guide applies to a single product developed by a single work team.[^iso-data]

## The rows the chooser weighs

* Fits `team-count=one`: The 2025 Basic profile guide applies to very small entities developing a single product by a single work team. (the proposer's own material)[^iso-data]
* Strains `team-count=several`: **Our reading:** The Basic profile does not cover coordination between work teams.
* Fits `work-type=fixed-scope-contract`: **Our reading:** The Basic profile runs from a customer's statement of work to the customer's acceptance.[^laporte-overview]

## Relations

* this derived-from [ISO/IEC/IEEE 12207 Software life cycle processes](iso-iec-ieee-12207-software-life-cycle-processes.md): The software Basic profile selects project management and software implementation process elements from ISO/IEC/IEEE 12207.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^iso-data]: ISO (2026). [ISO Open Data, deliverables metadata (the records for the ISO/IEC 29110 series)](https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv). Primary source, accessed 2026-12-27.

[^laporte-overview]: Claude Y. Laporte and Rory V. O'Connor (2014). [Systems and Software Engineering Standards for Very Small Entities: Implementation and Initial Results](https://doras.dcu.ie/20273/1/PID3323607.pdf). Commentary, accessed 2026-12-27.

[^laporte-cases]: Claude Y. Laporte and Rory V. O'Connor (2016). [A Multi-Case Study Analysis of Software Process Improvement in Very Small Companies using ISO/IEC 29110](https://doras.dcu.ie/21401/1/Published.pdf). Field study or report, accessed 2026-12-27.

[^laporte-pilots]: Claude Y. Laporte, Rory V. O'Connor and Luis Hernán García Paucar (2016). [The Implementation of ISO/IEC 29110 Software Engineering Standards and Guides in Very Small Entities](https://doras.dcu.ie/21121/1/AuthorCopy.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
