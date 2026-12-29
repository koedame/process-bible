# Iterative and incremental development

`iterative-and-incremental-development` · lifecycle-model · The whole effort · also called IID, Incremental development, Iterative development, Iterative enhancement

Building software in repeated rounds that add new parts, rework existing ones, or both, and learning from each round.

* This page as Markdown: https://process-bible.koeda.me/processes/iterative-and-incremental-development.md
* Origin: Brian Randell, F. W. Zurcher, 1968
* Starter kit: [Starting iterative and incremental development](../kits/iterative-and-incremental-development.md)
* With AI (re-evaluated): A 2026 preprint reports that structural erosion rose in 77% of the runs in which coding agents extended their own code over successive checkpoints.[^slopcodebench]

## What people mean by it

The words are not used strictly everywhere. Larman and Basili note that some reserve "iterative" for rework, while in modern agile methods it also means that the product advances.[^history]

| What "we work iteratively" can mean | How to tell | What to expect |
|---|---|---|
| Time is set aside to revise what exists | Rework of finished parts is on the plan | Cockburn's sense of iterative[^cockburn] |
| The product advances round by round | Each round adds to what users can use | The sense in modern agile methods, beside rework[^history] |
| Work runs in fixed-length iterations | The calendar is cut into rounds of one length | A less essential sense: approaches such as Kanban do without them[^aa-iterative] |

**Our reading:** "we work iteratively" can mean monthly slices that nobody ever reworks. Ask which finished part was revised in the last two rounds, and whether that was on the plan.

## Words used here

| Word | What it means here |
|---|---|
| Increment | **Our reading:** a part of the system added and integrated in one round. |
| Rework | Going back to revise and improve parts that already exist, on time set aside for it.[^cockburn] **Our reading:** here it is planned work and need not mean that someone made a mistake. |
| Time-boxed | **Our reading:** said of an iteration whose end date is fixed in advance. When the time is up, the content gives way and the date stays. |

## What it solves

- **A design that must be right on the first try.** Basili and Turner write that a good design for a new system is hard to reach at once, and that design flaws often do not show until implementation is well under way. Their steps allow design changes as well as extensions.[^basili-turner]
- **A list of work fixed at the start.** In their technique the project control list is revised after each analysis, and that is how redesign and recoding get scheduled.[^basili-turner]
- **Finding out what was misunderstood.** Cockburn's iterative strategy sets aside time to learn what was misread when the team decided what to build, and to improve the design.[^cockburn]
- **Integration saved for the end.** An incremental schedule integrates each part as it is completed.[^cockburn] In his pattern, the system may be fit to deploy to real users before the last increment.[^cockburn]

## What it does not solve

- **Our reading:** the name alone does not tell a team how long a round is, who does what or when to stop. The 1975 technique does stop when its list of tasks is empty.[^basili-turner] Named processes such as [Scrum](scrum.md) or [Extreme Programming](extreme-programming.md) add rules of their own.
- **How much rework to plan.** Cockburn says iterations are hard to separate, estimate and schedule, and that there is no simple, reliable answer. He offers starting numbers that each team should test.[^cockburn]
- **Our reading:** it does not promise an earlier delivery date. The abstract of a 2009 systematic review reports no identifiable duration trend against waterfall in the small set of studies it located.[^mitchell]
- **Our reading:** choosing the first part is still your job. Basili and Turner advise a first subset that samples the key aspects of the problem, is easy to build and is useful to a user.[^basili-turner]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| The design cannot be settled at the start | fits | The 1975 technique redesigns as the team learns.[^basili-turner] |
| Requirements change during development | fits | The history gives this as the Space Shuttle team's reason for avoiding the waterfall life cycle.[^history] |
| Fixed price and fixed scope | fits | Cockburn's Project Winifred showed users the work at least twice in each three-month cycle. The second time, they could only correct egregious mistakes and fine-tune.[^cockburn] |
| Many people, with rework left open | strains | In his Project Baker, 200 people worked in pipelined teams and could change requirements and design at any time. Testers never got anything that fit together. He blames the project's trouble partly on the pipeline and even more on uncontrolled iteration.[^cockburn] |
| Users appear only at milestones | strains | **Our reading:** rework then follows the team's guesses. |

## Strengths and weaknesses

- **Our reading:** you can tune the two halves apart. A team can add parts in small steps and still decide separately how many times to revisit a screen or an architecture.
- Basili and Turner report that their compiler project, SIMPL-T, took 16 calendar months, with about 10 person-months for the language and compiler, not counting bootstrap and library work. They also report that people new to it later made two fairly large changes with relative ease.[^basili-turner] **Our reading:** this is the authors' own project, with no other method to compare it with. The 2003 history says the paper's team developed the base system in 17 iterations over 20 months, which we cannot reconcile with the 16 months.[^history][^basili-turner]
- A 2009 review compared it with waterfall. Its abstract says the small set of studies it located showed no identifiable trend in cost, duration or quality, although some evidence suggested that iterative and incremental development, XP in particular, was superior. The authors called for more study.[^mitchell]
- **Our reading:** a weakness is that rework is left open. Without a rule for how much to revisit and when to stop, iteration can overrun or be dropped under pressure.

## How to adopt it

**Our reading:** these steps are the smallest version we would still call by the name. Steps 2 and 4 follow the 1975 technique, and step 3 follows Cockburn's advice to plan revision periods. He suggests starting with two for the user interface; one is our minimum.[^basili-turner][^cockburn]

1. Choose a first slice that runs from end to end and that someone can use or try.
2. List what remains, including what you already expect to redo.
3. Put one rework pass for the riskiest part, often the user interface, on the calendar before you start.
4. After each round, show the result to a user and test it, then update the list.
5. Integrate every finished part into the running product before you count it.
6. Decide in advance how many passes a part gets, and write down why when you add one.

## How it goes wrong

- **Increments with no iteration.** In Cockburn's Project Laddie, each two-week cycle finished new user stories. The customer then had to choose between new stories and corrections, and felt he had to get things right the first time.[^cockburn] The sign is a correction queued behind new work.
- **Iteration with no limit.** In his Project Baker, requirements writers revised any part each month, and by the third month programmers and designers knew the system they were working on had already been changed upstream.[^cockburn] The sign is work handed on while it is still being rewritten.
- **A surprise at the end.** Cockburn warns that a team that only increments tends to find, late, that quality is not good enough.[^cockburn]
- **Ripples.** He also warns that reworking the entire system can easily let the effects of changes get out of control.[^cockburn]
- **Our reading:** the rounds are named "requirements month", "design month" and "test month". Nothing gets integrated or judged until the last one, so the schedule is a single pass.

## Problems it addresses

* `plan-cannot-change`: Iterative enhancement revises its list of remaining tasks after analyzing each partial implementation. (a study or report)[^basili-turner]
* `requirements-unstatable`: Time set aside for rework lets a team correct what it misunderstood when it first decided what to build. (a study or report)[^cockburn]
* `stakeholder-feedback-late`: **Our reading:** The 1975 guidelines tell a team to ask users for their reaction every time and to study it for signs of flaws in what exists.[^basili-turner]
* `late-integration`: Parts are integrated as they are completed, in place of one integration at the end. (a study or report)[^cockburn]

## Problems it is named as not solving

* `dates-slip`: **Our reading:** The abstract of a 2009 systematic review reports no identifiable duration trend against waterfall in the small set of studies it located.[^mitchell]
* `code-health-declines`: **Our reading:** Adding one increment after another does not by itself set aside time to rework what is there.

## The rows the chooser weighs

* Fits `requirements=unknown`: The 1975 technique answers the difficulty of reaching a good design on the first try, when the problem and its solution need to be understood better. (a study or report)[^basili-turner]
* Fits `requirements=evolving`: The Space Shuttle avionics team used it because requirements changed during development. (a study or report)[^history]
* Fits `work-type=fixed-scope-contract`: Cockburn describes a fixed-price project where users saw the work at least twice in each cycle, with less freedom to change it the second time. (a study or report)[^cockburn]
* Strains `team-count=many`: Cockburn traces a 200-person project's trouble partly to pipelined teams and even more to changes allowed at any time; its testers never got anything that fit together. (a study or report)[^cockburn]
* Strains `customer-access=milestones-only`: **Our reading:** Without people who try each version, rework is driven by the team's own guesses.

## Relations

* this alternative-to [Waterfall model](waterfall-model.md): Larman and Basili describe iterative and incremental development as an alternative to a single-pass, document-driven sequence.
* this used-with [Timeboxing](timeboxing.md): Larman and Basili report that the methods varied in time boxing, and that methods of the 1990s shared a growing trend to time-boxed iterations of one to six weeks.
* [Cleanroom Software Engineering](cleanroom-software-engineering.md) implements this: Cleanroom builds and certifies product increments that accumulate into the delivered system.
* [Evolutionary Delivery](evolutionary-delivery.md) implements this: A 2003 history of iterative and incremental development presents Gilb's work as one of its methods.
* [GAMP 5](gamp-5.md) used-with this: Two leads of the 2022 second edition write that its approach is not inherently linear and fully supports iterative and incremental methods.
* [Rapid Application Development](rapid-application-development.md) implements this: This site counts it as one, because it works through repeated prototypes that users judge.
* [Rational Unified Process (RUP)](rational-unified-process.md) implements this: RUP runs a project as iterations, each ending in an executable release, grouped into four phases.
* [Spiral model](spiral-model.md) implements this: Larman and Basili call Boehm's paper a landmark among publications on iterative and incremental development and say it made risk-driven iterations prominent.
* [Synchronize-and-stabilize](synchronize-and-stabilize.md) implements this: A 2003 survey article names it as an example of the newer development styles based on iterative methods.
* [V-model (Vee model)](v-model.md) used-with this: Forsberg and Mooz draw incremental releases as a series of displaced, overlapping Vees.
* [V-Modell XT](v-modell-xt.md) implements this: The 2.3 federal edition is laid out for iterative work, with the development cycle run through several times.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^history]: Craig Larman, Victor R. Basili (2003). [Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)](https://www.cs.umd.edu/~basili/publications/journals/J90.pdf). Commentary, accessed 2026-12-27.

[^basili-turner]: Victor R. Basili, Albert J. Turner (1975). [Iterative Enhancement: A Practical Technique for Software Development](https://www.cs.umd.edu/~basili/publications/journals/J04.pdf). Field study or report, accessed 2026-12-27.

[^cockburn]: Alistair Cockburn (2008). [Using Both Incremental and Iterative Development (CrossTalk, May 2008)](https://web.archive.org/web/20120721111003id_/http://www.crosstalkonline.org/storage/issue-archives/2008/200805/200805-Cockburn.pdf). Primary source, accessed 2026-12-27.

[^aa-iterative]: Agile Alliance (n.d.). [Agile Glossary: Iterative Development](https://agilealliance.org/glossary/iterative-development/). Commentary, accessed 2026-12-27.

[^mitchell]: Susan M. Mitchell, Carolyn B. Seaman (2009). [A comparison of software cost, duration, and quality for waterfall vs. iterative and incremental development: A systematic review (abstract, OpenAlex record)](https://api.openalex.org/works/doi:10.1109/esem.2009.5314228). Field study or report, accessed 2026-12-27.

[^slopcodebench]: Gabriel Orlanski, Devjeet Roy, Alexander Yun, Changho Shin, Alex Gu, Albert Ge, Dyah Adila, Nicholas Roberts, Frederic Sala, Aws Albarghouthi (2026). [SlopCodeBench: Benchmarking How Coding Agents Degrade Over Long-Horizon Iterative Tasks (preprint)](https://arxiv.org/abs/2603.24755). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
