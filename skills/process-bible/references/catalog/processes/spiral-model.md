# Spiral model

`spiral-model` · lifecycle-model · The whole effort · also called Spiral development, Spiral development model, Incremental Commitment Spiral Model, ICSM, スパイラル型開発

Barry Boehm's risk-driven way to choose what a project does next, cycle by cycle, with stakeholders committing before each further step.

* This page as Markdown: https://process-bible.koeda.me/processes/spiral-model.md
* Origin: Barry W. Boehm, 1986
* Starter kit: [Starting the spiral model](../kits/spiral-model.md)
* With AI (re-evaluated): A 2026 preprint curriculum for agentic software engineering builds its "evolutionary spiral" of agent turns and commit points from Boehm's model and two other ideas.[^gorsky]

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

## How to adopt it

**Our reading:** steps 2 to 5 follow the cycle Boehm describes.[^boehm-1988] Step 1 draws on the 2000 report, which wants all success-critical stakeholders in the risk review at the start of a cycle.[^boehm-2000] Boehm's article says a spiral is terminated early if its underlying hypothesis fails a test; writing the stopping conditions down first is our addition.[^boehm-1988]

1. Name the people who can commit money, users' time and developers to the next step.
2. For the part you are about to work on, write its objectives, the alternatives and the constraints.
3. List the risks, rank them, and give the top ones a way to be resolved: a prototype, a measurement, a reference check.
4. Do that work first, then choose the next steps from the risks that remain.
5. Hold a review. Commit resources for one more cycle, change course or stop.
6. Write down what would make you stop, before you need it.

A smaller start is Boehm's risk management plan, which he offered to organizations not ready for the whole model. Identify about ten top risks, plan how to resolve each, update the list monthly, review it and act.[^boehm-1988] He says it can easily be adapted to any life-cycle model.[^boehm-1988]

## How it goes wrong

The 2000 report calls processes that resemble the model but break an invariant "hazardous spiral look-alikes".[^boehm-2000]

- **Waterfalls in increments, with the assumptions broken.** The requirements are unknown or risky, yet each increment specifies them first.[^boehm-2000]
- **A risk list nobody acts on.** The plan looks like a spiral, and no one commits to managing the risks in it.[^boehm-2000]
- **Iterating without looking at risk.** For example, a first increment is optimized around an architecture that later increments force the team to drop or heavily rework.[^boehm-2000]
- **Key people left out.** Developers are left out of defining the system, users out of building it, or maintainers out of either.[^boehm-2000]
- **Prototype and evolve, with no architecture.** The team throws together a prototype and evolves it until users are satisfied, without first checking that the design can scale.[^boehm-2000]
- **Our reading:** a practical warning sign is that every cycle has the same phases and the same length of documents, whatever the risks were.

## Problems it addresses

* `big-risks-ignored`: Each cycle evaluates the alternatives, and where that shows a significant source of risk, the next step should plan a cost-effective way to resolve it. (the proposer's own material)[^boehm-1988]
* `one-size-process`: The risks of each project pick waterfall, incremental, prototyping or other steps. (the proposer's own material)[^boehm-2000]
* `investment-unchecked`: Stakeholders commit resources a step at a time and can stop when the information does not support going on. (the proposer's own material)[^boehm-2000]
* `requirements-unstatable`: Where users cannot state what they want before seeing it, prototyping runs alongside requirements and architecture. (the proposer's own material)[^boehm-2000]

## Problems it is named as not solving

* `estimates-unreliable`: The 1988 article lists techniques for estimating and synchronizing schedules among the steps that still need elaboration. (the proposer's own material)[^boehm-1988]
* `annual-budget-rigid`: The 2000 report says one main challenge for organizations such as the US Department of Defense is to find incremental-commitment alternatives to committing a program's full funding early. (the proposer's own material)[^boehm-2000]

## The rows the chooser weighs

* Fits `requirements=unknown`: For new interactive systems, the 2000 report calls prototyping alongside requirements and architecture essential. (the proposer's own material)[^boehm-2000]
* Fits `cost-of-late-change=high`: **Our reading:** A risk that is costly to discover late is resolved before the project commits to the design that depends on it.
* Fits `work-type=ongoing-product`: Boehm writes that the model applies equally to development and to enhancement. (the proposer's own material)[^boehm-1988]
* Strains `work-type=fixed-scope-contract`: The 1988 article says the model needed further work to match contract software acquisition. (the proposer's own material)[^boehm-1988]
* Strains `work-type=maintenance-operations`: **Our reading:** For small routine fixes with no open risk, running objectives, alternatives and a review each time costs more than it tells.

## Relations

* this reaction-to [Waterfall model](waterfall-model.md): Boehm says it grew out of experience with refinements of the waterfall model, and argues that document-driven completion criteria do not work well for many classes of software.
* this implements [Iterative and incremental development](iterative-and-incremental-development.md): Larman and Basili call Boehm's paper a landmark among publications on iterative and incremental development and say it made risk-driven iterations prominent.
* [Evolutionary prototyping](evolutionary-prototyping.md) used-with this: A spiral project may take evolutionary prototyping as its next step when user-interface or performance risks strongly dominate.
* [V-model (Vee model)](v-model.md) used-with this: An addendum to the Forsberg and Mooz paper reads Boehm's spiral as the risk work and user evaluation done off the core of the Vee.

## Comparisons, combinations and tools

* Comparison: [Waterfall, V-model, W-model and Spiral](../compare/sequential-life-cycles.md)

## Sources

[^boehm-1988]: Barry W. Boehm (1988). [A Spiral Model of Software Development and Enhancement (technical report USC-CSE-88-500)](https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf). Primary source, accessed 2026-12-27.

[^boehm-2000]: Barry Boehm (2000). [Spiral Development: Experience, Principles, and Refinements, CMU/SEI-2000-SR-008, edited by Wilfred J. Hansen](https://resources.sei.cmu.edu/asset_files/SpecialReport/2000_003_001_13655.pdf). Primary source, accessed 2026-12-27.

[^sei-culture]: Software Engineering Institute (2000). [Spiral Development - Building the Culture: A Report on the CSE-SEI Workshop, February 2000 (summary page)](https://www.sei.cmu.edu/library/spiral-development-building-the-culture-a-report-on-the-cse-sei-workshop-february-2000/). Field study or report, accessed 2026-12-27.

[^ipa]: 独立行政法人 情報処理推進機構 ソフトウェア・エンジニアリング・センター (2010). [非ウォーターフォール型開発に関する調査 調査報告書 (Survey of non-waterfall development, in Japanese)](https://www.ipa.go.jp/archive/files/000004495.pdf). Field study or report, accessed 2026-12-27.

[^gorsky]: Mikael Gorsky (2026). [ASE-26: a curriculum for agentic software engineering as a discipline (preprint)](https://arxiv.org/abs/2606.01152). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
