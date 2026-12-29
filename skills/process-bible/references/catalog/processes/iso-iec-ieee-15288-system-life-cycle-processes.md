# ISO/IEC/IEEE 15288 System life cycle processes

`iso-iec-ieee-15288-system-life-cycle-processes` · standard · The whole effort · also called ISO/IEC 15288

An international standard that describes processes for the whole life of systems that people create, from conception to retirement, for acquirers and suppliers.

* This page as Markdown: https://process-bible.koeda.me/processes/iso-iec-ieee-15288-system-life-cycle-processes.md
* Origin: ISO, IEC, 2002
* Starter kit: nothing to start: A standard states requirements and recommendations; start from the activities and apply them inside the way of working you already use.
* With AI (no-change-reported): ISO's scope statement for the 2023 edition does not mention AI.[^iso-data]

## Words used here

| Word | What it means here |
|---|---|
| System element | One of the parts a system is made of, which can be a system of its own.[^ipa-2025] |
| Process | A set of activities and tasks with a purpose and outcomes.[^iso-data] **Our reading:** it is not a ready-made procedure. |
| Acquirer | **Our reading:** the side that obtains a system or service from a supplier. Many teams say customer or buyer. |
| Tailoring | Choosing and adapting processes and activities for one project. SEBoK advises documenting why.[^sebok-tailoring] |

## What it solves

- **Each project defining its own process.** The standard "provides processes that support the definition, control and improvement of the system life cycle processes used within an organization or a project".[^iso-data]
- **Acquirers and suppliers without shared terms.** ISO says it is meant "to facilitate system development and information exchange among acquirers, suppliers, and other stakeholders".[^iso-data]
- **Building before the business need is understood.** IPA says the 2015 edition added a business or mission analysis process at the top of the technical processes, ahead of defining stakeholders' needs.[^ipa-2025]

## What it does not solve

- **Choosing how to work.** The 2023 edition "does not prescribe a specific system life cycle model, development methodology, method, modelling approach or technique".[^iso-data]
- **What each document looks like.** It does not detail the name, format, explicit content or recording media of information items. ISO says ISO/IEC/IEEE 15289 addresses their content.[^iso-data]
- **Our reading:** it does not replace functional or domain knowledge. SEBoK lists, among the pitfalls of systems engineering standards, expecting that one can be used without any such knowledge.[^sebok-landscape]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many teams build elements of one system | fits | **Our reading:** each team gets the same shape of work, since ISO says the processes can be applied recursively to system elements.[^iso-data] |
| Work is contracted between an acquirer and a supplier | fits | **Our reading:** both sides of the contract are covered, since ISO says it applies to acquirers and to suppliers.[^iso-data] |
| An audit asks for traceable processes | fits | **Our reading:** auditor and supplier check work against the same terms. |
| One small team builds only software | strains | **Our reading:** its subject is a whole system and its elements, more than a software-only team needs to describe. |

## Strengths and weaknesses

- **Strength:** it has wide institutional use. SEBoK says the process framework was adopted for the process section of the INCOSE handbook and for SEBoK itself, and that the US Department of Defense and other defense organizations adopted the standard.[^sebok-harmon]
- **Strength:** others build on it. NIST's publication on engineering trustworthy secure systems is meant to be used as a supplement to the standard.[^sp-800-160]
- **Strength:** it covers one-of-a-kind, mass-produced and customized systems, according to ISO.[^iso-data]
- **Our reading:** it describes what processes there are and leaves a team to choose among them, which takes skill and time.[^iso-data][^sebok-tailoring]

## How to adopt it

SEBoK advises considering tailoring up front, because almost every project needs it, with a documented rationale. It suggests defining criteria, such as size, safety level, novelty, mission criticality and certification needs, to choose which activities are mandatory or optional. It adds that in many cases ISO/IEC/IEEE 24748-2 is a useful resource for choosing processes.[^sebok-tailoring]

**Our reading:** for a first pass, take one project, list the technical processes it already performs, and note the ones it skips and why.

## How it goes wrong

- **Expecting a ready-made process.** SEBoK warns, for systems engineering standards in general, against expecting a standard to fully provide your processes without any elaboration or tailoring.[^sebok-landscape]
- **Standing apart from how work is done.** SEBoK also names a failure to integrate a standard's requirements with the organization's or project's processes.[^sebok-landscape]

## Problems it addresses

* `process-inconsistent`: It supplies processes that help an organization or a project define, control and improve how it runs the system life cycle. (the proposer's own material)[^iso-data]
* `building-unwanted-things`: **Our reading:** IPA says the 2015 edition added a business or mission analysis process that comes before stakeholders' needs are defined.[^ipa-2025]

## Problems it is named as not solving

* `one-size-process`: **Our reading:** ISO says it does not prescribe a specific life cycle model or method, so choosing one, and not forcing it on every project, stays with you.[^iso-data]

## The rows the chooser weighs

* Fits `team-count=many`: **Our reading:** ISO says the processes can be applied to a system and recursively to its elements, which would give teams on different elements the same shape of work.[^iso-data]
* Fits `work-type=fixed-scope-contract`: **Our reading:** ISO says it applies to organizations as acquirers and as suppliers.[^iso-data]
* Fits `audit=traceability-required`: **Our reading:** A shared set of named processes and terms gives an auditor something to check work against.
* Strains `team-count=one`: **Our reading:** Its subject is a whole system and its elements, more than one small team building software needs to describe.

## Relations

* [ISO/IEC/IEEE 12207 Software life cycle processes](iso-iec-ieee-12207-software-life-cycle-processes.md) used-with this: Japan's IPA gives an example: in software-centered development within a system, system and software engineers who work together apply both.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^iso-data]: ISO (2026). [ISO Open Data, deliverables metadata (the records for ISO/IEC 15288:2002, ISO/IEC 15288:2008, ISO/IEC/IEEE 15288:2015, ISO/IEC/IEEE 15288:2023 and ISO/IEC/IEEE 12207:2017)](https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv). Primary source, accessed 2026-12-27.

[^ipa-2025]: Information-technology Promotion Agency, Japan (IPA) (2025). [国際規格 SLCP の進化とそのポイント (in Japanese)](https://www.ipa.go.jp/digital/kaihatsu/slcp/j5u9nn0000008y9u-att/slcp-evolution-keypoints.pdf). Commentary, accessed 2026-12-27.

[^sebok-harmon]: Garry Roedler, William Bearden, David Endler and Mike Yokell (2026). [Harmonization of Systems Engineering Standards (SEBoK)](https://sebokwiki.org/wiki/Harmonization_of_Systems_Engineering_Standards). Commentary, accessed 2026-12-27.

[^sebok-landscape]: Garry Roedler, Bill Bearden, David Endler and Mike Yokell (2026). [Systems Engineering Related Standards Landscape (SEBoK)](https://sebokwiki.org/wiki/Systems_Engineering_Related_Standards_Landscape). Commentary, accessed 2026-12-27.

[^sebok-tailoring]: David Endler and Mike Yokell (2026). [Guidelines for the Selection and Tailoring of Processes (SEBoK)](https://sebokwiki.org/wiki/Guidelines_for_the_Selection_and_Tailoring_of_Processes). Commentary, accessed 2026-12-27.

[^sp-800-160]: Ron Ross, Mark Winstead and Michael McEvilley (2022). [Engineering Trustworthy Secure Systems (NIST SP 800-160 Vol. 1 Rev. 1)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-160v1r1.pdf). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
