# DO-178C Software Considerations in Airborne Systems and Equipment Certification

`do-178c-software-considerations-in-airborne-systems-and-equipment-certification` · standard · The whole effort · also called DO-178C, ED-12C, RTCA DO-178

Guidance for developing airborne software, with objectives to satisfy and evidence to show, scaled by what a software failure could do to the aircraft.

* This page as Markdown: https://process-bible.koeda.me/processes/do-178c-software-considerations-in-airborne-systems-and-equipment-certification.md
* Origin: RTCA, EUROCAE, 2011
* Starter kit: nothing to start: A standard sold by its publishers, applied through an agreement with a certification authority; start from the software level and the plans for your own project.
* With AI (re-evaluated): A 2021 paper argues that low-criticality (Level D) machine-learning software can meet all the objectives under stated assumptions, while a trained model cannot meet the traceability objectives.[^dmitriev-2021]

## Words used here

| Word | What it means here |
|---|---|
| Objective | Something the applicant has to satisfy, with evidence that shows it was satisfied.[^faa-ac] |
| Means of compliance | A way of showing an authority that a regulation is met. The FAA recognizes DO-178C as one acceptable way, not the only one.[^faa-ac] |
| High-level requirements | Software requirements refined from the system requirements.[^explicate-78] |
| Low-level requirements | Requirements refined from the high-level requirements.[^explicate-78] **Our reading:** other methods might call this detailed design. |
| Independence | For verification, the person who checks an item is not the one who developed it. This wording comes from a report on DO-178B.[^hayhurst-1999] |

## What it solves

- **No agreed way to show an authority that software is acceptable.** The circular asks an applicant to satisfy all objectives of the assigned level and to develop the data that shows it. The FAA may ask for that data.[^faa-ac]
- **Testing whose reach nobody can state.** One preprint describes requirements-based testing with structural coverage that rises by level: statement coverage at C, decision coverage at B, and modified condition/decision coverage (MC/DC) at A.[^umer-2025]
- **The same weight for every function.** A NASA paper counts 71 objectives at Level A and 26 at Level D.[^holloway-2013]
- **Old approved software with no path forward.** The circular sets out how to modify or reuse software approved under DO-178, DO-178A or DO-178B.[^faa-ac]

## What it does not solve

- **Wrong system requirements.** The requirements given to software are developed outside DO-178C. A NASA analysis warns that if they are bad, software that follows the guidance may implement them faithfully, faults included.[^explicate-78]
- **Deciding how critical the software is.** A separate system safety assessment sets the level. If software that could cause a catastrophic failure is assigned Level D, critical errors are more likely to be introduced and missed.[^explicate-78]
- **Saying why each objective is there.** A NASA paper says the text gives "little or no rationale" for how an objective contributes to the purpose, and that the companion document DO-248C adds a rationale section.[^holloway-2013] A later report by the same researcher and a colleague says the committee broadly agreed that nearly all objectives were needed, but little on the specific reasons. Agreement was weaker still on reasons for assigning objectives to levels.[^explicate-78]
- **Choosing a life cycle.** **Our reading:** the guidance is stated as objectives, so a team still has to choose its own order of work. A 2021 paper lists waterfall, agile and model-based design as workflows that can satisfy the development objectives.[^dmitriev-2021]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Airborne software that needs type certification or TSO authorization (a US approval of equipment) | fits | It is a means of compliance the FAA recognizes for exactly this.[^faa-ac] |
| An authority will sample traceability | fits | The 2018 FAA order gives tracing from system requirements through to test results as an example of what a review may sample.[^order-8110-49a] |
| Short releases, many of them | strains | A 2025 preprint says traceability evidence is mostly produced by hand at the end of a project, and presents tools to generate it continuously.[^ribeiro-2025] |
| Developers who write their own requirements, with no system process behind them | strains | A NASA analysis says such a community "would not be well-served by adopting DO-178C alone".[^explicate-78] |
| Code accepted from a language model with little review | strains | A 2026 preprint judges this "unsuitable in its present form" where traceable evidence is mandatory.[^wei-2026] |

## Strengths and weaknesses

A NASA researcher wrote in 2013, about the predecessor DO-178B, that "no fatal commercial aircraft accident" had been attributed to a software error.[^holloway-2013] A 2016 FAA research report says DO-178B and its ground-systems counterpart "have helped ensure" systems of high integrity with excellent operational histories.[^heimdahl-2016] **Our reading:** neither statement isolates the effect of the standard.

- **Weakness: cost.** The 2016 report says the cost of complying with DO-178B is generally high. The standards it reviewed offered no better process.[^heimdahl-2016]
- **Weakness: uneven interpretation.** In a 1999 NASA survey about DO-178B, 39 of 52 respondents who had dealt with several FAA certification offices reported inconsistent guidance, interpretations or requirements between them within the past three years.[^hayhurst-1999]
- **Independence: cost and value.** In the same survey, 82% of those answering rated the independence rules extremely or somewhat valuable. Of those able to estimate, 47% called the added development cost substantial, and 43.5% negligible or small.[^hayhurst-1999]

## How to adopt it

**Our reading:** you cannot adopt a small piece and claim compliance, but you can prepare in this order.

1. Get the software level from the system safety assessment, and write down which failure conditions led to it.[^faa-ac]
2. Obtain the standard, and list the objectives that apply at your level, with those that need independence.
3. Write the Plan for Software Aspects of Certification, and agree it with the certification authority.[^order-8110-49]
4. Set up traceability and configuration control before the first requirement is written.
5. Ask for the authority's involvement early. The 2018 order says to determine the authority's level of involvement as soon as possible in the life cycle.[^order-8110-49a]

## How it goes wrong

- **Code shaped to pass coverage.** The 2016 report warns that a contractor can, knowingly or not, shape code so that MC/DC is easier to reach, and the tests may then be very inefficient. It recommends that reviewers look at how MC/DC test cases were derived.[^heimdahl-2016]
- **Evidence left to the end.** A 2025 preprint says traceability is mostly manual work done at the end of a project. Its authors present tools that generate the documentation continuously.[^ribeiro-2025] **Our reading:** the sign is a trace table that nobody can open until an audit is near.
- **Independence misunderstood.** For DO-178B, independence of verification means a different person from the one who developed the item. A NASA survey report of 1999 says some participants at an earlier industry workshop were unclear about the term. In the survey itself, about 86% of those answering knew its meaning.[^hayhurst-1999]
- **Reading the four reviews as fixed.** The 2003 order says a project may combine reviews or need more.[^order-8110-49] Order 8110.49A of 2018 keeps a software review process and does not name the four.[^order-8110-49a] **Our reading:** agree the reviews with the authority at the start.

## Problems it addresses

* `compliance-evidence`: **Our reading:** It ties each objective to evidence that shows the objective was met, and the FAA asks applicants to develop that data for every objective of the assigned level.[^faa-ac]
* `test-coverage-unknown`: **Our reading:** It asks for tests against requirements and, at higher levels, measures how much of the code structure those tests reached.[^umer-2025]
* `one-size-process`: **Our reading:** The number of objectives and the independence they need rise with what a software failure could do, so minor functions carry far less than flight-critical ones.[^explicate-78]

## Problems it is named as not solving

* `wrong-requirements-built-faithfully`: It relies on system requirements made outside it, and a NASA analysis warns that following it with bad requirements may yield a correct implementation of them. (a study or report)[^explicate-78]

## The rows the chooser weighs

* Fits `audit=traceability-required`: **Our reading:** An authority may review the life cycle data and sample traceability from system requirements through code to test results.[^order-8110-49a]
* Strains `release-cadence=continuous`: A 2025 preprint says traceability evidence is mostly produced by hand at the end of a project, which blocks efforts to work in agile iterations. (a study or report)[^ribeiro-2025]
* Strains `who-writes-code=mostly-agents`: A 2026 preprint judges code accepted from a language model with minimal review unsuitable, in that form, where standards such as DO-178C demand traceable evidence. (a study or report)[^wei-2026]

## Relations

* this used-with [V-model (Vee model)](v-model.md): A 2025 preprint by one author describes a company that developed DAL A flight control software on a V-model under DO-178C before it tried Scrum.
* this used-with [Scrum](scrum.md): The same preprint reports a Scrum framework, with added roles and independent testing, used for a DAL A autopilot project.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^faa-ac]: Federal Aviation Administration (2017). [AC 20-115D, Airborne Software Development Assurance Using EUROCAE ED-12( ) and RTCA DO-178( )](https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_20-115D.pdf). Primary source, accessed 2026-12-27.

[^order-8110-49]: Federal Aviation Administration (2003). [Order 8110.49, Software Approval Guidelines](https://www.faa.gov/documentLibrary/media/Order/FAA_Order_8110.49.pdf). Primary source, accessed 2026-12-27.

[^order-8110-49a]: Federal Aviation Administration (2018). [Order 8110.49A, Software Approval Guidelines](https://www.faa.gov/documentLibrary/media/Order/FAA_Order_8110.49A.pdf). Primary source, accessed 2026-12-27.

[^holloway-2013]: C. Michael Holloway (2013). [Making the Implicit Explicit: Towards An Assurance Case for DO-178C](https://ntrs.nasa.gov/api/citations/20140002745/downloads/20140002745.pdf). Commentary, accessed 2026-12-27.

[^explicate-78]: C. Michael Holloway, Patrick J. Graydon (2018). [Explicate '78: Assurance Case Applicability to Digital Systems (DOT/FAA/TC-17/67)](https://www.faa.gov/sites/faa.gov/files/aircraft/air_cert/design_approvals/air_software/TC-17-67.pdf). Field study or report, accessed 2026-12-27.

[^hayhurst-1999]: Kelly J. Hayhurst, Cheryl A. Dorsey, John C. Knight, Nancy G. Leveson, G. Frank McCormick (1999). [Streamlining Software Aspects of Certification: Report on the SSAC Survey (NASA/TM-1999-209519)](https://ntrs.nasa.gov/api/citations/19990070314/downloads/19990070314.pdf). Field study or report, accessed 2026-12-27.

[^heimdahl-2016]: Mats Heimdahl, Nancy Leveson, Julie Redler, Melanie Felton, Grady Lee (2016). [Software Assurance Approaches, Considerations, and Limitations: Final Report (DOT/FAA/TC-15/57)](https://www.faa.gov/sites/faa.gov/files/aircraft/air_cert/design_approvals/air_software/TC-15-57.pdf). Field study or report, accessed 2026-12-27.

[^umer-2025]: Malik Muhammad Umer (2025). [A Practical Implementation of Customized Scrum-Based Agile Framework in Aerospace Software Development Under DO-178C Constraints (preprint)](https://arxiv.org/abs/2511.14215). Field study or report, accessed 2026-12-27.

[^ribeiro-2025]: J. Eduardo Ferreira Ribeiro, Mário Zenha-Rela, João Gabriel Silva (2025). [From Waterfallish Aerospace Certification onto Agile Certifiable Iterations (preprint)](https://arxiv.org/abs/2503.04265). Field study or report, accessed 2026-12-27.

[^dmitriev-2021]: Konstantin Dmitriev, Johann Schumann, Florian Holzapfel (2021). [Toward Certification of Machine-Learning Systems for Low Criticality Airborne Applications](https://ntrs.nasa.gov/api/citations/20210019093/downloads/main.pdf). Field study or report, accessed 2026-12-27.

[^wei-2026]: Ran Wei, Le Zhu, Haochi Wang, Jim Woodcock, Fang Yan, Simon Foster, Xiangyang Ji (2026). [Formal-Method-Guided Vibe Coding: Closing the Verification Loop on AI-Generated Safety-Critical Software Through Model-Driven Engineering (preprint)](https://arxiv.org/abs/2606.22413). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
