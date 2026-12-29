---
type: Process
title: NASA program/project life cycle
description: NASA divides a program or project into phases separated by Key Decision Points, where an official decides whether it may go on.
x-pb-id: nasa-program-project-life-cycle
x-pb-aliases: [NASA project life cycle, "Phases Pre-A to F", Phased Project Planning]
x-pb-kind: lifecycle-model
x-pb-layer: whole-effort
x-pb-origin:
  by: [NASA]
  year: 1968
  source: ppp-1968
x-pb-relations:
  - to: earned-value-management
    type: used-with
    note: NASA's handbook has a Mission Directorate hold an integrated baseline review before KDP C for projects that require earned value management.
x-pb-solves:
  - problem: investment-unchecked
    how: A project has to pass a Key Decision Point to enter the next phase, and one that fails may try again later or be terminated.
    evidence: origin
    source: seh
  - problem: big-risks-ignored
    how: Early phases mature risky technology and demonstrate feasible designs before the agency commits to a cost and a date.
    evidence: reading
    source: seh
  - problem: compliance-evidence
    how: Each phase ends with reviews and required products, and baselines are kept under configuration management.
    evidence: reading
    source: seh
x-pb-does-not-solve:
  - problem: dates-slip
    how: A 2012 audit reports that many NASA projects cost more and took longer than originally promised.
    evidence: field
    source: oig-2012
  - problem: plan-cannot-change
    how: After preliminary design, NASA expects almost every change to the baseline to refine it, and in operations a major change of architecture starts the life cycle over.
    evidence: origin
    source: seh
x-pb-fit:
  - when: { cost-of-late-change: high }
    effect: fits
    why: The handbook says significant design changes at and beyond Phase B become increasingly expensive.
    evidence: reading
    source: seh
  - when: { audit: traceability-required }
    effect: fits
    why: Reviews, gate products and configuration-managed baselines leave a dated record of each decision.
    evidence: reading
  - when: { requirements: evolving }
    effect: strains
    why: NASA's Inspector General judged that few projects should proceed to implementation unless requirements are well defined and stable and resources are set.
    evidence: reading
    source: oig-2012
  - when: { release-cadence: continuous }
    effect: strains
    why: The phases lead to one launch or delivery, and a stream of small releases has no single point to commit at.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2026 NASA study of generative AI in spacecraft design, Phases A to D, found faster requirement and analysis drafts, fabricated values and a heavy verification load.
  source: pesto-2026
x-pb-sources:
  - key: ppp-1968
    title: "Phased Project Planning Guidelines (NHB 7121.2)"
    author: NASA
    year: 1968
    url: https://ntrs.nasa.gov/api/citations/19720064044/downloads/19720064044.pdf
    kind: primary
    accessed: 2026-12-27
  - key: seh
    title: "NASA Systems Engineering Handbook (NASA/SP-2016-6105 Rev2)"
    author: NASA
    year: 2016
    url: https://ntrs.nasa.gov/api/citations/20170001761/downloads/20170001761.pdf
    kind: primary
    accessed: 2026-12-27
  - key: pm-handbook
    title: "NASA Space Flight Program and Project Management Handbook (NASA/SP-2014-3705)"
    author: [Michael P. Blythe, Mark P. Saunders, David B. Pye et al.]
    year: 2014
    url: https://ntrs.nasa.gov/api/citations/20150000400/downloads/20150000400.pdf
    kind: primary
    accessed: 2026-12-27
  - key: oig-2012
    title: "NASA's Challenges to Meeting Cost, Schedule, and Performance Goals (IG-12-021)"
    author: NASA Office of Inspector General
    year: 2012
    url: https://oig.nasa.gov/wp-content/uploads/2024/02/IG-12-021.pdf
    kind: field
    accessed: 2026-12-27
  - key: oig-2023
    title: "NASA's Management of the Space Launch System Booster and Engine Contracts (IG-23-015)"
    author: NASA Office of Inspector General
    year: 2023
    url: https://oig.nasa.gov/docs/IG-23-015.pdf
    kind: field
    accessed: 2026-12-27
  - key: oig-2025
    title: "NASA's Management of the Dragonfly Project (IG-25-011)"
    author: NASA Office of Inspector General
    year: 2025
    url: https://oig.nasa.gov/wp-content/uploads/2025/09/final-report-ig-25-011-nasas-managment-of-the-dragonfly-project.pdf
    kind: field
    accessed: 2026-12-27
  - key: usip-2019
    title: "NASA Undergraduate Student Instrument (USIP) Project--Lessons Learned"
    author: [Joyce L. Winterton, Dave Pierce, Janet Letchworth, Brenda Dingwall]
    year: 2019
    url: https://ntrs.nasa.gov/api/citations/20190028944/downloads/20190028944.pdf
    kind: field
    accessed: 2026-12-27
  - key: pesto-2026
    title: "Design and Development of Physical Spacecraft Systems using GenAI: a NASA PESTO Study"
    author: [Ryan T. Watkins et al.]
    year: 2026
    url: https://www.nasa.gov/wp-content/uploads/2026/11/pesto-genai-report-2026-v2.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: { none: "NASA sets these phases for its own programs and projects; to put decision points into your own work, start from the kit on the Stage-Gate® page." }
x-pb-reviewed: 2026-12-27
---
The NASA program/project life cycle sorts the work of a program or project into phases separated by Key Decision Points (KDPs). At a KDP, a decision authority decides whether the program or project is ready for the next phase.[^seh] For space flight projects the phases are Pre-Phase A, then A to F, from concept studies to closeout.[^seh]

This page describes the space flight project life cycle. NASA has separate governing documents for information technology and for research and technology projects.[^seh] **Our reading:** records of use outside NASA are thin. For use, this page draws on three audits by NASA's Inspector General and a NASA paper about university student teams.[^oig-2012][^oig-2023][^oig-2025][^usip-2019]

## At a glance

![A time axis of phases Pre-A to F with Key Decision Points and reviews. KDP B gives a range of cost estimates and KDP C one committed baseline. Lines mark 15 and 30 percent growth until Phase D ends, and a launch flag follows KDP E](nasa-program-project-life-cycle.svg)

Phases A and B are Formulation, and C to F are Implementation. The review just before a KDP gives the decision authority a basis to approve or refuse.[^pm-handbook] For projects with a life-cycle cost over $250 million, NASA shows a range of estimates at KDP B and commits to a cost and schedule at KDP C.[^pm-handbook] For those projects, growth of 15 percent or more in development cost, Phases C and D, is reported to Congress, and 30 percent or more is a breach.[^pm-handbook] The drawing is schematic, and its widths are not durations.

## Words used here

| Word | What it means here |
|---|---|
| Formulation | Phases A and B, before NASA commits to carrying the project out.[^pm-handbook] |
| Implementation | Phases C to F.[^pm-handbook] **Our reading:** it covers much more than writing code. |
| Decision Authority | The individual the agency authorizes to make the important decisions for a program or project.[^seh] |
| Baseline | An agreed set of requirements, designs or documents that changes only through formal approval.[^seh] For cost and schedule, it is what NASA committed to.[^pm-handbook] |
| Tailoring | Adjusting the requirements to the project, for example by combining reviews and documents.[^pm-handbook] |

## Where it comes from

NASA published the Phased Project Planning Guidelines, NHB 7121.2, in August 1968, as the first guidelines for a concept that a policy directive prescribed.[^ppp-1968] They had four phases: A, preliminary analysis; B, definition; C, design; and D, development and operations.[^ppp-1968] The stated aim was to raise the probability of meeting the specified performance within the original resource and schedule estimates.[^ppp-1968] That directive is not among this page's sources, so the entry is dated 1968.

The 2016 Systems Engineering Handbook gives seven phases and refers to NPR 7120.5, the requirements document for space flight projects.[^seh] For NPR 7120.5 this page relies on NASA's handbooks and audit accounts, not on the directive itself.

| Phase | Work[^seh] |
|---|---|
| Pre-A | concept studies: many ideas and alternatives |
| A | concept and technology development |
| B | preliminary design and technology completion |
| C | final design and fabrication |
| D | system assembly, integration and test, launch |
| E | operations and sustainment |
| F | closeout |

NASA's management handbook says that Pre-Phase A is not part of the project life cycle itself. A Mission Directorate pays for concept studies before a new project starts.[^pm-handbook]

## What it solves

- **Money that flows on without a decision.** Phase boundaries are placed to give "natural points for 'go' or 'no-go' decisions". A project that fails to pass a KDP may be allowed to try again after fixing the gaps, or it may be terminated.[^seh]
- **Commitment before the facts.** For projects over $250 million, the external commitment comes at the end of Phase B, after preliminary design.[^seh] The management handbook has a project bring "mission-critical or enabling technology, as needed", to a model or prototype shown in a relevant environment (Technology Readiness Level 6) by KDP C, unless the technology plan says otherwise.[^pm-handbook]
- **Judgment only by the people doing the work.** Life-cycle reviews include an independent assessment, and the review just before a KDP gives the decision authority a basis to approve or refuse.[^pm-handbook]
- **Optimistic budgets.** NASA policy, as a 2012 audit describes it, budgets projects at a level with a 70 percent probability of finishing within cost and schedule.[^oig-2012] The auditors wrote that the combined effect of this and other recent steps was not yet entirely clear.[^oig-2012] The handbook calls this analysis the joint cost and schedule confidence level, applies the 70 percent to projects over $250 million and to some programs, and allows the decision authority to approve another level.[^pm-handbook]

## What it does not solve

- **Cost and schedule growth.** A 2012 audit says "many NASA projects cost significantly more to complete and take much longer to launch than originally promised". For the Mars Science Laboratory, development cost rose 83 percent, from $969 million to $1.77 billion.[^oig-2012]
- **A baseline that holds.** The Space Launch System committed in 2014 to launch by November 2018. It was rebaselined in early 2020 to November 2021, and Artemis I flew in late 2022.[^oig-2023]
- **Growth before the baseline.** The Dragonfly project was replanned four times at NASA's direction between June 2019 and July 2023. Its April 2024 baseline put the life-cycle cost at $3.35 billion, with launch in July 2028 instead of April 2026.[^oig-2025]
- **Unstable funding.** Nearly 75 percent of the 85 people the 2012 audit interviewed named it among the most significant challenges to project management. They noted that it may result from actions by the President, Congress or NASA itself.[^oig-2012]
- **Changes of direction late on.** After preliminary design, "almost all changes to the baseline are expected to represent successive refinements, not fundamental changes".[^seh] In Phase E, a major change to the system architecture counts as a new need, which sends the project back to the start of the life cycle.[^seh]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Late design changes are very costly | fits | The handbook says "significant design changes at and beyond Phase B become increasingly expensive".[^seh] |
| An outside body must see each decision | fits | **Our reading:** reviews, gate products and baselines leave a record of what was decided and when. |
| A small, low-cost project | fits, if tailored | Teams are expected to tailor the requirements, for example by combining reviews and documents.[^pm-handbook] |
| Requirements and technology still moving | strains | The Inspector General judged that "few projects should proceed to implementation unless requirements are well-defined and stable" and resources are set.[^oig-2012] |
| Continuous releases | strains | **Our reading:** the phases lead to one launch, and a stream of small releases has no single point to commit at. |

## Strengths and weaknesses

- **Strength:** the decision can be no. In May 2012 NASA ended a small X-ray mission at its confirmation review. Its managers estimated $135 million, against a $105 million cap, and an independent estimate said $150 million.[^oig-2012]
- The systems engineering handbook says a review's formality can be adjusted. A large project might run it over several weeks, while a small one might take a few hours around a table with a few stakeholders.[^seh]
- **Weakness:** a single commitment point may come too early for complex work. Some people the 2012 audit interviewed said such projects may still have too many unknowns at KDP C for an accurate estimate.[^oig-2012]
- **Weakness:** tailoring takes effort. The systems engineering handbook says that fitting its systems engineering requirements and practices to a specific project "can be complicated and arduous".[^seh]
- **Our reading:** the record here cannot say how NASA's projects would have done without the life cycle. No source cited on this page compares the two.

**Our reading:** university student teams have met a lighter, related set of reviews. In a 2016 NASA program, teams had to write plans consistent with NPR 7120.8, the research and technology requirements. Their four required reviews were concept, preliminary design, critical design and mission readiness.[^usip-2019] By June 2019, 20 of 47 projects had flown and 18 were booked on flights for 2019 or 2020. The authors, from NASA, say the expected timeframe, two years plus a one-year extension, was challenging, especially for CubeSat teams.[^usip-2019]

## How it goes wrong

- **Buy-in.** A 2010 NASA management handbook, quoted in the 2012 audit, uses this word for an overly optimistic estimate made to get a project started and funded. The result can be cancellation or more money taken from other missions.[^oig-2012] The quoted passage says buy-in can follow when cost and schedule are fixed before the technical scope is understood.[^oig-2012]
- **Optimism at the gate.** On the Mars Science Laboratory, project officials did not follow independent advice to hold larger cost reserves. At the critical design review, NASA raised the reserves and let the project pass, while its internal assessment team saw very little chance of meeting the launch date.[^oig-2012]
- **Success defined only in technical terms.** The 2012 audit reviewed seven project plans and found no success criteria for cost or schedule in any of them.[^oig-2012]
- **Our reading:** watch for work that runs ahead of the decision. In November 2023 a NASA review found that Dragonfly had met the technical requirements. Budget uncertainty led management to authorize next-phase work, limited to fiscal 2024 funds, without formally passing KDP C. The auditors called this atypical, judged the reasoning sound and reported no harm from it.[^oig-2025]
- **Thin reserves carried forward.** NASA let Dragonfly into final design with "lower than optimum" reserves. The project planned to delay development and testing, which the auditors warned can mean risks are found late.[^oig-2025]

## How to adopt it

**Our reading:** outside a space agency, the smallest version that keeps the idea has five steps.

1. Write down the phases and name one person who decides at each boundary.
2. Before work starts, say what must be shown to leave each phase.
3. Spend the early phases on the parts you are least sure can be built.
4. Promise a cost and date only after a preliminary design, and give a range before that.
5. State in advance what growth sends the project back for a new decision, and allow the answer to be stop.

NASA's management handbook lists combining documents and reviews as common ways to tailor. Dropping an unneeded requirement takes permission from the requirement's owner.[^pm-handbook]

## How it relates

[Earned value management](earned-value-management.md) measures performance against the plan. For projects that require it, the Mission Directorate holds an integrated baseline review as part of preparing for KDP C.[^pm-handbook]

## What changes with AI

- The 2016 Systems Engineering Handbook does not mention artificial intelligence or machine learning.[^seh]
- A 2026 NASA study tried a commercial generative AI tool on a Mars helicopter design, aiming at preliminary design fidelity. Within the pilot's scope, the team did not reach a full design of that fidelity.[^pesto-2026]
- It reports that drafting requirements from an earlier helicopter's records took hours, where a systems engineer would typically need several days. The drafts showed good consistency with the existing baseline.[^pesto-2026]
- In a gap assessment, some numbers were wrong or invented while looking plausible. The authors found verification a significant workload.[^pesto-2026]
- The same report says there is no consensus on how approval processes should adapt to AI.[^pesto-2026]
- **Our reading:** an AI draft can make an early phase look more mature than it is. At a KDP, ask which numbers a person has traced to a source.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^ppp-1968]: NASA (1968). [Phased Project Planning Guidelines (NHB 7121.2)](https://ntrs.nasa.gov/api/citations/19720064044/downloads/19720064044.pdf). Primary source, accessed 2026-12-27.

[^seh]: NASA (2016). [NASA Systems Engineering Handbook (NASA/SP-2016-6105 Rev2)](https://ntrs.nasa.gov/api/citations/20170001761/downloads/20170001761.pdf). Primary source, accessed 2026-12-27.

[^pm-handbook]: Michael P. Blythe, Mark P. Saunders, David B. Pye et al (2014). [NASA Space Flight Program and Project Management Handbook (NASA/SP-2014-3705)](https://ntrs.nasa.gov/api/citations/20150000400/downloads/20150000400.pdf). Primary source, accessed 2026-12-27.

[^oig-2012]: NASA Office of Inspector General (2012). [NASA's Challenges to Meeting Cost, Schedule, and Performance Goals (IG-12-021)](https://oig.nasa.gov/wp-content/uploads/2024/02/IG-12-021.pdf). Field study or report, accessed 2026-12-27.

[^oig-2023]: NASA Office of Inspector General (2023). [NASA's Management of the Space Launch System Booster and Engine Contracts (IG-23-015)](https://oig.nasa.gov/docs/IG-23-015.pdf). Field study or report, accessed 2026-12-27.

[^oig-2025]: NASA Office of Inspector General (2025). [NASA's Management of the Dragonfly Project (IG-25-011)](https://oig.nasa.gov/wp-content/uploads/2025/09/final-report-ig-25-011-nasas-managment-of-the-dragonfly-project.pdf). Field study or report, accessed 2026-12-27.

[^usip-2019]: Joyce L. Winterton, Dave Pierce, Janet Letchworth, Brenda Dingwall (2019). [NASA Undergraduate Student Instrument (USIP) Project--Lessons Learned](https://ntrs.nasa.gov/api/citations/20190028944/downloads/20190028944.pdf). Field study or report, accessed 2026-12-27.

[^pesto-2026]: Ryan T. Watkins et al (2026). [Design and Development of Physical Spacecraft Systems using GenAI: a NASA PESTO Study](https://www.nasa.gov/wp-content/uploads/2026/11/pesto-genai-report-2026-v2.pdf). Field study or report, accessed 2026-12-27.
