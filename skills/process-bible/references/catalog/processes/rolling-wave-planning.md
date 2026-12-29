# Rolling-wave planning

`rolling-wave-planning` · practice · Steering and improving

Plan near work in detail and far work in outline, then add detail to the far work as it comes closer.

* This page as Markdown: https://process-bible.koeda.me/processes/rolling-wave-planning.md
* Origin: Project management practice, 2010
* Starter kit: [Start rolling-wave planning](../kits/rolling-wave-planning.md)
* With AI (no-change-reported): The handbooks read for this page predate current AI tools and do not discuss AI.[^nasa-schedule]

## Words used here

| Word | What it means here |
|---|---|
| Summary tasks | Single entries that stand for later work not yet planned in detail.[^nasa-schedule] |
| Planning packages | Far-term effort that is identified and budgeted but not yet defined into work packages.[^nasa-evm] |
| Work packages | Detailed, short tasks at the level where the work is performed.[^nasa-evm] |
| Baseline | **Our reading:** the agreed plan that progress is compared with. |
| Critical path | **Our reading:** the longest chain of dependent tasks, which sets the end date. |
| Iterations | **Our reading:** short, fixed periods of development, used here to measure how far ahead stories are detailed. |

## What it solves

- **Detail nobody can yet supply.** In early project phases, NASA says, immature requirements and limited knowledge dictate minimal schedule detail.[^nasa-schedule]
- **A baseline that breaks with every change.** NASA says planning packages for work beyond the current fiscal year may allow more flexibility in maintaining a valid baseline.[^nasa-evm]
- **A backlog detailed too far.** The programme in the preprint called detailing stories two iterations ahead "just enough".[^perform]

## What it does not solve

- **Surprises that early planning would have caught.** NASA says future detailed planning may reveal situations that, if known earlier, could have led to more efficient and less costly work plans.[^nasa-schedule]
- **Leaving out what is already known.** NASA says the method should not excuse omitting meaningful detail that is already available anywhere in the schedule.[^nasa-schedule]
- **Our reading:** it does not decide what to build or in which order. It only decides how finely to describe the work at a given time.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements still changing | fits | **Our reading:** later work has not been detailed yet, so a change costs less rework of the plan. |
| Long development or repetitive production | fits | NASA names these as typical users of the method.[^nasa-schedule] |
| Several teams with dependencies | strains | **Our reading:** a summary block can hide a handover another team needs. Name those handovers even when the rest is coarse. |
| A fixed-scope contract with detailed pricing | strains | **Our reading:** a buyer may want the whole breakdown at signature, which this method postpones. |

## Strengths and weaknesses

For most types of near-term work, NASA recommends tasks of no more than one month and says progress on longer ones tends to be harder to assess accurately.[^nasa-schedule] It also says summary tasks should still give enough definition to identify and track the critical path to project completion.[^nasa-schedule]

The programme in the preprint finished on budget and on time. The preprint reports this for the whole tailored method, of which the backlog planning was one part.[^perform]

- **Our reading:** planning effort goes to work that will soon be done.
- **Our reading:** a distant date rests on a summary estimate, which looks as firm on a chart as a detailed one.

## How to adopt it

1. Put the whole scope in one plan, with large blocks for the far part.[^nasa-schedule]
2. Choose the horizon for detail. NASA says near term is typically six months to a year, and the software programme used two iterations.[^nasa-schedule][^perform]
3. Keep detailed tasks short: NASA recommends a month or less for most near-term work.[^nasa-schedule]
4. On a fixed cadence, break down the block that is entering the horizon. NASA does this monthly.[^nasa-schedule]
5. **Our reading:** mark summary blocks visibly, so that readers do not take their dates for detailed ones.

## How it goes wrong

- **Our reading:** the wave stops rolling when nobody adds detail on a fixed cadence, and the team reaches a summary block with no tasks in it.
- **Coarse as an excuse.** NASA tells planners to schedule in discrete detail as far out as possible, and warns against using the method to skip it.[^nasa-schedule]
- **Far work dropped from the plan.** NASA says the total scope of work should be in the schedule even where detail is missing.[^nasa-schedule]

## Problems it addresses

* `plan-cannot-change`: Work beyond the current fiscal year can sit in planning packages, which NASA says may allow more flexibility in keeping a valid baseline. (a study or report)[^nasa-evm]

## Problems it is named as not solving

* `big-risks-ignored`: NASA warns that detailed planning later can reveal situations that, if known earlier, could have led to cheaper plans. (a study or report)[^nasa-schedule]

## The rows the chooser weighs

* Fits `requirements=evolving`: **Our reading:** Detail is added when the work comes closer, so less of it has to be redone when the need changes.
* Strains `team-count=several`: **Our reading:** Summary tasks must still carry enough definition to follow the critical path to completion, including where teams depend on each other.

## Relations

* this used-with [Earned Value Management](earned-value-management.md): NASA's handbook keeps far-term work that is measured with earned value in planning packages until it is detailed.
* this used-with [Release Planning](release-planning.md): A release plan can name later releases coarsely while the next one is broken down.
* [Beyond Budgeting](beyond-budgeting.md) confused-with this: The institute warns against reducing Beyond Budgeting to rolling forecasts; neither is the same as planning work in waves.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^nasa-schedule]: NASA (2010). [NASA Schedule Management Handbook (NASA/SP-2010-3403)](https://www.nasa.gov/wp-content/uploads/2020/07/420297main_nasa-sp-2010-3403.pdf). Primary source, accessed 2026-12-27.

[^nasa-evm]: NASA (2018). [NASA Earned Value Management Implementation Handbook (NASA/SP-2018-599)](https://ntrs.nasa.gov/api/citations/20180001499/downloads/20180001499.pdf). Field study or report, accessed 2026-12-27.

[^perform]: Torgeir Dingsøyr, Tore Dybå, Mette Gjertsen, Anette Odgaard Jacobsen, Tor-Erik Mathisen, Jan Ole Nordfjord, Kjetil Røe, Kjetil Strand (2018). [Key Lessons from Tailoring Agile Methods for Large-Scale Software Development (preprint)](https://arxiv.org/abs/1802.05118). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
