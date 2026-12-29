# Common Frame 2013

`common-frame-2013` · standard · The whole effort · also called 共通フレーム2013

A Japanese framework of work items and roles for systems and software, from conception to disposal, published by IPA on the basis of ISO/IEC 12207:2008.

* This page as Markdown: https://process-bible.koeda.me/processes/common-frame-2013.md
* Origin: Information-technology Promotion Agency, Japan (IPA), 2013
* Starter kit: nothing to start: A standard states requirements and recommendations; start from the activities and apply them inside the way of working you already use.
* With AI (no-change-reported): IPA said it would not revise Common Frame 2013 and would explain newer international standards separately.[^ipa-2025]

## Words used here

| Word | What it means here |
|---|---|
| Process | Work grouped by the role it plays, with a purpose and outcomes. It states what to do and leaves how to do it open.[^ipa-2013] |
| Tailoring | Fitting the framework to an organization or a project, including leaving out items and adding missing ones.[^ipa-2013] |
| Ordering party | The side that commissions the system from a supplier. In the principles IPA lists, defining the requirements is its responsibility.[^ipa-2013] **Our reading:** elsewhere it is called the customer or the acquirer. |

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

## How to adopt it

IPA calls fitting the framework to an organization or project tailoring, and its slides give four steps.[^ipa-2013]

1. Define your work phases, and place the processes, activities and tasks you need on a time axis.
2. Decide which work products each phase puts out.
3. Choose a development model that suits the project, and assemble the tasks to match it.
4. Decide who in your organization carries out each process, and who does which task and when.

A project may use a waterfall model overall and an iterative or prototyping model for planning and requirements, to check that the system is feasible. The tasks stay the same; when and how they are done differs.[^ipa-2013]

## How it goes wrong

- **Our reading:** watch for a team that treats every item as required. IPA's slides say that not everything in the framework must be carried out. Items judged unnecessary may be left out, and missing ones added.[^ipa-2013]
- **Our reading:** watch for processes read as a schedule. The framework is independent of phases and time. Putting activities on a time axis is part of tailoring it to the organization or project.[^ipa-2013]
- **Our reading:** naming "Common Frame" in a contract without the year. The 2007 and 2013 editions rest on different editions of the standard.[^ipa-2013]

## Problems it addresses

* `process-inconsistent`: It gives the people involved in software development in Japan one shared set of work items and roles, so that they can speak the same words. (the proposer's own material)[^ipa-2013]
* `building-unwanted-things`: It adds planning and requirements definition ahead of development, to prevent systems that are hard to use or go unused. (the proposer's own material)[^ipa-2013]
* `authority-unclear`: **Our reading:** IPA's slides name clear roles and duties as one of the framework's ideas, and repeat an earlier IPA book's principle that requirements definition is the ordering party's responsibility.[^ipa-2013]

## Problems it is named as not solving

* `one-size-process`: **Our reading:** It does not depend on any development model, so choosing one, and fitting it to each project, is left to the user, with tailoring steps in IPA's slides.[^ipa-2013]

## The rows the chooser weighs

* Fits `work-type=fixed-scope-contract`: **Our reading:** IPA's slides advise using the framework's terms when work is outsourced, so that both sides understand it the same way.[^ipa-2013]
* Fits `team-count=several`: IPA advises defining activities and tasks in detail where several companies take part, so that they share the same words. (the proposer's own material)[^ipa-2013]

## Relations

* this derived-from [ISO/IEC/IEEE 12207 Software life cycle processes](iso-iec-ieee-12207-software-life-cycle-processes.md): IPA says Common Frame 2013 includes ISO/IEC 12207:2008 and adds processes and work items that Japan's software industry needed at the time.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^ipa-book]: Information-technology Promotion Agency, Japan (IPA) (2013). [SEC BOOKS：共通フレーム2013 (publisher's page for the book, in Japanese)](https://www.ipa.go.jp/publish/secbooks20130304.html). Primary source, accessed 2026-12-27.

[^ipa-2013]: Takashi Muroya (2013). [共通フレーム2013の概説 (Outline of the Common Frame 2013, seminar slides, in Japanese)](https://www.ipa.go.jp/archive/files/000027415.pdf). Primary source, accessed 2026-12-27.

[^ipa-2021]: Information-technology Promotion Agency, Japan (IPA) (2021). [国際規格/JIS 改訂に対応する「共通フレーム」の利用について (in Japanese)](https://www.ipa.go.jp/publish/qv6pgp000000107j-att/000093137.pdf). Commentary, accessed 2026-12-27.

[^ipa-2025]: Information-technology Promotion Agency, Japan (IPA) (2025). [国際規格 SLCP の進化とそのポイント (in Japanese)](https://www.ipa.go.jp/digital/kaihatsu/slcp/j5u9nn0000008y9u-att/slcp-evolution-keypoints.pdf). Commentary, accessed 2026-12-27.

[^ipa-slcp]: Information-technology Promotion Agency, Japan (IPA) (2025). [国際規格SLCP：システム＆ソフトウェアのライフサイクル・プロセス (web page, in Japanese)](https://www.ipa.go.jp/digital/kaihatsu/slcp/index.html). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
