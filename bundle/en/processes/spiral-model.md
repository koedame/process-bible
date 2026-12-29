---
type: Process
title: Spiral model
description: Barry Boehm's risk-driven way to choose what a project does next, cycle by cycle, with stakeholders committing before each further step.
x-pb-id: spiral-model
x-pb-kind: lifecycle-model
x-pb-layer: whole-effort
x-pb-aliases: [Spiral development, Spiral development model, Incremental Commitment Spiral Model, ICSM, スパイラル型開発]
x-pb-origin:
  by: [Barry W. Boehm]
  year: 1986
  source: history
x-pb-relations:
  - to: waterfall-model
    type: reaction-to
    note: Boehm says it grew out of experience with refinements of the waterfall model, and argues that document-driven completion criteria do not work well for many classes of software.
  - to: iterative-and-incremental-development
    type: implements
    note: Larman and Basili call Boehm's paper a landmark among publications on iterative and incremental development and say it made risk-driven iterations prominent.
x-pb-solves:
  - problem: big-risks-ignored
    how: Each cycle evaluates the alternatives, and where that shows a significant source of risk, the next step should plan a cost-effective way to resolve it.
    evidence: origin
    source: boehm-1988
  - problem: one-size-process
    how: The risks of each project pick waterfall, incremental, prototyping or other steps.
    evidence: origin
    source: boehm-2000
  - problem: investment-unchecked
    how: Stakeholders commit resources a step at a time and can stop when the information does not support going on.
    evidence: origin
    source: boehm-2000
  - problem: requirements-unstatable
    how: Where users cannot state what they want before seeing it, prototyping runs alongside requirements and architecture.
    evidence: origin
    source: boehm-2000
x-pb-does-not-solve:
  - problem: estimates-unreliable
    how: The 1988 article lists techniques for estimating and synchronizing schedules among the steps that still need elaboration.
    evidence: origin
    source: boehm-1988
  - problem: annual-budget-rigid
    how: The 2000 report says one main challenge for organizations such as the US Department of Defense is to find incremental-commitment alternatives to committing a program's full funding early.
    evidence: origin
    source: boehm-2000
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: For new interactive systems, the 2000 report calls prototyping alongside requirements and architecture essential.
    evidence: origin
    source: boehm-2000
  - when: { cost-of-late-change: high }
    effect: fits
    why: A risk that is costly to discover late is resolved before the project commits to the design that depends on it.
    evidence: reading
  - when: { work-type: ongoing-product }
    effect: fits
    why: Boehm writes that the model applies equally to development and to enhancement.
    evidence: origin
    source: boehm-1988
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: The 1988 article says the model needed further work to match contract software acquisition.
    evidence: origin
    source: boehm-1988
  - when: { work-type: maintenance-operations }
    effect: strains
    why: For small routine fixes with no open risk, running objectives, alternatives and a review each time costs more than it tells.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2026 preprint curriculum for agentic software engineering builds its "evolutionary spiral" of agent turns and commit points from Boehm's model and two other ideas.
  source: gorsky
x-pb-sources:
  - key: boehm-1988
    title: A Spiral Model of Software Development and Enhancement (technical report USC-CSE-88-500)
    author: [Barry W. Boehm]
    year: 1988
    url: https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf
    kind: primary
    accessed: 2026-12-27
  - key: boehm-2000
    title: "Spiral Development: Experience, Principles, and Refinements, CMU/SEI-2000-SR-008, edited by Wilfred J. Hansen"
    author: Barry Boehm
    year: 2000
    url: https://resources.sei.cmu.edu/asset_files/SpecialReport/2000_003_001_13655.pdf
    kind: primary
    accessed: 2026-12-27
  - key: sei-culture
    title: "Spiral Development - Building the Culture: A Report on the CSE-SEI Workshop, February 2000 (summary page)"
    author: Software Engineering Institute
    year: 2000
    url: https://www.sei.cmu.edu/library/spiral-development-building-the-culture-a-report-on-the-cse-sei-workshop-february-2000/
    kind: field
    accessed: 2026-12-27
  - key: history
    title: "Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)"
    author: [Craig Larman, Victor R. Basili]
    year: 2003
    url: https://www.cs.umd.edu/~basili/publications/journals/J90.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: ipa
    title: "非ウォーターフォール型開発に関する調査 調査報告書 (Survey of non-waterfall development, in Japanese)"
    author: 独立行政法人 情報処理推進機構 ソフトウェア・エンジニアリング・センター
    year: 2010
    url: https://www.ipa.go.jp/archive/files/000004495.pdf
    kind: field
    accessed: 2026-12-27
  - key: icsm
    title: Incremental Commitment Spiral Model (ICSM)
    author: Boehm Center for Systems and Software Engineering
    year: n.d.
    url: https://boehmcsse.org/tools/icsm/
    kind: primary
    accessed: 2026-12-27
  - key: gorsky
    title: "ASE-26: a curriculum for agentic software engineering as a discipline (preprint)"
    author: Mikael Gorsky
    year: 2026
    url: https://arxiv.org/abs/2606.01152
    kind: commentary
    accessed: 2026-12-27
  - key: grabowski
    title: "The Spec Growth Engine: Spec-Anchored, Code-Coupled, Drift-Enforced Architecture for AI-Assisted Software Development (preprint)"
    author: Hartwig Grabowski
    year: 2026
    url: https://arxiv.org/abs/2606.27045
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: spiral-model
x-pb-reviewed: 2026-12-27
---
The spiral model is Barry Boehm's way of letting risk decide what a software project does next.[^boehm-1988] In his report's words, "The spiral development model is a risk-driven process model generator."[^boehm-2000] A generator here means that different projects, with different risks, get different processes out of it.[^boehm-2000]

## At a glance

![Three example rounds on one time axis: compare options and drop some, then prototype with users, then specify, design, code and test; the risk left at a review picks the next round's steps, a review can stop the project, and a new risk can send work back](spiral-model.svg)

Time runs from left to right through three example rounds. Each round starts from objectives, alternatives and constraints, resolves the risks that matter, and ends in a review where the people involved commit to the next step.[^boehm-1988] The risks still open then pick what comes next. If performance or user-interface risks strongly dominate program-development and interface-control risks, the next step may be a more detailed prototype.[^boehm-1988] If earlier prototypes have resolved all the performance and user-interface risks, and development or interface-control risks dominate, a waterfall sequence follows, adjusted to allow for incremental development.[^boehm-1988] A project can stop, or go back to an earlier stage.[^boehm-1988] The three rounds are our example, and the number of risk cards is only a sketch. Boehm's own diagram winds outward as a spiral, with cumulative cost as the radius.[^boehm-1988]

**Our reading:** records of use come mostly from the proposer and his circle. This page draws on a TRW environment Boehm describes, projects presented at a 2000 workshop, and the summary page of another report on that workshop.[^boehm-1988][^boehm-2000][^sei-culture]

## What people mean by it

Boehm's 2000 report lists "that the spiral is just a sequence of waterfall increments" among the most significant misconceptions. It says they may fit a few rare risk patterns but are not true for most.[^boehm-2000] A 2010 Japanese government-affiliated survey describes repeated cycles that evaluate alternatives and risks, while the work climbs from concept through requirements, design, building and test (our translation).[^ipa] **Our reading:** a short description like this can be taken for a single pass of waterfall stages.

| Misconception named in 2000 | What the model says instead |
|---|---|
| The spiral is a sequence of waterfall increments | Risk patterns can lead to incremental, waterfall, evolutionary prototyping or other subsets[^boehm-2000] |
| The whole project follows one spiral sequence | Work can be split into parallel spirals, one per component[^boehm-1988] |
| Every element of the diagram is visited in order | Steps may be considered and then not used[^boehm-1988] |
| There is no going back to revisit decisions | It accommodates rework and go-backs when new risks or better alternatives appear[^boehm-1988] |

The report says the original diagram contains oversimplifications that caused a number of misconceptions to spread.[^boehm-2000]

**Our reading:** when someone says a project follows the spiral, ask what decides the next round. If it is the biggest open risk, they mean Boehm's model. If it is the next item on a fixed list of stages, they mean a waterfall in increments. That can be a reasonable plan too, but it gives up the choice the spiral was made for.

## Words used here

| Word | What it means here |
|---|---|
| Risk | **Our reading:** something still open that could make the project fail, such as an unknown about users or performance. It decides what is done next.[^boehm-1988] |
| Cycle | One turn through objectives and constraints, alternatives, risks, stakeholder review and commitment.[^boehm-2000] **Our reading:** it has no fixed length, unlike a Sprint. |
| Anchor point | One of three milestones where stakeholders commit: to architecting, to the full life cycle and to operations.[^boehm-2000] |

## Where it comes from

Boehm, then at TRW, originated the model in the mid-1980s.[^history] Larman and Basili's history points to a 1985 version and notes that 1986 is the date more often cited.[^history] We use 1986. We read it in a technical report numbered USC-CSE-88-500, whose text cites a 1987 report.[^boehm-1988] We treat it as the article in IEEE Computer of May 1988, which the 2000 report cites.[^boehm-2000]

He wrote that the model had been evolving for several years, based on experience with refinements of the waterfall model on large government software projects.[^boehm-1988] A main complaint was that the waterfall model treats fully elaborated documents as the test for finishing early requirements and design phases.[^boehm-1988] He called that the most effective way for some software, such as compilers, but said it does not work well for many classes, particularly interactive end-user applications. There, document-driven standards had pushed many projects to specify poorly understood user interfaces in detail and then build large amounts of unusable code.[^boehm-1988]

He did not throw the waterfall away. The spiral can accommodate most earlier models as special cases, and guides which combination fits a given project.[^boehm-1988] Larman and Basili say the model was arguably not the first case of ordering development cycles by risk, since Gilb and IBM's Federal Systems Division had used or argued for variations. They say it did formalize the idea and make it prominent.[^history]

### The six invariants

The 2000 report names six properties that every spiral process must have.[^boehm-2000]

1. Key artifacts, from operating concept to code, are worked out concurrently.[^boehm-2000]
2. Every cycle covers objectives and constraints, alternatives, risks, stakeholder review and commitment.[^boehm-2000]
3. Risk sets how much effort each activity gets.[^boehm-2000]
4. Risk sets how detailed each artifact is.[^boehm-2000]
5. Three "anchor point" milestones mark stakeholders' commitment: Life Cycle Objectives (to support architecting), Life Cycle Architecture (to support the full life cycle) and Initial Operational Capability (to support operations).[^boehm-2000]
6. Attention goes to the whole system and its life cycle, beyond writing the software.[^boehm-2000]

The anchor points were added later. The report says the original model lacked intermediate milestones.[^boehm-2000]

### Incremental Commitment Spiral Model

This page treats the later Incremental Commitment Spiral Model (ICSM) as part of the same entry. The Boehm Center describes it as a framework for defining life-cycle processes from a project's characteristics, constraints and risks.[^icsm] Its four principles are stakeholder value-based guidance, incremental commitment and accountability, concurrent multi-discipline engineering, and evidence and risk-based decisions.[^icsm]

In its phased view, a first stage of incremental definition can end in an off-ramp, or lead to a larger commitment to incremental development and operations.[^icsm] Developers supply evidence that the plans are feasible, independent experts check it, and gaps in the evidence count as risks.[^icsm] The Center lists a 2014 book on it by Boehm and three co-authors, which this page does not rely on.[^icsm]

## What it solves

- **The hard question left for last.** Where evaluating the alternatives shows a significant source of risk, the next step should be to work out a cost-effective way to resolve it, which may use a prototype, simulation or benchmark.[^boehm-1988]
- **One process for every project.** Risk chooses the mix of specifying, prototyping and other approaches.[^boehm-1988] It also answers how much planning or testing is enough.[^boehm-1988]
- **Money committed before anyone knows.** The report compares funding to stud poker: at each round a sponsor can fold or pay to learn more.[^boehm-2000]
- **A requirement fixed too early.** In a TRW example specified as a waterfall, a one-second response time pushed the estimated cost to nearly $100 million. A prototype showed that four seconds would satisfy users 90 percent of the time. Another architecture could meet that, cutting development costs to $30 million.[^boehm-2000]

## What it does not solve

- **Finding the risks.** The model relies heavily on developers' ability to identify and manage risk.[^boehm-1988] An inexperienced or low-bidding team may detail the easy parts, gloss over the hard ones and appear to progress, unless experienced people review the specification with insight.[^boehm-1988]
- **A ready-made schedule.** The 1988 article says reviews, milestones, schedule estimation and status tracking still needed elaboration, though highly experienced people could work without it.[^boehm-1988] The 2000 report describes the anchor point milestones added since.[^boehm-2000]
- **Rigid funding.** The 2000 report names a main challenge for organizations such as the US Department of Defense: finding incremental-commitment alternatives to a process that commits a program's full funding early.[^boehm-2000]
- **Our reading:** it sets no fixed cycle length and no daily routine. The 2000 report says risk decides how long to continue, which can differ from one cycle to the next.[^boehm-2000] A team still needs practices for its daily work.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Users cannot say what they want until they see it | fits | The report calls concurrent prototyping, requirements and architecture essential here.[^boehm-2000] |
| Very large, complex, ambitious systems | fits | Boehm concluded that it is particularly applicable to these.[^boehm-1988] |
| All the waterfall model's assumptions hold, such as knowable, stable requirements | fits | The waterfall sequence then becomes the risk-driven special case the model selects.[^boehm-2000] |
| Contract work with deliverables fixed in advance | strains | In 1988 Boehm said it worked well on internal development and needed further work for contract acquisition, though more flexible contracts had made progress.[^boehm-1988] |
| Nobody on the team has assessed risk before | strains | The model depends on that skill.[^boehm-1988] |
| Small routine fixes | strains | **Our reading:** a cycle of objectives, alternatives and review costs more than a fix with no open risk can repay. Boehm's own answer is that risk sets the level of effort.[^boehm-1988] |

## Strengths and weaknesses

- Boehm names as the primary advantage that its options take in the good features of existing process models, while the risk-driven approach avoids many of their difficulties.[^boehm-1988]
- The TRW Software Productivity System is his main example. He reports that projects fully using the system raised productivity by at least 50%, compared with cost-model predictions.[^boehm-1988] **Our reading:** that measures a tool environment TRW built using the model, so it cannot show what the model itself adds.
- In the same project, one risk was underestimated: a good many projects with non-Unix targets did not accept its Unix host, and TRW projects used the system less than expected.[^boehm-1988]
- The abstract of the SEI's report on the 2000 workshop says a number of organizations apply it successfully. Others had trouble with over-relaxed controls, underestimated risks, sequential development policies, inflexible financing, ingrained cultures and confusion about what it is and how to apply it.[^sei-culture]
- **Our reading:** we cite no study that compares it with another process under matched conditions. Judge it as an argued model with case reports.

## How it goes wrong

The 2000 report calls processes that resemble the model but break an invariant "hazardous spiral look-alikes".[^boehm-2000]

- **Waterfalls in increments, with the assumptions broken.** The requirements are unknown or risky, yet each increment specifies them first.[^boehm-2000]
- **A risk list nobody acts on.** The plan looks like a spiral, and no one commits to managing the risks in it.[^boehm-2000]
- **Iterating without looking at risk.** For example, a first increment is optimized around an architecture that later increments force the team to drop or heavily rework.[^boehm-2000]
- **Key people left out.** Developers are left out of defining the system, users out of building it, or maintainers out of either.[^boehm-2000]
- **Prototype and evolve, with no architecture.** The team throws together a prototype and evolves it until users are satisfied, without first checking that the design can scale.[^boehm-2000]
- **Our reading:** a practical warning sign is that every cycle has the same phases and the same length of documents, whatever the risks were.

## How to adopt it

**Our reading:** steps 2 to 5 follow the cycle Boehm describes.[^boehm-1988] Step 1 draws on the 2000 report, which wants all success-critical stakeholders in the risk review at the start of a cycle.[^boehm-2000] Boehm's article says a spiral is terminated early if its underlying hypothesis fails a test; writing the stopping conditions down first is our addition.[^boehm-1988]

1. Name the people who can commit money, users' time and developers to the next step.
2. For the part you are about to work on, write its objectives, the alternatives and the constraints.
3. List the risks, rank them, and give the top ones a way to be resolved: a prototype, a measurement, a reference check.
4. Do that work first, then choose the next steps from the risks that remain.
5. Hold a review. Commit resources for one more cycle, change course or stop.
6. Write down what would make you stop, before you need it.

A smaller start is Boehm's risk management plan, which he offered to organizations not ready for the whole model. Identify about ten top risks, plan how to resolve each, update the list monthly, review it and act.[^boehm-1988] He says it can easily be adapted to any life-cycle model.[^boehm-1988]

## How it relates

The [waterfall model](waterfall-model.md) is one path the spiral can choose, when its assumptions hold.[^boehm-2000] The spiral also grew out of experience with refinements of it.[^boehm-1988]

It belongs to the family of [iterative and incremental development](iterative-and-incremental-development.md).[^history] **Our reading:** what sets it apart there is that risk, and stakeholders' commitment, decide the content of each round. A [timebox](timeboxing.md) fixes a round's length, and a team can combine the two.

The Rational Unified Process adopted the anchor point milestones as its phase gates.[^boehm-2000]

## What changes with AI

- A 2026 preprint sets out a curriculum for agentic software engineering built around an "evolutionary spiral" that draws on Boehm's model and two other ideas. Within a turn the agent produces and the person asks for revisions. Between turns the specification is updated, and a commit point decides what to lock.[^gorsky] **Our reading:** it is a teaching proposal, and it offers no measurement showing that teams do better this way.
- Another 2026 preprint, proposing a framework for AI-assisted development, lists Boehm's spiral model as the origin of its rule to build the hardest or riskiest slice first.[^grabowski]
- **Our reading:** when an agent makes a prototype cheap, more risks can be tested by building. Deciding which risk matters, and whether to commit to the next step, stays with the people who fund the work and the people who will use it.
- The 1988 article allows for automated software generation, as an option for rapid prototyping or for turning specifications into code, depending on the risks.[^boehm-1988]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^boehm-1988]: Barry W. Boehm (1988). [A Spiral Model of Software Development and Enhancement (technical report USC-CSE-88-500)](https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf). Primary source, accessed 2026-12-27.

[^boehm-2000]: Barry Boehm (2000). [Spiral Development: Experience, Principles, and Refinements, CMU/SEI-2000-SR-008, edited by Wilfred J. Hansen](https://resources.sei.cmu.edu/asset_files/SpecialReport/2000_003_001_13655.pdf). Primary source, accessed 2026-12-27.

[^sei-culture]: Software Engineering Institute (2000). [Spiral Development - Building the Culture: A Report on the CSE-SEI Workshop, February 2000 (summary page)](https://www.sei.cmu.edu/library/spiral-development-building-the-culture-a-report-on-the-cse-sei-workshop-february-2000/). Field study or report, accessed 2026-12-27.

[^history]: Craig Larman, Victor R. Basili (2003). [Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)](https://www.cs.umd.edu/~basili/publications/journals/J90.pdf). Commentary, accessed 2026-12-27.

[^ipa]: 独立行政法人 情報処理推進機構 ソフトウェア・エンジニアリング・センター (2010). [非ウォーターフォール型開発に関する調査 調査報告書 (Survey of non-waterfall development, in Japanese)](https://www.ipa.go.jp/archive/files/000004495.pdf). Field study or report, accessed 2026-12-27.

[^icsm]: Boehm Center for Systems and Software Engineering (n.d.). [Incremental Commitment Spiral Model (ICSM)](https://boehmcsse.org/tools/icsm/). Primary source, accessed 2026-12-27.

[^gorsky]: Mikael Gorsky (2026). [ASE-26: a curriculum for agentic software engineering as a discipline (preprint)](https://arxiv.org/abs/2606.01152). Commentary, accessed 2026-12-27.

[^grabowski]: Hartwig Grabowski (2026). [The Spec Growth Engine: Spec-Anchored, Code-Coupled, Drift-Enforced Architecture for AI-Assisted Software Development (preprint)](https://arxiv.org/abs/2606.27045). Commentary, accessed 2026-12-27.
