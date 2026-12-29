# Incident Command System for software incidents

`incident-command-system-for-software-incidents` · framework · Delivery and operations · also called Incident management, IMAG, ICS

Named roles, one commander and explicit handoffs for responding to a software outage, adapted from the system firefighters use.

* This page as Markdown: https://process-bible.koeda.me/processes/incident-command-system-for-software-incidents.md
* Origin: US firefighters (original system), Google (one account of the software adaptation), 2015
* Starter kit: [Start incident command](../kits/incident-command-system-for-software-incidents.md)
* With AI (no-change-reported): The sources cited here on command roles describe no change for AI.

## Words used here

| Word | What it means here |
|---|---|
| Incident | In the original system, anything, from nature or from people, that calls for a response to protect life or property.[^manual] **Our reading:** in software it is mostly an outage. |
| Declare | **Our reading:** to say formally that this is an incident, which starts the roles. |
| Operations | The role that works on the system itself. In Google's rule, only this team changes it during an incident.[^managing] **Our reading:** it is not the operations department. |
| Unity of command | Each person involved is assigned to only one supervisor.[^manual] |
| Span of control | The number of resources that one supervisor is responsible for.[^manual] |

## What it solves

- **Everyone changing things at once.** Google's chapter opens with a story in which an engineer pushes an uncoordinated change and makes the outage far worse. Its rule is that only the operations team modifies the system during an incident.[^managing]
- **Silence toward the people waiting.** A communication role sends periodic updates, and may also keep the incident document accurate.[^managing]
- **Nobody knowing who leads.** The person who declares the incident typically becomes commander and takes every role not yet delegated.[^response]

## What it does not solve

- **Our reading:** it does not find the cause. It arranges who looks and who acts.
- **Our reading:** stopping the next outage is the job of a separate review.
- **Our reading:** a rehearsed fix still matters. One of Google's case studies also stresses generic mitigations, such as rolling back, before the cause is understood.[^response]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A second team joins, or customers see the outage | fits | The chapter's author says the author's team uses these as reasons to declare an incident.[^managing] |
| A live service with users | fits | **Our reading:** outages recur, so practice pays. |
| Two or three people in all | strains | **Our reading:** one person ends up with most roles; keep the commander and the written record. |

## Strengths and weaknesses

- **Strength:** the author's team found that planning and practicing incident management reduced time to recovery and was less stressful.[^managing]
- **Strength:** the roles and words are agreed before the outage, so nobody has to invent them during it.[^response]
- **Weakness:** the workbook warns that the full ICS approach may be more than a team needs, and that it is not easy to implement.[^response]

## How to adopt it

Steps 1, 3 and 5 are our reading of what to prepare and revise around the roles.

1. Write down the conditions for declaring an incident.
2. Name the roles: commander, operations, communication and planning.[^managing]
3. Agree on one place to talk and one shared incident document.
4. Practice on small or planned events before a large outage.[^managing]
5. After each incident, change the conditions or templates that got in the way.

## How it goes wrong

- **Declaring too late.** In one workbook case a team kept using its bug tracker and ordinary channels while reports grew. Google says its experience is that managed incidents are resolved faster.[^response]
- **A role with no structure around it.** In a cluster creation outage, a formal response structure was put in place two hours after the first page. Until then, a handful of responders investigated without coordination.[^response]
- **Hurried fixes that make it worse.** A study of 30 incidents observed that changes made during response can worsen matters, and are made with less care than usual.[^sillito-2020]

## Problems it addresses

* `incidents-chaotic`: One commander delegates named roles, and only the operations team changes the system. (the proposer's own material)[^managing]
* `authority-unclear`: Command is set up at the start, and each transfer of it comes with a briefing. (the proposer's own material)[^manual]

## Problems it is named as not solving

* `failures-repeat`: **Our reading:** It organizes the response and leaves learning from the incident to a later review.
* `recovery-untested`: **Our reading:** The roles do not show that backups or failover work until someone tries them.

## The rows the chooser weighs

* Fits `team-count=several`: Google's chapter lists needing a second team as a reason to declare an incident. (the proposer's own material)[^managing]
* Fits `work-type=ongoing-product`: **Our reading:** A live service has outages that need a rehearsed response.
* Strains `team-count=one`: **Our reading:** With two or three people, one person ends up holding most roles.

## Relations

* this part-of [Site Reliability Engineering](site-reliability-engineering.md): Google describes its incident management in the SRE books and bases it on the Incident Command System.
* this used-with [Blameless postmortem](blameless-postmortem.md): The record kept during an incident is retained for the postmortem afterwards.
* [On-call rotation](on-call-rotation.md) used-with this: The person who declares an incident typically takes command.

## Comparisons, combinations and tools

* Combination: [Handling an incident from page to postmortem](../combine/handling-an-incident.md)

## Sources

[^manual]: Federal Emergency Management Agency (2010). [Introduction to the Incident Command System (ICS 100), Student Manual](https://www.govinfo.gov/content/pkg/GOVPUB-HS5_100-PURL-gpo30291/pdf/GOVPUB-HS5_100-PURL-gpo30291.pdf). Primary source, accessed 2026-12-27.

[^managing]: Andrew Stribblehill (2017). [Managing Incidents (Site Reliability Engineering, chapter 14)](https://sre.google/sre-book/managing-incidents/). Primary source, accessed 2026-12-27.

[^response]: Jennifer Mace, Jelena Oertel, Stephen Thorne, Arup Chakrabarti, Jian Ma, Jessie Yang (2018). [Incident Response (The Site Reliability Workbook, chapter 9)](https://sre.google/workbook/incident-response/). Primary source, accessed 2026-12-27.

[^sillito-2020]: Jonathan Sillito, Esdras Kutomi (2020). [Failures and Fixes: A Study of Software System Incident Response](https://arxiv.org/abs/2008.11192). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
