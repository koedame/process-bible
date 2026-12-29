# Shape Up

`shape-up` · framework · How a team runs

A way of running product work in cycles, where senior people shape a project first and a small team builds it without interruption.

* This page as Markdown: https://process-bible.koeda.me/processes/shape-up.md
* Origin: Ryan Singer, 2019
* Starter kit: [Starting Shape Up](../kits/shape-up.md)
* With AI (re-evaluated): In July 2026, 37signals described designers building features with AI and senior review of their code. Its current cycle also had more candidates than a year before, partly because of quick changes after a launch.[^rework-ai]

## Words used here

| Word | What it means here |
|---|---|
| Shaping | The work senior people do before a bet: setting boundaries, solving open questions and marking risks.[^book] **Our reading:** it is not the same as writing a detailed specification. |
| Appetite | The time an idea is worth, set before design; the scope is cut to fit it.[^book] It is a budget, and an estimate runs the other way.[^book] |
| Bet | A decision to give a team a fixed stretch of time for a shaped project.[^book] |
| Betting table | The meeting in cool-down where decision makers choose the next cycle's projects.[^book] |
| Cool-down | The two-week break between six-week cycles, for bug fixes, ad hoc tasks and the betting table.[^book] |
| Circuit breaker | The default that a project which runs over its cycle gets no extension.[^book] |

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

## How to adopt it

The book offers three starting points. If the whole product team is not ready for a big change, it suggests a single six-week experiment:[^book]

1. Shape one significant project that fits comfortably within six weeks.
2. Free one designer and two programmers for the whole time, with no interruptions.
3. Skip the betting table this once, and hand them the shaped work at a kick-off.
4. Give them a shared room or chat, and let them find and track their own tasks.
5. Have them wire interface and code together early, to finish one piece.

Scope maps and hill charts can come later. The other two starting points are to shape first and feed the result into the existing schedule, or to start working in six-week cycles.[^book]

## How it goes wrong

- **The appetite becomes a target.** Customaite sometimes read a three-week appetite as the planned length, and the work expanded to fill it.[^wauters-2025]
- **Cool-down fills up.** At Customaite, urgent bugs, holidays and unfinished projects often took part of the two weeks.[^wauters-2025]
- **The deadline stops binding.** Customaite would not throw away code that was not ready at the end of a cycle, and the deadline lost its force.[^wauters-2025]
- **One team both shapes and builds.** Customaite's former CTO says this does not work well. The company's way around it was a second team that took distractions such as on-call, with the two swapping after each cycle. On-call work was spread unevenly, and each swap meant changing domains and projects.[^wauters-2025]
- **Cycles get overloaded.** Trustpair loaded cycles so that ideas would not be lost, left more of them unfinished, and carried more into the next one.[^trustpair]
- **Support takes up developers.** Trustpair could not make clients wait for cool-down, moved developers to support, and found the arrangement exhausting. It later stopped cycles, moved to Kanban-based feature management, and kept some Shape Up ideas.[^trustpair]
- **Builders have little say.** The Ambassador Labs thesis reports that builders sometimes felt they could not influence the cycle as much as they wanted.[^hallgren-2023]

## Problems it addresses

* `work-never-ends`: Bets are capped at six weeks, and by default a project that runs over gets no extension. (the proposer's own material)[^book]
* `unplanned-work-interrupts`: A team is left alone for the cycle it was bet on, and a new request normally waits for a later cycle. (the proposer's own material)[^book]
* `work-starts-unready`: Shapers solve open questions and mark risks before a project is bet on. (the proposer's own material)[^book]
* `scope-priority-fights`: An appetite says how much time an idea is worth, and the scope is cut to fit it. (the proposer's own material)[^book]
* `estimates-unreliable`: It starts from a time budget instead of an estimate, and reports status without numeric estimates. (the proposer's own material)[^book]
* `late-integration`: The team builds one slice from end to end early and then repeats. (the proposer's own material)[^book]
* `big-risks-ignored`: The team orders its work from the most unknown pieces to the least worrisome. (the proposer's own material)[^book]
* `progress-invisible`: A hill chart shows for each part of a project whether the team is still figuring it out or carrying it out. (the proposer's own material)[^book]

## Problems it is named as not solving

* `building-unwanted-things`: The book says it targets the risk of not shipping on time, and not the risk of building the wrong thing. (the proposer's own material)[^book]
* `cross-team-dependencies`: **Our reading:** It bets each project on one team, and we found no routine in the book for coordinating teams that depend on each other.

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: For an existing product, work is shaped and bet on, and a team is then expected to ship a version of it by the end of the cycle. (the proposer's own material)[^book]
* Fits `work-type=new-product`: The book changes the expectations for a new product through R&D, production and cleanup modes. (the proposer's own material)[^book]
* Strains `work-type=maintenance-operations`: One company's former CTO says that in a phase when work was often reactive, it struggled to fill six-week cycles. (a study or report)[^wauters-2025]
* Strains `audit=traceability-required`: **Our reading:** The method keeps no central list of requests or rejected pitches, so an audit trail has to be added.

## Relations

* this alternative-to [Scrum](scrum.md): The announcement of the book says its publisher is not into Scrum and runs no development sprints.
* this implements [Timeboxing](timeboxing.md): Each bet is a fixed time box, and the scope inside it stays variable.

## Comparisons, combinations and tools

* Tool: [Basecamp communication cycle](../tools/basecamp.md)

## Sources

[^book]: Ryan Singer (2019). [Shape Up: Stop Running in Circles and Ship Work that Matters](https://basecamp.com/shapeup). Primary source, accessed 2026-12-26.

[^singer-2025]: Ryan Singer (2025). [End-To-End with Shape Up: A Real-World Case Study](https://www.ryansinger.co/end-to-end-with-shape-up-a-real-world-case-study/). Primary source, accessed 2026-12-26.

[^rework-ai]: 37signals (2026). [AI challenges in software development (REWORK podcast, transcript)](https://37signals.com/podcast/ai-challenges-in-software/). Primary source, accessed 2026-12-26.

[^wauters-2025]: Alex Wauters (2025). [2 years with Shape-Up, and why we switched back](https://scalex.dev/blog/2-years-with-shape-up/). Field study or report, accessed 2026-12-26.

[^trustpair]: Roland Lacroute (2023). [Why the ShapeUp method just wasn't for us](https://jobs.trustpair.com/posts/why-the-shapeup-method-just-wasn-t-for-us). Field study or report, accessed 2026-12-26.

[^hallgren-2023]: Martin Hallgren (2023). [Understanding modern project management frameworks' impact on trust in distributed teams](https://www.diva-portal.org/smash/get/diva2:1784467/FULLTEXT01.pdf). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
