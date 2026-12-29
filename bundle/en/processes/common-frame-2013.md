---
type: Process
title: Common Frame 2013
description: A Japanese framework of work items and roles for systems and software, from conception to disposal, published by IPA on the basis of ISO/IEC 12207:2008.
x-pb-id: common-frame-2013
x-pb-aliases: ["共通フレーム2013"]
x-pb-kind: standard
x-pb-layer: whole-effort
x-pb-origin:
  by: ["Information-technology Promotion Agency, Japan (IPA)"]
  year: 2013
  source: ipa-book
x-pb-relations:
  - to: iso-iec-ieee-12207-software-life-cycle-processes
    type: derived-from
    note: IPA says Common Frame 2013 includes ISO/IEC 12207:2008 and adds processes and work items that Japan's software industry needed at the time.
x-pb-solves:
  - problem: process-inconsistent
    how: It gives the people involved in software development in Japan one shared set of work items and roles, so that they can speak the same words.
    evidence: origin
    source: ipa-2013
  - problem: building-unwanted-things
    how: It adds planning and requirements definition ahead of development, to prevent systems that are hard to use or go unused.
    evidence: origin
    source: ipa-2013
  - problem: authority-unclear
    how: IPA's slides name clear roles and duties as one of the framework's ideas, and repeat an earlier IPA book's principle that requirements definition is the ordering party's responsibility.
    evidence: reading
    source: ipa-2013
x-pb-does-not-solve:
  - problem: one-size-process
    how: It does not depend on any development model, so choosing one, and fitting it to each project, is left to the user, with tailoring steps in IPA's slides.
    evidence: reading
    source: ipa-2013
x-pb-fit:
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: IPA's slides advise using the framework's terms when work is outsourced, so that both sides understand it the same way.
    evidence: reading
    source: ipa-2013
  - when: { team-count: several }
    effect: fits
    why: IPA advises defining activities and tasks in detail where several companies take part, so that they share the same words.
    evidence: origin
    source: ipa-2013
x-pb-ai-era:
  status: no-change-reported
  summary: IPA said it would not revise Common Frame 2013 and would explain newer international standards separately.
  source: ipa-2025
x-pb-sources:
  - key: iso-data
    title: "ISO Open Data, deliverables metadata (the record for ISO/IEC/IEEE 12207:2026)"
    author: ISO
    year: 2026
    url: https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv
    kind: primary
    accessed: 2026-12-27
  - key: ipa-book
    title: "SEC BOOKS：共通フレーム2013 (publisher's page for the book, in Japanese)"
    author: Information-technology Promotion Agency, Japan (IPA)
    year: 2013
    url: https://www.ipa.go.jp/publish/secbooks20130304.html
    kind: primary
    accessed: 2026-12-27
  - key: ipa-2013
    title: "共通フレーム2013の概説 (Outline of the Common Frame 2013, seminar slides, in Japanese)"
    author: Takashi Muroya
    year: 2013
    url: https://www.ipa.go.jp/archive/files/000027415.pdf
    kind: primary
    accessed: 2026-12-27
  - key: ipa-2021
    title: "国際規格/JIS 改訂に対応する「共通フレーム」の利用について (in Japanese)"
    author: Information-technology Promotion Agency, Japan (IPA)
    year: 2021
    url: https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000093137.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: ipa-2025
    title: "国際規格 SLCP の進化とそのポイント (in Japanese)"
    author: Information-technology Promotion Agency, Japan (IPA)
    year: 2025
    url: https://www.ipa.go.jp/digital/kaihatsu/slcp/j5u9nn0000008y9u-att/slcp-evolution-keypoints.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: ipa-slcp
    title: "国際規格SLCP：システム＆ソフトウェアのライフサイクル・プロセス (web page, in Japanese)"
    author: Information-technology Promotion Agency, Japan (IPA)
    year: 2025
    url: https://www.ipa.go.jp/digital/kaihatsu/slcp/index.html
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: { none: "A standard states requirements and recommendations; start from the activities and apply them inside the way of working you already use." }
x-pb-reviewed: 2026-12-27
---
Common Frame 2013 is a framework of the work items and roles needed from the conception of a system, software or service through development, operation, maintenance and disposal. Japan's Information-technology Promotion Agency (IPA) edited and published it.[^ipa-book]

The text is in Japanese. This page draws on IPA's own slides, web pages and notes about it, not on the full book. Translations are ours.

## At a glance

![A time axis with editions of ISO/IEC 12207 above and of Common Frame below, with arrows from the standard to the editions built on it](common-frame-2013.svg)

IPA published the book on 4 March 2013.[^ipa-book] It is based on JIS X 0160:2012, the Japanese edition of ISO/IEC 12207:2008, with processes and work items added.[^ipa-2013][^ipa-2025] IPA did not revise it when the standard changed in 2017.[^ipa-2021] ISO's records date a newer edition again, ISO/IEC/IEEE 12207:2026, to 29 April 2026.[^iso-data] That date comes from the ISO Open Data deliverables metadata, made available by ISO under the [ODC Attribution License (ODC-By) 1.0](https://opendatacommons.org/licenses/by/1-0/).

**Our reading:** we have no record of its use from outside IPA, so treat claims about how widely it is used with care. IPA writes that the book is still referenced in Japan as a process standard where software development is the priority.[^ipa-slcp]

## Words used here

| Word | What it means here |
|---|---|
| Process | Work grouped by the role it plays, with a purpose and outcomes. It states what to do and leaves how to do it open.[^ipa-2013] |
| Tailoring | Fitting the framework to an organization or a project, including leaving out items and adding missing ones.[^ipa-2013] |
| Ordering party | The side that commissions the system from a supplier. In the principles IPA lists, defining the requirements is its responsibility.[^ipa-2013] **Our reading:** elsewhere it is called the customer or the acquirer. |

## Where it comes from

IPA's slides show Common Frame 98, from 1998, built on the Japanese edition of 12207:1995. A 2007 edition followed the amendments to that standard, with a second edition of it in 2009, and the 2013 edition followed 12207:2008.[^ipa-2013]

The slides name a subcommittee of user companies, vendors, IPA, universities and the Ministry of Economy, Trade and Industry as the authors, as of October 2007. The stated aim is that the people involved in software development in Japan can "speak the same words".[^ipa-2013]

Against the 2007 edition, IPA lists three main changes. The base standard moved to JIS X 0160:2012, system development processes were made explicit, and operation was strengthened with a new service management process.[^ipa-2013]

## What it solves

- **Buyer and supplier using different words for work.** The framework sets out work items and roles that all sides can point to.[^ipa-2013]
- **Building before the purpose is clear.** Planning and requirements definition come before development. IPA's slides warn that neglecting them risks systems that are hard to use or are not used.[^ipa-2013]
- **Our reading:** unclear duties between orderer and supplier. The slides name clear roles and duties as one of the framework's ideas. They also list 17 principles from an earlier IPA book, one of which makes requirements definition the responsibility of the ordering party.[^ipa-2013]

## What it does not solve

- **Saying how to do the work.** A process states what to do and leaves how to do it open.[^ipa-2013]
- **Choosing a development model.** The framework does not depend on a model, technique or tool. IPA's slides tell the user to choose a model that suits the project.[^ipa-2013]
- **Fixing your documents.** It does not prescribe kinds or formats of documents.[^ipa-2013]
- **Matching the newer standard.** IPA says the 2013 edition does not conform to ISO/IEC/IEEE 12207:2017.[^ipa-2021]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Development is ordered from a supplier | fits | IPA's slides advise using the framework's terms when work is outsourced, so that both sides understand it the same way.[^ipa-2013] |
| Several companies take part | fits | IPA advises defining activities and tasks in detail in that case, to unify the words used and prevent gaps in understanding.[^ipa-2013] |
| A contract asks for ISO/IEC/IEEE 12207:2017 or later | strains | IPA says the 2013 edition no longer conforms to the standards of 2015 and later.[^ipa-2025] |

## Strengths and weaknesses

- **Strength:** it describes software-specific processes. IPA says the current international standards leave these out.[^ipa-slcp]
- **Strength:** it reaches past development. It covers planning before it and operation and maintenance after it.[^ipa-2013]
- **Our reading:** it is old. IPA says keeping to the 2013 edition causes no problem where work confined to software is planned, developed and run as before. For system and software engineers who apply both standards at once, it points to JIS X 0170 and JIS X 0160.[^ipa-2021]
- **Our reading:** the book has 408 pages, which is a lot to fit to a small project.[^ipa-book]

## How it goes wrong

- **Our reading:** watch for a team that treats every item as required. IPA's slides say that not everything in the framework must be carried out. Items judged unnecessary may be left out, and missing ones added.[^ipa-2013]
- **Our reading:** watch for processes read as a schedule. The framework is independent of phases and time. Putting activities on a time axis is part of tailoring it to the organization or project.[^ipa-2013]
- **Our reading:** naming "Common Frame" in a contract without the year. The 2007 and 2013 editions rest on different editions of the standard.[^ipa-2013]

## How to adopt it

IPA calls fitting the framework to an organization or project tailoring, and its slides give four steps.[^ipa-2013]

1. Define your work phases, and place the processes, activities and tasks you need on a time axis.
2. Decide which work products each phase puts out.
3. Choose a development model that suits the project, and assemble the tasks to match it.
4. Decide who in your organization carries out each process, and who does which task and when.

A project may use a waterfall model overall and an iterative or prototyping model for planning and requirements, to check that the system is feasible. The tasks stay the same; when and how they are done differs.[^ipa-2013]

## How it relates

It is derived from [ISO/IEC/IEEE 12207](iso-iec-ieee-12207-software-life-cycle-processes.md), in its 2008 edition.[^ipa-2025] Japan also contributed to the standard. A process for managing changes to agreements, added in Japan's 2007 edition, was proposed to ISO and became an informative annex of 12207:2008.[^ipa-2013]

The international standard for systems is [ISO/IEC/IEEE 15288](iso-iec-ieee-15288-system-life-cycle-processes.md). IPA says 15288:2015 and 12207:2017 share almost the same process structure.[^ipa-2025]

## What changes with AI

IPA said it would keep the 2013 edition as it is and explain newer international standards and their changes separately.[^ipa-2025]

**Our reading:** the framework says what work and roles exist, so it gives a list against which to write down what an AI assistant does and which person answers for it.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^iso-data]: ISO (2026). [ISO Open Data, deliverables metadata (the record for ISO/IEC/IEEE 12207:2026)](https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv). Primary source, accessed 2026-12-27.

[^ipa-book]: Information-technology Promotion Agency, Japan (IPA) (2013). [SEC BOOKS：共通フレーム2013 (publisher's page for the book, in Japanese)](https://www.ipa.go.jp/publish/secbooks20130304.html). Primary source, accessed 2026-12-27.

[^ipa-2013]: Takashi Muroya (2013). [共通フレーム2013の概説 (Outline of the Common Frame 2013, seminar slides, in Japanese)](https://www.ipa.go.jp/archive/files/000027415.pdf). Primary source, accessed 2026-12-27.

[^ipa-2021]: Information-technology Promotion Agency, Japan (IPA) (2021). [国際規格/JIS 改訂に対応する「共通フレーム」の利用について (in Japanese)](https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000093137.pdf). Commentary, accessed 2026-12-27.

[^ipa-2025]: Information-technology Promotion Agency, Japan (IPA) (2025). [国際規格 SLCP の進化とそのポイント (in Japanese)](https://www.ipa.go.jp/digital/kaihatsu/slcp/j5u9nn0000008y9u-att/slcp-evolution-keypoints.pdf). Commentary, accessed 2026-12-27.

[^ipa-slcp]: Information-technology Promotion Agency, Japan (IPA) (2025). [国際規格SLCP：システム＆ソフトウェアのライフサイクル・プロセス (web page, in Japanese)](https://www.ipa.go.jp/digital/kaihatsu/slcp/index.html). Commentary, accessed 2026-12-27.
