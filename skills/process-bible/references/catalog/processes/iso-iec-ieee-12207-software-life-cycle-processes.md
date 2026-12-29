# ISO/IEC/IEEE 12207 Software life cycle processes

`iso-iec-ieee-12207-software-life-cycle-processes` · standard · The whole effort · also called ISO/IEC 12207, IEEE/EIA 12207

An international standard that defines processes, activities and tasks for acquiring, supplying, developing, operating, maintaining and disposing of software.

* This page as Markdown: https://process-bible.koeda.me/processes/iso-iec-ieee-12207-software-life-cycle-processes.md
* Origin: ISO, IEC, 1995
* Starter kit: nothing to start: A standard states requirements and recommendations; start from the activities and apply them inside the way of working you already use.
* With AI (no-change-reported): ISO's scope statement for the 2026 edition names agile approaches and does not mention AI.[^iso-data]

## Words used here

| Word | What it means here |
|---|---|
| Process | A named part of the life cycle with a purpose and outcomes, made of activities and tasks.[^iso-data] **Our reading:** it is not a ready-made procedure. |
| Life cycle model | **Our reading:** the arrangement of stages a project follows from start to retirement, such as waterfall or incremental. The standard requires no particular one.[^iso-data] |
| Information items | **Our reading:** the documents and records a project produces. The standard does not set their names or formats.[^iso-data] |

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

## How to adopt it

**Our reading:** a small start has four steps.

1. Write down which edition a contract or an audit means.
2. List what your team already does, and match each item to a process in the standard.
3. Record which processes you leave out, and why.
4. Choose your life cycle model separately, and show where each process happens in it.

The start-up in the case study could already relate its work to some system context processes, although it did not know the 2008 edition existed.[^marks-2018]

## How it goes wrong

- **Expecting a ready-made process.** SEBoK warns, for systems engineering standards in general, against expecting a standard to fully provide your processes without any elaboration or tailoring.[^sebok-landscape]
- **Standing apart from how work is done.** SEBoK also names a failure to integrate a standard's requirements with the organization's or project's processes.[^sebok-landscape]
- **Our reading:** citing "12207" without a year. IPA quotes the commentary to the Japanese edition based on 2017: the 2008 software implementation, support and reuse process groups were dissolved, and their processes absorbed into other processes.[^ipa-2021]

## Problems it addresses

* `process-inconsistent`: **Our reading:** It supplies processes for an organization or a project to define, control and improve how it runs the software life cycle.[^iso-data]

## Problems it is named as not solving

* `one-size-process`: **Our reading:** It does not identify or require a life cycle model, a method, or a technique for selecting a model, so it does not by itself stop one method being forced on every project.[^iso-data]

## The rows the chooser weighs

* Fits `work-type=fixed-scope-contract`: **Our reading:** Its processes cover acquiring and supplying software, so a contract has named processes to point at.[^iso-data]
* Fits `audit=traceability-required`: **Our reading:** A shared set of named processes gives an auditor and a supplier the same terms to check work against.
* Strains `team-count=one`: **Our reading:** The authors of a case study of one small start-up suggest it may be that smaller companies feel they lack the resources to start using the 2008 edition.[^marks-2018]

## Relations

* this used-with [ISO/IEC/IEEE 15288 System life cycle processes](iso-iec-ieee-15288-system-life-cycle-processes.md): Japan's IPA gives an example: in software-centered development within a system, system and software engineers who work together apply both.
* [Automotive SPICE](automotive-spice.md) derived-from this: The process reference model was developed on the basis of ISO/IEC 12207 and tailored to the automotive industry.
* [Common Frame 2013](common-frame-2013.md) derived-from this: IPA says Common Frame 2013 includes ISO/IEC 12207:2008 and adds processes and work items that Japan's software industry needed at the time.
* [IEC 62304 Medical device software life cycle processes](iec-62304-medical-device-software-life-cycle-processes.md) derived-from this: A 2015 research paper says IEC 62304 is based on the 1995 edition of ISO/IEC 12207.
* [ISO/IEC 29110 Life cycle profiles for Very Small Entities](iso-iec-29110-life-cycle-profiles-for-very-small-entities.md) derived-from this: The software Basic profile selects project management and software implementation process elements from ISO/IEC/IEEE 12207.
* [MIL-STD-498 Software Development and Documentation](mil-std-498-software-development-and-documentation.md) implements this: The standard says it implements the development and documentation processes of the draft international standard ISO/IEC DIS 12207.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^iso-data]: ISO (2026). [ISO Open Data, deliverables metadata (the records for ISO/IEC 12207:1995 and its 2002 and 2004 amendments, ISO/IEC 12207:2008, ISO/IEC/IEEE 12207:2017, ISO/IEC/IEEE 12207-2:2020, ISO/IEC/IEEE 12207:2026, ISO/IEC 15288:2002, ISO/IEC 15288:2008, ISO/IEC/IEEE 15288:2015, ISO/IEC/IEEE 15288:2023 and ISO/IEC 29110-4-1:2018)](https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv). Primary source, accessed 2026-12-27.

[^ipa-slcp]: Information-technology Promotion Agency, Japan (IPA) (2025). [国際規格SLCP：システム＆ソフトウェアのライフサイクル・プロセス (web page, in Japanese)](https://www.ipa.go.jp/digital/kaihatsu/slcp/index.html). Commentary, accessed 2026-12-27.

[^ipa-2021]: Information-technology Promotion Agency, Japan (IPA) (2021). [国際規格/JIS 改訂に対応する「共通フレーム」の利用について (in Japanese)](https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000093137.pdf). Commentary, accessed 2026-12-27.

[^marks-2018]: Gerard Marks, Rory V. O'Connor, Murat Yilmaz and Paul M. Clarke (2018). [An ISO/IEC 12207 perspective on software development process adaptation](https://doras.dcu.ie/22261/1/Author_Copy.pdf). Field study or report, accessed 2026-12-27.

[^sebok-landscape]: Garry Roedler, Bill Bearden, David Endler and Mike Yokell (2026). [Systems Engineering Related Standards Landscape (SEBoK)](https://sebokwiki.org/wiki/Systems_Engineering_Related_Standards_Landscape). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
