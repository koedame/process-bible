---
type: Process
title: ISO/IEC/IEEE 29119 Software testing
description: An international series of standards on software testing that covers test processes, test documentation and test design techniques.
x-pb-id: iso-iec-ieee-29119-software-testing
x-pb-aliases: ["ISO/IEC 29119", "ISO 29119"]
x-pb-kind: standard
x-pb-layer: building-quality
x-pb-origin:
  by: [ISO, IEC, IEEE]
  year: 2013
  source: iso-data
x-pb-relations:
  - to: exploratory-testing
    type: used-with
    note: The convenor of the working group wrote that the 2013 standards had been written so that teams using exploratory testing were not excluded from complying.
x-pb-solves:
  - problem: process-inconsistent
    how: In the 2013 edition, an organizational test process keeps a test policy and strategy that typically apply across projects.
    evidence: origin
    source: reid-2013
  - problem: test-coverage-unknown
    how: The 2013 processes ask for a risk-based test plan and a documented trace from test procedures back to the test basis.
    evidence: origin
    source: reid-2013
  - problem: compliance-evidence
    how: The 2013 edition requires a documented trace from test procedures back to the requirements they come from.
    evidence: origin
    source: reid-2013
x-pb-does-not-solve:
  - problem: one-size-process
    how: Organizations asked about a working draft found it too detailed in places and without a road for adopting it in steps.
    evidence: field
    source: kasurinen-2011
  - problem: defects-found-late
    how: The 2013 edition defines no process for carrying out reviews or other static testing, although its test plans are expected to consider them.
    evidence: reading
    source: reid-2013
x-pb-fit:
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: The convenor of the working group wrote that a standard specified in a contract can define requirements, depending on the users.
    evidence: origin
    source: reid-2013
  - when: { audit: traceability-required }
    effect: fits
    why: The 2013 test design process requires documented traceability back to the test basis.
    evidence: origin
    source: reid-2013
  - when: { team-count: one }
    effect: strains
    why: Three layers of process ask one small team to act as organization, project and tester at once.
    evidence: reading
  - when: { requirements: evolving }
    effect: strains
    why: Plans and trace links have to be redone each time the requirements move.
    evidence: reading
x-pb-ai-era:
  status: changed
  summary: ISO published a report in 2020 and a specification in 2025 on testing AI systems, the second applying the 29119 series to them.
  source: iso-data
x-pb-sources:
  - key: iso-data
    title: "ISO Open Data, deliverables metadata (the records for ISO/IEC/IEEE 29119-1 to 29119-5 in their editions, ISO/IEC TR 29119-6:2021, ISO/IEC TR 29119-11:2020 and ISO/IEC TS 42119-2:2025)"
    author: ISO
    year: 2026
    url: https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv
    kind: primary
    accessed: 2026-12-27
  - key: reid-2013
    title: "ISO/IEC/IEEE 29119: The New International Software Testing Standards"
    author: Stuart Reid
    year: 2013
    url: https://www.stureid.info/wp-content/uploads/2015/08/ISO-29119-The-New-International-Software-Testing-Standards.pdf
    kind: primary
    accessed: 2026-12-27
  - key: kasurinen-2011
    title: "Software Test Process Development (doctoral dissertation, Lappeenranta University of Technology)"
    author: Jussi Kasurinen
    year: 2011
    url: https://lutpub.lut.fi/handle/10024/72458
    kind: field
    accessed: 2026-12-27
  - key: grossmann-2019
    title: "A Taxonomy to Assess and Tailor Risk-based Testing in Recent Testing Standards"
    author: [Jürgen Großmann, Michael Felderer, Johannes Viehmann, Ina Schieferdecker]
    year: 2019
    url: https://arxiv.org/abs/1905.10676
    kind: commentary
    accessed: 2026-12-27
  - key: christie-2015
    title: "ISO 29119: Why is the Debate One-Sided?"
    author: James Christie
    year: 2015
    url: https://clarotesting.wordpress.com/2015/03/10/iso-29119-why-is-the-debate-one-sided/
    kind: commentary
    accessed: 2026-12-27
  - key: christie-2016
    title: "Why ISO 29119 is a flawed quality standard"
    author: James Christie
    year: 2016
    url: https://clarotesting.wordpress.com/2016/04/07/why-iso-29119-is-a-flawed-quality-standard/
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: { none: "A standard states requirements and recommendations; start from the activities and apply them inside the way of working you already use." }
x-pb-reviewed: 2026-12-27
---
ISO/IEC/IEEE 29119 is a series of standards on software testing. It covers test processes, the documents they produce and test design techniques.[^iso-data] The standard texts were not opened for this page: editions and scope come from ISO's open data, and the contents mostly from the working group convenor's account of the 2013 editions.[^reid-2013]

## At a glance

![Three layers on a time axis: a test policy and strategy line for the whole organization, a project line from test plan to completion report, and three short test cycles below, with arrows carrying rules down and measures and feedback up](iso-iec-ieee-29119-software-testing.svg)

The picture is schematic. It follows the three layers of test processes in the 2013 edition of Part 2: one organizational process, test management processes for a project and dynamic test processes.[^reid-2013] Policy and strategy come down to each project. The test plan and control directives go on to the testing and test measures come back, while feedback on the organizational documents goes up.[^reid-2013]

Records of use beyond the standard's authors are thin. The one study of organizations opened for this page is a Finnish doctoral thesis that examined a working draft, before any part was published.[^kasurinen-2011]

## Words used here

| Word | What it means here |
|---|---|
| Test policy | A short document that sets the scope of testing and its principles and high-level objectives for the whole organization.[^reid-2013] |
| Organizational test strategy | A technical document that defines the testing practice expected on all projects in the organization.[^reid-2013] **Our reading:** elsewhere "test strategy" can mean one project's plan. |
| Test basis | **Our reading:** whatever the tests are derived from and traced to, such as a requirement. |
| Static testing | **Our reading:** examining work without running the software, for example by review. The 2013 edition's process model had no static test processes.[^reid-2013] |
| Completion criterion | **Our reading:** the condition, set in advance, that says when a piece of testing is enough. |

## Where it comes from

ISO approved the proposal in May 2007 and formed a new working group, WG26, because its software and systems engineering subcommittee had none with testing expertise. IEEE and BSI donated four of their standards as source documents: IEEE 829, IEEE 1008, BS 7925-1 and BS 7925-2.[^reid-2013] Stuart Reid was the working group's convenor.[^christie-2015]

Reid's case for the series was that existing standards overlapped and appeared to contradict one another. He also pointed to gaps: nothing useful on testing at the organizational level, on test management or on non-functional testing.[^reid-2013]

ISO's records date the first three parts to 29 August 2013.[^iso-data] The current editions are these:[^iso-data]

| Part | Subject | First edition | Current edition |
|---|---|---|---|
| 1 | General concepts | 2013 | 2022 |
| 2 | Test processes | 2013 | 2021 |
| 3 | Test documentation | 2013 | 2021 |
| 4 | Test techniques | 2015 | 2021 |
| 5 | Keyword-driven testing | 2016 | 2024 |

Technical reports sit beside the parts, among them Part 6 on agile projects (2021) and Part 11 on testing AI-based systems (2020).[^iso-data] The dates, edition links and scope statements come from the ISO Open Data deliverables metadata, made available by ISO under the [ODC Attribution License (ODC-By) 1.0](https://opendatacommons.org/licenses/by/1-0/).

The series was contested. In August 2014 the Stop 29119 campaign and petition started at the conference of the Association for Software Testing in New York.[^christie-2015][^christie-2016]

## What it solves

- **Every project testing its own way.** The organizational test process creates and maintains documents such as the test policy and the organizational test strategy, which typically apply across projects.[^reid-2013]
- **No stated basis for what was tested.** The 2013 edition mandates a risk-based approach: risks set the order of testing and help choose techniques and completion criteria. Risks left untested can then be reported.[^reid-2013]
- **Test records with no common shape.** In the 2013 edition, Part 3 gave templates for test documents. Users could combine, break up or rename them, as long as the required content was documented to the same level.[^reid-2013]
- **Techniques that mean different things to different people.** Part 4 defines test design techniques for use in the test design process of Part 2.[^iso-data]

## What it does not solve

- **How to analyze risk.** The 2013 edition requires a risk-based approach and does not say how to do the analysis. Reid wrote that the standard cannot by itself fix weak risk-based testing.[^reid-2013]
- **Static testing.** There was no consensus in the working group or its parent subcommittee to include it in the 2013 processes. Test plans written under the edition were still expected to consider it, and Reid wrote that the next version would address it.[^reid-2013] **Our reading:** a team using that edition takes [code review](code-review.md) or [Fagan inspection](fagan-inspection.md) from elsewhere.
- **The road in.** Organizations asked about a working draft had trouble seeing how to bring its concepts into the process they already had.[^kasurinen-2011]
- **Our reading:** it does not show that software gets better. No study read for this page compared organizations that apply a published edition with ones that do not.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A contract or customer names the standard | fits | Reid writes of standards in general: they are guidelines unless mandated, and one specified in a contract can define requirements, depending on the users.[^reid-2013] |
| Traceability is required | fits | The 2013 test design process requires documented traceability to the test basis.[^reid-2013] |
| Many projects in one organization | fits | Organizational documents typically apply across projects, and dissimilar programs may have their own.[^reid-2013] |
| One small team | strains | **Our reading:** one group has to fill the organization, project and tester layers itself. |
| Requirements keep changing | strains | **Our reading:** plans and trace links have to be redone. ISO publishes agile guidance as Part 6.[^iso-data] |

## Strengths and weaknesses

- Reid, the working group's convenor, describes the series as generic and not tied to a life cycle, so sequential, iterative and agile projects can use it.[^reid-2013] ISO's scope statement for the 2021 process part says it applies to testing in all life cycle models.[^iso-data] Both are the publishers' side describing their own work, not a result from projects that used it.
- **Strength:** asked about the working draft, organizations judged the overall concept feasible and saw no major component missing.[^kasurinen-2011]
- **Weakness:** the thesis concludes that the draft's model was overly detailed in roles and activities, and top heavy. Many duties it gave upper management were carried out at project management level, or less systematically.[^kasurinen-2011]
- **Weakness:** a 2019 analysis of testing standards, the 2013 process part among them, found that they stayed mostly abstract about implementation and often gave no concrete guidance on how to define, adapt or assess a risk-based approach.[^grossmann-2019]
- **Our reading:** the process outlines may leave readers asking who does what. Reid notes that the 2013 descriptions followed an ISO format whose structure has no description of who performs an activity.[^reid-2013]

The same thesis surveyed 31 organizations. Those that saw themselves as following the model's concepts were also more confident in their product's quality.[^kasurinen-2011] Both answers are self-assessments, so this shows no cause. One paper in the thesis also says one of its authors was a member of the ISO working group.[^kasurinen-2011] **Our reading:** the study is therefore not fully independent of the standard.

## How it goes wrong

- **The layers blur in practice.** In the organizations studied, the boundaries between levels and roles were looser than the model draws them.[^kasurinen-2011] **Our reading:** a sign is a test policy that nobody on a project has read.
- **The documents become the job.** A critic argued that the standard sets out mechanism, centered on documents, without the purpose of testing, so that teams attend to compliance.[^christie-2016] This is a warning, not an observed case.
- **An auditor reads it as the rule book.** The same critic expected regulators and auditors to take it as the definition of acceptable testing. The example given concerns an older standard: a US audit office checked the HealthCare.gov project against IEEE 829.[^christie-2016]
- **Risk is looked at too narrowly.** Writing about projects that use risk-based testing in general, Reid named ways it falls short: it leaves out the organizational test strategy, is not the basis for planning across the life cycle, is not tied into the organization's wider risk management, or ignores risks to the testing itself.[^reid-2013]

## How to adopt it

Step 1 is our reading. Steps 2 to 6 follow Reid's account of the 2013 editions.

1. Find out whether a contract or regulator asks you to claim conformance. If so, work from the standard texts and not from a summary.
2. Write a test policy of about two pages if the organization has none. Reid describes it as a short document that executives can read.[^reid-2013]
3. For one project, list the product risks and write a test plan that answers them.[^reid-2013]
4. Name a design technique and a completion criterion for each part of that plan.[^reid-2013]
5. Keep a trace from each test procedure to the requirement it checks.[^reid-2013]
6. Close with a completion report that says which risks are still untested.[^reid-2013]

## How it relates

Reid wrote that the 2013 standards had been written so that teams using [exploratory testing](exploratory-testing.md) were not excluded from complying.[^reid-2013] Christie cites another critic, Huib Schoots, who argued that a close reading showed the writers did not understand it at all.[^christie-2015]

## What changes with AI

The AI-related documents read for this page concern testing AI systems, not testing with AI.[^iso-data]

- A 2020 technical report describes the challenges of testing AI-based systems. It names as the main one the test oracle problem: testers find it hard to determine expected results.[^iso-data]
- A 2025 technical specification gives requirements and guidance on applying the 29119 series to testing AI systems, using a risk-based approach.[^iso-data]
- **Our reading:** nothing read for this page deals with tests that AI tools write. A team that uses them still has to check that each test traces to something it was meant to show.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^iso-data]: ISO (2026). [ISO Open Data, deliverables metadata (the records for ISO/IEC/IEEE 29119-1 to 29119-5 in their editions, ISO/IEC TR 29119-6:2021, ISO/IEC TR 29119-11:2020 and ISO/IEC TS 42119-2:2025)](https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv). Primary source, accessed 2026-12-27.

[^reid-2013]: Stuart Reid (2013). [ISO/IEC/IEEE 29119: The New International Software Testing Standards](https://www.stureid.info/wp-content/uploads/2015/08/ISO-29119-The-New-International-Software-Testing-Standards.pdf). Primary source, accessed 2026-12-27.

[^kasurinen-2011]: Jussi Kasurinen (2011). [Software Test Process Development (doctoral dissertation, Lappeenranta University of Technology)](https://lutpub.lut.fi/handle/10024/72458). Field study or report, accessed 2026-12-27.

[^grossmann-2019]: Jürgen Großmann, Michael Felderer, Johannes Viehmann, Ina Schieferdecker (2019). [A Taxonomy to Assess and Tailor Risk-based Testing in Recent Testing Standards](https://arxiv.org/abs/1905.10676). Commentary, accessed 2026-12-27.

[^christie-2015]: James Christie (2015). [ISO 29119: Why is the Debate One-Sided?](https://clarotesting.wordpress.com/2015/03/10/iso-29119-why-is-the-debate-one-sided/). Commentary, accessed 2026-12-27.

[^christie-2016]: James Christie (2016). [Why ISO 29119 is a flawed quality standard](https://clarotesting.wordpress.com/2016/04/07/why-iso-29119-is-a-flawed-quality-standard/). Commentary, accessed 2026-12-27.
