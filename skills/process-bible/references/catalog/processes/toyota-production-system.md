# Toyota Production System

`toyota-production-system` · framework · Steering and improving · also called TPS

Toyota's way of making things, built on stopping when something is abnormal and on making only what is needed when it is needed.

* This page as Markdown: https://process-bible.koeda.me/processes/toyota-production-system.md
* Origin: Sakichi Toyoda, Kiichiro Toyoda, Eiji Toyoda, Taiichi Ohno, 1938
* Starter kit: [Start with the Toyota Production System](../kits/toyota-production-system.md)
* With AI (no-change-reported): The sources read for this page report no change to the system because of AI; Toyota writes that only people can improve it.[^toyota]

## Words used here

| Word | What it means here |
|---|---|
| Jidoka | A machine or a person stops the work when something is abnormal.[^toyota] **Our reading:** the automation it speaks of is about knowing when to stop, not only about running unattended. |
| Just-in-Time | Making a thing only once it is needed, and no more of it than that.[^toyota] |
| Abnormality | Something that is not as it should be, such as a machine fault, a quality problem or a work delay.[^toyota] |
| Andon | A problem display board that lights up to call people to an abnormality.[^toyota] |
| Kanban | A tool that says which parts, and how many, are used where and when.[^history] **Our reading:** the Kanban Method for knowledge work shares the name and is a separate method. |

## What it solves

- **Defects passed on.** Stopping at an abnormality keeps defective products from flowing out and helps prevent the problem from recurring.[^toyota]
- **Watching machines.** A machine that stops by itself does not need a person watching it.[^toyota]
- **Piles of parts.** Each process makes "only what is needed, when it is needed, and in the amount needed".[^toyota]

## What it does not solve

- **Our reading:** it does not decide what to design. The two pillars govern how ordered things are made.
- **Improving by itself.** Toyota writes that machines, robots and IT cannot evolve further on their own, and that only people can do the improvement work.[^toyota]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Repeated work at a steady pace | fits | **Our reading:** flow and pull need something that repeats. |
| One-off design work | strains | **Our reading:** there is no pace of sales and little standard work. |
| Demand and content unknown | strains | **Our reading:** Just-in-Time needs to know what is needed. |

## Strengths and weaknesses

A report on transporting surgical patients used a Toyota-style eight-step problem-solving sheet and a value stream map built from 46 patients. Its abstract reports that total transport time, 53 minutes at the start, fell by 62.3 percent.[^lin] It is one project in one hospital, reported by the people who ran it.[^lin]

- **Our reading:** a problem becomes visible the moment it stops the work.
- **Our reading:** stopping is costly for a team that cannot then find and fix the cause.

## How to adopt it

1. Do the work smoothly and correctly by hand first, and remove waste, unevenness and unreasonable demands.[^toyota]
2. Make abnormalities detectable, and stop when one appears.[^toyota]
3. Show the stop to people who can respond, as the andon board does.[^toyota]
4. Keep a minimum stock between processes and replace only what was taken.[^toyota]
5. Make at the pace at which things are sold.[^toyota]

## How it goes wrong

- **Our reading:** automating comes too early. Toyota says work must first be done well by hand and improved, and only then built into machines.[^toyota]
- **Our reading:** a team copies boards and cards and never stops work when something is wrong.
- **Our reading:** stock is cut before the processes can replenish reliably, and everyone waits.

## Problems it addresses

* `defects-found-late`: A machine or a person stops the work when something is abnormal, so defects do not flow on. (the proposer's own material)[^toyota]
* `too-much-wip`: A process replenishes only what the next one picked up, from a stock kept at a minimum. (the proposer's own material)[^toyota]
* `work-waits-in-queues`: Production processes are linked into a continuous flow that should not hold up goods or information. (the proposer's own material)[^toyota]

## Problems it is named as not solving

* `building-unwanted-things`: **Our reading:** It makes what the customer has ordered; finding out what product to design is outside what Toyota's description covers.

## The rows the chooser weighs

* Fits `work-type=maintenance-operations`: **Our reading:** Repeating work with a steady pace gives flow and a standard against which something can be abnormal.
* Strains `work-type=new-product`: **Our reading:** One-off design work has no pace of sales to produce to and few standards to compare against.
* Strains `requirements=unknown`: **Our reading:** Just-in-Time needs to know what is needed, when and in what amount.

## Relations

* [A3 problem solving](a3-problem-solving.md) part-of this: A co-author of the book on A3 thinking says A3 became a standard format for planning and problem reports at Toyota.
* [Kaizen](kaizen.md) used-with this: Toyota says all employees carry out daily incremental kaizen in its production system.
* [Lean](lean.md) derived-from this: Womack led the MIT research team that coined "lean production" to describe Toyota's business system.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^toyota]: Toyota Motor Corporation (n.d.). [Toyota Production System](https://global.toyota/en/company/vision-and-philosophy/production-system/). Primary source, accessed 2026-12-27.

[^history]: Toyota Motor Corporation (n.d.). [75 Years of Toyota: Development and Deployment of the Toyota Production System](https://www.toyota-global.com/company/history_of_toyota/75years/text/entering_the_automotive_business/chapter1/section4/item4.html). Primary source, accessed 2026-12-27.

[^lin]: Chin-Chung Lin, Jr-Wei Chueh, Hsiu-Mei Chen, Yi-Hui Chiu, Dachen Chu (2022). [Applying the Toyota production system to decrease the time required to transport patients undergoing surgery from the general ward to the operating room and reviewing the essence of lean thinking (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:36569138%20AND%20SRC:MED&format=json&resultType=core). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
