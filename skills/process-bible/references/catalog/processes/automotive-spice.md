# Automotive SPICE

`automotive-spice` · standard · The whole effort · also called ASPICE

A model published by the German car industry's quality center, which assessors use to rate, process by process, how capably a project develops automotive systems.

* This page as Markdown: https://process-bible.koeda.me/processes/automotive-spice.md
* Origin: Automotive Special Interest Group, 2005
* Starter kit: nothing to start: It is a standard that assessors rate a project against, not a way of working that a team starts on its own.
* With AI (re-evaluated): The March 2026 guideline says the model neither limits nor recommends AI tools, and asks organizations to handle the risks of those tools with clear criteria.[^guidelines]

## Words used here

| Word | What it means here |
|---|---|
| Process | Something with a purpose and outcomes that an assessor can rate.[^pam] **Our reading:** it is not the procedure your company wrote down, although that procedure is evidence of it. |
| Capability level | A rating from 0 to 5 of how well one process is performed and managed. At level 0 the process is missing, or does not do what it is for.[^pam] |
| Base practice | An activity listed for one process, used as an indicator of how far its outcomes are achieved at level 1.[^pam] |
| Work product | Something that comes out of running a process.[^pam] It need not be a document: the model names software binaries as an example.[^pam] |
| Verification | Checking a work product against what it has to be consistent with, such as software units against their detailed design.[^pam] |
| Validation | Providing evidence that the end product fulfills its intended use in its target environment.[^pam] **Our reading:** some other fields use this word for checking a system or a process against its specification. |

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

## How to adopt it

1. Settle why the assessment is wanted, then set processes and target levels that cover that purpose. The recommended VDA Scope is the standard selection to start from.[^guidelines]
2. Map what the project already does to the indicators. They are not meant as a mandatory checklist.[^pam]
3. Define the lifecycle and plan the releases in project management.[^pam][^guidelines]
4. Keep requirements, architecture, design and verification traceable both ways, and check that they also agree.[^pam]
5. Give quality assurance to people who can judge the work independently.[^pam]
6. Assess, then prioritize the improvement actions by how effective they are.[^guidelines]

**Our reading:** a team outside the car industry can borrow the traceability and the two-way check without seeking a rating.

## How it goes wrong

- **Requirements live only in tasks.** The guideline describes projects that manage them only inside tasks or change requests. In its example, what a feature must do can be found at the end only by assessing all of its tasks.[^guidelines]
- **Missing software architecture.** The guideline names it among findings often seen in assessments of agile projects, and says it is not specific to agile development.[^guidelines]
- **Plans that do not match the release.** When planning evidence such as sprint plans shows significant gaps against release planning, the guideline has assessors downrate indicators of project management and product release.[^guidelines]
- **Our reading:** watch for documents first written in the weeks before an assessment and read by nobody on the team.

## Problems it addresses

* `process-inconsistent`: **Our reading:** One set of processes and one rating scale let assessors determine capability process by process, to improve a project or to evaluate a supplier.[^guidelines]
* `compliance-evidence`: **Our reading:** Its base practices ask a project to establish traceability between requirements, designs and verification measures, which is the record an auditor asks to follow.[^pam]

## Problems it is named as not solving

* `building-unwanted-things`: **Our reading:** Ratings judge how capably processes are performed, and no rating says that anyone wants the product.
* `requirements-unstatable`: **Our reading:** The model has a process for eliciting stakeholder requirements, SYS.1, which names direct input from stakeholders and document review, and leaves the technique for finding out what people need to the project.[^pam]

## The rows the chooser weighs

* Fits `audit=traceability-required`: **Our reading:** Base practices ask for traceability between requirements, designs and verification, which supports consistency and impact analysis.[^pam]
* Fits `team-count=several`: **Our reading:** A supplier chain can be assessed against one reference model, one project at a time.
* Strains `requirements=evolving`: **Our reading:** Each change has to reach a maintained set of requirements, because the guideline warns that requirements kept only in change requests or tasks give no overview.[^guidelines]
* Strains `team-count=one`: **Our reading:** The recommended scope includes independent quality assurance, three other support processes and project management, which is much for one small team.[^guidelines]

## Relations

* this derived-from [ISO/IEC/IEEE 12207 Software life cycle processes](iso-iec-ieee-12207-software-life-cycle-processes.md): The process reference model was developed on the basis of ISO/IEC 12207 and tailored to the automotive industry.
* this used-with [V-model (Vee model)](v-model.md): The annex shows system engineering processes in a V with domain processes plugged in below, and the model itself prescribes no order of work.
* this confused-with [Capability Maturity Model Integration](capability-maturity-model-integration.md): Both rate capability on levels, but CMMI also rates an organization's maturity, and Automotive SPICE has no level for a project or company.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^pam]: VDA Working Group 13 (2026). [Automotive SPICE® Process Assessment / Reference Model](https://vda-qmc.de/wp-content/uploads/2026/09/Automotive-SPICE-PAM-v41.pdf). Primary source, accessed 2026-12-27.

[^guidelines]: German Association of the Automotive Industry (VDA) (2026). [Automotive SPICE® Guidelines: Process assessment using the Automotive SPICE® PAM 4.1](https://vda-qmc.de/wp-content/uploads/2026/03/ASPICE_BGB_2.1_Yellow-Volume_final-2.pdf). Primary source, accessed 2026-12-27.

[^vda-page]: VDA Quality Management Center (n.d.). [Automotive SPICE®](https://vda-qmc.de/en/automotive-spice/). Primary source, accessed 2026-12-27.

[^noureldin-2021]: Menna Noureldin, Atef Ghalwash, Laila Abd-Ellatif, Mohamed ElGazzar (2021). [Blending agile methodologies to support automotive SPICE compliance](https://doi.org/10.1002/smr.2391). Field study or report, accessed 2026-12-27.

[^agile-re-2024]: Amna Pir Muhammad, Eric Knauss, Odzaya Batsaikhan, Nassiba El Haskouri, Yi-Chun Lin, Alessia Knauss (2024). [Defining Requirements Strategies in Agile: A Design Science Research Study](https://arxiv.org/abs/2405.18847). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
