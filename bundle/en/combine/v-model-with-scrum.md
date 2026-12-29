---
type: Combination
title: V-model with Scrum
description: In a regulated domain the V-model can hold requirements, baselines and checks for a release while Scrum runs the work at its base.
x-pb-id: v-model-with-scrum
x-pb-items: [v-model, scrum]
x-pb-verdict: works-together
x-pb-sources:
  - key: forsberg
    title: "The Relationship of System Engineering to the Project Cycle (1991 conference paper, reprinted by the Center for Systems Management with an addendum)"
    author: [Kevin Forsberg, Harold Mooz]
    year: 1991
    url: https://web.archive.org/web/20090227123750id_/http://www.csm.com/repository/model/rep/o/pdf/Relationship%20of%20SE%20to%20Proj%20Cycle.pdf
    kind: primary
    accessed: 2026-12-27
  - key: kneuper-2018
    title: "Die geschichtliche Entwicklung des V-Modells (IUBH Discussion Papers, IT & Engineering 1/2018, in German)"
    author: Ralf Kneuper
    year: 2018
    url: https://www.econstor.eu/bitstream/10419/229134/1/iubh-dp-it2018-1.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: kasauli-2020
    title: "Agile Islands in a Waterfall Environment: Requirements Engineering Challenges and Strategies in Automotive (EASE 2020 paper, read as the arXiv copy)"
    author: [Rashidah Kasauli, Eric Knauss, Joyce Nakatumba-Nabende, Benjamin Kanagwa]
    year: 2020
    url: https://arxiv.org/abs/2106.11187
    kind: field
    accessed: 2026-12-27
  - key: scrum-guide
    title: The Scrum Guide (November 2020)
    author: [Ken Schwaber, Jeff Sutherland]
    year: 2020
    url: https://scrumguides.org/scrum-guide.html
    kind: primary
    accessed: 2026-12-26
  - key: bund-23
    title: "V-Modell XT Bund, Version 2.3 (in German)"
    author: [V-Modell-XT-Bund-Autoren]
    year: 2019
    url: https://www.itzbund.de/static/download/Produkte/VMXT/V-Modell-XT-Bund-2.3.pdf
    kind: primary
    accessed: 2026-12-27
  - key: hoess-2014
    title: "First experiences with the implementation of the European standard EN 62304 on medical device software for the quality assurance of a radiotherapy unit"
    author: Angelika Höss, Christian Lampe, Ralf Panse, Benjamin Ackermann, Jakob Naumann and Oliver Jäkel
    year: 2014
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/PMC3994433/fullTextXML
    kind: field
    accessed: 2026-12-27
  - key: granlund-2021
    title: "On Medical Device Software CE Compliance and Conformity Assessment"
    author: Tuomas Granlund, Tommi Mikkonen and Vlad Stirbu
    year: 2021
    url: https://arxiv.org/abs/2103.06815
    kind: commentary
    accessed: 2026-12-27
  - key: umer-2025
    title: A Practical Implementation of Customized Scrum-Based Agile Framework in Aerospace Software Development Under DO-178C Constraints (preprint)
    author: [Malik Muhammad Umer]
    year: 2025
    url: https://arxiv.org/abs/2511.14215
    kind: field
    accessed: 2026-12-27
  - key: marchanka-2012
    title: "Analysis of ISO26262 standard application in development of steer-by-wire systems"
    author: Aliaksandr Marchanka
    year: 2012
    url: https://odr.chalmers.se/items/e1bf11d4-2e22-4632-8f48-2745473c6e52
    kind: field
    accessed: 2026-12-27
  - key: steghofer-2019
    title: "Challenges of Scaled Agile for Safety-Critical Systems"
    author: [Jan-Philipp Steghöfer, Eric Knauss, Jennifer Horkoff, Rebekka Wohlrab]
    year: 2019
    url: https://arxiv.org/abs/1911.12590
    kind: field
    accessed: 2026-12-27
  - key: nouri-2022
    title: "An Industrial Experience Report about Challenges from Continuous Monitoring, Improvement, and Deployment for Autonomous Driving Features"
    author: [Ali Nouri, Christian Berger, Fredrik Törner]
    year: 2022
    url: https://arxiv.org/abs/2403.09474
    kind: field
    accessed: 2026-12-27
x-pb-reviewed: 2026-12-26
---
The [V-model](../processes/v-model.md) pairs each level of requirements and design with a check that is planned when the level is defined, and it keeps approved baselines under configuration management.[^forsberg] [Scrum](../processes/scrum.md) delivers in Sprints of a month or less and leaves the engineering techniques to the team.[^scrum-guide] **Our reading:** they work together if the V covers the release and Scrum works at its base. They stop working together when every Sprint may rewrite the approved requirements.

## At a glance

![One release on a time axis: two long arcs carry the validation of user needs and the system verification from their planning to their run. Four Sprints with short arcs sit at the base. A change to an item waits for the next Sprint, and a change to a user need waits for the next release](v-model-with-scrum.svg)

Each long arc is a check planned early and run late, as the V-model asks.[^forsberg] The short arcs are Sprints, each ending in a Review.[^scrum-guide] A change to an item can enter at the next Sprint. A change to an approved user need is held for the next release, which is Forsberg and Mooz's advice for changes after preliminary design review.[^forsberg] **Our reading:** the two lower rows are the agreement to make before the first Sprint.

A V is one common expectation in regulated work, not the only way. Kneuper writes that many functional safety standards for software require or at least expect a V-shaped model.[^kneuper-2018] The medical software standard IEC 62304 (EN 62304) requires no specific life cycle model.[^hoess-2014] One federal German model with a V in it, [V-Modell XT](../processes/v-modell-xt.md), says that methods such as Scrum or Kanban can, depending on the project, be combined with it, above all to shape the base of the V.[^bund-23] It is not the plain V-model.

## Who covers what

| Question | V-model | Scrum |
|---|---|---|
| Who checks what, and against what? | Each level has a partner check, planned when the level is defined.[^forsberg] | The team agrees a Definition of Done.[^scrum-guide] **Our reading:** it covers each increment, not the levels above it. |
| Where do approved requirements live? | Six baselines, from user requirements to the as-built product, under configuration management once approved.[^forsberg] | The Product Backlog, ordered by the Product Owner.[^scrum-guide] **Our reading:** it is not a baseline. |
| How are changes to the plan taken? | A change to user requirements after preliminary design review is held for a later release.[^forsberg] | The backlog may be adjusted at the Sprint Review.[^scrum-guide] |
| How is the work split over time? | **Our reading:** by level of the system. | By Sprints of one month or less.[^scrum-guide] |
| How is the work built? | **Our reading:** the lifecycle shape names no technique. | The guide leaves the techniques to the team.[^scrum-guide] |

## Where they overlap

- **The requirement list.** The V keeps user requirements as a baseline and Scrum keeps a Product Backlog.[^forsberg][^scrum-guide] **Our reading:** keep one set of records. Backlog items point to the approved requirement they serve, and only the baseline says what was agreed.
- **The check of finished work.** A Sprint Review and a V-model check both look at results.[^forsberg][^scrum-guide] **Our reading:** keep both. The Review asks whether to go on; the level's check gives the evidence against its specification.
- **Trace links.** **Our reading:** write them in the Sprint that changes the code. A 2019 study says the organisations in it wanted to show compliance at any point, not only before an audit.[^steghofer-2019]

## Where they pull apart

- **Teams inside a V lose sight of the top.** In a case study at one car maker, agile teams worked inside a V-shaped process. Developers in both departments lacked awareness of the higher-level requirements, and traceability fell behind the agile pace.[^kasauli-2020] **Our reading:** put the parent requirement in front of the people writing each item.
- **Verification done twice.** One company had developed flight software on the V-model and moved a project to Scrum, with added roles, independent testing and certification liaisons. In a survey of the Scrum team, 70% said sprints repeated verification work. The study mainly covers integration and maintenance of certified software.[^umer-2025]
- **Safety analysis per change.** In one industrial report on automated driving, impact analysis takes time and resources, so companies may tend to batch changes.[^nouri-2022] **Our reading:** short Sprints do not by themselves make releases short.
- **Releasing each Sprint.** An industry-experience paper says continuous deployment conflicts with the EU medical device framework and Notified Body practice. Small bug fixes can follow modern practice, it says, but new safety or clinical performance features need approval.[^granlund-2021]
- **Several teams.** A focus group on scaled agile in safety-critical work reports open problems with traceability, incremental safety analysis and organisational flexibility.[^steghofer-2019]

**Our reading:** we found no study that compares the pair with either alone in a regulated domain. The evidence says the pair has been used and where it rubs. It does not say the pair delivers fewer defects.

## How to start

1. Ask which standard and assessor apply, and whether they expect a life cycle model.
2. Name the levels of your V, and for each, the check and who performs it independently.
3. Write down which changes a Sprint may take and which wait for the next release.
4. Pick one item, and carry its trace from requirement to test result within one Sprint.
5. Add that trace to the Definition of Done, and review it at the Retrospective.

The first step can be done this week. One gap analysis of a sprint-based project under ISO 26262, a car safety standard, concluded that its suggestions for compliance did not conflict with agile development, without reporting a later assessment.[^marchanka-2012] The order of these steps is our reading.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^forsberg]: Kevin Forsberg, Harold Mooz (1991). [The Relationship of System Engineering to the Project Cycle (1991 conference paper, reprinted by the Center for Systems Management with an addendum)](https://web.archive.org/web/20090227123750id_/http://www.csm.com/repository/model/rep/o/pdf/Relationship%20of%20SE%20to%20Proj%20Cycle.pdf). Primary source, accessed 2026-12-27.

[^kneuper-2018]: Ralf Kneuper (2018). [Die geschichtliche Entwicklung des V-Modells (IUBH Discussion Papers, IT & Engineering 1/2018, in German)](https://www.econstor.eu/bitstream/10419/229134/1/iubh-dp-it2018-1.pdf). Commentary, accessed 2026-12-27.

[^kasauli-2020]: Rashidah Kasauli, Eric Knauss, Joyce Nakatumba-Nabende, Benjamin Kanagwa (2020). [Agile Islands in a Waterfall Environment: Requirements Engineering Challenges and Strategies in Automotive (EASE 2020 paper, read as the arXiv copy)](https://arxiv.org/abs/2106.11187). Field study or report, accessed 2026-12-27.

[^scrum-guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^bund-23]: V-Modell-XT-Bund-Autoren (2019). [V-Modell XT Bund, Version 2.3 (in German)](https://www.itzbund.de/static/download/Produkte/VMXT/V-Modell-XT-Bund-2.3.pdf). Primary source, accessed 2026-12-27.

[^hoess-2014]: Angelika Höss, Christian Lampe, Ralf Panse, Benjamin Ackermann, Jakob Naumann and Oliver Jäkel (2014). [First experiences with the implementation of the European standard EN 62304 on medical device software for the quality assurance of a radiotherapy unit](https://www.ebi.ac.uk/europepmc/webservices/rest/PMC3994433/fullTextXML). Field study or report, accessed 2026-12-27.

[^granlund-2021]: Tuomas Granlund, Tommi Mikkonen and Vlad Stirbu (2021). [On Medical Device Software CE Compliance and Conformity Assessment](https://arxiv.org/abs/2103.06815). Commentary, accessed 2026-12-27.

[^umer-2025]: Malik Muhammad Umer (2025). [A Practical Implementation of Customized Scrum-Based Agile Framework in Aerospace Software Development Under DO-178C Constraints (preprint)](https://arxiv.org/abs/2511.14215). Field study or report, accessed 2026-12-27.

[^marchanka-2012]: Aliaksandr Marchanka (2012). [Analysis of ISO26262 standard application in development of steer-by-wire systems](https://odr.chalmers.se/items/e1bf11d4-2e22-4632-8f48-2745473c6e52). Field study or report, accessed 2026-12-27.

[^steghofer-2019]: Jan-Philipp Steghöfer, Eric Knauss, Jennifer Horkoff, Rebekka Wohlrab (2019). [Challenges of Scaled Agile for Safety-Critical Systems](https://arxiv.org/abs/1911.12590). Field study or report, accessed 2026-12-27.

[^nouri-2022]: Ali Nouri, Christian Berger, Fredrik Törner (2022). [An Industrial Experience Report about Challenges from Continuous Monitoring, Improvement, and Deployment for Autonomous Driving Features](https://arxiv.org/abs/2403.09474). Field study or report, accessed 2026-12-27.
