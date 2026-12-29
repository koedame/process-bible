---
type: Process
title: ISO/IEC/IEEE 15288 System life cycle processes
description: An international standard that describes processes for the whole life of systems that people create, from conception to retirement, for acquirers and suppliers.
x-pb-id: iso-iec-ieee-15288-system-life-cycle-processes
x-pb-aliases: ["ISO/IEC 15288"]
x-pb-kind: standard
x-pb-layer: whole-effort
x-pb-origin:
  by: [ISO, IEC]
  year: 2002
  source: iso-data
x-pb-relations: []
x-pb-solves:
  - problem: process-inconsistent
    how: It supplies processes that help an organization or a project define, control and improve how it runs the system life cycle.
    evidence: origin
    source: iso-data
  - problem: building-unwanted-things
    how: IPA says the 2015 edition added a business or mission analysis process that comes before stakeholders' needs are defined.
    evidence: reading
    source: ipa-2025
x-pb-does-not-solve:
  - problem: one-size-process
    how: ISO says it does not prescribe a specific life cycle model or method, so choosing one, and not forcing it on every project, stays with you.
    evidence: reading
    source: iso-data
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: ISO says the processes can be applied to a system and recursively to its elements, which would give teams on different elements the same shape of work.
    evidence: reading
    source: iso-data
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: ISO says it applies to organizations as acquirers and as suppliers.
    evidence: reading
    source: iso-data
  - when: { audit: traceability-required }
    effect: fits
    why: A shared set of named processes and terms gives an auditor something to check work against.
    evidence: reading
  - when: { team-count: one }
    effect: strains
    why: Its subject is a whole system and its elements, more than one small team building software needs to describe.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: ISO's scope statement for the 2023 edition does not mention AI.
  source: iso-data
x-pb-sources:
  - key: iso-data
    title: "ISO Open Data, deliverables metadata (the records for ISO/IEC 15288:2002, ISO/IEC 15288:2008, ISO/IEC/IEEE 15288:2015, ISO/IEC/IEEE 15288:2023 and ISO/IEC/IEEE 12207:2017)"
    author: ISO
    year: 2026
    url: https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv
    kind: primary
    accessed: 2026-12-27
  - key: ipa-2025
    title: "国際規格 SLCP の進化とそのポイント (in Japanese)"
    author: Information-technology Promotion Agency, Japan (IPA)
    year: 2025
    url: https://www.ipa.go.jp/digital/kaihatsu/slcp/j5u9nn0000008y9u-att/slcp-evolution-keypoints.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: ipa-2021
    title: "国際規格/JIS 改訂に対応する「共通フレーム」の利用について (in Japanese)"
    author: Information-technology Promotion Agency, Japan (IPA)
    year: 2021
    url: https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000093137.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: sebok-harmon
    title: "Harmonization of Systems Engineering Standards (SEBoK)"
    author: Garry Roedler, William Bearden, David Endler and Mike Yokell
    year: 2026
    url: https://sebokwiki.org/wiki/Harmonization_of_Systems_Engineering_Standards
    kind: commentary
    accessed: 2026-12-27
  - key: sebok-landscape
    title: "Systems Engineering Related Standards Landscape (SEBoK)"
    author: Garry Roedler, Bill Bearden, David Endler and Mike Yokell
    year: 2026
    url: https://sebokwiki.org/wiki/Systems_Engineering_Related_Standards_Landscape
    kind: commentary
    accessed: 2026-12-27
  - key: sebok-tailoring
    title: "Guidelines for the Selection and Tailoring of Processes (SEBoK)"
    author: David Endler and Mike Yokell
    year: 2026
    url: https://sebokwiki.org/wiki/Guidelines_for_the_Selection_and_Tailoring_of_Processes
    kind: commentary
    accessed: 2026-12-27
  - key: sp-800-160
    title: "Engineering Trustworthy Secure Systems (NIST SP 800-160 Vol. 1 Rev. 1)"
    author: Ron Ross, Mark Winstead and Michael McEvilley
    year: 2022
    url: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-160v1r1.pdf
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: { none: "A standard states requirements and recommendations; start from the activities and apply them inside the way of working you already use." }
x-pb-reviewed: 2026-12-27
---
ISO/IEC/IEEE 15288 is a standard for the life cycle processes of systems that people create.[^iso-data] According to ISO, the 2023 edition describes processes and terms that acquirers, suppliers and other stakeholders can use, from conception to retirement, and it does not prescribe a specific life cycle model or method.[^iso-data]

Of the standard itself we have read only the scope statements that ISO publishes in its open data.

## At a glance

![Three levels of definition, from a system down to an element of an element, each handing its results to the level below until an element can be realized](iso-iec-ieee-15288-system-life-cycle-processes.svg)

A system is made of elements, and an element can be a system of its own.[^ipa-2025] Japan's Information-technology Promotion Agency (IPA) explains that concept definition and system definition are repeated for lower-level elements until each is small enough to realize, with the results of one level feeding the next.[^ipa-2025] ISO says the processes "can be applied iteratively and concurrently to a system and recursively to the system elements".[^iso-data]

## Words used here

| Word | What it means here |
|---|---|
| System element | One of the parts a system is made of, which can be a system of its own.[^ipa-2025] |
| Process | A set of activities and tasks with a purpose and outcomes.[^iso-data] **Our reading:** it is not a ready-made procedure. |
| Acquirer | **Our reading:** the side that obtains a system or service from a supplier. Many teams say customer or buyer. |
| Tailoring | Choosing and adapting processes and activities for one project. SEBoK advises documenting why.[^sebok-tailoring] |

## Where it comes from

ISO's records date the first edition, ISO/IEC 15288:2002, to 8 November 2002. Further editions followed in 2008, in 2015 (published with IEEE) and on 16 May 2023, at 116 pages.[^iso-data] The dates and scope statements come from the ISO Open Data deliverables metadata, made available by ISO under the [ODC Attribution License (ODC-By) 1.0](https://opendatacommons.org/licenses/by/1-0/).

IPA explains that in many ICT systems software is one part of the system. Work therefore began on 15288, a system-level standard, so that the software standard, 12207, could be used from within systems engineering.[^ipa-2021] The Systems Engineering Body of Knowledge (SEBoK) reports that ISO/IEC JTC 1/SC 7, the committee ISO's records list for 15288, formed an advisory group on harmonizing life cycle processes in 2005, and that INCOSE adopted the 15288 process set for its handbook in 2006.[^iso-data][^sebok-harmon]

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

## How it goes wrong

- **Expecting a ready-made process.** SEBoK warns, for systems engineering standards in general, against expecting a standard to fully provide your processes without any elaboration or tailoring.[^sebok-landscape]
- **Standing apart from how work is done.** SEBoK also names a failure to integrate a standard's requirements with the organization's or project's processes.[^sebok-landscape]

## How to adopt it

SEBoK advises considering tailoring up front, because almost every project needs it, with a documented rationale. It suggests defining criteria, such as size, safety level, novelty, mission criticality and certification needs, to choose which activities are mandatory or optional. It adds that in many cases ISO/IEC/IEEE 24748-2 is a useful resource for choosing processes.[^sebok-tailoring]

**Our reading:** for a first pass, take one project, list the technical processes it already performs, and note the ones it skips and why.

## How it relates

[ISO/IEC/IEEE 12207](iso-iec-ieee-12207-software-life-cycle-processes.md) is the matching standard for software. ISO's scope statement for 12207:2017, since replaced, says that it and 15288:2015 have the same process purposes and outcomes, but differ in activities and tasks.[^iso-data] IPA describes applying both in parallel when system engineers and software engineers work together.[^ipa-2021]

## What changes with AI

ISO's scope statement for the 2023 edition does not mention AI.[^iso-data]

**Our reading:** an AI component is one more system element. Define its requirements and how it will be verified before choosing the model that fills it.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^iso-data]: ISO (2026). [ISO Open Data, deliverables metadata (the records for ISO/IEC 15288:2002, ISO/IEC 15288:2008, ISO/IEC/IEEE 15288:2015, ISO/IEC/IEEE 15288:2023 and ISO/IEC/IEEE 12207:2017)](https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv). Primary source, accessed 2026-12-27.

[^ipa-2025]: Information-technology Promotion Agency, Japan (IPA) (2025). [国際規格 SLCP の進化とそのポイント (in Japanese)](https://www.ipa.go.jp/digital/kaihatsu/slcp/j5u9nn0000008y9u-att/slcp-evolution-keypoints.pdf). Commentary, accessed 2026-12-27.

[^ipa-2021]: Information-technology Promotion Agency, Japan (IPA) (2021). [国際規格/JIS 改訂に対応する「共通フレーム」の利用について (in Japanese)](https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000093137.pdf). Commentary, accessed 2026-12-27.

[^sebok-harmon]: Garry Roedler, William Bearden, David Endler and Mike Yokell (2026). [Harmonization of Systems Engineering Standards (SEBoK)](https://sebokwiki.org/wiki/Harmonization_of_Systems_Engineering_Standards). Commentary, accessed 2026-12-27.

[^sebok-landscape]: Garry Roedler, Bill Bearden, David Endler and Mike Yokell (2026). [Systems Engineering Related Standards Landscape (SEBoK)](https://sebokwiki.org/wiki/Systems_Engineering_Related_Standards_Landscape). Commentary, accessed 2026-12-27.

[^sebok-tailoring]: David Endler and Mike Yokell (2026). [Guidelines for the Selection and Tailoring of Processes (SEBoK)](https://sebokwiki.org/wiki/Guidelines_for_the_Selection_and_Tailoring_of_Processes). Commentary, accessed 2026-12-27.

[^sp-800-160]: Ron Ross, Mark Winstead and Michael McEvilley (2022). [Engineering Trustworthy Secure Systems (NIST SP 800-160 Vol. 1 Rev. 1)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-160v1r1.pdf). Commentary, accessed 2026-12-27.
