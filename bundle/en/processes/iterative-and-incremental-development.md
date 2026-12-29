---
type: Process
title: Iterative and incremental development
description: Building software in repeated rounds that add new parts, rework existing ones, or both, and learning from each round.
x-pb-id: iterative-and-incremental-development
x-pb-kind: lifecycle-model
x-pb-layer: whole-effort
x-pb-aliases: [IID, Incremental development, Iterative development, Iterative enhancement]
x-pb-origin:
  by: [Brian Randell, F. W. Zurcher]
  year: 1968
  source: history
x-pb-relations:
  - to: waterfall-model
    type: alternative-to
    note: Larman and Basili describe iterative and incremental development as an alternative to a single-pass, document-driven sequence.
  - to: timeboxing
    type: used-with
    note: Larman and Basili report that the methods varied in time boxing, and that methods of the 1990s shared a growing trend to time-boxed iterations of one to six weeks.
x-pb-solves:
  - problem: plan-cannot-change
    how: Iterative enhancement revises its list of remaining tasks after analyzing each partial implementation.
    evidence: field
    source: basili-turner
  - problem: requirements-unstatable
    how: Time set aside for rework lets a team correct what it misunderstood when it first decided what to build.
    evidence: field
    source: cockburn
  - problem: stakeholder-feedback-late
    how: The 1975 guidelines tell a team to ask users for their reaction every time and to study it for signs of flaws in what exists.
    evidence: reading
    source: basili-turner
  - problem: late-integration
    how: Parts are integrated as they are completed, in place of one integration at the end.
    evidence: field
    source: cockburn
x-pb-does-not-solve:
  - problem: dates-slip
    how: The abstract of a 2009 systematic review reports no identifiable duration trend against waterfall in the small set of studies it located.
    evidence: reading
    source: mitchell
  - problem: code-health-declines
    how: Adding one increment after another does not by itself set aside time to rework what is there.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: The 1975 technique answers the difficulty of reaching a good design on the first try, when the problem and its solution need to be understood better.
    evidence: field
    source: basili-turner
  - when: { requirements: evolving }
    effect: fits
    why: The Space Shuttle avionics team used it because requirements changed during development.
    evidence: field
    source: history
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: Cockburn describes a fixed-price project where users saw the work at least twice in each cycle, with less freedom to change it the second time.
    evidence: field
    source: cockburn
  - when: { team-count: many }
    effect: strains
    why: Cockburn traces a 200-person project's trouble partly to pipelined teams and even more to changes allowed at any time; its testers never got anything that fit together.
    evidence: field
    source: cockburn
  - when: { customer-access: milestones-only }
    effect: strains
    why: Without people who try each version, rework is driven by the team's own guesses.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2026 preprint reports that structural erosion rose in 77% of the runs in which coding agents extended their own code over successive checkpoints.
  source: slopcodebench
x-pb-sources:
  - key: history
    title: "Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)"
    author: [Craig Larman, Victor R. Basili]
    year: 2003
    url: https://www.cs.umd.edu/~basili/publications/journals/J90.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: basili-turner
    title: "Iterative Enhancement: A Practical Technique for Software Development"
    author: [Victor R. Basili, Albert J. Turner]
    year: 1975
    url: https://www.cs.umd.edu/~basili/publications/journals/J04.pdf
    kind: field
    accessed: 2026-12-27
  - key: cockburn
    title: Using Both Incremental and Iterative Development (CrossTalk, May 2008)
    author: Alistair Cockburn
    year: 2008
    url: https://web.archive.org/web/20120721111003id_/http://www.crosstalkonline.org/storage/issue-archives/2008/200805/200805-Cockburn.pdf
    kind: primary
    accessed: 2026-12-27
  - key: aa-incremental
    title: "Agile Glossary: Incremental Development"
    author: Agile Alliance
    year: n.d.
    url: https://agilealliance.org/glossary/incremental-development/
    kind: commentary
    accessed: 2026-12-27
  - key: aa-iterative
    title: "Agile Glossary: Iterative Development"
    author: Agile Alliance
    year: n.d.
    url: https://agilealliance.org/glossary/iterative-development/
    kind: commentary
    accessed: 2026-12-27
  - key: mitchell
    title: "A comparison of software cost, duration, and quality for waterfall vs. iterative and incremental development: A systematic review (abstract, OpenAlex record)"
    author: [Susan M. Mitchell, Carolyn B. Seaman]
    year: 2009
    url: https://api.openalex.org/works/doi:10.1109/esem.2009.5314228
    kind: field
    accessed: 2026-12-27
  - key: slopcodebench
    title: "SlopCodeBench: Benchmarking How Coding Agents Degrade Over Long-Horizon Iterative Tasks (preprint)"
    author: [Gabriel Orlanski, Devjeet Roy, Alexander Yun, Changho Shin, Alex Gu, Albert Ge, Dyah Adila, Nicholas Roberts, Frederic Sala, Aws Albarghouthi]
    year: 2026
    url: https://arxiv.org/abs/2603.24755
    kind: field
    accessed: 2026-12-27
  - key: shukla
    title: "Security Degradation in Iterative AI Code Generation: A Systematic Analysis of the Paradox"
    author: [Shivani Shukla, Himanshu Joshi, Romilla Syed]
    year: 2025
    url: https://arxiv.org/abs/2506.11022
    kind: field
    accessed: 2026-12-27
x-pb-kit: iterative-and-incremental-development
x-pb-reviewed: 2026-12-27
---
Iterative and incremental development builds software in repeated rounds in place of one pass through requirements, design, code and test.[^history] Alistair Cockburn separates its two halves: incremental development schedules when each part of a system gets built, and iterative development schedules time to rework what exists.[^cockburn]

## At a glance

![Three schedules on one time axis: incremental builds parts A, B and C one period each; iterative works on all three in each of three periods; the blend builds one part while redoing the one before](iterative-and-incremental-development.svg)

Time runs from left to right over four periods, each row is one part of a product, and a dot marks a look at what was just done. The first schedule adds a part per period: in incremental development, parts are integrated as they are completed.[^cockburn] The second comes back to the same parts, because iterative development sets time aside to revise them.[^cockburn] All three parts therefore exist, still rough, after the first period. The third schedule adds a part and reworks an earlier one, one of many possible blends.[^cockburn] The drawing is schematic, and the number of periods and passes is our choice.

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

## Where it comes from

No single person proposed it. Craig Larman and Victor Basili's 2003 history traces the practice to the 1950s, and says the idea came independently from countless unnamed projects.[^history] It quotes Gerald Weinberg, who recalls doing incremental development as early as 1957 at IBM's Service Bureau Corporation in Los Angeles. The authors also report that software work on NASA's Project Mercury ran in half-day, time-boxed iterations.[^history]

The earliest reference the two authors found that specifically focuses on describing and recommending iterative development is a 1968 report by Brian Randell and F. W. Zurcher of IBM.[^history] This page gives 1968 as its year of origin for that reason. We know the report only through the history.

In 1975 Basili and Albert Turner published "iterative enhancement".[^basili-turner] A team starts with a simple implementation of a subset of the problem and keeps a project control list of the tasks that remain. Each step takes one task through design, coding and debugging, then analyzes the partial system and updates the list. Redesign of flawed parts goes on the list beside missing features.[^basili-turner] The authors set it apart from techniques that first implement the whole problem and then refine it.[^basili-turner]

The history also reports large defense and space projects. In 1972 IBM's Federal Systems Division applied it to the command and control system of the first US Trident submarine, in four time-boxed iterations of about six months each. Its Space Shuttle avionics software, built from 1977 to 1980, took 17 iterations over 31 months.[^history] The authors say the methods varied, and that all the approaches had a common theme: "to avoid a single-pass sequential, document-driven, gated-step approach."[^history]

### Iterative and incremental are different things

| Who | Incremental | Iterative |
|---|---|---|
| Alistair Cockburn | "a staging and scheduling strategy in which various parts of the system are developed at different times or rates and integrated as they are completed"[^cockburn] | "a rework scheduling strategy in which time is set aside to revise and improve parts of the system"[^cockburn] |
| Agile Alliance glossary | in an Agile context, each version is usable and adds user-visible functionality to the one before[^aa-incremental] | Agile projects intentionally allow activities to be repeated and the same work products to be potentially revisited, sometimes called "planned rework"[^aa-iterative] |

Cockburn writes that neither strategy requires or implies the other: a team can do one, both or neither. The alternative to incrementing is one big-bang integration at the end. The alternative to iterating is planning to get everything right the first time.[^cockburn]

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

## How it goes wrong

- **Increments with no iteration.** In Cockburn's Project Laddie, each two-week cycle finished new user stories. The customer then had to choose between new stories and corrections, and felt he had to get things right the first time.[^cockburn] The sign is a correction queued behind new work.
- **Iteration with no limit.** In his Project Baker, requirements writers revised any part each month, and by the third month programmers and designers knew the system they were working on had already been changed upstream.[^cockburn] The sign is work handed on while it is still being rewritten.
- **A surprise at the end.** Cockburn warns that a team that only increments tends to find, late, that quality is not good enough.[^cockburn]
- **Ripples.** He also warns that reworking the entire system can easily let the effects of changes get out of control.[^cockburn]
- **Our reading:** the rounds are named "requirements month", "design month" and "test month". Nothing gets integrated or judged until the last one, so the schedule is a single pass.

## How to adopt it

**Our reading:** these steps are the smallest version we would still call by the name. Steps 2 and 4 follow the 1975 technique, and step 3 follows Cockburn's advice to plan revision periods. He suggests starting with two for the user interface; one is our minimum.[^basili-turner][^cockburn]

1. Choose a first slice that runs from end to end and that someone can use or try.
2. List what remains, including what you already expect to redo.
3. Put one rework pass for the riskiest part, often the user interface, on the calendar before you start.
4. After each round, show the result to a user and test it, then update the list.
5. Integrate every finished part into the running product before you count it.
6. Decide in advance how many passes a part gets, and write down why when you add one.

## How it relates

A [waterfall](waterfall-model.md) plan runs requirements, design and implementation once, in order. Larman and Basili present iterative and incremental development as the alternative, and note that Winston Royce's 1970 paper, often read as single-pass, advised building the critical areas of a new program twice.[^history]

Many later methods build on it. The history lists evolutionary project management, the spiral model, the Rational Unified Process, Scrum, [DSDM](dynamic-systems-development-method.md), XP and [Feature-Driven Development](feature-driven-development.md), and says that agile methods all apply it.[^history] [Timeboxing](timeboxing.md) fixes the length of a round.

## What changes with AI

- A 2026 preprint had coding agents extend their own code over 196 checkpoints in 36 problems, without the earlier conversation. Structural erosion, a measure of complexity piling into already complex functions, rose in 77% of runs, and verbosity in 75.5%.[^slopcodebench]
- In the same preprint, a comparison on three GPT models tried prompts asking for quality or a written plan. They improved the starting code and had little effect on how fast it degraded. One model with one of those prompts did improve from start to end. In that comparison, neither prompt raised the share of checkpoints solved outright. No agent solved any problem through all its checkpoints.[^slopcodebench]
- A 2025 experiment asked one model, GPT-4o, to rework C and Java samples ten times in a row with no human changes between rounds. The prompts asked for speed, features, security or general improvement. Its abstract reports 37.6% more critical vulnerabilities after five rounds, a figure that none of the tables in the paper shows. The authors advise a developer review between rounds.[^shukla]
- **Our reading:** an agent that is handed one feature after another is incrementing. Put rework on the list as its own task, with a person who reviews the result. These two studies did not test whether that is enough.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^history]: Craig Larman, Victor R. Basili (2003). [Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)](https://www.cs.umd.edu/~basili/publications/journals/J90.pdf). Commentary, accessed 2026-12-27.

[^basili-turner]: Victor R. Basili, Albert J. Turner (1975). [Iterative Enhancement: A Practical Technique for Software Development](https://www.cs.umd.edu/~basili/publications/journals/J04.pdf). Field study or report, accessed 2026-12-27.

[^cockburn]: Alistair Cockburn (2008). [Using Both Incremental and Iterative Development (CrossTalk, May 2008)](https://web.archive.org/web/20120721111003id_/http://www.crosstalkonline.org/storage/issue-archives/2008/200805/200805-Cockburn.pdf). Primary source, accessed 2026-12-27.

[^aa-incremental]: Agile Alliance (n.d.). [Agile Glossary: Incremental Development](https://agilealliance.org/glossary/incremental-development/). Commentary, accessed 2026-12-27.

[^aa-iterative]: Agile Alliance (n.d.). [Agile Glossary: Iterative Development](https://agilealliance.org/glossary/iterative-development/). Commentary, accessed 2026-12-27.

[^mitchell]: Susan M. Mitchell, Carolyn B. Seaman (2009). [A comparison of software cost, duration, and quality for waterfall vs. iterative and incremental development: A systematic review (abstract, OpenAlex record)](https://api.openalex.org/works/doi:10.1109/esem.2009.5314228). Field study or report, accessed 2026-12-27.

[^slopcodebench]: Gabriel Orlanski, Devjeet Roy, Alexander Yun, Changho Shin, Alex Gu, Albert Ge, Dyah Adila, Nicholas Roberts, Frederic Sala, Aws Albarghouthi (2026). [SlopCodeBench: Benchmarking How Coding Agents Degrade Over Long-Horizon Iterative Tasks (preprint)](https://arxiv.org/abs/2603.24755). Field study or report, accessed 2026-12-27.

[^shukla]: Shivani Shukla, Himanshu Joshi, Romilla Syed (2025). [Security Degradation in Iterative AI Code Generation: A Systematic Analysis of the Paradox](https://arxiv.org/abs/2506.11022). Field study or report, accessed 2026-12-27.
