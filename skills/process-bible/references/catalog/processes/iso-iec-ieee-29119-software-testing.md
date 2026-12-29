# ISO/IEC/IEEE 29119 Software testing

`iso-iec-ieee-29119-software-testing` · standard · Building it right · also called ISO/IEC 29119, ISO 29119

An international series of standards on software testing that covers test processes, test documentation and test design techniques.

* This page as Markdown: https://process-bible.koeda.me/processes/iso-iec-ieee-29119-software-testing.md
* Origin: ISO, IEC, IEEE, 2013
* Starter kit: nothing to start: A standard states requirements and recommendations; start from the activities and apply them inside the way of working you already use.
* With AI (changed): ISO published a report in 2020 and a specification in 2025 on testing AI systems, the second applying the 29119 series to them.[^iso-data]

## Words used here

| Word | What it means here |
|---|---|
| Test policy | A short document that sets the scope of testing and its principles and high-level objectives for the whole organization.[^reid-2013] |
| Organizational test strategy | A technical document that defines the testing practice expected on all projects in the organization.[^reid-2013] **Our reading:** elsewhere "test strategy" can mean one project's plan. |
| Test basis | **Our reading:** whatever the tests are derived from and traced to, such as a requirement. |
| Static testing | **Our reading:** examining work without running the software, for example by review. The 2013 edition's process model had no static test processes.[^reid-2013] |
| Completion criterion | **Our reading:** the condition, set in advance, that says when a piece of testing is enough. |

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

## How to adopt it

Step 1 is our reading. Steps 2 to 6 follow Reid's account of the 2013 editions.

1. Find out whether a contract or regulator asks you to claim conformance. If so, work from the standard texts and not from a summary.
2. Write a test policy of about two pages if the organization has none. Reid describes it as a short document that executives can read.[^reid-2013]
3. For one project, list the product risks and write a test plan that answers them.[^reid-2013]
4. Name a design technique and a completion criterion for each part of that plan.[^reid-2013]
5. Keep a trace from each test procedure to the requirement it checks.[^reid-2013]
6. Close with a completion report that says which risks are still untested.[^reid-2013]

## How it goes wrong

- **The layers blur in practice.** In the organizations studied, the boundaries between levels and roles were looser than the model draws them.[^kasurinen-2011] **Our reading:** a sign is a test policy that nobody on a project has read.
- **The documents become the job.** A critic argued that the standard sets out mechanism, centered on documents, without the purpose of testing, so that teams attend to compliance.[^christie-2016] This is a warning, not an observed case.
- **An auditor reads it as the rule book.** The same critic expected regulators and auditors to take it as the definition of acceptable testing. The example given concerns an older standard: a US audit office checked the HealthCare.gov project against IEEE 829.[^christie-2016]
- **Risk is looked at too narrowly.** Writing about projects that use risk-based testing in general, Reid named ways it falls short: it leaves out the organizational test strategy, is not the basis for planning across the life cycle, is not tied into the organization's wider risk management, or ignores risks to the testing itself.[^reid-2013]

## Problems it addresses

* `process-inconsistent`: In the 2013 edition, an organizational test process keeps a test policy and strategy that typically apply across projects. (the proposer's own material)[^reid-2013]
* `test-coverage-unknown`: The 2013 processes ask for a risk-based test plan and a documented trace from test procedures back to the test basis. (the proposer's own material)[^reid-2013]
* `compliance-evidence`: The 2013 edition requires a documented trace from test procedures back to the requirements they come from. (the proposer's own material)[^reid-2013]

## Problems it is named as not solving

* `one-size-process`: Organizations asked about a working draft found it too detailed in places and without a road for adopting it in steps. (a study or report)[^kasurinen-2011]
* `defects-found-late`: **Our reading:** The 2013 edition defines no process for carrying out reviews or other static testing, although its test plans are expected to consider them.[^reid-2013]

## The rows the chooser weighs

* Fits `work-type=fixed-scope-contract`: The convenor of the working group wrote that a standard specified in a contract can define requirements, depending on the users. (the proposer's own material)[^reid-2013]
* Fits `audit=traceability-required`: The 2013 test design process requires documented traceability back to the test basis. (the proposer's own material)[^reid-2013]
* Strains `team-count=one`: **Our reading:** Three layers of process ask one small team to act as organization, project and tester at once.
* Strains `requirements=evolving`: **Our reading:** Plans and trace links have to be redone each time the requirements move.

## Relations

* this used-with [Exploratory testing](exploratory-testing.md): The convenor of the working group wrote that the 2013 standards had been written so that teams using exploratory testing were not excluded from complying.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^iso-data]: ISO (2026). [ISO Open Data, deliverables metadata (the records for ISO/IEC/IEEE 29119-1 to 29119-5 in their editions, ISO/IEC TR 29119-6:2021, ISO/IEC TR 29119-11:2020 and ISO/IEC TS 42119-2:2025)](https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv). Primary source, accessed 2026-12-27.

[^reid-2013]: Stuart Reid (2013). [ISO/IEC/IEEE 29119: The New International Software Testing Standards](https://www.stureid.info/wp-content/uploads/2015/08/ISO-29119-The-New-International-Software-Testing-Standards.pdf). Primary source, accessed 2026-12-27.

[^kasurinen-2011]: Jussi Kasurinen (2011). [Software Test Process Development (doctoral dissertation, Lappeenranta University of Technology)](https://lutpub.lut.fi/handle/10024/72458). Field study or report, accessed 2026-12-27.

[^grossmann-2019]: Jürgen Großmann, Michael Felderer, Johannes Viehmann, Ina Schieferdecker (2019). [A Taxonomy to Assess and Tailor Risk-based Testing in Recent Testing Standards](https://arxiv.org/abs/1905.10676). Commentary, accessed 2026-12-27.

[^christie-2016]: James Christie (2016). [Why ISO 29119 is a flawed quality standard](https://clarotesting.wordpress.com/2016/04/07/why-iso-29119-is-a-flawed-quality-standard/). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
