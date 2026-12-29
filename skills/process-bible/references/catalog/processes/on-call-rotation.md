# On-call rotation

`on-call-rotation` · practice · Delivery and operations · also called On-call

A schedule in which engineers take turns answering production alerts within an agreed time, with limits on how much each one carries.

* This page as Markdown: https://process-bible.koeda.me/processes/on-call-rotation.md
* Origin: Operations practitioners (no single author established), 2015
* Starter kit: [Start an on-call rotation](../kits/on-call-rotation.md)
* With AI (re-evaluated): Research at Microsoft describes an on-call system that gathers diagnostics and uses a language model to suggest a root cause category.[^rcacopilot]

## Words used here

| Word | What it means here |
|---|---|
| Page | **Our reading:** an alert that calls the person on duty to act now. The word comes from pagers. |
| Primary | The person who takes the pages that week.[^oncall] |
| Secondary | The second person on shift, whose duties vary by team.[^oncall] |
| Shift | **Our reading:** the stretch of time for which one person holds a duty. This page uses week-long and 12-hour shifts. |

## What it solves

- **Alerts that find nobody.** A named person must answer within the agreed time.[^oncall]
- **Burnout from unlimited pages.** Google's chapter counts about six hours of work for an average incident, so it allows at most two incidents in a 12-hour shift.[^oncall]
- **Too few people.** With a primary and a secondary, week-long shifts and the quarter-time limit, a single site needs at least eight engineers. Each then serves one week a month.[^oncall]

## What it does not solve

- **Noisy monitoring.** Google's chapter names wrongly configured monitoring as a common cause of overload.[^oncall] Passing the pager around leaves those alerts as they are; they have to be changed.
- **Our reading:** it does not decide who leads a large outage. That needs incident roles.
- **Our reading:** the cause of each page remains until someone fixes it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A live service with users | fits | **Our reading:** failures arrive outside planned hours. |
| One small team | strains | Google's minimum for single-site round-the-clock cover, with a primary and a secondary, is eight.[^oncall] |
| Delivery ends the engagement | strains | **Our reading:** nobody stays to take the pager. |

## Strengths and weaknesses

- **Strength:** shared duty exposes each engineer to production. Google's chapter says a team should be sized so that every engineer is on call at least once or twice a quarter.[^oncall]
- **Weakness:** night work harms health. When a service has enough work to justify growing a single-site team, Google's chapter prefers adding a second site. A follow-the-sun rotation can then avoid night shifts, at the cost of more communication and coordination.[^oncall]
- **Weakness:** stress affects judgment. The chapter describes engineers falling back on habits and confirmation bias, and lists clear escalation paths and written procedures as help.[^oncall]

## How to adopt it

Steps 2 to 5 follow Google's book and workbook. **Our reading:** step 1 is the place to start.

1. Agree on the response time and on which alerts may page.
2. Name a primary and a secondary for each shift, with a written escalation path.[^oncall]
3. Count pages per shift and set a limit.[^oncall]
4. Agree on how out-of-hours work is paid or given back as time off.[^oncall]
5. Have new members shadow experienced ones before they join the rotation, as one team in the workbook did.[^workbook]

## How it goes wrong

- **Overload.** Google treats it as something to measure, for example by incidents per shift.[^oncall] The workbook's hypothetical example is a team that had regularly received five paging incidents per shift for a year, against a budget of two.[^workbook]
- **Alerts nobody can act on.** Google asks for alerts to be actionable, and aims at about one alert per incident.[^oncall]
- **Too little practice.** A very quiet rotation leaves people unready. The chapter suggests exercises such as "Wheel of Misfortune".[^oncall]

## Problems it addresses

* `unplanned-work-interrupts`: **Our reading:** The people on shift take the alerts, so that others can keep to planned work.
* `pace-unsustainable`: Google caps on-call time and incidents per shift and compensates out-of-hours work. (a study or report)[^oncall]

## Problems it is named as not solving

* `manual-chores-crowd-out-work`: **Our reading:** It shares the load and does not remove its causes; a noisy system stays noisy.
* `failures-repeat`: **Our reading:** Answering a page restores service and does not by itself change what failed.

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: **Our reading:** A live service needs someone to answer outside planned work.
* Strains `team-count=one`: Google's minimum for round-the-clock cover from one site, with a primary and a secondary, is eight engineers. (a study or report)[^oncall]
* Strains `work-type=fixed-scope-contract`: **Our reading:** A rotation needs people who stay with the service after delivery.

## Relations

* this part-of [Site Reliability Engineering](site-reliability-engineering.md): Google's SRE book describes on-call as part of an SRE team's work, within limits on operations time.
* this used-with [Incident Command System for software incidents](incident-command-system-for-software-incidents.md): The person who declares an incident typically takes command.
* [ChatOps](chatops.md) used-with this: GitHub describes on-call engineers running codified incident tasks as ChatOps commands.

## Comparisons, combinations and tools

* Combination: [Handling an incident from page to postmortem](../combine/handling-an-incident.md)

## Sources

[^oncall]: Andrea Spadaccini (2017). [Being On-Call (Site Reliability Engineering, chapter 11)](https://sre.google/sre-book/being-on-call/). Field study or report, accessed 2026-12-27.

[^workbook]: Ollie Cook, Sara Smollett, Andrea Spadaccini, Cara Donnelly, Jian Ma, Garrett Plasky (2018). [On-Call (The Site Reliability Workbook, chapter 8)](https://sre.google/workbook/on-call/). Primary source, accessed 2026-12-27.

[^rcacopilot]: Yinfang Chen, Huaibing Xie, Minghua Ma, Yu Kang, et al (2023). [Automatic Root Cause Analysis via Large Language Models for Cloud Incidents](https://arxiv.org/abs/2305.15778). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
