---
type: Process
title: V-model (Vee model)
description: A lifecycle picture that pairs each level of definition with a matching level of verification or validation, planned early and run late.
x-pb-id: v-model
x-pb-kind: lifecycle-model
x-pb-layer: whole-effort
x-pb-aliases: [Vee model, V-shaped model, Dual Vee model, V字モデル]
x-pb-origin:
  by: [Kevin Forsberg, Harold Mooz]
  year: 1991
  source: forsberg
x-pb-relations:
  - to: waterfall-model
    type: derived-from
    note: Forsberg and Mooz write that the left side of their Vee descends as in the waterfall model, and the SEBoK calls the Vee an extension of it.
  - to: spiral-model
    type: used-with
    note: An addendum to the Forsberg and Mooz paper reads Boehm's spiral as the risk work and user evaluation done off the core of the Vee.
  - to: iterative-and-incremental-development
    type: used-with
    note: Forsberg and Mooz draw incremental releases as a series of displaced, overlapping Vees.
x-pb-solves:
  - problem: requirements-misread
    how: The method of verification is settled while each requirement is written, which lowers the chance of a requirement that nobody can measure or check.
    evidence: reading
    source: forsberg
  - problem: test-coverage-unknown
    how: Each level of requirements has a matching verification plan, so a level with no planned check shows as a gap.
    evidence: reading
    source: forsberg
  - problem: compliance-evidence
    how: Documents are approved and put under configuration management at control gates, which leaves a record of what was agreed and checked.
    evidence: reading
    source: forsberg
x-pb-does-not-solve:
  - problem: stakeholder-feedback-late
    how: On the core of one Vee the user validates the system after it is built and verified, though the paper also offers early models, user evaluation off the core and incremental releases.
    evidence: reading
    source: forsberg
  - problem: plan-cannot-change
    how: The 1991 paper says user requirement changes after preliminary design review should wait for a later release, and a significant one that cannot wait restarts the whole Vee.
    evidence: origin
    source: forsberg
  - problem: defects-found-late
    how: Planning a check early does not run it early, and the checks for upper levels still wait for integration.
    evidence: reading
x-pb-fit:
  - when: { requirements: fixed-upfront }
    effect: fits
    why: The SEBoK says sequential approaches, which include the Vee, are best suited to well-defined and stable requirements.
    evidence: field
    source: sebok-sequential
  - when: { audit: traceability-required }
    effect: fits
    why: Kneuper reports that many functional safety standards for software still require or expect a V-shaped model.
    evidence: field
    source: kneuper-2018
  - when: { requirements: unknown }
    effect: strains
    why: Where user requirements are too vague to be final at preliminary design review, the proposers give incremental releases, each with its own Vee, as one approach.
    evidence: origin
    source: forsberg
  - when: { release-cadence: continuous }
    effect: strains
    why: One pass down and up assumes a point where the parts below are finished, which a continuous flow of small releases rarely has.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2025 preprint ran LLM agent teams through V-model, waterfall and agile workflows; the V-model runs produced the most code, and agile runs had a lower median failure rate in human testing, an effect of process that the authors call marginal.
  source: ha-2025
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
  - key: falcao-2024
    title: "Experiences in Using the V-Model as a Framework for Applied Doctoral Research (preprint)"
    author: [Rodrigo Falcão, Andreas Jedlitschka, Frank Elberzhager, Dieter Rombach]
    year: 2024
    url: https://arxiv.org/abs/2407.04563
    kind: commentary
    accessed: 2026-12-27
  - key: sebok-sequential
    title: Sequential Development Approach (Guide to the Systems Engineering Body of Knowledge)
    author: [David Endler, Mike Yokell, Garry Roedler]
    year: 2026
    url: https://sebokwiki.org/wiki/Sequential_Development_Approach
    kind: commentary
    accessed: 2026-12-27
  - key: sebok-2021
    title: "Guide to the Systems Engineering Body of Knowledge, version 2.4, Part 3"
    author: SEBoK Editorial Board
    year: 2021
    url: https://sebokwiki.org/draft/w/img_auth.php/f/f6/Guide_to_the_Systems_Engineering_Body_of_Knowledge%2C_v._2.4%2C_Part_3.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: ipa-2013
    title: "共通フレーム2013の概説 (Outline of the Common Frame 2013, seminar slides, in Japanese)"
    author: Takashi Muroya
    year: 2013
    url: https://www.ipa.go.jp/archive/files/000027415.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: kasauli-2020
    title: "Agile Islands in a Waterfall Environment: Requirements Engineering Challenges and Strategies in Automotive (EASE 2020 paper, read as the arXiv copy)"
    author: [Rashidah Kasauli, Eric Knauss, Joyce Nakatumba-Nabende, Benjamin Kanagwa]
    year: 2020
    url: https://arxiv.org/abs/2106.11187
    kind: field
    accessed: 2026-12-27
  - key: wu-2024
    title: "An Exploratory Study of V-Model in Building ML-Enabled Software: A Systems Engineering Perspective (preprint copy)"
    author: Jie JW Wu
    year: 2024
    url: https://arxiv.org/abs/2308.05381
    kind: field
    accessed: 2026-12-27
  - key: ha-2025
    title: "Evaluating Classical Software Process Models as Coordination Mechanisms for LLM-Based Software Generation (preprint)"
    author: [Duc Minh Ha, Phu Trac Kien, Tho Quan, Anh Nguyen-Duc]
    year: 2025
    url: https://arxiv.org/abs/2509.13942
    kind: field
    accessed: 2026-12-27
  - key: dautovi-2026
    title: "VeeReview: Measuring Build–Verify Pairs in Agent-Authored Pull Requests from a V-Model Perspective (preprint)"
    author: [Gabriel Dautovi, Jie JW Wu]
    year: 2026
    url: https://arxiv.org/abs/2610.29143
    kind: field
    accessed: 2026-12-27
x-pb-kit: v-model
x-pb-reviewed: 2026-12-27
---
The V-model draws development as a V. Work breaks a system down from the user's needs to its smallest parts on the left, then integrates and checks it level by level on the right.[^forsberg] Each level on the left has a partner on the right, and the check for that level is planned when the level is defined.[^forsberg]

## At a glance

![A V drawn over a time axis: user needs, system spec, item design and build-to detail go down the left side to fabrication at the bottom, and four arcs carry each level's verification or validation plan across to the matching check on the right](v-model.svg)

In the drawing, time runs from left to right and height is the level of the system, with the whole system at the top. Each arc is a plan for a check, written on the way down and carried out on the way up.[^forsberg] The top arc is the longest, so the validation planned first is run last. The levels follow the summary chart of the 1991 paper, with shortened labels.[^forsberg] The drawing is schematic, and the lengths show order, not measured durations.

## What people mean by it

Ralf Kneuper finds that the German name "V-Modell" is or was used with two or three different meanings.[^kneuper-2018]

| What "we use the V-model" can mean | How to tell | What to expect |
|---|---|---|
| A V-shaped lifecycle model, as this page describes | Each design level has a matching check | A pairing of what is built with how it is checked[^kneuper-2018] |
| The German federal process standard, V-Modell and now V-Modell XT | A contract or an authority names it | Its own products and roles. Kneuper says it is V-shaped only with reservations, and it is the main meaning in German-speaking countries.[^kneuper-2018] |
| Any process model | An older German text, from around 1990 | The letter V stood for "Vorgehensmodell", German for process model[^kneuper-2018] |

**Our reading:** ask which document the contract or audit names. Then ask to see, for one requirement, the check that was written before it was built.

## Words used here

| Word | What it means here |
|---|---|
| Level | A step in the breakdown of the system, from the whole down to its smallest parts.[^forsberg] |
| Verification | Proof that a product meets its specification.[^forsberg] |
| Validation | A demonstration that the user's needs are met, whatever the specification says.[^forsberg] |
| Baseline | An agreed state, such as the user requirements or the as-built product, put under configuration management when approved.[^forsberg] |
| Gate | **Our reading:** the point where a level is approved before work moves on.[^forsberg] |

## Where it comes from

Kevin Forsberg and Harold Mooz of the Center for Systems Management presented their "Vee" at a systems engineering conference in Chattanooga in October 1991. We read a reprint from the company, with 1995 and 1996 copyright lines and an addendum.[^forsberg] Their Vee starts with user needs at the upper left and ends with a system the user has validated at the upper right. They write that the summary chart follows the basic outline of a "Vee" chart that NASA developed in its Software Management and Assurance Program.[^forsberg] We did not read that NASA chart.

Accounts differ on who drew the V first.

| Account | What it says |
|---|---|
| Ralf Kneuper, 2018 | Barry Boehm introduced the V-shaped presentation in 1979, to show verification and validation better. The pairing of stages is already in Benington's 1956 model, which is not V-shaped.[^kneuper-2018] |
| Falcão and colleagues, 2024 | The V-model dates back to 1986 and Paul Rook's article in the Software Engineering Journal, in the context of software testing.[^falcao-2024] |
| Forsberg and Mooz, 1991 | Their chart follows the outline of the NASA chart.[^forsberg] |

We did not read Boehm's 1979 or Rook's 1986 text. This page dates its entry to 1991 because that is the oldest description by proposers that we could read.

The German V-Modell is the federal government's process standard, first developed by the company IABG for the Bundeswehr and the defence ministry. A prototype appeared in 1989. The standard became binding for Bundeswehr projects in 1991 and for federal administration projects in 1992.[^kneuper-2018] Its current form is covered under [V-Modell XT](v-modell-xt.md).

The Dual Vee model belongs to this entry. The Guide to the Systems Engineering Body of Knowledge (SEBoK) describes it as a "three-dimensional system development model that integrates product and process in the creation of the system and component architectures".[^sebok-2021] It credits the figure to Forsberg, Mooz and Cotterman in 2005.[^sebok-sequential] We did not read the authors' own descriptions of the Dual Vee.

In Japanese the name is written V字モデル. Slides from the Information-technology Promotion Agency on its Common Frame 2013 list, among its main ideas, a proposal to adopt a "Ｖ字モデル" that pairs design processes with test processes.[^ipa-2013]

## What it solves

- **Requirements that cannot be checked.** Forsberg and Mooz ask teams to decide how each level's requirements will be verified while they are still writing them. The aim, they say, is to lower the chance of a requirement that nobody can measure or verify.[^forsberg]
- **Verification taken for validation.** The paper separates the two checks. Verification is proof against each product's specification. Validation is a demonstration, short of proof, that the user's needs are met, whatever the specification says.[^forsberg]
- **Test work that starts too late to be planned.** Test philosophy and planning develop together with the breakdown of the system. Systems engineering also oversees the design of test equipment and test procedures.[^forsberg]
- **Losing track of what was agreed.** The paper sets six baselines, from user requirements to the as-built product, and puts each under configuration management when it is approved.[^forsberg]
- **A hidden cost in a design choice.** The paper says verification can drive cost and schedule, and may even be what separates one candidate concept from another.[^forsberg]

## What it does not solve

- **Our reading:** it does not put a working system before the user early. Validation of the whole sits at the top right. The paper does allow early feasibility models to clarify requirements, shows user evaluation in work off the core of the V, and offers incremental releases.[^forsberg]
- **Late changes.** The paper keeps upward iteration with user requirements to a minimum unless the user is still producing them. A change after preliminary design review should be held for the next model or release. If a significant change absolutely must be made, the project should stop and restart a new Vee.[^forsberg]
- **Checking the requirements themselves.** Kneuper notes that V-shaped models mostly do not consider validation of the requirements themselves.[^kneuper-2018]
- **The whole life of a product.** The SEBoK says the Vee covers only the development stage, so it is not a life cycle model.[^sebok-sequential] The foldout chart of the 1991 paper does run on into production, operations and phaseout.[^forsberg]
- **Our reading:** writing a good requirement and designing a good test are left to the team. The paper asks that requirements can be verified, and leaves the technique to the team.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements are well defined and stable | fits | The SEBoK says sequential approaches, of which the Vee is its example, suit this case.[^sebok-sequential] |
| Software under functional safety standards | fits | Many functional safety standards for software, such as IEC 61508, require or at least expect a V-shaped model.[^kneuper-2018] |
| Hardware and software in one system | fits | The upper levels can treat the whole system, while software development sits lower in the V and is integrated on the way up.[^kneuper-2018] |
| Requirements too vague at preliminary design | strains | One approach the proposers give is predetermined incremental releases, drawn as displaced, overlapping Vees.[^forsberg] |
| Heavy iteration with user requirements after system design review | strains | The paper reads it as a probable sign that early gates were passed too soon.[^forsberg] |
| Agile teams inside a plan-driven V process | strains | A case study in two departments of one car maker found requirements and traceability problems where the two met.[^kasauli-2020] |

## Strengths and weaknesses

- The SEBoK counts the depiction of relations between the two sides as one strength. It says the Vee "encourages engineers to think ahead about how each part of the system will be verified, helping to reduce the risk of late failures."[^sebok-sequential]
- Kneuper reports that V-shaped models became widespread for technical and especially safety-critical systems. He also says they are losing importance in information systems compared with agile methods, with public-sector clients as an exception.[^kneuper-2018]
- A study interviewed 11 practitioners about building software with machine learning parts. It found that the V-model's decomposition, clear boundaries and consistent verification match their collaboration problems, despite extra effort. It did not follow a team using the model.[^wu-2024]
- The same study lists limits: trouble going back between phases, such as from design to requirements, poor fit for cyclical work, heavy documentation, and low speed and flexibility. To the author's knowledge, no organization had adopted it for machine learning development.[^wu-2024]
- **Our reading:** no source cited on this page compares human teams with and without the V-model on delivered defects. The process comparison under What changes with AI used LLM agents.

## How it goes wrong

- **Gates passed early.** The proposers say one cause of premature advance is that the right technical experts were not involved early. Requirements and design concepts get accepted that cannot be built, inspected or maintained.[^forsberg]
- **Requirements that developers do not know.** In the car maker study, where agile teams worked inside a V-shaped process, developers in both departments lacked awareness of the higher-level requirements. In one of them, mismatches between requirements and implementation surfaced during testing.[^kasauli-2020]
- **Traceability that falls behind.** The same study found it suffering under the pace of agile work, with much effort spent keeping links current and unclear responsibility in places.[^kasauli-2020]
- **Our reading:** the V is used as a waterfall with a longer test phase. The left side is written without verification plans, and the right side invents them later. The sign is a test team that first reads the requirements when integration starts.
- **Our reading:** the picture is read as forbidding early code. The paper says the opposite: detailed work early in the cycle is not prohibited, and feasibility models may be required.[^forsberg]

## How to adopt it

**Our reading:** this is the smallest version we would still call by the name. A small team can do it with one document per level and a short review as the gate. Steps 2 to 5 draw on the paper and its addendum, and the rule in step 2 against early approval is ours.[^forsberg]

1. With the user, write the needs and how the finished system will be validated against them.
2. At each level down, write the requirement and, beside it, how it will be verified. Do not approve a level until both exist.
3. Involve test, operation and manufacturing people while concepts are still open.
4. Build small models early for anything you are unsure is feasible.
5. Approve each level at a gate, and change it afterwards only with the formal approval of those affected.
6. Verify from the bottom up, then validate the whole with the user.

## How it relates

The left side of the Vee follows the [waterfall model](waterfall-model.md). The Vee then turns upward to integrate and verify, and the paper says that unlike the common view of waterfall, early detailed work is allowed.[^forsberg]

The addendum draws the [spiral model](spiral-model.md) as risk analysis and user evaluation off the core of the Vee. A low-risk project does little of that work and follows a waterfall down the left side.[^forsberg] For incremental releases, the Vee fans into displaced Vees, which connects it to [iterative and incremental development](iterative-and-incremental-development.md).[^forsberg]

The [W-model](w-model.md) is a later variant that stresses testing further. Kneuper names versions by Herzlich and by Spillner.[^kneuper-2018]

## What changes with AI

- A 2025 preprint ran 11 small and medium software projects through waterfall, V-model and agile workflows of LLM agents. The V-model runs produced the most lines of code. At the median they also had the fewest code smells: 1, against 2 for waterfall and 4 for agile.[^ha-2025]
- In that preprint, the median failure rate in human testing was 40% for agile, 90% for the V-model and 100% for waterfall. The authors call the effect of process on this measure marginal and warn against reading much into it.[^ha-2025]
- A 2026 preprint used the V-model's build and verify pairs to judge the verification evidence in pull requests by agents and by people. The measuring tool, which relies partly on a language model, missed the agreement level set in advance, and its two human raters agreed weakly with each other. The authors say such a measure needs a mechanically decided part and a validated human reference before it can support comparisons. We read the abstract, the introduction and the sections on calibration.[^dautovi-2026]
- **Our reading:** agents can produce both sides of the V quickly, including tests that repeat the mistakes of the design they were written from. A person should still approve each level's requirement and check, and validation still needs a real user.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^forsberg]: Kevin Forsberg, Harold Mooz (1991). [The Relationship of System Engineering to the Project Cycle (1991 conference paper, reprinted by the Center for Systems Management with an addendum)](https://web.archive.org/web/20090227123750id_/http://www.csm.com/repository/model/rep/o/pdf/Relationship%20of%20SE%20to%20Proj%20Cycle.pdf). Primary source, accessed 2026-12-27.

[^kneuper-2018]: Ralf Kneuper (2018). [Die geschichtliche Entwicklung des V-Modells (IUBH Discussion Papers, IT & Engineering 1/2018, in German)](https://www.econstor.eu/bitstream/10419/229134/1/iubh-dp-it2018-1.pdf). Commentary, accessed 2026-12-27.

[^falcao-2024]: Rodrigo Falcão, Andreas Jedlitschka, Frank Elberzhager, Dieter Rombach (2024). [Experiences in Using the V-Model as a Framework for Applied Doctoral Research (preprint)](https://arxiv.org/abs/2407.04563). Commentary, accessed 2026-12-27.

[^sebok-sequential]: David Endler, Mike Yokell, Garry Roedler (2026). [Sequential Development Approach (Guide to the Systems Engineering Body of Knowledge)](https://sebokwiki.org/wiki/Sequential_Development_Approach). Commentary, accessed 2026-12-27.

[^sebok-2021]: SEBoK Editorial Board (2021). [Guide to the Systems Engineering Body of Knowledge, version 2.4, Part 3](https://sebokwiki.org/draft/w/img_auth.php/f/f6/Guide_to_the_Systems_Engineering_Body_of_Knowledge%2C_v._2.4%2C_Part_3.pdf). Commentary, accessed 2026-12-27.

[^ipa-2013]: Takashi Muroya (2013). [共通フレーム2013の概説 (Outline of the Common Frame 2013, seminar slides, in Japanese)](https://www.ipa.go.jp/archive/files/000027415.pdf). Commentary, accessed 2026-12-27.

[^kasauli-2020]: Rashidah Kasauli, Eric Knauss, Joyce Nakatumba-Nabende, Benjamin Kanagwa (2020). [Agile Islands in a Waterfall Environment: Requirements Engineering Challenges and Strategies in Automotive (EASE 2020 paper, read as the arXiv copy)](https://arxiv.org/abs/2106.11187). Field study or report, accessed 2026-12-27.

[^wu-2024]: Jie JW Wu (2024). [An Exploratory Study of V-Model in Building ML-Enabled Software: A Systems Engineering Perspective (preprint copy)](https://arxiv.org/abs/2308.05381). Field study or report, accessed 2026-12-27.

[^ha-2025]: Duc Minh Ha, Phu Trac Kien, Tho Quan, Anh Nguyen-Duc (2025). [Evaluating Classical Software Process Models as Coordination Mechanisms for LLM-Based Software Generation (preprint)](https://arxiv.org/abs/2509.13942). Field study or report, accessed 2026-12-27.

[^dautovi-2026]: Gabriel Dautovi, Jie JW Wu (2026). [VeeReview: Measuring Build–Verify Pairs in Agent-Authored Pull Requests from a V-Model Perspective (preprint)](https://arxiv.org/abs/2610.29143). Field study or report, accessed 2026-12-27.
