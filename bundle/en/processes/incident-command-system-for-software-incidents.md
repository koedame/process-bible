---
type: Process
title: Incident Command System for software incidents
description: Named roles, one commander and explicit handoffs for responding to a software outage, adapted from the system firefighters use.
x-pb-id: incident-command-system-for-software-incidents
x-pb-kind: framework
x-pb-layer: delivery-operations
x-pb-aliases: [Incident management, IMAG, ICS]
x-pb-origin:
  by: [US firefighters (original system), Google (one account of the software adaptation)]
  year: 2015
  first-account: true
  source: managing
  note: The Incident Command System comes from firefighting in the United States. The year is that of an earlier version of Google's chapter on its software adaptation.
x-pb-relations:
  - to: site-reliability-engineering
    type: part-of
    note: Google describes its incident management in the SRE books and bases it on the Incident Command System.
  - to: blameless-postmortem
    type: used-with
    note: The record kept during an incident is retained for the postmortem afterwards.
x-pb-solves:
  - problem: incidents-chaotic
    how: One commander delegates named roles, and only the operations team changes the system.
    evidence: origin
    source: managing
  - problem: authority-unclear
    how: Command is set up at the start, and each transfer of it comes with a briefing.
    evidence: origin
    source: manual
x-pb-does-not-solve:
  - problem: failures-repeat
    how: It organizes the response and leaves learning from the incident to a later review.
    evidence: reading
  - problem: recovery-untested
    how: The roles do not show that backups or failover work until someone tries them.
    evidence: reading
x-pb-fit:
  - when: { team-count: several }
    effect: fits
    why: Google's chapter lists needing a second team as a reason to declare an incident.
    evidence: origin
    source: managing
  - when: { work-type: ongoing-product }
    effect: fits
    why: A live service has outages that need a rehearsed response.
    evidence: reading
  - when: { team-count: one }
    effect: strains
    why: With two or three people, one person ends up holding most roles.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources cited here on command roles describe no change for AI.
x-pb-sources:
  - key: manual
    title: "Introduction to the Incident Command System (ICS 100), Student Manual"
    author: [Federal Emergency Management Agency]
    year: 2010
    url: https://www.govinfo.gov/content/pkg/GOVPUB-HS5_100-PURL-gpo30291/pdf/GOVPUB-HS5_100-PURL-gpo30291.pdf
    kind: primary
    accessed: 2026-12-27
  - key: managing
    title: "Managing Incidents (Site Reliability Engineering, chapter 14)"
    author: [Andrew Stribblehill]
    year: 2017
    url: https://sre.google/sre-book/managing-incidents/
    kind: primary
    accessed: 2026-12-27
  - key: response
    title: Incident Response (The Site Reliability Workbook, chapter 9)
    author: [Jennifer Mace, Jelena Oertel, Stephen Thorne, Arup Chakrabarti, Jian Ma, Jessie Yang]
    year: 2018
    url: https://sre.google/workbook/incident-response/
    kind: primary
    accessed: 2026-12-27
  - key: sillito-2020
    title: "Failures and Fixes: A Study of Software System Incident Response"
    author: [Jonathan Sillito, Esdras Kutomi]
    year: 2020
    url: https://arxiv.org/abs/2008.11192
    kind: field
    accessed: 2026-12-27
x-pb-kit: incident-command-system-for-software-incidents
x-pb-reviewed: 2026-12-27
---
The Incident Command System (ICS) is a standard way to organize the response to an emergency. Software teams have borrowed it for outages. Google bases its incident management on it.[^managing]

## At a glance

![An incident on a time axis: one person holds every role at the start, the commander then hands operations, communication and planning to others, and command passes to a new person with an acknowledged handoff](incident-command-system-for-software-incidents.svg)

Time runs from left to right. At the declaration one person, the incident commander, holds every role. As the response grows, the commander delegates operations, communication and planning. At the end of a shift the post of commander passes to someone else, who must acknowledge it.[^managing]

## Words used here

| Word | What it means here |
|---|---|
| Incident | In the original system, anything, from nature or from people, that calls for a response to protect life or property.[^manual] **Our reading:** in software it is mostly an outage. |
| Declare | **Our reading:** to say formally that this is an incident, which starts the roles. |
| Operations | The role that works on the system itself. In Google's rule, only this team changes it during an incident.[^managing] **Our reading:** it is not the operations department. |
| Unity of command | Each person involved is assigned to only one supervisor.[^manual] |
| Span of control | The number of resources that one supervisor is responsible for.[^manual] |

## Where it comes from

**The original system.** A FEMA course manual says ICS was developed in the 1970s after a series of destructive fires in California. Investigators found that response problems could rarely be put down to a lack of resources or a failure of tactics.[^manual] Google's workbook gives another date: it says firefighters established ICS in 1968 to manage wildfires.[^response]

In the original, ICS is a standardized approach for all kinds of hazards. It includes common terminology, a clear transfer of command, unity of command, objectives, a modular organization and a span of control of three to seven subordinates.[^manual] "The Incident Commander is the only position that is always staffed in ICS applications", and keeps every function until delegating it.[^manual]

**The software adaptation.** The workbook says companies later adapted ICS to computer and system failures, and describes two such frameworks: PagerDuty's process and Incident Management at Google (IMAG).[^response] No first adoption date is given by the sources cited here. This page dates the adaptation to 2015, when an earlier version of Google's chapter appeared, and names Google as the source of one account of it.[^managing] The sources do not say which company adapted ICS first.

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

## How it goes wrong

- **Declaring too late.** In one workbook case a team kept using its bug tracker and ordinary channels while reports grew. Google says its experience is that managed incidents are resolved faster.[^response]
- **A role with no structure around it.** In a cluster creation outage, a formal response structure was put in place two hours after the first page. Until then, a handful of responders investigated without coordination.[^response]
- **Hurried fixes that make it worse.** A study of 30 incidents observed that changes made during response can worsen matters, and are made with less care than usual.[^sillito-2020]

## How to adopt it

Steps 1, 3 and 5 are our reading of what to prepare and revise around the roles.

1. Write down the conditions for declaring an incident.
2. Name the roles: commander, operations, communication and planning.[^managing]
3. Agree on one place to talk and one shared incident document.
4. Practice on small or planned events before a large outage.[^managing]
5. After each incident, change the conditions or templates that got in the way.

## How it relates

Google places this practice inside [Site Reliability Engineering](site-reliability-engineering.md).[^managing] The [on-call rotation](on-call-rotation.md) decides who gets the first page. The [blameless postmortem](blameless-postmortem.md) uses the incident document afterwards.[^managing]

## What changes with AI

**Our reading:** the sources cited here on command roles say nothing about AI. A tool that suggests causes or fixes does not take over command. A person still decides who may change the system.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^manual]: Federal Emergency Management Agency (2010). [Introduction to the Incident Command System (ICS 100), Student Manual](https://www.govinfo.gov/content/pkg/GOVPUB-HS5_100-PURL-gpo30291/pdf/GOVPUB-HS5_100-PURL-gpo30291.pdf). Primary source, accessed 2026-12-27.

[^managing]: Andrew Stribblehill (2017). [Managing Incidents (Site Reliability Engineering, chapter 14)](https://sre.google/sre-book/managing-incidents/). Primary source, accessed 2026-12-27.

[^response]: Jennifer Mace, Jelena Oertel, Stephen Thorne, Arup Chakrabarti, Jian Ma, Jessie Yang (2018). [Incident Response (The Site Reliability Workbook, chapter 9)](https://sre.google/workbook/incident-response/). Primary source, accessed 2026-12-27.

[^sillito-2020]: Jonathan Sillito, Esdras Kutomi (2020). [Failures and Fixes: A Study of Software System Incident Response](https://arxiv.org/abs/2008.11192). Field study or report, accessed 2026-12-27.
