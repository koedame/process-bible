---
type: Process
title: ISO/IEC/IEEE 12207 Software life cycle processes
description: An international standard that defines processes, activities and tasks for acquiring, supplying, developing, operating, maintaining and disposing of software.
x-pb-id: iso-iec-ieee-12207-software-life-cycle-processes
x-pb-aliases: ["ISO/IEC 12207", "IEEE/EIA 12207"]
x-pb-kind: standard
x-pb-layer: whole-effort
x-pb-origin:
  by: [ISO, IEC]
  year: 1995
  source: iso-data
x-pb-relations:
  - to: iso-iec-ieee-15288-system-life-cycle-processes
    type: used-with
    note: "Japan's IPA gives an example: in software-centered development within a system, system and software engineers who work together apply both."
x-pb-solves:
  - problem: process-inconsistent
    how: It supplies processes for an organization or a project to define, control and improve how it runs the software life cycle.
    evidence: reading
    source: iso-data
x-pb-does-not-solve:
  - problem: one-size-process
    how: It does not identify or require a life cycle model, a method, or a technique for selecting a model, so it does not by itself stop one method being forced on every project.
    evidence: reading
    source: iso-data
x-pb-fit:
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: Its processes cover acquiring and supplying software, so a contract has named processes to point at.
    evidence: reading
    source: iso-data
  - when: { audit: traceability-required }
    effect: fits
    why: A shared set of named processes gives an auditor and a supplier the same terms to check work against.
    evidence: reading
  - when: { team-count: one }
    effect: strains
    why: The authors of a case study of one small start-up suggest it may be that smaller companies feel they lack the resources to start using the 2008 edition.
    evidence: reading
    source: marks-2018
x-pb-ai-era:
  status: no-change-reported
  summary: ISO's scope statement for the 2026 edition names agile approaches and does not mention AI.
  source: iso-data
x-pb-sources:
  - key: iso-data
    title: "ISO Open Data, deliverables metadata (the records for ISO/IEC 12207:1995 and its 2002 and 2004 amendments, ISO/IEC 12207:2008, ISO/IEC/IEEE 12207:2017, ISO/IEC/IEEE 12207-2:2020, ISO/IEC/IEEE 12207:2026, ISO/IEC 15288:2002, ISO/IEC 15288:2008, ISO/IEC/IEEE 15288:2015, ISO/IEC/IEEE 15288:2023 and ISO/IEC 29110-4-1:2018)"
    author: ISO
    year: 2026
    url: https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv
    kind: primary
    accessed: 2026-12-27
  - key: ipa-slcp
    title: "国際規格SLCP：システム＆ソフトウェアのライフサイクル・プロセス (web page, in Japanese)"
    author: Information-technology Promotion Agency, Japan (IPA)
    year: 2025
    url: https://www.ipa.go.jp/digital/kaihatsu/slcp/index.html
    kind: commentary
    accessed: 2026-12-27
  - key: ipa-2021
    title: "国際規格/JIS 改訂に対応する「共通フレーム」の利用について (in Japanese)"
    author: Information-technology Promotion Agency, Japan (IPA)
    year: 2021
    url: https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000093137.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: marks-2018
    title: "An ISO/IEC 12207 perspective on software development process adaptation"
    author: Gerard Marks, Rory V. O'Connor, Murat Yilmaz and Paul M. Clarke
    year: 2018
    url: https://doras.dcu.ie/22261/1/Author_Copy.pdf
    kind: field
    accessed: 2026-12-27
  - key: sebok-landscape
    title: Systems Engineering Related Standards Landscape (SEBoK)
    author: Garry Roedler, Bill Bearden, David Endler and Mike Yokell
    year: 2026
    url: https://sebokwiki.org/wiki/Systems_Engineering_Related_Standards_Landscape
    kind: commentary
    accessed: 2026-12-27
  - key: notice-1
    title: "MIL-STD-498, Notice 1, Notice of cancellation"
    author: US Department of Defense
    year: 1998
    url: https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=114847
    kind: primary
    accessed: 2026-12-27
x-pb-kit: { none: "A standard states requirements and recommendations; start from the activities and apply them inside the way of working you already use." }
x-pb-reviewed: 2026-12-27
---
ISO/IEC/IEEE 12207 is a standard for software life cycle processes. According to ISO, its 2026 edition contains processes, activities and tasks that can be applied when software is acquired, supplied, developed, operated, maintained and disposed of. It does not require a particular life cycle model or method.[^iso-data]

Of the standard itself we have read only the scope statements that ISO publishes in its open data.

## At a glance

![A time axis with editions of ISO/IEC/IEEE 15288 above and 12207 below, linked at 2008 and again at the 2015 and 2017 editions](iso-iec-ieee-12207-software-life-cycle-processes.svg)

ISO published 12207 in 1995 and its companion for systems, 15288, in 2002.[^iso-data] The 2008 editions were harmonized to be used together, and the 2017 edition of 12207 has the same process structure as 15288:2015.[^iso-data][^ipa-2021] The current editions are 12207:2026 and 15288:2023.[^iso-data]

## Words used here

| Word | What it means here |
|---|---|
| Process | A named part of the life cycle with a purpose and outcomes, made of activities and tasks.[^iso-data] **Our reading:** it is not a ready-made procedure. |
| Life cycle model | **Our reading:** the arrangement of stages a project follows from start to retirement, such as waterfall or incremental. The standard requires no particular one.[^iso-data] |
| Information items | **Our reading:** the documents and records a project produces. The standard does not set their names or formats.[^iso-data] |

## Where it comes from

ISO's records date the first edition, ISO/IEC 12207:1995, to 20 July 1995, at 57 pages, with amendments in 2002 and 2004. It was replaced by ISO/IEC 12207:2008, then by ISO/IEC/IEEE 12207:2017, and on 29 April 2026 by ISO/IEC/IEEE 12207:2026.[^iso-data] The dates, replacement links and scope statements come from the ISO Open Data deliverables metadata, made available by ISO under the [ODC Attribution License (ODC-By) 1.0](https://opendatacommons.org/licenses/by/1-0/).

In 2021, Japan's Information-technology Promotion Agency (IPA) explained that in many ICT systems software is one part of the system, and software engineering has to run within systems engineering. So work began on a system-level standard, 15288, so that 12207 could be used from within systems engineering. A project to harmonize the two led to the 2008 editions and then to the 2015 and 2017 editions.[^ipa-2021]

The US Department of Defense cancelled its own development standard, MIL-STD-498, on 27 May 1998. The notice says the information is now in IEEE/EIA 12207, published in three parts.[^notice-1]

## What it solves

- **Defining and improving processes.** The standard "provides processes that can be employed for defining, controlling, and improving software life cycle processes within an organization or a project".[^iso-data]
- **Buyer and supplier without common terms.** The processes cover acquisition and supply as well as development, operation and maintenance.[^iso-data] IPA calls these standards a common language. It says parties that talk without a shared base take longer to agree, and often end in rework and contract trouble.[^ipa-slcp]

## What it does not solve

- **Choosing how to work.** The 2026 edition does not identify or require any specific life cycle model, development methodology, method or modelling approach. Nor does it identify or require techniques for selecting a model and mapping its processes into it.[^iso-data]
- **What each document looks like.** It does not detail information items by name, format, explicit content or recording media. ISO/IEC/IEEE 15289 identifies the content of those items.[^iso-data]
- **Engineering judgment about quality.** How engineering judgment is used to reach the wanted level of quality is outside its scope.[^iso-data]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Software is bought from a supplier or sold to a buyer | fits | **Our reading:** its processes cover acquisition and supply, so a contract has named processes to point at. |
| An audit asks for traceable processes | fits | **Our reading:** auditor and supplier check work against the same terms. |
| One small team | strains | The authors of a case study of one small start-up suggest it may be that smaller companies feel they lack the resources to start using the 2008 edition.[^marks-2018] |

## Strengths and weaknesses

- **Strength:** it lines up with 15288. ISO says the 2017 edition and 15288:2015 share process purposes and outcomes and differ in activities and tasks, for software and for systems engineering.[^iso-data]
- **Strength:** it does not tie you to one way of working. The 2026 scope statement says it applies to agile approaches and methods.[^iso-data]
- **Weakness:** IPA reports that the processes in the 2017 edition are coarser, so software-specific processes can no longer be seen. Japan and other major countries had argued to keep the software part as in 2008. That was not adopted, and a mapping between the two editions was written as Part 2.[^ipa-2021][^iso-data] IPA also says the revision did not greatly change the content of the processes.[^ipa-2021]
- **Our reading:** the document is long. The 2026 edition has 140 pages.[^iso-data] Writing about the 2008 edition, the authors of the start-up case study suggest that perhaps a reduced or consolidated format might let many smaller companies take it up. They also conclude that the standard is relevant to small companies.[^marks-2018]

## How it goes wrong

- **Expecting a ready-made process.** SEBoK warns, for systems engineering standards in general, against expecting a standard to fully provide your processes without any elaboration or tailoring.[^sebok-landscape]
- **Standing apart from how work is done.** SEBoK also names a failure to integrate a standard's requirements with the organization's or project's processes.[^sebok-landscape]
- **Our reading:** citing "12207" without a year. IPA quotes the commentary to the Japanese edition based on 2017: the 2008 software implementation, support and reuse process groups were dissolved, and their processes absorbed into other processes.[^ipa-2021]

## How to adopt it

**Our reading:** a small start has four steps.

1. Write down which edition a contract or an audit means.
2. List what your team already does, and match each item to a process in the standard.
3. Record which processes you leave out, and why.
4. Choose your life cycle model separately, and show where each process happens in it.

The start-up in the case study could already relate its work to some system context processes, although it did not know the 2008 edition existed.[^marks-2018]

## How it relates

[ISO/IEC/IEEE 15288](iso-iec-ieee-15288-system-life-cycle-processes.md) covers systems as a whole.[^iso-data] The notice canceling [MIL-STD-498](mil-std-498-software-development-and-documentation.md) points to IEEE/EIA 12207.[^notice-1] [Common Frame 2013](common-frame-2013.md) is Japan's framework built on the 2008 edition.[^ipa-2021] [ISO/IEC 29110](iso-iec-29110-life-cycle-profiles-for-very-small-entities.md) has a Basic profile that selects project management and software implementation process elements of 12207 for very small entities that develop software.[^iso-data]

## What changes with AI

ISO's scope statement for the 2026 edition names agile approaches and does not mention AI.[^iso-data]

**Our reading:** when AI assistants do part of a process, write down which person answers for its outcomes. The process names give a place to record that.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^iso-data]: ISO (2026). [ISO Open Data, deliverables metadata (the records for ISO/IEC 12207:1995 and its 2002 and 2004 amendments, ISO/IEC 12207:2008, ISO/IEC/IEEE 12207:2017, ISO/IEC/IEEE 12207-2:2020, ISO/IEC/IEEE 12207:2026, ISO/IEC 15288:2002, ISO/IEC 15288:2008, ISO/IEC/IEEE 15288:2015, ISO/IEC/IEEE 15288:2023 and ISO/IEC 29110-4-1:2018)](https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv). Primary source, accessed 2026-12-27.

[^ipa-slcp]: Information-technology Promotion Agency, Japan (IPA) (2025). [国際規格SLCP：システム＆ソフトウェアのライフサイクル・プロセス (web page, in Japanese)](https://www.ipa.go.jp/digital/kaihatsu/slcp/index.html). Commentary, accessed 2026-12-27.

[^ipa-2021]: Information-technology Promotion Agency, Japan (IPA) (2021). [国際規格/JIS 改訂に対応する「共通フレーム」の利用について (in Japanese)](https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000093137.pdf). Commentary, accessed 2026-12-27.

[^marks-2018]: Gerard Marks, Rory V. O'Connor, Murat Yilmaz and Paul M. Clarke (2018). [An ISO/IEC 12207 perspective on software development process adaptation](https://doras.dcu.ie/22261/1/Author_Copy.pdf). Field study or report, accessed 2026-12-27.

[^sebok-landscape]: Garry Roedler, Bill Bearden, David Endler and Mike Yokell (2026). [Systems Engineering Related Standards Landscape (SEBoK)](https://sebokwiki.org/wiki/Systems_Engineering_Related_Standards_Landscape). Commentary, accessed 2026-12-27.

[^notice-1]: US Department of Defense (1998). [MIL-STD-498, Notice 1, Notice of cancellation](https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=114847). Primary source, accessed 2026-12-27.
