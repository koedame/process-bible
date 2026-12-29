---
type: Process
title: Shape Up
description: A way of running product work in cycles, where senior people shape a project first and a small team builds it without interruption.
x-pb-id: shape-up
x-pb-kind: framework
x-pb-layer: team-cadence
x-pb-origin:
  by: [Ryan Singer]
  year: 2019
  source: singer-2025
x-pb-relations:
  - to: scrum
    type: alternative-to
    note: The announcement of the book says its publisher is not into Scrum and runs no development sprints.
  - to: timeboxing
    type: implements
    note: Each bet is a fixed time box, and the scope inside it stays variable.
x-pb-solves:
  - problem: work-never-ends
    how: Bets are capped at six weeks, and by default a project that runs over gets no extension.
    evidence: origin
    source: book
  - problem: unplanned-work-interrupts
    how: A team is left alone for the cycle it was bet on, and a new request normally waits for a later cycle.
    evidence: origin
    source: book
  - problem: work-starts-unready
    how: Shapers solve open questions and mark risks before a project is bet on.
    evidence: origin
    source: book
  - problem: scope-priority-fights
    how: An appetite says how much time an idea is worth, and the scope is cut to fit it.
    evidence: origin
    source: book
  - problem: estimates-unreliable
    how: It starts from a time budget instead of an estimate, and reports status without numeric estimates.
    evidence: origin
    source: book
  - problem: late-integration
    how: The team builds one slice from end to end early and then repeats.
    evidence: origin
    source: book
  - problem: big-risks-ignored
    how: The team orders its work from the most unknown pieces to the least worrisome.
    evidence: origin
    source: book
  - problem: progress-invisible
    how: A hill chart shows for each part of a project whether the team is still figuring it out or carrying it out.
    evidence: origin
    source: book
x-pb-does-not-solve:
  - problem: building-unwanted-things
    how: The book says it targets the risk of not shipping on time, and not the risk of building the wrong thing.
    evidence: origin
    source: book
  - problem: cross-team-dependencies
    how: It bets each project on one team, and we found no routine in the book for coordinating teams that depend on each other.
    evidence: reading
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: For an existing product, work is shaped and bet on, and a team is then expected to ship a version of it by the end of the cycle.
    evidence: origin
    source: book
  - when: { work-type: new-product }
    effect: fits
    why: The book changes the expectations for a new product through R&D, production and cleanup modes.
    evidence: origin
    source: book
  - when: { work-type: maintenance-operations }
    effect: strains
    why: One company's former CTO says that in a phase when work was often reactive, it struggled to fill six-week cycles.
    evidence: field
    source: wauters-2025
  - when: { audit: traceability-required }
    effect: strains
    why: The method keeps no central list of requests or rejected pitches, so an audit trail has to be added.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: In July 2026, 37signals described designers building features with AI and senior review of their code. Its current cycle also had more candidates than a year before, partly because of quick changes after a launch.
  source: rework-ai
x-pb-sources:
  - key: book
    title: "Shape Up: Stop Running in Circles and Ship Work that Matters"
    author: [Ryan Singer]
    year: 2019
    url: https://basecamp.com/shapeup
    kind: primary
    accessed: 2026-12-26
  - key: announce
    title: Announcing “Shape Up”, a deep dive into how we work
    author: [Jason Fried]
    year: 2019
    url: https://signalvnoise.com/svn3/announcing-shape-up-a-deep-dive-into-how-we-work/
    kind: primary
    accessed: 2026-12-26
  - key: singer-2025
    title: "End-To-End with Shape Up: A Real-World Case Study"
    author: [Ryan Singer]
    year: 2025
    url: https://www.ryansinger.co/end-to-end-with-shape-up-a-real-world-case-study/
    kind: primary
    accessed: 2026-12-26
  - key: rework-clearing
    title: Clearing the decks for launch (REWORK podcast, transcript)
    author: [37signals]
    year: 2026
    url: https://37signals.com/podcast/clearing-the-decks/
    kind: primary
    accessed: 2026-12-26
  - key: rework-ai
    title: AI challenges in software development (REWORK podcast, transcript)
    author: [37signals]
    year: 2026
    url: https://37signals.com/podcast/ai-challenges-in-software/
    kind: primary
    accessed: 2026-12-26
  - key: wauters-2025
    title: 2 years with Shape-Up, and why we switched back
    author: [Alex Wauters]
    year: 2025
    url: https://scalex.dev/blog/2-years-with-shape-up/
    kind: field
    accessed: 2026-12-26
  - key: trustpair
    title: Why the ShapeUp method just wasn't for us
    author: [Roland Lacroute]
    year: 2023
    url: https://jobs.trustpair.com/posts/why-the-shapeup-method-just-wasn-t-for-us
    kind: field
    accessed: 2026-12-26
  - key: hallgren-2023
    title: "Understanding modern project management frameworks' impact on trust in distributed teams"
    author: [Martin Hallgren]
    year: 2023
    url: https://www.diva-portal.org/smash/get/diva2:1784467/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-26
  - key: how-we-work
    title: "How we work"
    author: [37signals]
    year: 2026
    url: https://5.basecamp-help.com/article/1064-how-we-work
    kind: primary
    accessed: 2026-12-27
x-pb-kit: shape-up
x-pb-reviewed: 2026-12-26
---
Shape Up is a way of running product work that Ryan Singer described from the practice of Basecamp. A small senior group shapes a project, decision makers bet a fixed stretch of time on it, and a small team builds and deploys it in that time.[^book]

## At a glance

![Schematic of Shape Up over two cycles: a shaping track runs beside a building track, each six-week cycle is followed by a two-week cool-down, a betting table in the cool-down picks shaped work for the next cycle. By default, a project that does not finish gets no extension and goes back to shaping](shape-up.svg)

Time runs from left to right. While teams build, shapers prepare what might be built later. A two-week cool-down follows each six-week cycle, and the betting table held in it chooses the next projects. By default, a project that is not finished at the end of its cycle gets no extension, and it is shaped again before anyone bets on it anew.[^book]

## Words used here

| Word | What it means here |
|---|---|
| Shaping | The work senior people do before a bet: setting boundaries, solving open questions and marking risks.[^book] **Our reading:** it is not the same as writing a detailed specification. |
| Appetite | The time an idea is worth, set before design; the scope is cut to fit it.[^book] It is a budget, and an estimate runs the other way.[^book] |
| Bet | A decision to give a team a fixed stretch of time for a shaped project.[^book] |
| Betting table | The meeting in cool-down where decision makers choose the next cycle's projects.[^book] |
| Cool-down | The two-week break between six-week cycles, for bug fixes, ad hoc tasks and the betting table.[^book] |
| Circuit breaker | The default that a project which runs over its cycle gets no extension.[^book] |

## Where it comes from

Basecamp put names and structure to its habits as it grew. The book says that by 2015 the product team had quadrupled and everyone worked remotely, which made it hard to pass on the core team's intuitions. Friends and peers kept asking how the company worked, and Jason Fried suggested a book.[^book] Its author, Ryan Singer, sat at Basecamp's betting table as product strategist.[^book] The book went online in July 2019.[^announce]

In a 2025 talk, Singer says the book describes what Basecamp did at that time, not how all companies should work. He calls Basecamp unusual: very small, very senior, technical throughout, with designers who wrote code.[^singer-2025]

## What it solves

- **Projects with no end.** A bet is capped at six weeks. A project that runs over gets no extension by default, and the book calls this the circuit breaker.[^book]
- **Teams pulled away mid-project.** A bet gives the team the whole cycle without interruption. A new problem waits, at most six weeks in the book's account, and only a real crisis stops the work.[^book]
- **Projects that start with unsolved questions.** Shapers solve open questions and look for rabbit holes, the unknowns that could swallow the time, before the project reaches the betting table.[^book]
- **Scope that keeps growing.** Shaping starts from an appetite, the time an idea is worth. The design, and the cuts made while building, then fit inside it. The book calls this fixed time and variable scope.[^book]
- **Pieces that fail to fit at the end.** The team builds one meaningful slice from end to end early, then the next.[^book]
- **Unclear progress.** A hill chart places each part of the project on the way up, still being figured out, or on the way down, being carried out.[^book]

## What it does not solve

- **Choosing the right thing to build.** The book says it is not about that risk and points readers to other work. It advises improving discovery after the team can ship again.[^book]
- **Scaling to a larger organization.** Trustpair, after several years with the method, lists scaling the team and the organization, fitting roles such as QA into cycles, and organizing daily work as gaps.[^trustpair]
- **Our reading:** it does not remove urgent support work. In the book's account, the team drops everything for a real crisis, and most other bugs wait for cool-down, the betting table or a yearly bug-fixing cycle. At about 50 people, it says, Basecamp also had support, operations and infrastructure staff who kept interruptions away from product teams. A smaller company has to decide who answers during the cycle.[^book]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Adding to an existing product | fits | Work is shaped and bet on, and a team is then expected to ship a version of it by the end of the cycle.[^book] |
| Building a new product | fits, with changes | The book uses R&D, production and cleanup modes, and does not expect a single R&D cycle to reach customers.[^book] |
| Reactive work and small projects | strains | Customaite's former CTO says small projects made planning harder, and that in a phase when work was often reactive, cycles were hard to fill.[^wauters-2025] |
| A team of two or three | strains as written | The book says such a team can drop cycles, cool-downs, formal pitches and the betting table.[^book] |
| Roles and skills unlike Basecamp's of 2019 | needs adaptation | **Our reading:** Singer's caution about the setting means a team should test each practice against its own.[^singer-2025] |
| Audits of requests and decisions | strains | **Our reading:** the method announces its bets but keeps no central list of requests, so an audit trail has to be added.[^book] |

## Strengths and weaknesses

- **Strength:** Trustpair, which later left the method, still calls it easy to start with in a small company.[^trustpair]
- **Strength:** Customaite also stopped using it, after two years. Its former CTO still values the cool-down and judging work by its worth to the business.[^wauters-2025]
- **Our reading:** a bad bet has a cap. A team that holds to the circuit breaker can lose no more than the time it bet.[^book]
- **Our reading:** shaping carries a heavy load. The method depends on a few people who can weigh design, technology and business together.
- **Weakness:** at Customaite, small technical debt could wait six weeks for a cool-down, and by then the context was often lost.[^wauters-2025]

A 2023 thesis interviewed five people from one team and its leadership at Ambassador Labs, a company that had adapted the method. Greater accountability and autonomy were among the most frequent topics, and so was a lack of communication across teams and about the future. The study had no comparison group, and its author advises against generalizing.[^hallgren-2023]

## How it goes wrong

- **The appetite becomes a target.** Customaite sometimes read a three-week appetite as the planned length, and the work expanded to fill it.[^wauters-2025]
- **Cool-down fills up.** At Customaite, urgent bugs, holidays and unfinished projects often took part of the two weeks.[^wauters-2025]
- **The deadline stops binding.** Customaite would not throw away code that was not ready at the end of a cycle, and the deadline lost its force.[^wauters-2025]
- **One team both shapes and builds.** Customaite's former CTO says this does not work well. The company's way around it was a second team that took distractions such as on-call, with the two swapping after each cycle. On-call work was spread unevenly, and each swap meant changing domains and projects.[^wauters-2025]
- **Cycles get overloaded.** Trustpair loaded cycles so that ideas would not be lost, left more of them unfinished, and carried more into the next one.[^trustpair]
- **Support takes up developers.** Trustpair could not make clients wait for cool-down, moved developers to support, and found the arrangement exhausting. It later stopped cycles, moved to Kanban-based feature management, and kept some Shape Up ideas.[^trustpair]
- **Builders have little say.** The Ambassador Labs thesis reports that builders sometimes felt they could not influence the cycle as much as they wanted.[^hallgren-2023]

## How to adopt it

The book offers three starting points. If the whole product team is not ready for a big change, it suggests a single six-week experiment:[^book]

1. Shape one significant project that fits comfortably within six weeks.
2. Free one designer and two programmers for the whole time, with no interruptions.
3. Skip the betting table this once, and hand them the shaped work at a kick-off.
4. Give them a shared room or chat, and let them find and track their own tasks.
5. Have them wire interface and code together early, to finish one piece.

Scope maps and hill charts can come later. The other two starting points are to shape first and feed the result into the existing schedule, or to start working in six-week cycles.[^book]

## How it relates

The announcement of the book sets its publisher apart from [Scrum](scrum.md): no Scrum, no sprints, no backlogs.[^announce] A bet is a form of [timeboxing](timeboxing.md) in which the time is fixed and the scope moves.[^book]

## What changes with AI

- In May 2026, 37signals said it had largely suspended its six-week cycle while finishing a new Basecamp version, and said it would probably return to a more regular cadence at some point. The speakers explain this by the launch, not by AI.[^rework-clearing] The company's help article "How we work", marked as updated on 8 September 2026, still describes most of its work in the present tense as six-week cycles with a two-week cooldown.[^how-we-work]
- In July 2026, the company again referred to a current cycle. Jason Fried counted about 20 things it might work on in six weeks, against perhaps six a year before. Some were much smaller, he put part of the number down to quick changes after the launch, and he expected it to fall.[^rework-ai]
- In the same episode, David Heinemeier Hansson says AI lets designers build much more of a feature themselves, on a branch or beta. Changes to Ruby or JavaScript by designers or junior programmers need a look from someone more senior, who may reject the code and keep the design.[^rework-ai]
- **Our reading:** when building gets cheaper, the appetite and the betting table matter more, because they are where a team says no. Senior review also needs time inside the cycle.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^book]: Ryan Singer (2019). [Shape Up: Stop Running in Circles and Ship Work that Matters](https://basecamp.com/shapeup). Primary source, accessed 2026-12-26.

[^announce]: Jason Fried (2019). [Announcing “Shape Up”, a deep dive into how we work](https://signalvnoise.com/svn3/announcing-shape-up-a-deep-dive-into-how-we-work/). Primary source, accessed 2026-12-26.

[^singer-2025]: Ryan Singer (2025). [End-To-End with Shape Up: A Real-World Case Study](https://www.ryansinger.co/end-to-end-with-shape-up-a-real-world-case-study/). Primary source, accessed 2026-12-26.

[^rework-clearing]: 37signals (2026). [Clearing the decks for launch (REWORK podcast, transcript)](https://37signals.com/podcast/clearing-the-decks/). Primary source, accessed 2026-12-26.

[^rework-ai]: 37signals (2026). [AI challenges in software development (REWORK podcast, transcript)](https://37signals.com/podcast/ai-challenges-in-software/). Primary source, accessed 2026-12-26.

[^wauters-2025]: Alex Wauters (2025). [2 years with Shape-Up, and why we switched back](https://scalex.dev/blog/2-years-with-shape-up/). Field study or report, accessed 2026-12-26.

[^trustpair]: Roland Lacroute (2023). [Why the ShapeUp method just wasn't for us](https://jobs.trustpair.com/posts/why-the-shapeup-method-just-wasn-t-for-us). Field study or report, accessed 2026-12-26.

[^hallgren-2023]: Martin Hallgren (2023). [Understanding modern project management frameworks' impact on trust in distributed teams](https://www.diva-portal.org/smash/get/diva2:1784467/FULLTEXT01.pdf). Field study or report, accessed 2026-12-26.

[^how-we-work]: 37signals (2026). [How we work](https://5.basecamp-help.com/article/1064-how-we-work). Primary source, accessed 2026-12-27.
