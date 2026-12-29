# V-model (Vee model)

`v-model` · lifecycle-model · The whole effort · also called Vee model, V-shaped model, Dual Vee model, V字モデル

A lifecycle picture that pairs each level of definition with a matching level of verification or validation, planned early and run late.

* This page as Markdown: https://process-bible.koeda.me/processes/v-model.md
* Origin: Kevin Forsberg, Harold Mooz, 1991
* Starter kit: [Starting the V-model](../kits/v-model.md)
* With AI (re-evaluated): A 2025 preprint ran LLM agent teams through V-model, waterfall and agile workflows; the V-model runs produced the most code, and agile runs had a lower median failure rate in human testing, an effect of process that the authors call marginal.[^ha-2025]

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

## How to adopt it

**Our reading:** this is the smallest version we would still call by the name. A small team can do it with one document per level and a short review as the gate. Steps 2 to 5 draw on the paper and its addendum, and the rule in step 2 against early approval is ours.[^forsberg]

1. With the user, write the needs and how the finished system will be validated against them.
2. At each level down, write the requirement and, beside it, how it will be verified. Do not approve a level until both exist.
3. Involve test, operation and manufacturing people while concepts are still open.
4. Build small models early for anything you are unsure is feasible.
5. Approve each level at a gate, and change it afterwards only with the formal approval of those affected.
6. Verify from the bottom up, then validate the whole with the user.

## How it goes wrong

- **Gates passed early.** The proposers say one cause of premature advance is that the right technical experts were not involved early. Requirements and design concepts get accepted that cannot be built, inspected or maintained.[^forsberg]
- **Requirements that developers do not know.** In the car maker study, where agile teams worked inside a V-shaped process, developers in both departments lacked awareness of the higher-level requirements. In one of them, mismatches between requirements and implementation surfaced during testing.[^kasauli-2020]
- **Traceability that falls behind.** The same study found it suffering under the pace of agile work, with much effort spent keeping links current and unclear responsibility in places.[^kasauli-2020]
- **Our reading:** the V is used as a waterfall with a longer test phase. The left side is written without verification plans, and the right side invents them later. The sign is a test team that first reads the requirements when integration starts.
- **Our reading:** the picture is read as forbidding early code. The paper says the opposite: detailed work early in the cycle is not prohibited, and feasibility models may be required.[^forsberg]

## Problems it addresses

* `requirements-misread`: **Our reading:** The method of verification is settled while each requirement is written, which lowers the chance of a requirement that nobody can measure or check.[^forsberg]
* `test-coverage-unknown`: **Our reading:** Each level of requirements has a matching verification plan, so a level with no planned check shows as a gap.[^forsberg]
* `compliance-evidence`: **Our reading:** Documents are approved and put under configuration management at control gates, which leaves a record of what was agreed and checked.[^forsberg]

## Problems it is named as not solving

* `stakeholder-feedback-late`: **Our reading:** On the core of one Vee the user validates the system after it is built and verified, though the paper also offers early models, user evaluation off the core and incremental releases.[^forsberg]
* `plan-cannot-change`: The 1991 paper says user requirement changes after preliminary design review should wait for a later release, and a significant one that cannot wait restarts the whole Vee. (the proposer's own material)[^forsberg]
* `defects-found-late`: **Our reading:** Planning a check early does not run it early, and the checks for upper levels still wait for integration.

## The rows the chooser weighs

* Fits `requirements=fixed-upfront`: The SEBoK says sequential approaches, which include the Vee, are best suited to well-defined and stable requirements. (a study or report)[^sebok-sequential]
* Fits `audit=traceability-required`: Kneuper reports that many functional safety standards for software still require or expect a V-shaped model. (a study or report)[^kneuper-2018]
* Strains `requirements=unknown`: Where user requirements are too vague to be final at preliminary design review, the proposers give incremental releases, each with its own Vee, as one approach. (the proposer's own material)[^forsberg]
* Strains `release-cadence=continuous`: **Our reading:** One pass down and up assumes a point where the parts below are finished, which a continuous flow of small releases rarely has.

## Relations

* this derived-from [Waterfall model](waterfall-model.md): Forsberg and Mooz write that the left side of their Vee descends as in the waterfall model, and the SEBoK calls the Vee an extension of it.
* this used-with [Spiral model](spiral-model.md): An addendum to the Forsberg and Mooz paper reads Boehm's spiral as the risk work and user evaluation done off the core of the Vee.
* this used-with [Iterative and incremental development](iterative-and-incremental-development.md): Forsberg and Mooz draw incremental releases as a series of displaced, overlapping Vees.
* [Automotive SPICE](automotive-spice.md) used-with this: The annex shows system engineering processes in a V with domain processes plugged in below, and the model itself prescribes no order of work.
* [DO-178C Software Considerations in Airborne Systems and Equipment Certification](do-178c-software-considerations-in-airborne-systems-and-equipment-certification.md) used-with this: A 2025 preprint by one author describes a company that developed DAL A flight control software on a V-model under DO-178C before it tried Scrum.
* [ECSS-M-ST-10C Space project planning and implementation](ecss-m-st-10c-space-project-planning-and-implementation.md) used-with this: The standard orders its reviews top down to the preliminary design review and bottom up from the critical design review, and calls this the "V model".
* [GAMP 5](gamp-5.md) used-with this: PIC/S guidance of 2007, describing GAMP 4, says the GAMP guide adopts a V framework and does not mandate it.
* [IEC 62304 Medical device software life cycle processes](iec-62304-medical-device-software-life-cycle-processes.md) used-with this: A radiotherapy pilot mapped the activities of EN 62304 to a V-model, with some iterative portions.
* [ISO 26262-6 Product development at the software level](iso-26262-6-product-development-at-the-software-level.md) implements this: Salay and Czarnecki write that once safety requirements are refined to the software level, development under ISO 26262 follows the standard V model.
* [V-Modell XT](v-modell-xt.md) confused-with this: Our reading: the name and the V picture suggest the plain V-model. V-Modell XT adds products, roles, decision gates and tailoring, and sets its V inside a management model.
* [W-model](w-model.md) derived-from this: Spillner says the W-model is based on the V-model, and Kneuper calls the W-models variants of it.

## Comparisons, combinations and tools

* Comparison: [Waterfall, V-model, W-model and Spiral](../compare/sequential-life-cycles.md)
* Combination: [V-model with Scrum](../combine/v-model-with-scrum.md)

## Sources

[^forsberg]: Kevin Forsberg, Harold Mooz (1991). [The Relationship of System Engineering to the Project Cycle (1991 conference paper, reprinted by the Center for Systems Management with an addendum)](https://web.archive.org/web/20090227123750id_/http://www.csm.com/repository/model/rep/o/pdf/Relationship%20of%20SE%20to%20Proj%20Cycle.pdf). Primary source, accessed 2026-12-27.

[^kneuper-2018]: Ralf Kneuper (2018). [Die geschichtliche Entwicklung des V-Modells (IUBH Discussion Papers, IT & Engineering 1/2018, in German)](https://www.econstor.eu/bitstream/10419/229134/1/iubh-dp-it2018-1.pdf). Commentary, accessed 2026-12-27.

[^sebok-sequential]: David Endler, Mike Yokell, Garry Roedler (2026). [Sequential Development Approach (Guide to the Systems Engineering Body of Knowledge)](https://sebokwiki.org/wiki/Sequential_Development_Approach). Commentary, accessed 2026-12-27.

[^kasauli-2020]: Rashidah Kasauli, Eric Knauss, Joyce Nakatumba-Nabende, Benjamin Kanagwa (2020). [Agile Islands in a Waterfall Environment: Requirements Engineering Challenges and Strategies in Automotive (EASE 2020 paper, read as the arXiv copy)](https://arxiv.org/abs/2106.11187). Field study or report, accessed 2026-12-27.

[^wu-2024]: Jie JW Wu (2024). [An Exploratory Study of V-Model in Building ML-Enabled Software: A Systems Engineering Perspective (preprint copy)](https://arxiv.org/abs/2308.05381). Field study or report, accessed 2026-12-27.

[^ha-2025]: Duc Minh Ha, Phu Trac Kien, Tho Quan, Anh Nguyen-Duc (2025). [Evaluating Classical Software Process Models as Coordination Mechanisms for LLM-Based Software Generation (preprint)](https://arxiv.org/abs/2509.13942). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
