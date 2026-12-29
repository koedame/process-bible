---
type: Process
title: GAMP 5
description: ISPE's guide to validating computerized systems in regulated life sciences, with the effort set by risk and by the kind of software.
x-pb-id: gamp-5
x-pb-kind: framework
x-pb-layer: whole-effort
x-pb-aliases: [GAMP, Good Automated Manufacturing Practice, GAMP 5 Second Edition]
x-pb-origin:
  by: [ISPE]
  year: 2008
  source: wyn-2023
x-pb-relations:
  - to: v-model
    type: used-with
    note: PIC/S guidance of 2007, describing GAMP 4, says the GAMP guide adopts a V framework and does not mandate it.
  - to: iterative-and-incremental-development
    type: used-with
    note: Two leads of the 2022 second edition write that its approach is not inherently linear and fully supports iterative and incremental methods.
x-pb-solves:
  - problem: compliance-evidence
    how: It ties specification and verification to a system life cycle, which gives a regulated company records it can show an inspector.
    evidence: reading
  - problem: one-size-process
    how: The second edition asks the regulated company to set the type and level of assurance activities by need and acceptable risk, so systems need not all get the same testing.
    evidence: reading
    source: wyn-2023
x-pb-does-not-solve:
  - problem: slow-pipeline
    how: A 2022 engineering paper argues that equipment reconfigured again and again would be taken offline repeatedly for manual validation under the GAMP 5 V model.
    evidence: field
    source: mccarthy-2022
x-pb-fit:
  - when: { audit: traceability-required }
    effect: fits
    why: Japan's health ministry names the GAMP guide as one example of an appropriate method for developing, verifying and operating systems that were already in development or use when its 2010 guideline took effect.
    evidence: reading
    source: mhlw-qa-2010
  - when: { requirements: evolving }
    effect: fits
    why: Two leads of the second edition write that it fully supports iterative and incremental (Agile) methods.
    evidence: origin
    source: wyn-2023
  - when: { release-cadence: continuous }
    effect: strains
    why: A 2022 paper on reconfigurable manufacturing equipment calls the GAMP 5 V model too rigid, because each change would bring manual validation again.
    evidence: field
    source: mccarthy-2022
  - when: { audit: none }
    effect: strains
    why: The guide is written for regulated GxP systems, so outside that setting its documents may have no reader.
    evidence: reading
    source: wyn-2023
x-pb-ai-era:
  status: changed
  summary: Two leads of the 2022 second edition report a new appendix on applying a controlled system life cycle to AI and machine learning.
  source: wyn-2023
x-pb-sources:
  - key: wyn-2023
    title: "How Does The GAMP 5 Second Edition Update Look One Year Later?"
    author: [Sion Wyn, Heather Watson]
    year: 2023
    url: https://www.pharmaceuticalonline.com/doc/how-does-the-gamp-second-edition-update-look-one-year-later-0001
    kind: primary
    accessed: 2026-12-27
  - key: pics-2007
    title: "Good Practices for Computerised Systems in Regulated “GXP” Environments (PI 011-3)"
    author: PIC/S
    year: 2007
    url: https://picscheme.org/docview/3444
    kind: commentary
    accessed: 2026-12-27
  - key: mhlw-2010
    title: "医薬品・医薬部外品製造販売業者等におけるコンピュータ化システム適正管理ガイドラインについて (guideline on computerized systems, in Japanese)"
    author: Ministry of Health, Labour and Welfare, Japan
    year: 2010
    url: https://www.mhlw.go.jp/web/t_doc?dataId=00tb6573&dataType=1&pageNo=1
    kind: commentary
    accessed: 2026-12-27
  - key: mhlw-table
    title: "同ガイドライン 別紙2 カテゴリ分類表と対応例 (Attachment 2, category table and example responses, in Japanese)"
    author: Ministry of Health, Labour and Welfare, Japan
    year: 2010
    url: https://www.mhlw.go.jp/web/t_doc?dataId=00tb6573&dataType=1&pageNo=2
    kind: commentary
    accessed: 2026-12-27
  - key: mhlw-qa-2010
    title: "医薬品・医薬部外品製造販売業者等におけるコンピュータ化システム適正管理ガイドラインに関する質疑応答集（Ｑ＆Ａ）について (questions and answers, in Japanese)"
    author: Ministry of Health, Labour and Welfare, Japan
    year: 2010
    url: https://www.mhlw.go.jp/web/t_doc?dataId=00tb6574&dataType=1&pageNo=1
    kind: commentary
    accessed: 2026-12-27
  - key: who-2019
    title: "Good manufacturing practices: guidelines on validation"
    author: World Health Organization
    year: 2019
    url: https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/production/trs1019-annex3-gmp-validation.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: annex11-2011
    title: "EudraLex Volume 4, Annex 11: Computerised Systems (revision 1)"
    author: European Commission
    year: 2011
    url: https://health.ec.europa.eu/document/download/8d305550-dd22-4dad-8463-2ddb4a1345f1_en
    kind: commentary
    accessed: 2026-12-27
  - key: annex22-draft
    title: "Annex 22: Artificial Intelligence"
    author: European Commission
    year: 2025
    url: https://health.ec.europa.eu/document/download/5f38a92d-bb8e-4264-8898-ea076e926db6_en?filename=mp_vol4_chap4_annex22_consultation_guideline_en.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: consultation-2025
    title: "Stakeholders' Consultation on EudraLex Volume 4 - Good Manufacturing Practice Guidelines: Chapter 4, Annex 11 and New Annex 22"
    author: European Commission
    year: 2025
    url: https://health.ec.europa.eu/consultations/stakeholders-consultation-eudralex-volume-4-good-manufacturing-practice-guidelines-chapter-4-annex_en
    kind: commentary
    accessed: 2026-12-27
  - key: schaefer-2018
    title: "Validating R – Part of the Uphill Battle in the Pharmaceutical Industry"
    author: [Peter Schaefer, Debra Fontana]
    year: 2018
    url: https://pharmasug.org/proceedings/2018/SI/PharmaSUG-2018-SI13.pdf
    kind: field
    accessed: 2026-12-27
  - key: higgins-2023
    title: "Validation of artificial intelligence containing products across the regulated healthcare industries"
    author: [David C. Higgins, Christian Johner]
    year: 2023
    url: https://arxiv.org/abs/2302.07103
    kind: commentary
    accessed: 2026-12-27
  - key: mccarthy-2022
    title: "A Model-Based Approach to Automated Validation and Generation of PLC Code for Manufacturing Equipment in Regulated Environments"
    author: [Damian McCarthy, Dermot McMorrow, Noel P. O’Dowd, Conor T. McCarthy, Eoin P. Hinchy]
    year: 2022
    url: https://www.mdpi.com/2076-3417/12/15/7506
    kind: field
    accessed: 2026-12-27
  - key: wolfle-2025
    title: "Case-Based Axiomatic Design Assistant (CADA): Combining Axiomatic Design and Case-Based Reasoning to Create a Design Knowledge Graph for Pharmaceutical Engineering"
    author: [Roland Wölfle, Irina Saur-Amaral, Leonor Teixeira]
    year: 2025
    url: https://www.mdpi.com/2076-3417/15/3/1467
    kind: field
    accessed: 2026-12-27
  - key: vital-2026
    title: "VITAL: A Framework for Validating Agentic AI in Pharmaceutical Drug Development and Clinical Trial Operations"
    author: Sandeep Burugupalli et al.
    year: 2026
    url: https://arxiv.org/abs/2611.22973
    kind: commentary
    accessed: 2026-12-27
  - key: torres-2026
    title: "Generative AI Can Write The Code, But Who Builds In The Quality?"
    author: Ricardo Torres-Rivera
    year: 2026
    url: https://www.pharmaceuticalonline.com/doc/generative-ai-can-write-the-code-but-who-builds-in-the-quality-0001
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: { none: "The guide is sold by ISPE and this page has not read it, so a kit built from other people's accounts could mislead a regulated team." }
x-pb-reviewed: 2026-12-27
---
GAMP 5 is the short name of the ISPE GAMP 5 Guide: A Risk-Based Approach to Compliant GxP Computerized Systems. It is international guidance on validating computerized systems and keeping them compliant in regulated life sciences work, published by the International Society for Pharmaceutical Engineering (ISPE).[^wyn-2023]

The guide is sold by ISPE,[^schaefer-2018] and this page has not read it. What it says about the contents comes from regulators' documents, papers, and an article by two people who led the second edition.

## At a glance

![Three V shapes for software categories 3, 4 and 5, pairing requirements, functional and design specifications with performance, operational and installation qualification; more of the pairs are asked for as the category rises, after Japan's 2010 guideline](gamp-5.svg)

The figure draws the category table of Japan's 2010 guideline on computerized systems, which follows GAMP 5 in leaving category 2 unused.[^mhlw-table] The pairs across each V are what the guideline's qualification steps check against: performance against requirements, operation against functions, installation against design.[^mhlw-2010] A stand-alone off-the-shelf package (category 3) needs the fewest documents. Configured software (4) adds some after a system assessment, and custom software (5) asks for nearly all, though simple functions that need only the requirements to be designed may skip the functional and design specifications.[^mhlw-table] Design qualification, a review the figure leaves out, may be skipped for 3, is usually omitted for 4 and applies to 5, except for some simple functions.[^mhlw-table] The table has a second category 3 row, for systems built into equipment, where a system assessment also decides on a functional specification and operational qualification.[^mhlw-table] The guideline offers the table as an example, so read it as one regulator's version and not as ISPE's text.

**Our reading:** this page cites few records of GAMP 5 in use, and none that measures what changes when a team follows the guide.

## Words used here

| Word | What it means here |
|---|---|
| GxP | The "good practice" rules of regulated pharmaceutical work, such as good manufacturing practice.[^pics-2007] |
| Validation | For a computerized system, records showing that it was specified for what its users need, and that it meets every requirement each time.[^who-2019] **Our reading:** it is wider than testing the code. |
| Qualification | Checks of a system against what was specified: design, installation, operation and performance.[^mhlw-2010] |
| Category | The class of a piece of software, such as non-configured, configured or custom, which affects how much is documented and tested.[^schaefer-2018][^mhlw-table] |

## Where it comes from

PIC/S, the pharmaceutical inspection co-operation scheme, wrote in 2007 that a UK industry forum on systems validation developed the GAMP Supplier Guide. Its aim was to help software suppliers run an appropriate quality management system. By 2007 ISPE sponsored the GAMP Forum.[^pics-2007]

ISPE published the first edition of GAMP 5 in 2008. The second edition followed in 2022, led by Sion Wyn, Heather Watson and Chris Clark.[^wyn-2023] Wyn and Watson write that the overall approach, framework and key concepts did not change. The update covers IT service providers including cloud, iterative and incremental development, software tools and automation, AI and machine learning, blockchain and open-source software.[^wyn-2023]

A 2018 conference paper calls the software categories perhaps the most commonly referenced part of GAMP 5, and lists them like this.[^schaefer-2018]

| Category | GAMP 4 | GAMP 5 |
|---|---|---|
| 1 | Operating system | Infrastructure (operating system, database, middleware) |
| 2 | Firmware | No longer used |
| 3 | Standard software package | Non-configured products |
| 4 | Configurable software package | Configured products |
| 5 | Custom software | Custom applications |

## What it solves

- **Deciding how much testing is enough.** In the second edition, the regulated company should set the type and level of assurance from its own need to show the system fits its use. That is matched to the risk its policies accept.[^wyn-2023]
- **Splitting the work with a supplier.** Higgins and Johner write that the GAMP 5 model sets out how quality assurance duties divide between the developer and the organization that installs, configures and uses the software.[^higgins-2023]
- **Having a method a regulator recognizes.** For a system already in development or use when it took effect, Japan's 2010 guideline asks for its qualification to be confirmed unless the earlier guideline, or another appropriate method, was followed.[^mhlw-2010] The ministry names the GAMP guide and the PIC/S guidance as examples of another method, and accepts others a company can explain as appropriate.[^mhlw-qa-2010]
- **Fitting systems of different sizes.** PIC/S wrote in 2007, about the guide of that time, that GAMP guidance is considered scalable from small and simple systems to large and complex ones.[^pics-2007]

## What it does not solve

- **The legal duty.** A 2018 paper notes that GAMP 5 is a guideline and not a regulation, so no one has to follow this method.[^schaefer-2018] EU GMP Annex 11 asks for validation justified by risk assessment and does not name GAMP.[^annex11-2011]
- **Systems that span categories.** PIC/S warned in 2007 that the predefined categories may be hard to apply to complex integrated systems, where several levels are combined. For critical systems it asks for a risk-based approach that considers the whole application.[^pics-2007]
- **Fast reconfiguration.** A 2022 paper argues that manual validation under the GAMP 5 V model does not suit equipment whose configuration changes repeatedly. The authors propose model-based testing and generated code, shown as a proof of concept.[^mccarthy-2022]
- **Our reading:** it does not tell you what risk your company accepts. Wyn and Watson leave that to the company's own policies, procedures and plans.[^wyn-2023]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Computerized systems that regulators inspect | fits | Japan's ministry names the GAMP guide as one example of an appropriate method for developing, verifying and operating systems already in development or use when its 2010 guideline took effect.[^mhlw-qa-2010] |
| Software delivered in iterations | fits | Two leads of the second edition say it fully supports iterative and incremental methods.[^wyn-2023] |
| Equipment software that is reconfigured often | strains | A 2022 paper calls the GAMP 5 V model rigid for this, citing repeated manual validation.[^mccarthy-2022] |
| A system that controls no manufacturing equipment | strains | Two authors from the firm VCA-Plus say GAMP 5 can seem "a bit complicated and overwhelming" there, given its history in equipment qualification and process validation.[^schaefer-2018] |
| Work outside regulated GxP | strains | **Our reading:** the documents exist to show regulators and quality units that a system fits its use. |

## Strengths and weaknesses

- **Strength:** documents outside ISPE point to it. PIC/S calls the GAMP guide a widely used industry standard where it discusses software quality and testing,[^pics-2007] and WHO's 2019 validation guidance lists GAMP 5 and several GAMP good practice guides as further reading.[^who-2019] The PIC/S remark predates GAMP 5, and neither document measures the guide's effect.
- Wyn and Watson write that the second edition encourages exploratory and other unscripted testing. Modern approaches may rely on records in automated tools instead of formal specification and test documents.[^wyn-2023]
- **Weakness:** the terms. The VCA-Plus authors argue that installation, operational and performance qualification, as a 1995 FDA glossary defines them, mostly do not apply to computerized systems. Part of the installation definition does. They would call user-site checks simply testing.[^schaefer-2018]
- **Weakness:** the V shape in design work. A 2025 paper on pharmaceutical equipment design says that in complex, multi-domain projects the V-model wants detail before implementation and does not model interfaces between parallel development paths.[^wolfle-2025]
- The same paper, citing an earlier overview, says late requirement changes made the model increasingly impractical and led to debates between suppliers and regulated companies that insisted on it.[^wolfle-2025] The second edition states that its approach is not inherently linear.[^wyn-2023]

## How it goes wrong

- **Ticking boxes.** Wyn and Watson still see ineffective practice, and name inertia, lack of experience and training, compliance-driven tick-box habits and a misguided fear that regulators are inflexible among the reasons.[^wyn-2023]
- **Critical thinking is hard to explain.** The same authors name explaining and illustrating it in practice as a challenge.[^wyn-2023]
- **Linear steps bolted onto Agile.** The second edition's Agile appendix does not advocate changing Agile for GxP, for example by adding duplicate and unnecessary linear V-model activities.[^wyn-2023]
- **Our reading:** the category is treated as the risk assessment. A team writes "category 4" and copies the document set, without asking which functions can harm patients, product quality or data. The sign is two systems with different risks and identical test plans.
- **Our reading:** the supplier's specification stands in for yours. A 2018 paper advises against using a vendor's requirements specification as your own, since it will not say enough about how you will use the system. Vendor documents can still give you a start.[^schaefer-2018]

## How to adopt it

**Our reading:** a small start has five steps. Read the guide itself before you write a procedure that cites it.

1. List your computerized systems and mark which affect patients, product quality or data.
2. For each one, write what you need it to do, in your own words.
3. Assess the risk of the whole system, then sort its parts by category and decide the effort for each.
4. Decide what the supplier's evidence covers, and test the rest against your requirements.
5. Keep the system under change control and review it periodically.

Step 3 draws on PIC/S advice for systems that span categories, and step 5 on WHO's call for periodic review.[^pics-2007][^who-2019]

## How it relates

The [V-model](v-model.md) is often drawn with GAMP. PIC/S said of GAMP 4 that the guide adopts but does not mandate it,[^pics-2007] and later papers still tie the V model to GAMP 5.[^mccarthy-2022][^wolfle-2025]

[Iterative and incremental development](iterative-and-incremental-development.md) is supported by the second edition, with life cycle phases explained for Agile as well as linear work.[^wyn-2023]

## What changes with AI

The second edition added an appendix on applying a controlled system life cycle to AI and machine learning, with guidance on compliance and fitness for use.[^wyn-2023] We have not read it.

The European Commission consulted on a draft Annex 22 for artificial intelligence from July to October 2025.[^consultation-2025] The draft covers static models with deterministic output, and says generative AI and large language models should not be used in critical GMP applications.[^annex22-draft] It is a draft, and this page has read no final text.

A 2026 preprint on agentic AI says that assurance based on computer system validation, computer software assurance or GAMP 5 may supply evidence for deterministic components and configuration management. Such assurance does not by itself show that non-deterministic agent behaviour is acceptable.[^vital-2026]

A consultant writing in 2026 warns that in AI-based analyses prompts act as program logic while usually being unversioned, and that providers update models under a running system.[^torres-2026]

**Our reading:** if an AI assistant writes code or tests for a GxP system, keep the requirement, the approval and the test evidence with named people. Treat a change of model or prompt as a change to be assessed.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^wyn-2023]: Sion Wyn, Heather Watson (2023). [How Does The GAMP 5 Second Edition Update Look One Year Later?](https://www.pharmaceuticalonline.com/doc/how-does-the-gamp-second-edition-update-look-one-year-later-0001). Primary source, accessed 2026-12-27.

[^pics-2007]: PIC/S (2007). [Good Practices for Computerised Systems in Regulated “GXP” Environments (PI 011-3)](https://picscheme.org/docview/3444). Commentary, accessed 2026-12-27.

[^mhlw-2010]: Ministry of Health, Labour and Welfare, Japan (2010). [医薬品・医薬部外品製造販売業者等におけるコンピュータ化システム適正管理ガイドラインについて (guideline on computerized systems, in Japanese)](https://www.mhlw.go.jp/web/t_doc?dataId=00tb6573&dataType=1&pageNo=1). Commentary, accessed 2026-12-27.

[^mhlw-table]: Ministry of Health, Labour and Welfare, Japan (2010). [同ガイドライン 別紙2 カテゴリ分類表と対応例 (Attachment 2, category table and example responses, in Japanese)](https://www.mhlw.go.jp/web/t_doc?dataId=00tb6573&dataType=1&pageNo=2). Commentary, accessed 2026-12-27.

[^mhlw-qa-2010]: Ministry of Health, Labour and Welfare, Japan (2010). [医薬品・医薬部外品製造販売業者等におけるコンピュータ化システム適正管理ガイドラインに関する質疑応答集（Ｑ＆Ａ）について (questions and answers, in Japanese)](https://www.mhlw.go.jp/web/t_doc?dataId=00tb6574&dataType=1&pageNo=1). Commentary, accessed 2026-12-27.

[^who-2019]: World Health Organization (2019). [Good manufacturing practices: guidelines on validation](https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/production/trs1019-annex3-gmp-validation.pdf). Commentary, accessed 2026-12-27.

[^annex11-2011]: European Commission (2011). [EudraLex Volume 4, Annex 11: Computerised Systems (revision 1)](https://health.ec.europa.eu/document/download/8d305550-dd22-4dad-8463-2ddb4a1345f1_en). Commentary, accessed 2026-12-27.

[^annex22-draft]: European Commission (2025). [Annex 22: Artificial Intelligence](https://health.ec.europa.eu/document/download/5f38a92d-bb8e-4264-8898-ea076e926db6_en?filename=mp_vol4_chap4_annex22_consultation_guideline_en.pdf). Commentary, accessed 2026-12-27.

[^consultation-2025]: European Commission (2025). [Stakeholders' Consultation on EudraLex Volume 4 - Good Manufacturing Practice Guidelines: Chapter 4, Annex 11 and New Annex 22](https://health.ec.europa.eu/consultations/stakeholders-consultation-eudralex-volume-4-good-manufacturing-practice-guidelines-chapter-4-annex_en). Commentary, accessed 2026-12-27.

[^schaefer-2018]: Peter Schaefer, Debra Fontana (2018). [Validating R – Part of the Uphill Battle in the Pharmaceutical Industry](https://pharmasug.org/proceedings/2018/SI/PharmaSUG-2018-SI13.pdf). Field study or report, accessed 2026-12-27.

[^higgins-2023]: David C. Higgins, Christian Johner (2023). [Validation of artificial intelligence containing products across the regulated healthcare industries](https://arxiv.org/abs/2302.07103). Commentary, accessed 2026-12-27.

[^mccarthy-2022]: Damian McCarthy, Dermot McMorrow, Noel P. O’Dowd, Conor T. McCarthy, Eoin P. Hinchy (2022). [A Model-Based Approach to Automated Validation and Generation of PLC Code for Manufacturing Equipment in Regulated Environments](https://www.mdpi.com/2076-3417/12/15/7506). Field study or report, accessed 2026-12-27.

[^wolfle-2025]: Roland Wölfle, Irina Saur-Amaral, Leonor Teixeira (2025). [Case-Based Axiomatic Design Assistant (CADA): Combining Axiomatic Design and Case-Based Reasoning to Create a Design Knowledge Graph for Pharmaceutical Engineering](https://www.mdpi.com/2076-3417/15/3/1467). Field study or report, accessed 2026-12-27.

[^vital-2026]: Sandeep Burugupalli et al (2026). [VITAL: A Framework for Validating Agentic AI in Pharmaceutical Drug Development and Clinical Trial Operations](https://arxiv.org/abs/2611.22973). Commentary, accessed 2026-12-27.

[^torres-2026]: Ricardo Torres-Rivera (2026). [Generative AI Can Write The Code, But Who Builds In The Quality?](https://www.pharmaceuticalonline.com/doc/generative-ai-can-write-the-code-but-who-builds-in-the-quality-0001). Commentary, accessed 2026-12-27.
