# Value stream mapping

`value-stream-mapping` · practice · Steering and improving · also called VSM, value stream map

A method that draws every step and wait from a request to its delivery, then draws how the flow should look instead.

* This page as Markdown: https://process-bible.koeda.me/processes/value-stream-mapping.md
* Origin: Mike Rother, John Shook, 1999
* Starter kit: [Start value stream mapping](../kits/value-stream-mapping.md)
* With AI (no-change-reported): The DORA guide and the EPA toolkit describe the method without an AI step.[^dora]

## Words used here

| Word | What it means here |
|---|---|
| Value stream | The activities and information flows that produce a product or deliver a service.[^epa] |
| Current state | How the work flows now, as drawn on the first map.[^epa] **Our reading:** draw what happens, not what the procedure says. |
| Future state | The less wasteful flow that the team wants, drawn before the changes are planned.[^epa] |
| Lead time | **Our reading:** the whole time from the start of the flow, often a request, to delivery, waiting included. |
| Handoffs | **Our reading:** the points where work passes from one person or team to another. The page also says handovers. |

## What it solves

- **Waiting that nobody sees.** Poppendieck reports that in her classes, typically less than 20% of the time from request to deployment is spent working on the request.[^poppendieck-2005]
- **Queues with no number.** For one product studied at Ericsson, the data showed work packages waiting in backlogs almost half of the time.[^ali-2015]
- **Fixing the wrong thing.** The same study found that the problems practitioners named as most important could not explain the long waits in the data.[^ali-2015]
- **Local optimisation.** The map shows how one step fits into the whole, instead of fixing one broken part.[^epa]
- **No shared picture of delivery.** DORA's guide maps each step from committing code to deploying it, including handoffs and wait times.[^dora]

## What it does not solve

- **Carrying the change through.** The EPA toolkit says the method by itself will not produce the desired change; implementation is what gets results.[^epa]
- **Behaviour over time.** The map is a snapshot and cannot show how the process behaves over time, such as iterations, feedback and rework. The thesis adds simulation to make up for this.[^ali-2015]
- **Missing information.** The thesis found the usual software versions weak on information flow and added a second notation for it.[^ali-2015]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A product delivered again and again | fits | **Our reading:** there are past items to time and a future state to return to. |
| Work crosses several teams | fits | **Our reading:** waits tend to sit at the handovers, which a map of the whole flow shows. |
| A one-off effort with no settled steps | strains | **Our reading:** there is no stable flow to measure. |

## Strengths and weaknesses

**Our reading:** the items below come from a study that combined the maps with simulation, so they are not results of mapping alone.

- **Strength:** at a follow-up six months later, the two Ericsson teams had made significant progress on their action items.[^ali-2015]
- **Weakness:** at that follow-up, lead time and its variation had improved only slightly.[^ali-2015]
- **Weakness:** the thesis reports that the workshops took about fifteen hours for each product, not counting data work.[^ali-2015]

These results come from researchers working with one company, on products they were new to.[^ali-2015]

## How to adopt it

1. Agree on the outcome you want, with no more than about ten stakeholders.[^dora]
2. Pick one flow, such as a change from commit to production, or recovery from an incident.[^dora]
3. Map the real steps, then add waits and handoffs, using rough figures.[^dora]
4. Draw the future state you want.[^epa]
5. Choose one constraint, change it, measure and repeat.[^dora]
6. Draw a new map once the future state has become the current one.[^epa]

## How it goes wrong

- **The team chases exact numbers.** DORA notes that rough data is usually enough, and that the pursuit of precise metrics can distract from the point.[^dora]
- **There is no target outcome.** DORA advises agreeing on the outcome before mapping, and ignoring friction that does not affect it.[^dora]
- **Too many changes start at once.** DORA advises starting with one improvement, run as an experiment, then repeating.[^dora]
- **Our reading:** a map drawn from how the process should work, not from walking through real items, hides the waits it was meant to find.

## Problems it addresses

* `work-waits-in-queues`: It notes the time taken by each step and between steps, so the time a request spends waiting becomes visible. (a study or report)[^poppendieck-2005]
* `slow-pipeline`: **Our reading:** It lays out each step from committed code to production and marks where work piles up.

## Problems it is named as not solving

* `no-regular-improvement`: **Our reading:** The map changes nothing until the changes are planned and carried out.
* `progress-invisible`: **Our reading:** A map is a snapshot of one period, so it does not follow today's work.

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: **Our reading:** A repeated flow gives past items to time and a future state to return to.
* Fits `team-count=many`: **Our reading:** The map follows work across team boundaries, where waits between steps tend to sit.
* Strains `work-type=new-product`: **Our reading:** A first-time effort has no stable sequence of steps to measure.

## Relations

* this part-of [Lean](lean.md): The US EPA toolkit calls it a Lean process-mapping method.
* this used-with [Kaizen](kaizen.md): An EPA case study used the maps to pick improvement activities and then ran week-long kaizen events.
* this used-with [Lean Software Development](lean-software-development.md): A 2015 thesis says Mary and Tom Poppendieck give a brief three-step process for it in software.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^dora]: Andrew Davis, Rob Edwards (2024). [How to use value stream mapping to improve software delivery](https://dora.dev/guides/value-stream-management/). Commentary, accessed 2026-12-27.

[^epa]: US Environmental Protection Agency (2007). [The Lean and Environment Toolkit](https://www.epa.gov/sites/default/files/2013-10/documents/leanenvirotoolkit.pdf). Commentary, accessed 2026-12-27.

[^poppendieck-2005]: Mary Poppendieck (2005). [Breaking The Quality–Speed Compromise](https://www.leanessays.com/2005/04/breaking-qualityspeed-compromise.html). Primary source, accessed 2026-12-27.

[^ali-2015]: Nauman bin Ali (2015). [Operationalization of Lean Thinking through Value Stream Mapping with Simulation and FLOW (doctoral thesis)](https://www.diva-portal.org/smash/get/diva2:833808/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
