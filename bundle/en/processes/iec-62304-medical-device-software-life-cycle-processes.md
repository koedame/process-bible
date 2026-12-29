---
type: Process
title: IEC 62304 Medical device software life cycle processes
description: An international standard for developing and maintaining medical device software, in which a safety class decides how many of its requirements apply.
x-pb-id: iec-62304-medical-device-software-life-cycle-processes
x-pb-aliases: ["IEC 62304", "EN 62304"]
x-pb-kind: standard
x-pb-layer: whole-effort
x-pb-origin:
  by: [IEC]
  year: 2006
  source: iec-2006
x-pb-relations:
  - to: iso-iec-ieee-12207-software-life-cycle-processes
    type: derived-from
    note: A 2015 research paper says IEC 62304 is based on the 1995 edition of ISO/IEC 12207.
  - to: v-model
    type: used-with
    note: A radiotherapy pilot mapped the activities of EN 62304 to a V-model, with some iterative portions.
x-pb-solves:
  - problem: compliance-evidence
    how: It asks for traceability between software requirements, including risk mitigations, and system testing, so the link is built with the software.
    evidence: reading
    source: hoess-2014
  - problem: one-size-process
    how: The safety class of the software sets how many requirements apply, so low-harm software carries fewer of them.
    evidence: reading
    source: openreg-mapping
  - problem: test-coverage-unknown
    how: Requirements are linked to system tests, so a requirement without a test can be seen.
    evidence: reading
    source: hoess-2014
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: IEC says the standard does not cover validation and final release of the medical device, so it does not show that the device serves its users.
    evidence: reading
    source: iec-2015
  - problem: security-late
    how: A review describes a separate standard, IEC 81001-5-1, as complementing this one for cybersecurity.
    evidence: reading
    source: arandia-2022
x-pb-fit:
  - when: { audit: traceability-required }
    effect: fits
    why: Traceability from requirements and risk mitigations to tests is a central demand of the standard.
    evidence: reading
    source: hoess-2014
  - when: { team-count: one }
    effect: strains
    why: A pilot found the initial effort significant and qualified staff necessary, although a small team could develop small and medium-sized software to the standard.
    evidence: reading
    source: hoess-2014
  - when: { release-cadence: continuous }
    effect: strains
    why: An industry-experience paper reports that treating cloud services as third-party software brings in several clauses. It also reports that continuous deployment conflicts with the EU regulatory framework and Notified Body practice.
    evidence: reading
    source: granlund-2021
x-pb-ai-era:
  status: no-change-reported
  summary: IEC's product page for edition 1.1, the consolidated text of 2015, does not mention AI.
  source: iec-2015
x-pb-sources:
  - key: iec-2006
    title: "IEC 62304:2006, Medical device software - Software life cycle processes (IEC Webstore product page)"
    author: IEC
    year: 2006
    url: https://webstore.iec.ch/en/publication/6792
    kind: primary
    accessed: 2026-12-27
  - key: iec-2015
    title: "IEC 62304:2006+AMD1:2015 CSV, Medical device software - Software life cycle processes (IEC Webstore product page)"
    author: IEC
    year: 2015
    url: https://webstore.iec.ch/en/publication/22794
    kind: primary
    accessed: 2026-12-27
  - key: hoess-2014
    title: "First experiences with the implementation of the European standard EN 62304 on medical device software for the quality assurance of a radiotherapy unit"
    author: Angelika Höss, Christian Lampe, Ralf Panse, Benjamin Ackermann, Jakob Naumann and Oliver Jäkel
    year: 2014
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/PMC3994433/fullTextXML
    kind: field
    accessed: 2026-12-27
  - key: lepmets-2015
    title: "Piloting MDevSPICE® - the Medical Device Software Process Assessment Framework"
    author: Marion Lepmets, Fergal McCaffery and Paul Clarke
    year: 2015
    url: https://doras.dcu.ie/21087/1/Lepmets_et_al_Piloting_MDevSPICE_the_Medical_Device_Software_Process_Assessment_Framework_ICSSP2015.pdf
    kind: field
    accessed: 2026-12-27
  - key: openreg-mapping
    title: "IEC 62304:2006 Mapping of Requirements to Documents"
    author: Oliver Eidel (OpenRegulatory)
    year: 2022
    url: https://openregulatory.com/document_templates/iec-623042006-mapping-of-requirements-to-documents
    kind: commentary
    accessed: 2026-12-27
  - key: openreg-walkthrough
    title: "IEC 62304 Walkthrough"
    author: Oliver Eidel (OpenRegulatory)
    year: 2023
    url: https://openregulatory.com/articles/iec-62304-walkthrough
    kind: commentary
    accessed: 2026-12-27
  - key: langberg-2025
    title: "Segregated Software Architecture for Medical Devices"
    author: Leo Långberg and Adam Chahoud
    year: 2025
    url: https://www.diva-portal.org/smash/get/diva2:1985116/FULLTEXT01.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: arandia-2022
    title: "Embedded Sensor Systems in Medical Devices: Requisites and Challenges Ahead"
    author: Nerea Arandia, Jose Ignacio Garate and Jon Mabe
    year: 2022
    url: https://www.mdpi.com/1424-8220/22/24/9917
    kind: commentary
    accessed: 2026-12-27
  - key: arandia-2023
    title: "Medical Devices with Embedded Sensor Systems: Design and Development Methodology for Start-Ups"
    author: Nerea Arandia, Jose Ignacio Garate and Jon Mabe
    year: 2023
    url: https://www.mdpi.com/1424-8220/23/5/2578
    kind: commentary
    accessed: 2026-12-27
  - key: perez-2026
    title: "Safety-Governed Development of a Pediatric Robotic Elbow Orthosis for Arthrogryposis Multiplex Congenita: A Multi-Standard Case Study in an Academic Resource-Constrained Setting"
    author: Alberto Isaac Pérez-Sanpablo and co-authors
    year: 2026
    url: https://www.mdpi.com/2218-6581/15/7/133
    kind: field
    accessed: 2026-12-27
  - key: granlund-2021
    title: "On Medical Device Software CE Compliance and Conformity Assessment"
    author: Tuomas Granlund, Tommi Mikkonen and Vlad Stirbu
    year: 2021
    url: https://arxiv.org/abs/2103.06815
    kind: commentary
    accessed: 2026-12-27
  - key: stirbu-2021
    title: "Extending SOUP to ML Models When Designing Certified Medical Systems"
    author: Vlad Stirbu, Tuomas Granlund, Jere Helén and Tommi Mikkonen
    year: 2021
    url: https://arxiv.org/abs/2103.09510
    kind: commentary
    accessed: 2026-12-27
  - key: ec-summary
    title: "Summary list of harmonised standards for Regulation (EU) 2017/745 on medical devices (generated 11 November 2026)"
    author: European Commission
    year: 2026
    url: https://single-market-economy.ec.europa.eu/document/download/40f686be-acf4-4a0b-b6d2-20a00f46a8bc_en?filename=SummaryListForLegislation_20.10.2025.pdf
    kind: primary
    accessed: 2026-12-27
x-pb-kit: { none: "A standard states requirements; classify the software first, then apply the activities inside the way of working you already use." }
x-pb-reviewed: 2026-12-27
---
IEC 62304 is a standard for the life cycle of medical device software. It covers development and maintenance, both for software that is itself a medical device and for software that is part of one. It does not cover validation and final release of the device.[^iec-2015]

We have not read the standard, which is sold. What it requires is reported here from IEC's product pages, research papers, a degree project and a vendor's commentary. This page cites few records of use: a radiotherapy pilot and an academic robotics case.

## At a glance

![Columns of marks for each clause, showing that class B adds most of the requirements that class A does not have, and class C adds a few more](iec-62304-medical-device-software-life-cycle-processes.svg)

The software gets a safety class from the harm its failure could cause: A for no injury, B for injury that is not serious, C for death or serious injury.[^lepmets-2015] In clauses 5 to 9 of one vendor's table, class A has 48 numbered rows, class B 83 and class C 89.[^openreg-mapping] The figure counts rows, which says nothing about effort. The table is titled for the 2006 edition, and we have not checked it against the standard.

## Words used here

| Word | What it means here |
|---|---|
| Software system | Software in the device that is assigned a safety class and can be split into software items.[^langberg-2025] |
| Item | Short for software item, a part of a software system. An item takes the class of the item it was split from, unless a documented rationale shows it is segregated.[^langberg-2025] |
| SOUP | Software of unknown provenance, such as third-party components. Risk management has to cover it.[^hoess-2014] |
| Validation | **Our reading:** the check that the finished medical device serves its intended use. IEC places it outside this standard.[^iec-2015] |
| Harmonised | **Our reading:** listed by the European Commission under a given EU law. A standard harmonised under an earlier law need not be on the list of the current one. |

## Where it comes from

IEC published the first edition on 9 May 2006, at 155 pages.[^iec-2006] An amendment followed in 2015, and the consolidated edition 1.1 is dated 26 June 2015, at 170 pages, with a stability date of 2028.[^iec-2015]

A research paper says the standard is based on ISO/IEC 12207:1995. It says the standard assumes a quality management system such as ISO 13485, without requiring certification to it.[^lepmets-2015]

In Europe, EN 62304 was harmonised under the earlier Medical Device Directive in 2008. The authors of a radiotherapy pilot call it the first standard to deal with standalone software.[^hoess-2014]

Under the current Medical Device Regulation, the Commission's summary list generated on 11 November 2026 has no EN 62304 entry.[^ec-summary]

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

## How it goes wrong

- **Leaving everything in class C.** **Our reading:** nothing moves to a lower class unless someone argues for it. A software system is class C until shown otherwise, and items inherit their parent's class without a documented segregation rationale.[^langberg-2025]
- **Classifying too high without need.** One vendor warns that over-classifying causes unnecessary overhead.[^openreg-walkthrough]
- **Reading a V-model into the standard.** A paper proposing a design method for start-ups says the standard adopts the V-model, while the pilot authors say no model is requested.[^arandia-2023][^hoess-2014]
- **Assuming it is harmonised under the current regulation.** A 2022 review says so.[^arandia-2022] The Commission's list generated in November 2026 has no EN 62304 entry.[^ec-summary]
- **Writing requirements late.** In the pilot, writing requirements down and analysing risks brought up many unforeseen changes, which substantially delayed the project.[^hoess-2014]

## How to adopt it

**Our reading:** a small start has five steps.

1. Buy the current edition, and note which edition your regulator or contract names.
2. Classify the software system, and write down the harm that justifies the class.
3. Where parts carry less risk, separate them and record how the separation holds.
4. Link each requirement and risk control to its test from the first day.
5. Choose your life cycle model, and show where each required activity happens in it.

For example, an academic team applying IEC 62304 principles to an elbow orthosis classed torque control and emergency stop as C, muscle-signal processing as B, and logging and the user interface as A. Its class C software required at least 80% test coverage, a watchdog and formal code review.[^perez-2026]

The radiotherapy pilot used an issue tracker, Jenkins, Git and script-based tests. Creating test data and running 42 cases by hand took 5 days. With automation, 63 cases took 6 hours.[^hoess-2014]

## How it relates

The standard is based on the 1995 edition of [ISO/IEC 12207](iso-iec-ieee-12207-software-life-cycle-processes.md).[^lepmets-2015] It requires no specific life cycle model, and the pilot chose a [V-model](v-model.md) with some iterative portions because the activities mapped to it easily.[^hoess-2014] It requires compliance with ISO 14971 for risk management.[^hoess-2014] The research paper places system-level requirements, for devices with software as a subsystem, in the product standard IEC 60601-1.[^lepmets-2015]

## What changes with AI

IEC's product page for edition 1.1 does not mention AI.[^iec-2015]

In a 2021 paper, Stirbu and co-authors propose treating third-party machine learning models as SOUP, whether used as a library, a service or data loaded at runtime. They note that handling SOUP components could take considerable resources.[^stirbu-2021] Granlund, Mikkonen and Stirbu, in another 2021 paper, found it somewhat surprising that the Medical Device Regulation does not explicitly address AI and machine learning.[^granlund-2021]

**Our reading:** code written by an AI assistant is still a software unit of yours. Verify it as the class requires, and list any third-party model the product runs as SOUP.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^iec-2006]: IEC (2006). [IEC 62304:2006, Medical device software - Software life cycle processes (IEC Webstore product page)](https://webstore.iec.ch/en/publication/6792). Primary source, accessed 2026-12-27.

[^iec-2015]: IEC (2015). [IEC 62304:2006+AMD1:2015 CSV, Medical device software - Software life cycle processes (IEC Webstore product page)](https://webstore.iec.ch/en/publication/22794). Primary source, accessed 2026-12-27.

[^hoess-2014]: Angelika Höss, Christian Lampe, Ralf Panse, Benjamin Ackermann, Jakob Naumann and Oliver Jäkel (2014). [First experiences with the implementation of the European standard EN 62304 on medical device software for the quality assurance of a radiotherapy unit](https://www.ebi.ac.uk/europepmc/webservices/rest/PMC3994433/fullTextXML). Field study or report, accessed 2026-12-27.

[^lepmets-2015]: Marion Lepmets, Fergal McCaffery and Paul Clarke (2015). [Piloting MDevSPICE® - the Medical Device Software Process Assessment Framework](https://doras.dcu.ie/21087/1/Lepmets_et_al_Piloting_MDevSPICE_the_Medical_Device_Software_Process_Assessment_Framework_ICSSP2015.pdf). Field study or report, accessed 2026-12-27.

[^openreg-mapping]: Oliver Eidel (OpenRegulatory) (2022). [IEC 62304:2006 Mapping of Requirements to Documents](https://openregulatory.com/document_templates/iec-623042006-mapping-of-requirements-to-documents). Commentary, accessed 2026-12-27.

[^openreg-walkthrough]: Oliver Eidel (OpenRegulatory) (2023). [IEC 62304 Walkthrough](https://openregulatory.com/articles/iec-62304-walkthrough). Commentary, accessed 2026-12-27.

[^langberg-2025]: Leo Långberg and Adam Chahoud (2025). [Segregated Software Architecture for Medical Devices](https://www.diva-portal.org/smash/get/diva2:1985116/FULLTEXT01.pdf). Commentary, accessed 2026-12-27.

[^arandia-2022]: Nerea Arandia, Jose Ignacio Garate and Jon Mabe (2022). [Embedded Sensor Systems in Medical Devices: Requisites and Challenges Ahead](https://www.mdpi.com/1424-8220/22/24/9917). Commentary, accessed 2026-12-27.

[^arandia-2023]: Nerea Arandia, Jose Ignacio Garate and Jon Mabe (2023). [Medical Devices with Embedded Sensor Systems: Design and Development Methodology for Start-Ups](https://www.mdpi.com/1424-8220/23/5/2578). Commentary, accessed 2026-12-27.

[^perez-2026]: Alberto Isaac Pérez-Sanpablo and co-authors (2026). [Safety-Governed Development of a Pediatric Robotic Elbow Orthosis for Arthrogryposis Multiplex Congenita: A Multi-Standard Case Study in an Academic Resource-Constrained Setting](https://www.mdpi.com/2218-6581/15/7/133). Field study or report, accessed 2026-12-27.

[^granlund-2021]: Tuomas Granlund, Tommi Mikkonen and Vlad Stirbu (2021). [On Medical Device Software CE Compliance and Conformity Assessment](https://arxiv.org/abs/2103.06815). Commentary, accessed 2026-12-27.

[^stirbu-2021]: Vlad Stirbu, Tuomas Granlund, Jere Helén and Tommi Mikkonen (2021). [Extending SOUP to ML Models When Designing Certified Medical Systems](https://arxiv.org/abs/2103.09510). Commentary, accessed 2026-12-27.

[^ec-summary]: European Commission (2026). [Summary list of harmonised standards for Regulation (EU) 2017/745 on medical devices (generated 11 November 2026)](https://single-market-economy.ec.europa.eu/document/download/40f686be-acf4-4a0b-b6d2-20a00f46a8bc_en?filename=SummaryListForLegislation_20.10.2025.pdf). Primary source, accessed 2026-12-27.
