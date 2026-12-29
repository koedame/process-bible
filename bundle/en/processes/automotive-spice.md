---
type: Process
title: Automotive SPICE
description: A model published by the German car industry's quality center, which assessors use to rate, process by process, how capably a project develops automotive systems.
x-pb-id: automotive-spice
x-pb-kind: standard
x-pb-layer: whole-effort
x-pb-aliases: [ASPICE]
x-pb-origin:
  by: [Automotive Special Interest Group]
  year: 2005
  source: vda-page
x-pb-relations:
  - to: iso-iec-ieee-12207-software-life-cycle-processes
    type: derived-from
    note: The process reference model was developed on the basis of ISO/IEC 12207 and tailored to the automotive industry.
  - to: v-model
    type: used-with
    note: The annex shows system engineering processes in a V with domain processes plugged in below, and the model itself prescribes no order of work.
  - to: capability-maturity-model-integration
    type: confused-with
    note: Both rate capability on levels, but CMMI also rates an organization's maturity, and Automotive SPICE has no level for a project or company.
x-pb-solves:
  - problem: process-inconsistent
    how: One set of processes and one rating scale let assessors determine capability process by process, to improve a project or to evaluate a supplier.
    evidence: reading
    source: guidelines
  - problem: compliance-evidence
    how: Its base practices ask a project to establish traceability between requirements, designs and verification measures, which is the record an auditor asks to follow.
    evidence: reading
    source: pam
x-pb-does-not-solve:
  - problem: building-unwanted-things
    how: Ratings judge how capably processes are performed, and no rating says that anyone wants the product.
    evidence: reading
  - problem: requirements-unstatable
    how: The model has a process for eliciting stakeholder requirements, SYS.1, which names direct input from stakeholders and document review, and leaves the technique for finding out what people need to the project.
    evidence: reading
    source: pam
x-pb-fit:
  - when: { audit: traceability-required }
    effect: fits
    why: Base practices ask for traceability between requirements, designs and verification, which supports consistency and impact analysis.
    evidence: reading
    source: pam
  - when: { team-count: several }
    effect: fits
    why: A supplier chain can be assessed against one reference model, one project at a time.
    evidence: reading
  - when: { requirements: evolving }
    effect: strains
    why: Each change has to reach a maintained set of requirements, because the guideline warns that requirements kept only in change requests or tasks give no overview.
    evidence: reading
    source: guidelines
  - when: { team-count: one }
    effect: strains
    why: The recommended scope includes independent quality assurance, three other support processes and project management, which is much for one small team.
    evidence: reading
    source: guidelines
x-pb-ai-era:
  status: re-evaluated
  summary: The March 2026 guideline says the model neither limits nor recommends AI tools, and asks organizations to handle the risks of those tools with clear criteria.
  source: guidelines
x-pb-sources:
  - key: pam
    title: Automotive SPICE® Process Assessment / Reference Model
    author: [VDA Working Group 13]
    year: 2026
    url: https://vda-qmc.de/wp-content/uploads/2026/09/Automotive-SPICE-PAM-v41.pdf
    kind: primary
    accessed: 2026-12-27
  - key: guidelines
    title: "Automotive SPICE® Guidelines: Process assessment using the Automotive SPICE® PAM 4.1"
    author: [German Association of the Automotive Industry (VDA)]
    year: 2026
    url: https://vda-qmc.de/wp-content/uploads/2026/03/ASPICE_BGB_2.1_Yellow-Volume_final-2.pdf
    kind: primary
    accessed: 2026-12-27
  - key: vda-page
    title: Automotive SPICE®
    author: [VDA Quality Management Center]
    year: n.d.
    url: https://vda-qmc.de/en/automotive-spice/
    kind: primary
    accessed: 2026-12-27
  - key: fabbrini-2007
    title: A SPICE-based software supplier qualification mechanism in automotive industry
    author: [Fabrizio Fabbrini, Mario Fusani, Giuseppe Lami, Edoardo Sivera]
    year: 2007
    url: https://doi.org/10.1002/spip.351
    kind: field
    accessed: 2026-12-27
  - key: noureldin-2021
    title: Blending agile methodologies to support automotive SPICE compliance
    author: [Menna Noureldin, Atef Ghalwash, Laila Abd-Ellatif, Mohamed ElGazzar]
    year: 2021
    url: https://doi.org/10.1002/smr.2391
    kind: field
    accessed: 2026-12-27
  - key: agile-re-2024
    title: "Defining Requirements Strategies in Agile: A Design Science Research Study"
    author: [Amna Pir Muhammad, Eric Knauss, Odzaya Batsaikhan, Nassiba El Haskouri, Yi-Chun Lin, Alessia Knauss]
    year: 2024
    url: https://arxiv.org/abs/2405.18847
    kind: field
    accessed: 2026-12-27
x-pb-kit: { none: "It is a standard that assessors rate a project against, not a way of working that a team starts on its own." }
x-pb-reviewed: 2026-12-27
---
Automotive SPICE® (ASPICE) is a model for assessing how capably a project develops embedded automotive systems.[^pam] It has a list of processes with what each should achieve, and a scale from level 0 to level 5 that rates each process.[^pam][^vda-page]

Automotive SPICE® is a registered trademark of the Verband der Automobilindustrie e.V. (VDA).

## At a glance

![Ten engineering processes in a V by level of detail, five management and support processes beside them, and a separate capability level under each](automotive-spice.svg)

The figure places engineering processes by level of detail, from system requirements down to code, with each verification process across from what it is checked against.[^pam] Management and support processes apply beside all of them.[^pam] Each process carries its own level, and there is no consolidated level for a project or company.[^vda-page] The levels in the drawing are made up, and it shows no order of work, which the model does not set.[^pam]

The processes shown are those of the recommended VDA Scope with the system and software plug-ins.[^guidelines] **Our reading:** published records of what the ratings change are thin.

## Words used here

| Word | What it means here |
|---|---|
| Process | Something with a purpose and outcomes that an assessor can rate.[^pam] **Our reading:** it is not the procedure your company wrote down, although that procedure is evidence of it. |
| Capability level | A rating from 0 to 5 of how well one process is performed and managed. At level 0 the process is missing, or does not do what it is for.[^pam] |
| Base practice | An activity listed for one process, used as an indicator of how far its outcomes are achieved at level 1.[^pam] |
| Work product | Something that comes out of running a process.[^pam] It need not be a document: the model names software binaries as an example.[^pam] |
| Verification | Checking a work product against what it has to be consistent with, such as software units against their detailed design.[^pam] |
| Validation | Providing evidence that the end product fulfills its intended use in its target environment.[^pam] **Our reading:** some other fields use this word for checking a system or a process against its specification. |

## Where it comes from

The Automotive Special Interest Group published Automotive SPICE for the first time in 2005.[^vda-page] SPICE stands for "Systems/Software Process Improvement and Capability DEtermination".[^vda-page] The current version was developed by Working Group 13 of the VDA Quality Management Center.[^pam] Version 3.0 followed in 2015. Version 4.0, a complete revision, came in 2023, and version 4.1 in August 2026.[^pam]

The process reference model was developed on the basis of ISO/IEC 12207 and tailored to the automotive industry. The assessment model was developed to the requirements of ISO/IEC 33004:2015.[^pam]

## What it solves

- **Suppliers that cannot be compared.** An assessment can set a baseline for improvement or evaluate a supplier, using the same processes and scale.[^pam][^guidelines]
- **Proof for product approval.** Where required, an assessment can provide evidence for production process and product approval.[^guidelines]
- **A process that exists but is not managed.** Level 1 means a process achieves its purpose. Level 2 adds planning, monitoring, adjustment and controlled work products, and level 3 a defined standard process.[^pam]

## What it does not solve

- **Our reading:** it does not tell a team what to build. Validation (VAL.1) and requirements elicitation (SYS.1) are processes of their own, and the recommended VDA Scope leaves both optional. A rating of capability is not a test of demand.[^pam][^guidelines]
- **It does not choose a lifecycle.** The model neither sets nor discourages an order of processes, and a base practice of project management leaves the lifecycle to the project.[^pam]
- **It does not say how.** Templates, proceedings and tools are left to the organization.[^pam]
- **Links are not agreement.** The model notes that traceability links alone do not necessarily mean that the information is consistent.[^pam]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A customer requires traceability and assessment | fits | **Our reading:** base practices ask for traceability and consistency between work products, which is what such a customer asks to see.[^pam] |
| Several suppliers in one chain | fits | **Our reading:** one reference model lets each project be assessed the same way. |
| Requirements that change often | strains | **Our reading:** each change has to reach a maintained set of requirements. The guideline warns that requirements kept only in change requests or tasks give no overview.[^guidelines] |
| One small team | strains | **Our reading:** independent quality assurance, three other support processes and project management are much to staff.[^guidelines] |

## Strengths and weaknesses

- **Our reading:** it rates each process separately. The publisher says this gives a detailed picture of a project's strengths and of what could improve.[^vda-page]
- **Agile work, as the publisher sees it.** The guideline argues that the model states what and agile methods rather state how, so the two cannot contradict each other by definition. The question left, it says, is whether a particular implementation meets the model. This is an argument about its own model.[^guidelines]
- **Weakness:** compliance is reported as hard. The abstract of a 2021 paper gives as its starting point that most suppliers in the automotive industry face a challenge to comply with ASPICE, while manufacturers increasingly ask for it.[^noureldin-2021]
- **Weakness:** full traceability is reported as a challenge. A study with three industrial cases reports that the automotive supplier among them needs it across requirements levels, tests and code for ISO 26262 and ASPICE, while these change in parallel.[^agile-re-2024]
- **Our reading:** ratings at levels 4 and 5 have less shared practice behind them. The guideline gives rating rules only up to level 3, which covers most automotive assessments.[^guidelines]

## How it goes wrong

- **Requirements live only in tasks.** The guideline describes projects that manage them only inside tasks or change requests. In its example, what a feature must do can be found at the end only by assessing all of its tasks.[^guidelines]
- **Missing software architecture.** The guideline names it among findings often seen in assessments of agile projects, and says it is not specific to agile development.[^guidelines]
- **Plans that do not match the release.** When planning evidence such as sprint plans shows significant gaps against release planning, the guideline has assessors downrate indicators of project management and product release.[^guidelines]
- **Our reading:** watch for documents first written in the weeks before an assessment and read by nobody on the team.

## How to adopt it

1. Settle why the assessment is wanted, then set processes and target levels that cover that purpose. The recommended VDA Scope is the standard selection to start from.[^guidelines]
2. Map what the project already does to the indicators. They are not meant as a mandatory checklist.[^pam]
3. Define the lifecycle and plan the releases in project management.[^pam][^guidelines]
4. Keep requirements, architecture, design and verification traceable both ways, and check that they also agree.[^pam]
5. Give quality assurance to people who can judge the work independently.[^pam]
6. Assess, then prioritize the improvement actions by how effective they are.[^guidelines]

**Our reading:** a team outside the car industry can borrow the traceability and the two-way check without seeking a rating.

## How it relates

The annex shows system engineering processes in a "V", with software, hardware and other domain processes plugged in below.[^pam] **Our reading:** this looks like the [V-model](v-model.md), but it is a way to arrange processes, not an order of work. The reference model was developed on the basis of [ISO/IEC 12207](iso-iec-ieee-12207-software-life-cycle-processes.md).[^pam]

[CMMI](capability-maturity-model-integration.md) also uses levels. **Our reading:** ASPICE is the narrower of the two, with processes chosen for automotive development and no level for the organization as a whole.[^vda-page] The abstract of a 2007 paper describes Fiat Auto, in work it began in 2001, making the result of a SPICE (ISO/IEC 15504) assessment one of the contract requirements for a software supplier.[^fabbrini-2007]

## What changes with AI

- The March 2026 guideline says that using an AI tool to create work products is a decision about how, and the model neither limits nor recommends tools.[^guidelines]
- It says current AI tools produce less accurate and sometimes even unusable results as often as good ones. The organization is to ensure with clear criteria that those risks are handled, by manual review, test driven development or another approach of its choice.[^guidelines]
- Assessors may look at prompts as configuration items, at approval of AI tools, and at version control of tools, models and settings.[^guidelines]
- **Our reading:** when agents write code and links, the warning that links alone do not necessarily show consistency matters more.[^pam]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^pam]: VDA Working Group 13 (2026). [Automotive SPICE® Process Assessment / Reference Model](https://vda-qmc.de/wp-content/uploads/2026/09/Automotive-SPICE-PAM-v41.pdf). Primary source, accessed 2026-12-27.

[^guidelines]: German Association of the Automotive Industry (VDA) (2026). [Automotive SPICE® Guidelines: Process assessment using the Automotive SPICE® PAM 4.1](https://vda-qmc.de/wp-content/uploads/2026/03/ASPICE_BGB_2.1_Yellow-Volume_final-2.pdf). Primary source, accessed 2026-12-27.

[^vda-page]: VDA Quality Management Center (n.d.). [Automotive SPICE®](https://vda-qmc.de/en/automotive-spice/). Primary source, accessed 2026-12-27.

[^fabbrini-2007]: Fabrizio Fabbrini, Mario Fusani, Giuseppe Lami, Edoardo Sivera (2007). [A SPICE-based software supplier qualification mechanism in automotive industry](https://doi.org/10.1002/spip.351). Field study or report, accessed 2026-12-27.

[^noureldin-2021]: Menna Noureldin, Atef Ghalwash, Laila Abd-Ellatif, Mohamed ElGazzar (2021). [Blending agile methodologies to support automotive SPICE compliance](https://doi.org/10.1002/smr.2391). Field study or report, accessed 2026-12-27.

[^agile-re-2024]: Amna Pir Muhammad, Eric Knauss, Odzaya Batsaikhan, Nassiba El Haskouri, Yi-Chun Lin, Alessia Knauss (2024). [Defining Requirements Strategies in Agile: A Design Science Research Study](https://arxiv.org/abs/2405.18847). Field study or report, accessed 2026-12-27.
