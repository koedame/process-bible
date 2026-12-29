---
type: Process
title: Waterfall model
description: Requirements, design, coding and testing done as successive stages, usually read as one pass, a form often wrongly credited to Winston Royce's 1970 paper.
x-pb-id: waterfall-model
x-pb-kind: lifecycle-model
x-pb-layer: whole-effort
x-pb-origin:
  by: [Winston W. Royce]
  year: 1970
  source: larman
x-pb-relations:
  - to: code-and-fix-model
    type: reaction-to
    note: Boehm traces the stagewise model, which the waterfall model refined, to problems met when code was written first and fixed later.
x-pb-solves:
  - problem: design-flaws-found-in-code
    how: The 1970 form tries the design in a "build it twice" step that runs beside requirements analysis and design.
    evidence: reading
    source: boehm
  - problem: progress-invisible
    how: Each stage ends in something written, so there is something to point to.
    evidence: reading
  - problem: compliance-evidence
    how: Documents and reviews produced stage by stage leave a record of what was agreed before the next stage began.
    evidence: reading
  - problem: process-inconsistent
    how: A fixed list of stages gives every project the same names for where it stands.
    evidence: reading
x-pb-does-not-solve:
  - problem: plan-cannot-change
    how: In an Ericsson case study, 26 percent of requirements were discarded, and requirements work was reworked or wasted.
    evidence: field
    source: petersen
  - problem: defects-found-late
    how: The same case study found that later testing went with more faults, and faults found late were hard and expensive to fix.
    evidence: field
    source: petersen
  - problem: requirements-unstatable
    how: Signing off a written specification does not let people try what it describes.
    evidence: reading
x-pb-fit:
  - when: { requirements: fixed-upfront }
    effect: fits
    why: Stages that close on finished documents lose little when the content of those documents does not move.
    evidence: reading
  - when: { requirements: evolving }
    effect: strains
    why: The Ericsson case study reports requirements that were discarded or reworked after validation.
    evidence: field
    source: petersen
  - when: { work-type: new-product }
    effect: strains
    why: Larman and Basili quote Royce's advice that, for a program developed for the first time, the delivered version be the second one where design and operation are critical.
    evidence: reading
    source: larman
  - when: { audit: traceability-required }
    effect: fits
    why: Written outputs and reviews at set points give an auditor something to check.
    evidence: reading
  - when: { release-cadence: continuous }
    effect: strains
    why: One pass to a single delivery leaves no place for frequent releases.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: In a 2025 preprint, a waterfall-style chain of LLM agents passed fewer class-level tests than a direct prompt with two of three models, and code quality was mixed.
  source: shafin
x-pb-sources:
  - key: boehm
    title: "A Spiral Model of Software Development and Enhancement (technical report USC-CSE-88-500)"
    author: [Barry W. Boehm]
    year: 1988
    url: https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: larman
    title: "Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)"
    author: [Craig Larman, Victor R. Basili]
    year: 2003
    url: https://www.cs.umd.edu/~basili/publications/journals/J90.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: milstd498
    title: "MIL-STD-498: Software Development and Documentation (5 December 1994)"
    author: U.S. Department of Defense
    year: 1994
    url: https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=114847
    kind: primary
    accessed: 2026-12-27
  - key: saravanos
    title: "Simulating the Software Development Lifecycle: The Waterfall Model (preprint)"
    author: [Antonios Saravanos, Matthew X. Curinga]
    year: 2023
    url: https://arxiv.org/abs/2308.03940
    kind: commentary
    accessed: 2026-12-27
  - key: petersen
    title: "The Waterfall Model in Large-Scale Development (PROFES 2009)"
    author: [Kai Petersen, Claes Wohlin, Dejan Baca]
    year: 2009
    url: https://www.diva-portal.org/smash/get/diva2:835760/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
  - key: sebok
    title: Sequential Development Approach (Guide to the Systems Engineering Body of Knowledge)
    author: [David Endler, Mike Yokell, Garry Roedler]
    year: 2026
    url: https://sebokwiki.org/wiki/Sequential_Development_Approach
    kind: commentary
    accessed: 2026-12-27
  - key: shafin
    title: Evaluating Software Process Models for Multi-Agent Class-Level Code Generation (preprint)
    author: [Wasique Islam Shafin, Md Nakhla Rafi, Zhenhao Li, Tse-Hsun Chen]
    year: 2025
    url: https://arxiv.org/abs/2511.09794
    kind: field
    accessed: 2026-12-27
  - key: flowgen
    title: "SOEN-101: Code Generation by Emulating Software Process Models Using Large Language Model Agents (preprint)"
    author: [Feng Lin, Dong Jae Kim, Tse-Hsun Chen]
    year: 2024
    url: https://arxiv.org/abs/2403.15852
    kind: field
    accessed: 2026-12-27
  - key: ha
    title: Evaluating Classical Software Process Models as Coordination Mechanisms for LLM-Based Software Generation (preprint)
    author: [Duc Minh Ha, Phu Trac Kien, Tho Quan, Anh Nguyen-Duc]
    year: 2025
    url: https://arxiv.org/abs/2509.13942
    kind: field
    accessed: 2026-12-27
  - key: zyxist
    title: "Spec-Driven Development: The New Waterfall, and It's a Good Thing"
    author: Tomasz Jędrzejewski
    year: 2026
    url: https://dev.to/zyxist/spec-driven-development-the-new-waterfall-and-its-a-good-thing-4fm5
    kind: commentary
    accessed: 2026-12-27
  - key: harper
    title: Waterfall in 15 Minutes or Your Money Back
    author: Harper Reed
    year: 2025
    url: https://harper.blog/2025/04/10/waterfall-in-15-minutes-or-your-money-back/
    kind: commentary
    accessed: 2026-12-27
  - key: herlein
    title: "Is Waterfall Coming Back? Sort Of. Not Really. Both — And the Bigger Question Underneath."
    author: Greg Herlein
    year: 2026
    url: https://blog.herlein.com/post/is-waterfall-back/
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: waterfall-model
x-pb-reviewed: 2026-12-27
---
The waterfall model runs software development as successive stages: requirements, analysis, design, coding, testing and operation. The model is usually traced to a 1970 article by Winston Royce. Larman and Basili write that many view that article, incorrectly, as the model of a single pass.[^larman]

## At a glance

![Two rows of stages on one time axis. In the one pass a long arc runs from design to testing and a long arrow runs back; the 1970 refinement adds short feedback arcs between neighbouring stages and a first version built early](waterfall-model.svg)

Time runs from left to right, and the stages are drawn equally long. In the upper row each stage passes a gate to the next. **Our reading:** the long arrow is the price of a design fault that shows only in testing, since the design and the code built on it are done again. The lower row adds what Boehm calls the two enhancements of the 1970 waterfall model: feedback loops kept between successive stages, and a "build it twice" step.[^boehm] The example of a 10-month pilot in a 30-month project is Royce's, as Larman and Basili report it.[^larman] The gates in the upper row follow later practice, such as the quality gates in an Ericsson case study.[^petersen] The drawing is schematic.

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

## Where it comes from

Stages in order are older than the name. Boehm writes that experience on large systems such as the SAGE air defense system had, as early as 1956, led to a stagewise model: successive stages from an operational plan to system evaluation.[^boehm]

Winston Royce's 1970 article, "Managing the Development of Large Software Systems", gave opinions on what became known as the waterfall model, within the constraints of government contracting at the time.[^larman] His recommendation, as Larman and Basili quote it, was to make the delivered version of a new program in effect the second one in its critical parts, and he suggested that a 30-month project might have a 10-month pilot when it has novel elements and unknown factors.[^larman] This page did not read Royce's article itself. A 2023 preprint says the earliest use of "waterfall" for Royce's model that its authors could identify is a 1976 paper by Bell and Thayer.[^saravanos]

Boehm calls the waterfall model a 1970 refinement of the stagewise model, adding feedback between successive stages and a "build it twice" step.[^boehm] Larman and Basili report that his son, Walker Royce, said in a personal communication that his father always favored iterative development.[^larman]

Larman and Basili write that a US Department of Defense standard, DoD-Std-2167, required a strict, document-driven, single-pass waterfall. By the late 1980s, they write, the department was seeing significant failures in acquiring software that way.[^larman] Its 1988 successor, 2167A, said it did not intend to discourage any method, yet many, justifiably in their view, read it as preferring the waterfall because it kept document-driven milestones.[^larman] MIL-STD-498 replaced 2167A in December 1994. It lists better compatibility with incremental and evolutionary development among its changes.[^milstd498]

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

## How it goes wrong

- **Testing absorbs the delay.** Testing comes late, so at the Ericsson site delays in development cut into it.[^petersen] The sign we would watch for is a test period that shrinks as the date approaches.
- **Documents as the finish line.** Boehm reports elaborate specifications of poorly understood user interfaces, followed by large amounts of unusable code.[^boehm] The sign we would watch for is a signed specification for a screen nobody has tried.
- **A rigid schedule of deliverables.** MIL-STD-498 warns that if the contract's list of deliverables lays out a strict "waterfall" sequence, the developer has little room to propose new ways of working.[^milstd498]
- **Our reading:** gates become paperwork. A gate that nobody would ever fail tells the team nothing about the work behind it.

## How to adopt it

1. If the program is new or has unknown parts, plan a pilot before the delivered version.[^larman]
2. Run a prototype step beside requirements analysis and design.[^boehm]
3. Let a later stage send work back to the stage just before it.[^boehm]
4. **Our reading:** decide which documents are due at each stage, and keep them current.
5. **Our reading:** agree with the customer on a review before each stage is closed.
6. **Our reading:** write down how a later stage sends work back to an earlier one, before the first time it is needed.

**Our reading:** a team that only wants stage names and sign-offs has left out the pilot and the feedback that the 1970 refinement added. If requirements cannot be written down with confidence, choose an [iterative and incremental](iterative-and-incremental-development.md) approach instead.

## How it relates

Boehm places it after code-and-fix and the stagewise model, and built his spiral model partly in answer to its document-driven form.[^boehm]

MIL-STD-498 does not use "waterfall" for a whole life cycle. Its guidance appendix, summarizing a Department of Defense instruction, describes a "grand design" strategy that defines all requirements first and runs one cycle, beside incremental and evolutionary strategies.[^milstd498]

**Our reading:** [Extreme Programming](extreme-programming.md) and [iterative and incremental development](iterative-and-incremental-development.md) differ from it most in how soon a decision meets running software.

## What changes with AI

- A 2025 preprint ran three models on 100 class-level Python tasks, once with a direct prompt and once as a chain of agents doing requirements, design, implementation and testing. Its abstract calls the chain's code cleaner and more maintainable, and gives pass-rate changes of −37.8% for GPT-4o-mini, −39.8% for DeepSeek-Chat and +9.5% for Claude-3.5-Haiku.[^shafin]
- The same preprint's results table is less favorable. For whole classes passing, it shows −40%, −30% and +5%. Maintainability improved only for GPT-4o-mini, by 3%. Consistency issues fell for all three models and adaptability issues rose for all three.[^shafin]
- In a 2024 preprint, a waterfall-style chain of GPT-3.5 agents beat a direct prompt on two HumanEval benchmarks by 7.9% and 19.2%, and did slightly worse on two MBPP ones. A Scrum-style chain scored highest of the three process styles.[^flowgen]
- In another 2025 preprint, LLM agents built 11 projects, such as small games and utilities, under three process styles. The waterfall style used the least time and tokens and had fewer code smells than the agile style. The agile style had fewer failures in human testing, a median failure rate of 40% against 100%. Its authors call that advantage tentative.[^ha]
- **Our reading:** these studies compare prompting pipelines on small tasks. They do not show how a team of people should plan a product.
- Tomasz Jędrzejewski, writing in 2026 about his own practice, calls spec-driven development waterfall under new names. He argues it works now because each phase takes minutes or hours and increments can be small. He also says it did not necessarily make him faster.[^zyxist]
- A 2025 post on Harper Reed's blog says code generation is "nudging us toward micro waterfall cycles": define a specification, generate, review. The post says an AI wrote most of it from a transcript of his conversation and that it represents his beliefs.[^harper]
- Greg Herlein argued in 2026 that "upfront rigor is back, inside short Agile loops", and that the difference from the old form is loop length and batch size. He warns against gated phases and quarterly releases.[^herlein]
- **Our reading:** writing a specification before an agent codes is not by itself a waterfall. Ask how long it is before someone tries the result and can change the specification.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^boehm]: Barry W. Boehm (1988). [A Spiral Model of Software Development and Enhancement (technical report USC-CSE-88-500)](https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf). Commentary, accessed 2026-12-27.

[^larman]: Craig Larman, Victor R. Basili (2003). [Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)](https://www.cs.umd.edu/~basili/publications/journals/J90.pdf). Commentary, accessed 2026-12-27.

[^milstd498]: U.S. Department of Defense (1994). [MIL-STD-498: Software Development and Documentation (5 December 1994)](https://quicksearch.dla.mil/qsDocDetails.aspx?ident_number=114847). Primary source, accessed 2026-12-27.

[^saravanos]: Antonios Saravanos, Matthew X. Curinga (2023). [Simulating the Software Development Lifecycle: The Waterfall Model (preprint)](https://arxiv.org/abs/2308.03940). Commentary, accessed 2026-12-27.

[^petersen]: Kai Petersen, Claes Wohlin, Dejan Baca (2009). [The Waterfall Model in Large-Scale Development (PROFES 2009)](https://www.diva-portal.org/smash/get/diva2:835760/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^sebok]: David Endler, Mike Yokell, Garry Roedler (2026). [Sequential Development Approach (Guide to the Systems Engineering Body of Knowledge)](https://sebokwiki.org/wiki/Sequential_Development_Approach). Commentary, accessed 2026-12-27.

[^shafin]: Wasique Islam Shafin, Md Nakhla Rafi, Zhenhao Li, Tse-Hsun Chen (2025). [Evaluating Software Process Models for Multi-Agent Class-Level Code Generation (preprint)](https://arxiv.org/abs/2511.09794). Field study or report, accessed 2026-12-27.

[^flowgen]: Feng Lin, Dong Jae Kim, Tse-Hsun Chen (2024). [SOEN-101: Code Generation by Emulating Software Process Models Using Large Language Model Agents (preprint)](https://arxiv.org/abs/2403.15852). Field study or report, accessed 2026-12-27.

[^ha]: Duc Minh Ha, Phu Trac Kien, Tho Quan, Anh Nguyen-Duc (2025). [Evaluating Classical Software Process Models as Coordination Mechanisms for LLM-Based Software Generation (preprint)](https://arxiv.org/abs/2509.13942). Field study or report, accessed 2026-12-27.

[^zyxist]: Tomasz Jędrzejewski (2026). [Spec-Driven Development: The New Waterfall, and It's a Good Thing](https://dev.to/zyxist/spec-driven-development-the-new-waterfall-and-its-a-good-thing-4fm5). Commentary, accessed 2026-12-27.

[^harper]: Harper Reed (2025). [Waterfall in 15 Minutes or Your Money Back](https://harper.blog/2025/04/10/waterfall-in-15-minutes-or-your-money-back/). Commentary, accessed 2026-12-27.

[^herlein]: Greg Herlein (2026). [Is Waterfall Coming Back? Sort Of. Not Really. Both — And the Bigger Question Underneath.](https://blog.herlein.com/post/is-waterfall-back/). Commentary, accessed 2026-12-27.
