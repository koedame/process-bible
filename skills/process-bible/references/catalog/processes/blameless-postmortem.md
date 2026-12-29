# Blameless postmortem

`blameless-postmortem` · practice · Delivery and operations · also called Post-incident review, Incident retrospective

A written and discussed review of an incident that asks how people's actions made sense at the time, without blaming anyone.

* This page as Markdown: https://process-bible.koeda.me/processes/blameless-postmortem.md
* Origin: Etsy, 2012
* Starter kit: [Start blameless postmortems](../kits/blameless-postmortem.md)
* With AI (re-evaluated): Research at Microsoft uses a language model to predict an incident's root cause category and explain it.[^rcacopilot]

## Words used here

| Word | What it means here |
|---|---|
| Incident | The event under review. Not every event gets a review: the team defines beforehand which ones need it, such as user-visible downtime beyond a set threshold or any data loss.[^postmortem] |
| Root cause | **Our reading:** a condition in a system or process that helped bring the incident about. There can be several, and a person is not one. |
| Action | A follow-up task from the review, with an owner and a priority, followed until it is closed.[^workbook] |
| Facilitator | **Our reading:** the person who leads the discussion. This page advises choosing someone who was not involved in the incident. |

## What it solves

- **The same failure again.** Google writes a postmortem so that the causes are understood and preventive actions are put in place.[^postmortem]
- **People hiding what happened.** Google's chapter warns that in a culture of blame, people will not bring issues to light.[^postmortem]
- **Knowledge stuck with the responder.** Google adds each finished postmortem to a team or organization repository, so that others can find and learn from it.[^postmortem]

## What it does not solve

- **Fixing people.** Google's chapter says you cannot fix people, but you can fix systems and processes.[^postmortem]
- **Unfinished work.** Google's workbook quotes Treynor Sloss: "To our users, a postmortem without subsequent action is indistinguishable from no postmortem".[^workbook]
- **Our reading:** it does not organize the response while the outage runs.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A service that keeps running | fits | **Our reading:** lessons can be fed back into the same system. |
| Audits require a record | fits | **Our reading:** the document shows what happened and who decided what. |
| Work under a fixed-scope contract | strains | **Our reading:** sharing mistakes across the contract line may carry a cost. |

## Strengths and weaknesses

- **Strength:** removing blame gives people the confidence to escalate issues without fear.[^postmortem]
- **Weakness:** it costs time and effort. Google's chapter says so, and advises a trial period.[^postmortem]
- **Our reading:** someone has to learn to lead the discussion without drifting into blame.

## How to adopt it

1. Define beforehand which events need a postmortem, such as user-visible downtime beyond a set threshold or any data loss.[^postmortem]
2. **Our reading:** ask the people closest to the event to draft the timeline.
3. **Our reading:** choose a facilitator who was not involved.
4. **Our reading:** ask what people did and saw, and why it made sense to them then.
5. Give each action an owner and a priority, and follow them to closure.[^workbook]

## How it goes wrong

- **A weak write-up.** The workbook's bad example lacks context, omits details, gives action items the same priority, lists four owners for the document but little or no ownership for its entries, and reaches few readers. It was published four months after the incident, and the incident had happened again.[^workbook]
- **Never reviewed.** Google's chapter says an unreviewed postmortem might as well never have existed.[^postmortem]
- **Informal habit only.** A study that interviewed 10 research software engineers at a space research center found learning from failure informal and inconsistent. Recurring failures persisted without a set process.[^space-2025]
- **Our reading:** the word "blameless" is used while managers still judge people by the document.

## Problems it addresses

* `failures-repeat`: It records contributing causes and follow-up actions aimed at systems and processes. (a study or report)[^postmortem]
* `knowledge-silos`: Finished postmortems go into a shared repository, where others can find and learn from them. (a study or report)[^postmortem]

## Problems it is named as not solving

* `incidents-chaotic`: **Our reading:** It happens after the event and does not organize the response.
* `priorities-unaligned`: **Our reading:** Its actions still compete with other work for people's time.

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: **Our reading:** Lessons feed back into a system that keeps running.
* Fits `audit=traceability-required`: **Our reading:** The written record shows what happened and what was decided.
* Strains `work-type=fixed-scope-contract`: **Our reading:** Open records of mistakes can be hard to share across a contract boundary.

## Relations

* this part-of [Site Reliability Engineering](site-reliability-engineering.md): Google's SRE book treats blame-free postmortems as part of how SRE works.
* this alternative-to [After Action Review](after-action-review.md): Both look back at an event to learn from it; treating one as an alternative to the other is our reading.
* [Disaster recovery testing and game days](disaster-recovery-testing-and-game-days.md) used-with this: Google's SRE workbook says postmortems hold plenty of ideas for drills.
* [Incident Command System for software incidents](incident-command-system-for-software-incidents.md) used-with this: The record kept during an incident is retained for the postmortem afterwards.
* [Premortem](premortem.md) confused-with this: A UK defence handbook explains a pre-mortem by comparing it with a post-mortem; one examines an imagined failure, the other a real one.

## Comparisons, combinations and tools

* Combination: [Handling an incident from page to postmortem](../combine/handling-an-incident.md)

## Sources

[^postmortem]: John Lunney, Sue Lueder (2017). [Postmortem Culture: Learning from Failure (Site Reliability Engineering, chapter 15)](https://sre.google/sre-book/postmortem-culture/). Field study or report, accessed 2026-12-27.

[^workbook]: Daniel Rogers, Murali Suriar, Sue Lueder, Pranjal Deo, Divya Sudhakar (2018). [Postmortem Culture: Learning from Failure (The Site Reliability Workbook, chapter 10)](https://sre.google/workbook/postmortem-culture/). Primary source, accessed 2026-12-27.

[^space-2025]: Dharun Anandayuvaraj, Tanmay Singla, Zain Hammadeh, Andreas Lund, Alexandra Holloway, James C. Davis (2025). [Learning From Software Failures: A Case Study at a National Space Research Center](https://arxiv.org/abs/2509.06301). Field study or report, accessed 2026-12-27.

[^rcacopilot]: Yinfang Chen, Huaibing Xie, Minghua Ma, Yu Kang, et al (2023). [Automatic Root Cause Analysis via Large Language Models for Cloud Incidents](https://arxiv.org/abs/2305.15778). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
