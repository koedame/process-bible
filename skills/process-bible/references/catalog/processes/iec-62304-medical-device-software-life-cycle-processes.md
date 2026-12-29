# IEC 62304 Medical device software life cycle processes

`iec-62304-medical-device-software-life-cycle-processes` · standard · The whole effort · also called IEC 62304, EN 62304

An international standard for developing and maintaining medical device software, in which a safety class decides how many of its requirements apply.

* This page as Markdown: https://process-bible.koeda.me/processes/iec-62304-medical-device-software-life-cycle-processes.md
* Origin: IEC, 2006
* Starter kit: nothing to start: A standard states requirements; classify the software first, then apply the activities inside the way of working you already use.
* With AI (no-change-reported): IEC's product page for edition 1.1, the consolidated text of 2015, does not mention AI.[^iec-2015]

## Words used here

| Word | What it means here |
|---|---|
| Software system | Software in the device that is assigned a safety class and can be split into software items.[^langberg-2025] |
| Item | Short for software item, a part of a software system. An item takes the class of the item it was split from, unless a documented rationale shows it is segregated.[^langberg-2025] |
| SOUP | Software of unknown provenance, such as third-party components. Risk management has to cover it.[^hoess-2014] |
| Validation | **Our reading:** the check that the finished medical device serves its intended use. IEC places it outside this standard.[^iec-2015] |
| Harmonised | **Our reading:** listed by the European Commission under a given EU law. A standard harmonised under an earlier law need not be on the list of the current one. |

## What it solves

- **Evidence assembled after the fact.** A central demand is traceability between software requirements, including risk mitigations, and system testing.[^hoess-2014]
- **One weight of process for all software.** The class sets which requirements apply. The step from A to B is much larger than the step from B to C in the vendor's table.[^openreg-mapping] The radiotherapy authors, whose tool was class B, also say class A and class B differ greatly in time and cost.[^hoess-2014]
- **Defects and changes after release.** Maintenance and problem resolution are processes of their own, for updates, patches and errors found after release.[^hoess-2014]
- **Risk in software, including other people's.** The standard requires risk management to ISO 14971, and third-party software of unknown provenance (SOUP) falls under it too.[^hoess-2014]

## What it does not solve

- **Whether the device works for patients.** IEC says validation and final release of the medical device are outside the standard.[^iec-2015]
- **Which life cycle to follow.** The pilot authors say no specific development model, such as the V-model or waterfall, is requested.[^hoess-2014]
- **Security on its own.** A review says IEC 81001-5-1 complements this standard from a cybersecurity point of view.[^arandia-2022]
- **Our reading:** it does not guarantee that the risk analysis finds every hazard. The pilot had to update its software months after first release, for a hazard its initial risk analysis had missed.[^hoess-2014]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Regulators expect traceable records | fits | **Our reading:** traceability from requirements and risk mitigations to tests is a central demand.[^hoess-2014] |
| One small team, new to the standard | strains | The pilot found the initial effort significant and qualified staff necessary, and concluded that a small team with limited resources in a clinical setting can still develop small and medium-sized medical software to the standard.[^hoess-2014] |
| Cloud services and continuous releases in the EU | strains | An industry-experience paper says cloud services treated as SOUP bring several clauses into play, which it calls a big challenge. It also says continuous deployment conflicts with the EU regulatory framework and Notified Body practice on approving changes. Small bug fixes can follow modern practice, it says, but new safety or clinical performance features need approval.[^granlund-2021] |

## Strengths and weaknesses

- **Strength:** the burden follows the risk. A system can be split into items with their own classes, if the manufacturer documents how they are segregated.[^langberg-2025]
- **Our reading:** part of the start-up work pays off again. The pilot authors say their software tools can be reused in later projects, as can many process descriptions if drafted generically enough.[^hoess-2014]
- **Our reading:** getting started is costly. In the pilot, realizing the risk mitigations for the first release took 240 person days, including considerable reengineering, verification and validation, on a tool of about 8,400 lines.[^hoess-2014]
- **Our reading:** the text costs money to read. The consolidated edition is listed at CHF 1,150.[^iec-2015]

## How to adopt it

**Our reading:** a small start has five steps.

1. Buy the current edition, and note which edition your regulator or contract names.
2. Classify the software system, and write down the harm that justifies the class.
3. Where parts carry less risk, separate them and record how the separation holds.
4. Link each requirement and risk control to its test from the first day.
5. Choose your life cycle model, and show where each required activity happens in it.

For example, an academic team applying IEC 62304 principles to an elbow orthosis classed torque control and emergency stop as C, muscle-signal processing as B, and logging and the user interface as A. Its class C software required at least 80% test coverage, a watchdog and formal code review.[^perez-2026]

The radiotherapy pilot used an issue tracker, Jenkins, Git and script-based tests. Creating test data and running 42 cases by hand took 5 days. With automation, 63 cases took 6 hours.[^hoess-2014]

## How it goes wrong

- **Leaving everything in class C.** **Our reading:** nothing moves to a lower class unless someone argues for it. A software system is class C until shown otherwise, and items inherit their parent's class without a documented segregation rationale.[^langberg-2025]
- **Classifying too high without need.** One vendor warns that over-classifying causes unnecessary overhead.[^openreg-walkthrough]
- **Reading a V-model into the standard.** A paper proposing a design method for start-ups says the standard adopts the V-model, while the pilot authors say no model is requested.[^arandia-2023][^hoess-2014]
- **Assuming it is harmonised under the current regulation.** A 2022 review says so.[^arandia-2022] The Commission's list generated in November 2026 has no EN 62304 entry.[^ec-summary]
- **Writing requirements late.** In the pilot, writing requirements down and analysing risks brought up many unforeseen changes, which substantially delayed the project.[^hoess-2014]

## Problems it addresses

* `compliance-evidence`: **Our reading:** It asks for traceability between software requirements, including risk mitigations, and system testing, so the link is built with the software.[^hoess-2014]
* `one-size-process`: **Our reading:** The safety class of the software sets how many requirements apply, so low-harm software carries fewer of them.[^openreg-mapping]
* `test-coverage-unknown`: **Our reading:** Requirements are linked to system tests, so a requirement without a test can be seen.[^hoess-2014]

## Problems it is named as not solving

* `user-needs-unknown`: **Our reading:** IEC says the standard does not cover validation and final release of the medical device, so it does not show that the device serves its users.[^iec-2015]
* `security-late`: **Our reading:** A review describes a separate standard, IEC 81001-5-1, as complementing this one for cybersecurity.[^arandia-2022]

## The rows the chooser weighs

* Fits `audit=traceability-required`: **Our reading:** Traceability from requirements and risk mitigations to tests is a central demand of the standard.[^hoess-2014]
* Strains `team-count=one`: **Our reading:** A pilot found the initial effort significant and qualified staff necessary, although a small team could develop small and medium-sized software to the standard.[^hoess-2014]
* Strains `release-cadence=continuous`: **Our reading:** An industry-experience paper reports that treating cloud services as third-party software brings in several clauses. It also reports that continuous deployment conflicts with the EU regulatory framework and Notified Body practice.[^granlund-2021]

## Relations

* this derived-from [ISO/IEC/IEEE 12207 Software life cycle processes](iso-iec-ieee-12207-software-life-cycle-processes.md): A 2015 research paper says IEC 62304 is based on the 1995 edition of ISO/IEC 12207.
* this used-with [V-model (Vee model)](v-model.md): A radiotherapy pilot mapped the activities of EN 62304 to a V-model, with some iterative portions.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^iec-2015]: IEC (2015). [IEC 62304:2006+AMD1:2015 CSV, Medical device software - Software life cycle processes (IEC Webstore product page)](https://webstore.iec.ch/en/publication/22794). Primary source, accessed 2026-12-27.

[^hoess-2014]: Angelika Höss, Christian Lampe, Ralf Panse, Benjamin Ackermann, Jakob Naumann and Oliver Jäkel (2014). [First experiences with the implementation of the European standard EN 62304 on medical device software for the quality assurance of a radiotherapy unit](https://www.ebi.ac.uk/europepmc/webservices/rest/PMC3994433/fullTextXML). Field study or report, accessed 2026-12-27.

[^openreg-mapping]: Oliver Eidel (OpenRegulatory) (2022). [IEC 62304:2006 Mapping of Requirements to Documents](https://openregulatory.com/document_templates/iec-623042006-mapping-of-requirements-to-documents). Commentary, accessed 2026-12-27.

[^openreg-walkthrough]: Oliver Eidel (OpenRegulatory) (2023). [IEC 62304 Walkthrough](https://openregulatory.com/articles/iec-62304-walkthrough). Commentary, accessed 2026-12-27.

[^langberg-2025]: Leo Långberg and Adam Chahoud (2025). [Segregated Software Architecture for Medical Devices](https://www.diva-portal.org/smash/get/diva2:1985116/FULLTEXT01.pdf). Commentary, accessed 2026-12-27.

[^arandia-2022]: Nerea Arandia, Jose Ignacio Garate and Jon Mabe (2022). [Embedded Sensor Systems in Medical Devices: Requisites and Challenges Ahead](https://www.mdpi.com/1424-8220/22/24/9917). Commentary, accessed 2026-12-27.

[^arandia-2023]: Nerea Arandia, Jose Ignacio Garate and Jon Mabe (2023). [Medical Devices with Embedded Sensor Systems: Design and Development Methodology for Start-Ups](https://www.mdpi.com/1424-8220/23/5/2578). Commentary, accessed 2026-12-27.

[^perez-2026]: Alberto Isaac Pérez-Sanpablo and co-authors (2026). [Safety-Governed Development of a Pediatric Robotic Elbow Orthosis for Arthrogryposis Multiplex Congenita: A Multi-Standard Case Study in an Academic Resource-Constrained Setting](https://www.mdpi.com/2218-6581/15/7/133). Field study or report, accessed 2026-12-27.

[^granlund-2021]: Tuomas Granlund, Tommi Mikkonen and Vlad Stirbu (2021). [On Medical Device Software CE Compliance and Conformity Assessment](https://arxiv.org/abs/2103.06815). Commentary, accessed 2026-12-27.

[^ec-summary]: European Commission (2026). [Summary list of harmonised standards for Regulation (EU) 2017/745 on medical devices (generated 11 November 2026)](https://single-market-economy.ec.europa.eu/document/download/40f686be-acf4-4a0b-b6d2-20a00f46a8bc_en?filename=SummaryListForLegislation_20.10.2025.pdf). Primary source, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
