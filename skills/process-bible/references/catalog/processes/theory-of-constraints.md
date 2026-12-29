# Theory of Constraints (Five Focusing Steps)

`theory-of-constraints` · management-cycle · Steering and improving · also called TOC, Five Focusing Steps, Process of On-Going Improvement

A cycle that finds what limits a system from reaching its goal, gets the most from it, and then looks for the next limit.

* This page as Markdown: https://process-bible.koeda.me/processes/theory-of-constraints.md
* Origin: Eliyahu M. Goldratt, 1990
* Starter kit: [Start with the Five Focusing Steps](../kits/theory-of-constraints.md)
* With AI (no-change-reported): The sources read for this page report no change to the five steps because of AI.[^goldratt-5fs]

## Words used here

| Word | What it means here |
|---|---|
| Constraint | Anything that limits a system from higher performance against its goal.[^goldratt-5fs] **Our reading:** project plans often use the word for a fixed condition, such as a deadline, which is not the sense here. |
| Exploit | Waste none of the little the constraint can supply.[^goldratt-5fs] |
| Subordinate | Manage everything else so that it supplies what the constraint will consume.[^goldratt-5fs] |
| Elevate | Reduce the constraint's limiting effect, after exploiting it and subordinating the rest.[^goldratt-5fs] |
| Policy constraints | **Our reading:** limits that come from a rule or habit of management, not from a machine or a person. |

## What it solves

- **Improving things that do not matter.** A system's constraint is anything that limits it from higher performance against its goal, and the steps point the effort there.[^goldratt-5fs]
- **Unranked problems.** Identifying a constraint also means ranking it by its effect on the goal.[^goldratt-5fs]
- **Overproduction upstream.** Stations that are not constraints should supply all that the constraint consumes, and no more.[^goldratt-5fs]

## What it does not solve

- **Choosing the goal.** The goal and its measurements must be defined before the first step.[^goldratt-5fs]
- **Old rules.** Goldratt writes that when a constraint is broken, it appears that people do not go back and review the rules derived from it, so systems today are limited mainly by policy constraints.[^goldratt-5fs] **Our reading:** the five steps name this risk but do not find every such rule.
- **Our reading:** it does not estimate how long work takes, and it does not say what to build.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A repeating flow with a visible queue | fits | **Our reading:** the queue shows where to look. |
| Work whose nature changes every week | strains | **Our reading:** the limit may move before the team acts on it. |
| The limit is a policy, not a machine or person | strains | Goldratt writes that systems are limited mainly by policy constraints.[^goldratt-5fs] **Our reading:** an old rule is harder to see than a queue. |

## Strengths and weaknesses

A review of published applications counted more than 100 case studies, with quantitative data for 77 companies. It reported a mean cut in lead time of 69 percent over 32 observations, and a mean improvement in due-date performance of 60 percent over 12.[^balderstone] The authors also note that no failures or disappointing results were reported, that reporting was inconsistent, and that bias by authors and editors is possible.[^balderstone] Most applications were in manufacturing and in North America, and most used only part of TOC.[^balderstone]

A 2003 journal abstract by the same two researchers reports over 80 successful applications, and finds no reports of failures despite extensive searches.[^mabin] **Our reading:** a body of published cases with no failures in it says as much about what gets published as about the method.

- **Our reading:** it says where not to work.
- **Our reading:** the first step needs someone to judge the constraint, and a wrong judgment sends the effort astray.

## How to adopt it

1. State the goal of the system and how you will measure it.[^goldratt-5fs]
2. Identify the constraint, and rank it if there is more than one.[^goldratt-5fs]
3. Decide how to get the most from it before spending money on more.[^tocinstitute]
4. Make the rest of the system follow that decision, including, in manufacturing, the release of raw material.[^tocinstitute]
5. Only then elevate the constraint, and go back to step one.[^goldratt-5fs][^tocinstitute]

## How it goes wrong

- **Buying capacity first.** The TOC Institute warns against jumping to elevating the constraint before exploiting and subordinating.[^tocinstitute]
- **Keeping busy everywhere.** Utilizing stations that are not the constraint to the full only adds waiting work.[^tocinstitute]
- **Stopping after one round.** A broken constraint means starting again at step one.[^goldratt-5fs]
- **Our reading:** a team names "not enough people" as the constraint without watching where work actually waits.

## Problems it addresses

* `priorities-unaligned`: The system's goal and its measurements are defined first, and constraints are ranked by their effect on that goal. (the proposer's own material)[^goldratt-5fs]
* `too-much-wip`: Stations that are not the constraint produce no more than the constraint can take. (the proposer's own material)[^goldratt-5fs]

## Problems it is named as not solving

* `strategy-blind`: **Our reading:** The steps start from a goal that is already chosen; they do not say which goal is worth pursuing.

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: **Our reading:** A flow that repeats gives a constraint time to show itself and to be worked on.
* Strains `requirements=unknown`: **Our reading:** When the kind of work changes every week, the limit can move before the team has acted on it.

## Relations

* this alternative-to [Kanban Method](kanban-method.md): The Kanban Method also limits work in progress, with a different starting point.
* [Critical Chain Project Management](critical-chain-project-management.md) derived-from this: The method was proposed on the foundations of the Theory of Constraints.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^goldratt-5fs]: Eliyahu M. Goldratt (2018). [The 5 Focusing Steps of the Theory of Constraints](https://northriverpress.com/wp-content/uploads/2018/01/Free-download-5FS.pdf). Primary source, accessed 2026-12-27.

[^tocinstitute]: Theory of Constraints Institute (2021). [The Five Focusing Steps (POOGI)](https://www.tocinstitute.org/five-focusing-steps.html). Commentary, accessed 2026-12-27.

[^balderstone]: Steven J. Balderstone, Victoria J. Mabin (1998). [A Review of Goldratt's Theory of Constraints (TOC): lessons from the international literature (ORSNZ conference, 1998)](http://orsnz.org.nz/conf33/papers/p79.pdf). Field study or report, accessed 2026-12-27.

[^mabin]: Victoria J. Mabin, Steven J. Balderstone (2003). [The performance of the theory of constraints methodology (abstract)](https://api.crossref.org/works/10.1108/01443570310476636). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
