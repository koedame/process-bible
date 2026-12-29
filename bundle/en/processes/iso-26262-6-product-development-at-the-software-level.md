---
type: Process
title: ISO 26262-6 Product development at the software level
description: The part of the road vehicle functional safety standard that sets software process requirements and recommends methods by Automotive Safety Integrity Level (ASIL).
x-pb-id: iso-26262-6-product-development-at-the-software-level
x-pb-aliases: ["ISO 26262 Part 6"]
x-pb-kind: standard
x-pb-layer: whole-effort
x-pb-origin:
  by: [ISO]
  year: 2011
  source: salay-2018
x-pb-relations:
  - to: v-model
    type: implements
    note: Salay and Czarnecki write that once safety requirements are refined to the software level, development under ISO 26262 follows the standard V model.
  - to: scrum
    type: used-with
    note: A 2012 thesis reports that a company studying a steer-by-wire system worked in sprints, in a process that maps onto the V-model ISO 26262 refers to.
x-pb-solves:
  - problem: compliance-evidence
    how: The safety case it feeds records the steps followed, the trace from hazards to safety requirements, and the results of verification and testing.
    evidence: reading
    source: salay-2018
  - problem: test-coverage-unknown
    how: At unit level it asks teams to determine requirements coverage, to measure structural coverage, and to add tests or give a rationale where coverage falls short.
    evidence: reading
    source: salay-2018
x-pb-does-not-solve:
  - problem: security-late
    how: It addresses malfunctions, and cybersecurity has its own standard, so passing its checks says little about an attacker.
    evidence: reading
    source: nouri-2022
  - problem: plan-cannot-change
    how: A change calls for an impact analysis and updated work products, and a report on automated driving, built on eight interviews and literature, says impact analyses take time and may lead to batched changes.
    evidence: reading
    source: nouri-2022
x-pb-fit:
  - when: { audit: traceability-required }
    effect: fits
    why: It traces safety requirements from hazards down to the software and keeps verification results as evidence in a safety case.
    evidence: reading
    source: salay-2018
  - when: { requirements: unknown }
    effect: strains
    why: Salay and Czarnecki say it assumes safety requirements are completely specified, which may not be possible for functions such as recognizing pedestrians.
    evidence: field
    source: salay-2018
  - when: { release-cadence: continuous }
    effect: strains
    why: An interview report on automated driving finds impact analyses on the functional level time-consuming, so companies may tend to batch changes.
    evidence: field
    source: nouri-2022
  - when: { team-count: many }
    effect: strains
    why: A focus group on scaled agile in safety-critical work, mostly automotive, reports open problems with traceability, incremental safety analysis and organisation.
    evidence: field
    source: steghofer-2019
x-pb-ai-era:
  status: re-evaluated
  summary: Salay and Czarnecki assessed each software requirement of the 2011 edition against supervised machine learning and proposed new and amended requirements.
  source: salay-2018
x-pb-sources:
  - key: din-2018
    title: "ISO 26262-6:2018-12, Road vehicles - Functional safety - Part 6: Product development at the software level"
    author: ISO
    year: 2018
    url: https://www.dinmedia.de/en/standard/iso-26262-6/300423967
    kind: primary
    accessed: 2026-12-27
  - key: salay-2018
    title: "Using Machine Learning Safely in Automotive Software: An Assessment and Adaption of Software Process Requirements in ISO 26262"
    author: [Rick Salay, Krzysztof Czarnecki]
    year: 2018
    url: https://arxiv.org/abs/1808.01614
    kind: commentary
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
  - key: deluca-2026
    title: "Inferring Equivalence Classes from Legacy Undocumented Embedded Binaries for ISO 26262-Compliant Testing"
    author: [Marco De Luca, Domenico Francesco De Angelis, Domenico Amalfitano, Pasquale Cimmino, Anna Rita Fasolino]
    year: 2026
    url: https://arxiv.org/abs/2604.22673
    kind: field
    accessed: 2026-12-27
  - key: nouri-2025
    title: "On Simulation-Guided LLM-based Code Generation for Safe Autonomous Driving Software"
    author: Ali Nouri et al.
    year: 2025
    url: https://arxiv.org/abs/2504.02141
    kind: field
    accessed: 2026-12-27
  - key: zinovyeva-2026
    title: "Generation and Verification: Human-Agent Collaboration for Safety-Critical Automotive Software Engineering"
    author: Elizaveta Zinovyeva et al.
    year: 2026
    url: https://arxiv.org/abs/2610.35982
    kind: field
    accessed: 2026-12-27
x-pb-kit: { none: "A standard states requirements and recommendations; start from the software tables for your ASIL and apply them inside the way of working you already use." }
x-pb-reviewed: 2026-12-27
---
ISO 26262 is a functional safety standard for road vehicles, and Part 6 covers product development at the software level. It states process requirements for the level of rigor that software needs, set by the Automotive Safety Integrity Level (ASIL). ASIL A marks the lowest risk and ASIL D the highest.[^salay-2018]

We have not read the standard, which is sold. This page relies on research that describes and quotes it. The first edition dates from 2011.[^salay-2018] The catalogue record for the second, dated December 2018, gives 57 pages in English and says it replaces the November 2011 edition.[^din-2018] Most of the detail here comes from research on the 2011 edition.

## At a glance

![Grouped bars for seven stages of software work, from coding rules to test environments: the number of highly recommended methods for ASIL A to D against the number of methods in each table, as a 2012 thesis reproduces them from a 2010 version](iso-26262-6-product-development-at-the-software-level.svg)

The standard marks each method, for each ASIL, as highly recommended, recommended, or neither.[^salay-2018] The bars count only the first mark, in seven tables that a 2012 thesis reproduces.[^marchanka-2012] The thesis cites a 2010 version, earlier than the first published edition.[^marchanka-2012] For the 2011 edition, Salay and Czarnecki count as many methods in each of these seven groups, but do not give these marks.[^salay-2018] Added up, 11 of 36 methods are highly recommended at ASIL A, 15 at B, 24 at C and 30 at D.[^marchanka-2012] The steps are uneven: unit coverage has two such metrics at B, one at C and two at D.[^marchanka-2012] The stages follow the order of the standard's clauses.[^salay-2018]

This page draws on few records of use. It cites a gap analysis at one company, a focus group of three practitioners, interviews with eight, and a study at one chip maker with twelve.[^marchanka-2012][^steghofer-2019][^nouri-2022][^deluca-2026]

## Words used here

| Word | What it means here |
|---|---|
| Safety goal | A top-level safety requirement that mitigates a hazard. It gets an ASIL, which the requirements derived from it inherit.[^salay-2018] |
| Safety case | A documented argument that the safety steps were followed with enough rigor, with the hazards, goals, requirements and results that support it.[^salay-2018] |
| Highly recommended | The strongest mark the standard gives a method at a given ASIL.[^salay-2018] **Our reading:** it weighs more than the everyday phrase, so plan to use the method or write down why not. |
| Verification | Checking that each refinement of the requirements and design is correct against the specification from the phase before. Testing supports it.[^salay-2018] |

## Where it comes from

ISO published the first version of ISO 26262 in 2011.[^salay-2018] Salay and Czarnecki describe it as the automotive specialization of IEC 61508, the generic functional safety standard. It deals with unsafe behaviour caused by malfunctions.[^salay-2018]

In their account, a hazard analysis and risk assessment comes first. Each hazard gets a safety goal and an ASIL, and the safety requirements derived from the goal inherit the level. These are refined step by step until they reach software, where Part 6 takes over along a V model.[^salay-2018]

Part 6 moves from starting software development to safety requirements, architectural design, unit design and implementation, unit testing, integration, and verification of the safety requirements.[^salay-2018] Salay and Czarnecki count 83 software methods in it, from coding guidelines to coverage metrics.[^salay-2018]

## What it solves

- **Deciding how much rigor a function needs.** The degree of recommendation for a method depends on the ASIL of the function, so effort follows the risk.[^salay-2018]
- **Showing afterwards why the software is safe enough.** A safety case lists the hazards, the safety goals, the path of the requirements, and the results of verification and testing.[^salay-2018]
- **Test sets judged by feel.** At unit level the standard asks for requirements coverage and structural coverage, with more tests or a rationale where coverage is insufficient.[^salay-2018]

## What it does not solve

- **Danger without a malfunction.** Limits of sensors and algorithms, and foreseeable misuse, belong to the safety of the intended functionality (SOTIF). SOTIF has a separate document.[^salay-2018]
- **Attacks.** ISO 26262 asks for interaction between functional safety and cybersecurity management, and cybersecurity has its own standard, ISO/SAE 21434.[^nouri-2022]
- **Our reading:** it does not show how to scale agile work. A 2019 study examined two safety-oriented Scrum variants, R-Scrum and SafeScrum, and found no guidance for dividing safety work among teams. SafeScrum focuses on IEC 61508, not ISO 26262.[^steghofer-2019]
- **Our reading:** legacy code with no specification stays a problem. Practitioners at Micron reported difficulty deriving equivalence classes by hand, citing large input spaces, state-dependent conditions and missing precise expected outputs.[^deluca-2026]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| An assessor will ask for traceable evidence | fits | **Our reading:** requirements trace from hazards to software, and the safety case holds the results.[^salay-2018] |
| A function that cannot be fully specified | strains | The standard assumes completely specified safety requirements, say Salay and Czarnecki, and perception may not allow that.[^salay-2018] |
| Frequent updates to automated driving functions | strains | Impact analyses on the functional level take time and resources, so companies may tend to batch changes.[^nouri-2022] |
| Many agile teams on one product | strains | A focus group reports open problems with traceability, incremental safety analysis and organisational flexibility.[^steghofer-2019] |
| Sprints inside one team | fits | **Our reading:** one gap analysis of a sprint-based project concluded that its suggestions for compliance did not conflict with agile development.[^marchanka-2012] It does not report a later assessment. |

## Strengths and weaknesses

- **Our reading:** the demands are graded. A team can read off what changes between ASIL B and ASIL D before it plans the work, as the figure shows.[^marchanka-2012]
- A recommendation can be answered with a reason. The thesis author reads a highly recommended method as one whose omission needs strong evidence that safety is not affected.[^marchanka-2012]
- Impact analysis lets a team tailor which activities to redo after a change, with a rationale that goes into the safety argument.[^nouri-2022]
- **Our reading:** change is costly. The same impact analysis, and the updates to work products, come with each iteration.[^nouri-2022]
- **Our reading:** the methods presume code that people can read and specify. Salay and Czarnecki show how much of the set drops away for machine-learned parts.[^salay-2018]

## How it goes wrong

**Our reading:** check for the first three gaps below. The thesis found them in a project that was not developed under ISO 26262 and whose software was not safety critical, so they are starting gaps and not observed harm.[^marchanka-2012]

- **Coverage measured with one metric.** The project studied in the thesis required 95% statement coverage of safety-related code and had not implemented branch coverage or MC/DC.[^marchanka-2012]
- **Verification methods left out.** The same analysis found control flow, data flow and semi-formal verification of units not applied. It also found no fault injection testing.[^marchanka-2012]
- **One level for everything.** The project marked parts only as safety-related or not. The author warns that treating all safety-related components as ASIL D may demand unjustified effort.[^marchanka-2012]
- **Our reading:** evidence is gathered at the end. A 2019 study says the organisations in it aimed to show compliance at any point, in contrast to building the safety argument just before an audit.[^steghofer-2019] The sign is trace links that someone reconstructs before the assessment.

## How to adopt it

**Our reading:** begin with one function and these steps.

1. Get the ASIL of each safety requirement from the hazard analysis before planning software work.
2. Buy the edition your customer or assessor names, and open the Part 6 tables at your ASIL.
3. List, for each highly recommended method, whether you do it, and write the reason where you do not.
4. Link each safety requirement to its design, code and test as the work happens.
5. Turn on branch coverage early if your level asks for it, and check MC/DC needs before choosing tools.
6. Keep the rest of your way of working, and put the reviews and checks into its sprints or stages.

## How it relates

The [V-model](v-model.md) gives Part 6 its shape: verification checks each refinement against the level above, and testing assesses each design phase.[^salay-2018] [Scrum](scrum.md) is a neighbor because the thesis company worked in sprints and wanted to keep agile's flexibility while applying this standard. A 2019 study also drew common principles, such as traceability and shared responsibility, from agile safety approaches.[^marchanka-2012][^steghofer-2019]

## What changes with AI

The assessment by Salay and Czarnecki, on the 2011 edition, names two obstacles for machine-learned components: they can lack a full specification, and people cannot interpret models such as neural networks.[^salay-2018]

- With a specification but a model nobody can interpret, the authors' weighted score puts verification methods at 0.26 and testing methods at 0.97, where 1 means all apply.[^salay-2018]
- They propose a gate: if a safety requirement can be implemented acceptably by programming, program it instead of using machine learning.[^salay-2018]

**Our reading:** for AI that writes code, the evidence is early.

- A 2025 study had language models write Python descriptions of driving functions for the concept phase and test them in simulation. In interviews with 11 experts, the authors heard that people must still review and test production code.[^nouri-2025]
- A 2026 preprint piloted a coding assistant with nine automotive developers for two weeks. Of the nine, six reported that its output conformed to standards always or mostly, and one of them answered always.[^zinovyeva-2026]
- The same authors say their automated checkers match patterns, which a model can satisfy without producing safer code. They did not measure functional correctness.[^zinovyeva-2026]

**Our reading:** treat an agent that writes safety code as a new source of faults under the same ASIL. Keep the reviews and coverage the level asks for, run the checks yourself, and ask your assessor how the tool must be qualified.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^din-2018]: ISO (2018). [ISO 26262-6:2018-12, Road vehicles - Functional safety - Part 6: Product development at the software level](https://www.dinmedia.de/en/standard/iso-26262-6/300423967). Primary source, accessed 2026-12-27.

[^salay-2018]: Rick Salay, Krzysztof Czarnecki (2018). [Using Machine Learning Safely in Automotive Software: An Assessment and Adaption of Software Process Requirements in ISO 26262](https://arxiv.org/abs/1808.01614). Commentary, accessed 2026-12-27.

[^marchanka-2012]: Aliaksandr Marchanka (2012). [Analysis of ISO26262 standard application in development of steer-by-wire systems](https://odr.chalmers.se/items/e1bf11d4-2e22-4632-8f48-2745473c6e52). Field study or report, accessed 2026-12-27.

[^steghofer-2019]: Jan-Philipp Steghöfer, Eric Knauss, Jennifer Horkoff, Rebekka Wohlrab (2019). [Challenges of Scaled Agile for Safety-Critical Systems](https://arxiv.org/abs/1911.12590). Field study or report, accessed 2026-12-27.

[^nouri-2022]: Ali Nouri, Christian Berger, Fredrik Törner (2022). [An Industrial Experience Report about Challenges from Continuous Monitoring, Improvement, and Deployment for Autonomous Driving Features](https://arxiv.org/abs/2403.09474). Field study or report, accessed 2026-12-27.

[^deluca-2026]: Marco De Luca, Domenico Francesco De Angelis, Domenico Amalfitano, Pasquale Cimmino, Anna Rita Fasolino (2026). [Inferring Equivalence Classes from Legacy Undocumented Embedded Binaries for ISO 26262-Compliant Testing](https://arxiv.org/abs/2604.22673). Field study or report, accessed 2026-12-27.

[^nouri-2025]: Ali Nouri et al (2025). [On Simulation-Guided LLM-based Code Generation for Safe Autonomous Driving Software](https://arxiv.org/abs/2504.02141). Field study or report, accessed 2026-12-27.

[^zinovyeva-2026]: Elizaveta Zinovyeva et al (2026). [Generation and Verification: Human-Agent Collaboration for Safety-Critical Automotive Software Engineering](https://arxiv.org/abs/2610.35982). Field study or report, accessed 2026-12-27.
