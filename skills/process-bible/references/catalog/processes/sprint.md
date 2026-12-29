# Sprint

`sprint` · practice · How a team runs

A fixed-length period of one month or less that contains all the work and events of one Scrum cycle.

* This page as Markdown: https://process-bible.koeda.me/processes/sprint.md
* Origin: Ken Schwaber, Jeff Sutherland, 1995
* Starter kit: part of [Scrum](scrum.md): [Starting Scrum](../kits/scrum.md)
* With AI (re-evaluated): In one project, the team stopped committing to sprints and moved to continuous pull-based flow.[^jansen-2026]

## Words used here

| Word | What it means here |
|---|---|
| Increment | A usable step toward the Product Goal that works with the earlier ones.[^guide] |
| Goal | The Sprint Goal, the single objective for the Sprint.[^guide] No change may endanger it during the Sprint.[^guide] |
| Product Owner | The one person accountable for maximizing the value of the product.[^guide] **Our reading:** it is not the same as a project manager. |
| Empiricism | Deciding from what has been observed. The guide says Scrum is founded on it.[^guide] |
| Cancel | To end a Sprint because its goal has become obsolete, which only the Product Owner may do.[^guide] |

## What it solves

- **A horizon that is too long.** When it is, the guide says, the goal may become invalid and complexity and risk may rise. Shorter Sprints can give more cycles of learning and limit the cost and effort at risk.[^guide]
- **No regular point of inspection.** Progress toward the product goal is inspected and adapted at least once every calendar month.[^guide]
- **A moving target.** During a Sprint, no change may endanger its goal, while what is in scope can be made clearer and agreed again with the Product Owner as the team learns.[^guide]

## What it does not solve

- **Forecasting.** The guide names burn-downs, burn-ups and cumulative flows as ways to forecast, and says that, while useful, they do not replace empiricism.[^guide]
- **Our reading:** a fixed length does not tell how much fits inside it. That takes past results and judgement.
- **Our reading:** it does not build quality in. The guide says quality does not decrease during a Sprint,[^guide] and the practices that keep it from decreasing have to come from elsewhere.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements keep changing | fits | A shorter Sprint can limit the cost and effort at risk when a goal turns invalid.[^guide] |
| Releases go out continuously | fits | Finished work may be delivered before the Sprint ends.[^guide] |
| Mostly support and operations | strains | **Our reading:** urgent requests do not wait for the next Sprint. |
| Agents write most of the code | strains | **Our reading:** agents may finish work far sooner than the period lasts. A preprint proposal argues that the two-week boundary then interrupts them.[^sdad-2026] |

## Strengths and weaknesses

- **Strength:** fixed length creates consistency, and the set events inside reduce the need for other meetings.[^guide]
- **Strength:** only the Product Owner has the authority to cancel a Sprint, which may happen when its goal becomes obsolete.[^guide]
- **Our reading:** the same fixed end date invites a rush in the last days when work is large.

## How to adopt it

**Our reading:** these five steps are a way to start running Sprints. Shorter is safer at first, because a team learns how the events work by running them more often.

1. Choose a length of one or two weeks to start with, and fix the weekday it begins.
2. Hold to the end date. Return unfinished items to the list and reorder it.
3. State one goal for each Sprint.
4. Put the planning, daily, review and retrospective events in the calendar for several Sprints ahead.
5. Change the length only between Sprints, and give a new length a few Sprints before judging it.

## How it goes wrong

- **An end date that means nothing.** A paper built on 13 case studies reports that in some of them teams saw Sprints as artificial boxes, where unfinished work could be carried into the next one.[^verwijs-2022]
- **Our reading:** testing is left to the last days, and the Sprint turns into a small waterfall.
- **Our reading:** the length is stretched whenever work runs late, so there is no longer a regular point to compare plan with result.

## Problems it addresses

* `plan-cannot-change`: Each Sprint is short, and the plan for the next one can use what this one showed. (the proposer's own material)[^guide]
* `stakeholder-feedback-late`: Every Sprint, one month or less, has a review near its end where stakeholders see the result. (the proposer's own material)[^guide]
* `progress-invisible`: Every Sprint is a point where progress toward the product goal is inspected. (the proposer's own material)[^guide]

## Problems it is named as not solving

* `estimates-unreliable`: **Our reading:** A fixed length does not tell how much work fits in it.
* `unplanned-work-interrupts`: **Our reading:** A Sprint protects its goal, and offers no way to handle a steady stream of urgent requests.

## The rows the chooser weighs

* Fits `requirements=evolving`: A shorter Sprint can limit the cost and effort at risk when a goal turns invalid. (the proposer's own material)[^guide]
* Fits `release-cadence=continuous`: Finished work may be delivered before the Sprint ends. (the proposer's own material)[^guide]
* Strains `work-type=maintenance-operations`: **Our reading:** Urgent requests do not wait for the next Sprint.
* Strains `who-writes-code=mostly-agents`: **Our reading:** Agents may finish work far sooner than the period lasts, so the boundary can interrupt it.

## Relations

* this part-of [Scrum](scrum.md): The Sprint is the event that contains every other Scrum event.
* this implements [Timeboxing](timeboxing.md): A Sprint has a fixed length, and unfinished work does not move its end.
* [Daily Scrum](daily-scrum.md) part-of this: It is held on every working day of a Sprint.
* [Design Sprint](design-sprint.md) confused-with this: Both are called sprints; a Scrum Sprint repeats as the team's working cycle, and a Design Sprint is a five-day workshop on one challenge.
* [Product Backlog Refinement](product-backlog-refinement.md) part-of this: The Product Backlog is refined as needed during the Sprint.
* [Sprint Planning](sprint-planning.md) part-of this: It is the event that starts each Sprint.
* [Sprint Retrospective](sprint-retrospective.md) part-of this: It concludes the Sprint.
* [Sprint Review](sprint-review.md) part-of this: It is the second to last event of a Sprint.
* [Timeboxing](timeboxing.md) used-with this: A Sprint is a period of fixed length, and each Scrum event inside it has a maximum time.

## Comparisons, combinations and tools

* Tool: [Azure Boards processes (Basic, Agile, Scrum, CMMI)](../tools/azure-boards.md)

## Sources

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^verwijs-2022]: Christiaan Verwijs, Daniel Russo (2022). [A Theory of Scrum Team Effectiveness](https://arxiv.org/abs/2105.12439). Field study or report, accessed 2026-12-26.

[^jansen-2026]: Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden (2026). [Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market](https://arxiv.org/abs/2612.15607). Field study or report, accessed 2026-12-26.

[^sdad-2026]: Vu Hung Nguyen, Thanh Nguyen (2026). [SDAD: Spec-Driven Agentic Development for the AI-Native SDLC](https://arxiv.org/abs/2608.20341). Commentary, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
