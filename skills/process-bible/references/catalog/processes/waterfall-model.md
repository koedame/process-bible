# Waterfall model

`waterfall-model` · lifecycle-model · The whole effort

Requirements, design, coding and testing done as successive stages, usually read as one pass, a form often wrongly credited to Winston Royce's 1970 paper.

* This page as Markdown: https://process-bible.koeda.me/processes/waterfall-model.md
* Origin: Winston W. Royce, 1970
* Starter kit: [Starting the waterfall model](../kits/waterfall-model.md)
* With AI (re-evaluated): In a 2025 preprint, a waterfall-style chain of LLM agents passed fewer class-level tests than a direct prompt with two of three models, and code quality was mixed.[^shafin]

## What people mean by it

Larman and Basili write that many view Royce's 1970 article, incorrectly, as the model of a single pass. They say that even his two-pass version "immediately devolved into a single sequential step" as others used and described it, and most descriptions lose the advice to build twice.[^larman]

| What "we do waterfall" can mean | How to tell | What to expect |
|---|---|---|
| One pass, each stage closed before the next | A strict, document-driven sequence, as DoD-Std-2167 required | The US Department of Defense was seeing significant failures in acquiring software this way by the late 1980s[^larman] |
| The 1970 refinement | There is a pilot or prototype, and later stages send work back | Feedback between successive stages and a "build it twice" step[^boehm] |
| A short specification-first loop | Someone writes a specification, a coding agent builds from it, and the increment is small | One writer calls this spec-driven development "waterfall" under new names, with phases of minutes or hours[^zyxist] |

**Our reading:** ask what happened the last time testing found a fault in the design. The answer shows whether work can go back, and how far.

## Words used here

| Word | What it means here |
|---|---|
| Stage | **Our reading:** a block of one kind of work, such as design or testing, that the whole project passes through. |
| Gate | **Our reading:** the check at which one stage is closed and the next may start. The Ericsson case study cited on this page calls such checks quality gates.[^petersen] |
| Build it twice | Royce's advice for a program developed for the first time: arrange that the delivered version is in effect the second in its critical parts.[^larman] |
| Feedback | A path that sends work back from a stage to the one before it.[^boehm] |

## What it solves

- **Rework that reaches far back.** Boehm writes that the 1970 model added feedback loops between stages, with a guideline to keep them between successive stages and so limit expensive rework.[^boehm]
- **A design nobody has tried.** Its "build it twice" step brought an early form of prototyping into the life cycle.[^boehm]
- **Trouble met on earlier projects.** Boehm writes that the approach helped eliminate many difficulties, and that it became the basis for most software acquisition standards in government and industry.[^boehm]

## What it does not solve

- **Requirements that move.** In an Ericsson case study of a waterfall site, 26 percent of requirements were discarded, and validated requirements were reworked or thrown away.[^petersen]
- **Late testing.** The same study ranks reduced test coverage, caused by limited time at the end, among the two most critical issues. It also reports more faults with late testing, and faults found late that were hard to fix.[^petersen]
- **Users who cannot yet say what they need.** Boehm writes that document-driven standards pushed many projects to specify poorly understood user interfaces in detail, and then to build large amounts of unusable code.[^boehm]
- **Waiting.** The Ericsson study found that requirements engineering took 41 percent of lead time and lists design sitting idle among its issues.[^petersen]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Compilers and secure operating systems | fits | Boehm says that for some classes of software, such as these, fully elaborated documents as completion criteria are the most effective way to proceed.[^boehm] |
| Stable requirements with regulatory, safety or contract duties | fits | The systems engineering body of knowledge (SEBoK) says sequential development suits these, and warns that late changes can be costly.[^sebok] |
| A large system in a changing market | strains | The Ericsson authors conclude that the waterfall is not suitable for large-scale development in a dynamic market; the company moved to incremental and agile work in 2005.[^petersen] |
| A program unlike any built before | strains | Larman and Basili report that Royce justified a pilot model when a project has novel elements and unknown factors.[^larman] |
| Interactive applications for end users | strains | Boehm says the document-driven form does not work well for many classes of software, particularly these.[^boehm] |

## Strengths and weaknesses

- **Our reading:** everyone can say which stage the work is in and what must exist before the next one starts.
- Larman and Basili list reasons why the model was adopted or kept. It is simple to explain and recall, and its document milestones give an illusion of an orderly, measurable process.[^larman]
- The Ericsson authors note from earlier literature that the model is predictable and draws attention to architecture planning. This is background in their paper, not a finding of their study.[^petersen]
- **Our reading:** evidence from one site of one company cannot show how often these problems occur elsewhere. The authors argue that their findings carry over to the model, because the company's process followed its main principles.[^petersen]

## How to adopt it

1. If the program is new or has unknown parts, plan a pilot before the delivered version.[^larman]
2. Run a prototype step beside requirements analysis and design.[^boehm]
3. Let a later stage send work back to the stage just before it.[^boehm]
4. **Our reading:** decide which documents are due at each stage, and keep them current.
5. **Our reading:** agree with the customer on a review before each stage is closed.
6. **Our reading:** write down how a later stage sends work back to an earlier one, before the first time it is needed.

**Our reading:** a team that only wants stage names and sign-offs has left out the pilot and the feedback that the 1970 refinement added. If requirements cannot be written down with confidence, choose an [iterative and incremental](iterative-and-incremental-development.md) approach instead.

## How it goes wrong

- **Testing absorbs the delay.** Testing comes late, so at the Ericsson site delays in development cut into it.[^petersen] The sign we would watch for is a test period that shrinks as the date approaches.
- **Documents as the finish line.** Boehm reports elaborate specifications of poorly understood user interfaces, followed by large amounts of unusable code.[^boehm] The sign we would watch for is a signed specification for a screen nobody has tried.
- **A rigid schedule of deliverables.** MIL-STD-498 warns that if the contract's list of deliverables lays out a strict "waterfall" sequence, the developer has little room to propose new ways of working.[^milstd498]
- **Our reading:** gates become paperwork. A gate that nobody would ever fail tells the team nothing about the work behind it.

## Problems it addresses

* `design-flaws-found-in-code`: **Our reading:** The 1970 form tries the design in a "build it twice" step that runs beside requirements analysis and design.[^boehm]
* `progress-invisible`: **Our reading:** Each stage ends in something written, so there is something to point to.
* `compliance-evidence`: **Our reading:** Documents and reviews produced stage by stage leave a record of what was agreed before the next stage began.
* `process-inconsistent`: **Our reading:** A fixed list of stages gives every project the same names for where it stands.

## Problems it is named as not solving

* `plan-cannot-change`: In an Ericsson case study, 26 percent of requirements were discarded, and requirements work was reworked or wasted. (a study or report)[^petersen]
* `defects-found-late`: The same case study found that later testing went with more faults, and faults found late were hard and expensive to fix. (a study or report)[^petersen]
* `requirements-unstatable`: **Our reading:** Signing off a written specification does not let people try what it describes.

## The rows the chooser weighs

* Fits `requirements=fixed-upfront`: **Our reading:** Stages that close on finished documents lose little when the content of those documents does not move.
* Strains `requirements=evolving`: The Ericsson case study reports requirements that were discarded or reworked after validation. (a study or report)[^petersen]
* Strains `work-type=new-product`: **Our reading:** Larman and Basili quote Royce's advice that, for a program developed for the first time, the delivered version be the second one where design and operation are critical.[^larman]
* Fits `audit=traceability-required`: **Our reading:** Written outputs and reviews at set points give an auditor something to check.
* Strains `release-cadence=continuous`: **Our reading:** One pass to a single delivery leaves no place for frequent releases.

## Relations

* this reaction-to [Code-and-fix model](code-and-fix-model.md): Boehm traces the stagewise model, which the waterfall model refined, to problems met when code was written first and fixed later.
* [Evolutionary Delivery](evolutionary-delivery.md) reaction-to this: In 1985 Gilb published a paper setting Evolutionary Delivery against the waterfall model.
* [Evolutionary prototyping](evolutionary-prototyping.md) reaction-to this: Boehm says concerns about waterfall's document-driven stages led to the evolutionary development model.
* [Extreme Programming](extreme-programming.md) reaction-to this: A 2002 review writes that XP evolved from the problems caused by the long development cycles of traditional development models.
* [GOV.UK Agile Delivery Phases](gov-uk-agile-delivery-phases.md) reaction-to this: The Service Manual introduces its agile approach by contrasting it with waterfall methods, where feedback arrives only at the end.
* [Iterative and incremental development](iterative-and-incremental-development.md) alternative-to this: Larman and Basili describe iterative and incremental development as an alternative to a single-pass, document-driven sequence.
* [MIL-STD-498 Software Development and Documentation](mil-std-498-software-development-and-documentation.md) reaction-to this: A 2003 history reports that it replaced DOD-STD-2167A, which many read as preferring the waterfall model, after a 1994 task force asked for iterative development.
* [Rational Unified Process (RUP)](rational-unified-process.md) reaction-to this: Rational's white paper says today's sophisticated systems cannot be defined, designed, built and tested in sequence, and answers with iterations.
* [Spiral model](spiral-model.md) reaction-to this: Boehm says it grew out of experience with refinements of the waterfall model, and argues that document-driven completion criteria do not work well for many classes of software.
* [Stage-Gate®](stage-gate.md) confused-with this: Both show phases in a row, but a Stage-Gate® gate is a funding decision and Cooper describes iteration inside and across stages.
* [Synchronize-and-stabilize](synchronize-and-stabilize.md) alternative-to this: The same article contrasts it with conventional waterfall-style development models.
* [V-model (Vee model)](v-model.md) derived-from this: Forsberg and Mooz write that the left side of their Vee descends as in the waterfall model, and the SEBoK calls the Vee an extension of it.

## Comparisons, combinations and tools

* Comparison: [Waterfall, V-model, W-model and Spiral](../compare/sequential-life-cycles.md)

## Sources

[^boehm]: Barry W. Boehm (1988). [A Spiral Model of Software Development and Enhancement (technical report USC-CSE-88-500)](https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf). Commentary, accessed 2026-12-27.

[^larman]: Craig Larman, Victor R. Basili (2003). [Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)](https://www.cs.umd.edu/~basili/publications/journals/J90.pdf). Commentary, accessed 2026-12-27.

[^milstd498]: U.S. Department of Defense (1994). [MIL-STD-498: Software Development and Documentation (5 December 1994)](https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=114847). Primary source, accessed 2026-12-27.

[^petersen]: Kai Petersen, Claes Wohlin, Dejan Baca (2009). [The Waterfall Model in Large-Scale Development (PROFES 2009)](https://www.diva-portal.org/smash/get/diva2:835760/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^sebok]: David Endler, Mike Yokell, Garry Roedler (2026). [Sequential Development Approach (Guide to the Systems Engineering Body of Knowledge)](https://sebokwiki.org/wiki/Sequential_Development_Approach). Commentary, accessed 2026-12-27.

[^shafin]: Wasique Islam Shafin, Md Nakhla Rafi, Zhenhao Li, Tse-Hsun Chen (2025). [Evaluating Software Process Models for Multi-Agent Class-Level Code Generation (preprint)](https://arxiv.org/abs/2511.09794). Field study or report, accessed 2026-12-27.

[^zyxist]: Tomasz Jędrzejewski (2026). [Spec-Driven Development: The New Waterfall, and It's a Good Thing](https://dev.to/zyxist/spec-driven-development-the-new-waterfall-and-its-a-good-thing-4fm5). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
