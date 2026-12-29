# ECSS-M-ST-10C Space project planning and implementation

`ecss-m-st-10c-space-project-planning-and-implementation` · standard · The whole effort · also called ECSS-M-ST-10C Rev.1, ECSS project phases

A European space standard that divides a project into phases 0 to F and uses formal reviews to decide whether it moves on.

* This page as Markdown: https://process-bible.koeda.me/processes/ecss-m-st-10c-space-project-planning-and-implementation.md
* Origin: European Cooperation for Space Standardization, 1996
* Starter kit: nothing to start: A standard states requirements to be tailored in a business agreement; start from its phases and reviews inside the project you already run.
* With AI (no-change-reported): ECSS's 2024 machine learning handbook addresses how to verify machine learning inside space software, and calls updates likely because of advances such as generative AI.[^ml-hb]

## Words used here

| Word | What it means here |
|---|---|
| Review | A formal check at a set point in the project, with a data package, problems written on forms and a review authority that judges its objectives.[^m1001] **Our reading:** it is far more than a code review. |
| Customer | The party that buys work, makes standards applicable to its supplier and decides on the next phase.[^m10] **Our reading:** in a supply chain, a supplier is in turn the customer of the companies below it. |
| Tailoring | Adapting the standard to the characteristics and constraints of a project.[^m10] |
| Baseline | Configuration baselines follow the major activities and their reviews.[^m10] **Our reading:** each is the version of the configuration agreed as the reference at that point. |
| RID | A review item discrepancy: the form on which a reviewer writes one problem, as major or minor.[^m1001] |

## What it solves

- **Spending on without a point to stop and judge.** Phases and formal milestones let a project be controlled for cost, schedule and technical objectives. The customer takes the decision to move on from the end-of-phase review.[^m10]
- **Hard questions left to the end.** Phase A identifies critical technologies and proposes pre-development. Phase B starts that work when needed to reduce development risk, and starts any long-lead procurement the schedule requires.[^m10]
- **Each company arranging its suppliers' reviews its own way.** From PRR to PDR the reviews start with the top-level customer and go down the supply chain. From CDR to AR they start with the lowest-level supplier and go up.[^m10]
- **Our reading:** nobody can show later what was agreed. Reviews work from a data package,[^m1001] and configuration baselines follow the major activities and their reviews.[^m10]

## What it does not solve

- **Running the review itself.** M-ST-10 names the reviews and their objectives, and leaves organization and conduct to M-ST-10-01C.[^m10]
- **What your project may skip.** The standard may be tailored to a project's characteristics and constraints.[^m10] The customer does the choosing for its suppliers.[^m10]
- **Our reading:** it does not by itself hold dates. A 2012 conference presentation compared ESA and NASA science missions. In its data, ESA's percentage schedule change was similar to NASA's, and its absolute change was about two years against about one.[^joumier-2012] It does not name ECSS or isolate its effect.[^joumier-2012]
- **Our reading:** engineering and quality standards are still needed. Its scope covers key elements and top-level requirements, and points elsewhere for detail.[^m10]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Work is bought through a chain of customers and suppliers | fits | **Our reading:** review order and business agreements are defined for that chain.[^m10] |
| Someone must be able to check what was decided | fits | **Our reading:** reviews leave a data package, RIDs and reports.[^m1001] |
| A small team builds a small satellite | strains | A student CubeSat team adapted the standard's phases, reviews and work packages, removing tasks it judged unnecessary.[^hestad-2023] |
| Requirements are still unknown | strains | **Our reading:** the technical requirements specification is released at PRR, the end of Phase A, and updated at SRR.[^m10] |
| The product ships many small releases | strains | **Our reading:** qualification, acceptance and launch reviews assume one delivery point. |

## Strengths and weaknesses

- **Our reading:** you keep room for your own structure. The foreword says requirements state what shall be accomplished, not how to organize the work.[^m10]
- A Luleå student team judged ECSS as a guideline "a very useful technological and pedagogical tool", and said it had to be modified and adapted to the project.[^hestad-2023] It is one team's judgment, not compared with work done without the standard.[^hestad-2023]
- Authors from Brazil's National Institute for Space Research (INPE) and two universities report that an INPE CubeSat project dropped the detailed design review and QR. They give off-the-shelf standard interfaces and an already qualified basic platform as the reasons.[^batista-2020] The detailed design review is a software-specific addition that M-ST-10 names but does not address.[^m10]
- **Our reading:** a small project carries a lot of weight. The standard describes 13 reviews,[^m10] and unless tailoring cuts them, each needs a procedure, a data package and reports.[^m1001]

## How to adopt it

ECSS describes tailoring in seven steps. They go from the project's characteristics and risks, through the choice of standards and requirements, to a recorded applicability matrix.[^s00] M-ST-10 requires a customer to make applicable to its suppliers only the standards relevant to the type and phases of the work bought.[^m10]

**Our reading:** a small start has four steps.

1. Draw your project on phases 0 to F, and mark which phases you are responsible for.
2. Pick the reviews you will hold, and write one line of reason for each one you drop.
3. For each review, write its objectives, the documents in its package and who decides.
4. Hold the first review with a problem log, marking each entry major or minor.

## How it goes wrong

- **Phases run long.** The Luleå team met its plan for phases 0 and A, four months together. Phases B and C took six months each, double the plan. The authors blame mainly the students' lack of knowledge and experience in managing time and work, and second the Covid-19 outbreak.[^hestad-2023]
- **Work bunches before reviews.** The same paper reports a substantial rise in workload before upcoming reviews.[^hestad-2023]
- **Our reading:** a review is held on its date although its prerequisites are not met. The review standard instead has the review team leader propose revised objectives, corrective actions or postponement to the review authority, which decides.[^m1001]
- **Our reading:** reviews are cut with no reason written down, and later nobody knows what check replaced them. The INPE paper gives its reasons with the cut.[^batista-2020]

## Problems it addresses

* `investment-unchecked`: It sets phases and formal milestones to control cost, schedule and technical progress, and the customer decides on each next phase from the end-of-phase review. (the proposer's own material)[^m10]
* `big-risks-ignored`: Phase A identifies critical technologies, Phase B starts pre-development when needed to reduce development risk, and each major review assesses risk. (the proposer's own material)[^m10]
* `compliance-evidence`: **Our reading:** Configuration baselines are established after the major activities and their reviews, which leaves a record of what was agreed.[^m10]
* `process-inconsistent`: **Our reading:** It gives the actors in a customer and supplier chain the same phase letters and review names to plan against.[^m10]

## Problems it is named as not solving

* `dates-slip`: One student CubeSat team whose timeline followed the ECSS phases took six months each for phases B and C, double its plan; the authors blame mainly inexperience in managing time and work, then Covid-19. (a study or report)[^hestad-2023]
* `plan-cannot-change`: **Our reading:** Baselines set at reviews and a contract change procedure make late changes a formal matter, and we found no lighter route in the standard for absorbing what a team learns.[^m10]

## The rows the chooser weighs

* Fits `work-type=fixed-scope-contract`: **Our reading:** The standard is written for chains of customers and suppliers, with a business agreement that can cover one phase or several.[^m10]
* Fits `audit=traceability-required`: **Our reading:** Each review has a data package, a record for each problem found and a report from the review authority.[^m1001]
* Fits `team-count=many`: **Our reading:** It orders the reviews of customers and suppliers, down the chain to the preliminary design review and back up from the critical design review.[^m10]
* Strains `team-count=one`: A student CubeSat team found the standard useful but had to cut and adapt it, and its workload rose substantially before reviews. (a study or report)[^hestad-2023]
* Strains `requirements=unknown`: **Our reading:** The technical requirements specification is released at the end of Phase A and updated in Phase B, before detailed design has shown what is hard.[^m10]
* Strains `release-cadence=continuous`: **Our reading:** One pass through qualification, acceptance and launch review assumes a delivery point that frequent releases do not have.

## Relations

* this alternative-to [NASA program/project life cycle](nasa-program-project-life-cycle.md): A 2012 study by authors from ESA, NASA and The Aerospace Corporation calls the ESA and NASA phases similar, with primary differences in Phase B and Phases C and D.
* this used-with [V-model (Vee model)](v-model.md): The standard orders its reviews top down to the preliminary design review and bottom up from the critical design review, and calls this the "V model".

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^m10]: ECSS Secretariat (2009). [ECSS-M-ST-10C Rev.1, Space project management: Project planning and implementation](https://ecss.nl/wp-content/uploads/standards/ecss-m/ECSS-M-ST-10C_Rev.16March2009.pdf). Primary source, accessed 2026-12-27.

[^m1001]: ECSS Secretariat (2008). [ECSS-M-ST-10-01C, Space management: Organization and conduct of reviews](https://ecss.nl/wp-content/uploads/standards/ecss-m/ECSS-M-ST-10-01C15November2008.pdf). Primary source, accessed 2026-12-27.

[^s00]: ECSS Secretariat (2025). [ECSS-S-ST-00C Rev.2, ECSS System: Description, implementation and general requirements](https://ecss.nl/wp-content/uploads/2025/11/ECSS-S-ST-00C-Rev.2(21November2025).pdf). Primary source, accessed 2026-12-27.

[^hestad-2023]: Theresia Hestad, Victoria Barabash, René Laufer (2023). [The APTAS student CubeSat Mission: A case study for reflective practitioner in education and student teams](https://www.diva-portal.org/smash/get/diva2:1775234/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^batista-2020]: Carlos L. G. Batista, Tania Basso, Fátima Mattiello-Francisco, Regina Moraes (2020). [Impacts of the Space Technology Evolution in the V&V of Embedded Software-Intensive Systems](https://arxiv.org/abs/2011.14914). Field study or report, accessed 2026-12-27.

[^joumier-2012]: Herve Joumier, Claude Freaner, Bob Bitten, Debra Emmons (2012). [Comparison of ESA and NASA Acquisition Approaches and their Potential Effects on Science Mission Development Duration and Schedule Change](https://ntrs.nasa.gov/api/citations/20120009487/downloads/20120009487.pdf). Field study or report, accessed 2026-12-27.

[^ml-hb]: ECSS Secretariat (2024). [ECSS-E-HB-40-02A, Space engineering: Machine learning handbook](https://ecss.nl/wp-content/uploads/2024/12/ECSS-E-HB-40-02A(15November2024).pdf). Primary source, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
