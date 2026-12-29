---
type: Combination
title: Handling an incident from page to postmortem
description: A rotation gets the page to a person, incident command organizes the response, and a blameless postmortem turns it into changes.
x-pb-id: handling-an-incident
x-pb-items: [on-call-rotation, incident-command-system-for-software-incidents, blameless-postmortem]
x-pb-verdict: works-together
x-pb-sources:
  - key: oncall
    title: "Being On-Call (Site Reliability Engineering, chapter 11)"
    author: [Andrea Spadaccini]
    year: 2017
    url: https://sre.google/sre-book/being-on-call/
    kind: field
    accessed: 2026-12-27
  - key: oncall-workbook
    title: "On-Call (The Site Reliability Workbook, chapter 8)"
    author: [Ollie Cook, Sara Smollett, Andrea Spadaccini, Cara Donnelly, Jian Ma, Garrett Plasky]
    year: 2018
    url: https://sre.google/workbook/on-call/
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
  - key: postmortem
    title: "Postmortem Culture: Learning from Failure (Site Reliability Engineering, chapter 15)"
    author: [John Lunney, Sue Lueder]
    year: 2017
    url: https://sre.google/sre-book/postmortem-culture/
    kind: field
    accessed: 2026-12-27
  - key: postmortem-workbook
    title: "Postmortem Culture: Learning from Failure (The Site Reliability Workbook, chapter 10)"
    author: [Daniel Rogers, Murali Suriar, Sue Lueder, Pranjal Deo, Divya Sudhakar]
    year: 2018
    url: https://sre.google/workbook/postmortem-culture/
    kind: primary
    accessed: 2026-12-27
  - key: sillito-2020
    title: "Failures and Fixes: A Study of Software System Incident Response"
    author: [Jonathan Sillito, Esdras Kutomi]
    year: 2020
    url: https://arxiv.org/abs/2008.11192
    kind: field
    accessed: 2026-12-27
x-pb-reviewed: 2026-12-27
---
An [on-call rotation](../processes/on-call-rotation.md) puts a named person within reach of an alert, to act within an agreed time.[^oncall] The [Incident Command System for software incidents](../processes/incident-command-system-for-software-incidents.md) gives the response a commander and named roles.[^managing] A [blameless postmortem](../processes/blameless-postmortem.md) writes down afterwards what happened and what will change, without blaming a person.[^postmortem] **Our reading:** they work together, because each takes over where the one before stops. What needs care is the passing between them, which no one of the three owns as a whole.

## At a glance

![One timeline with three lanes: the on-call engineer answers a page and decides whether to declare, command roles run until the incident is resolved, a postmortem turns the incident document into actions that change later pages, and four marks show where a hand-off can drop](handling-an-incident.svg)

**Our reading:** this is one path through the three, drawn without a scale. The page reaches one person. A declaration turns that person's problem into a response with roles, the incident document goes on into the review, and the actions reach back to the alerts that will page someone later. The numbered marks are the four places where something can be lost on the way.

## Who covers what

| Question | On-call rotation | Incident command | Blameless postmortem |
|---|---|---|---|
| What starts it? | An alert, to be acted on within the agreed response time.[^oncall] | A declaration. One chapter author's team declares when a second team is needed or customers see the outage.[^managing] | A trigger agreed beforehand, such as user-visible downtime beyond a threshold or any data loss.[^postmortem] |
| Who leads? | The primary on shift, who takes the pages.[^oncall] | The commander, who holds every role not yet delegated.[^response] | **Our reading:** a facilitator, preferably someone who was not involved. |
| Who may change the system? | **Our reading:** the person paged, until an incident is declared. | Only the operations team.[^managing] | Owners of the action items, as follow-up work.[^postmortem-workbook] |
| What is written? | **Our reading:** the alert and what was tried. | An incident document.[^managing] | The incident, its impact, the actions taken, root causes and follow-ups.[^postmortem] |
| When is it over? | When the shift passes on.[^oncall] | **Our reading:** when the commander says the incident is closed. | When the actions are followed to closure.[^postmortem-workbook] |

## Where they overlap

- **Our reading:** the on-call engineer and the commander can be the same person at the start. The person who declares typically takes command,[^response] so say in advance when that person hands command on in order to keep debugging.
- **Our reading:** shift changes happen in two places. The rotation hands over the pager, and incident command hands over the post of commander, which the new person must acknowledge.[^managing] Use one briefing form for both, so a shift that ends mid-incident does not produce two partial accounts.
- **Our reading:** keep one record. Let the incident document become the first draft of the postmortem timeline, since it is retained for that purpose.[^managing]

## Where they pull apart

- **Declaring takes a decision from someone busy fixing.** In one workbook case a team kept using its bug tracker and ordinary channels while reports grew.[^response] In another incident, a formal response structure was put in place two hours after the first page.[^response] **Our reading:** write the declaring conditions on the same page as the alert's runbook, and let the person on call declare without asking anyone.
- **Speed against a changed system.** A study of 30 incidents observed that changes made during a response can make things worse and get less care than usual.[^sillito-2020] **Our reading:** once an incident is declared, the engineer who was paged stops changing things on their own and either joins operations or tells it what was already done.
- **Two lists of triggers.** The conditions for declaring and for writing a postmortem are set separately.[^managing][^postmortem] **Our reading:** compare them. A page that was fixed quietly can still have lost data, and every declared incident should at least be considered for a review.
- **Our reading:** command ends before the learning starts. Nobody holds a role between "resolved" and the review. Have the commander name the postmortem's author before closing the incident.
- **The review competes with the rotation.** A postmortem costs time and effort.[^postmortem] Google's on-call chapter counts about six hours of work for an average incident and allows at most two incidents in a 12-hour shift.[^oncall] **Our reading:** plan the writing as work after the shift, or the next page takes its place.
- **Actions that nobody carries out.** The workbook's bad example was published four months after the incident, which had happened again by then.[^postmortem-workbook] **Our reading:** review open actions when the pager is handed over, because the incoming person is the one who will be paged if they are not done.
- **Blame at the edges.** **Our reading:** a team that asks in the incident channel who broke it has already set the tone of the review. In a culture of blame, people do not bring issues to light.[^postmortem]

**Our reading:** the sources cited here describe each practice, and the incident chapter links the response to the postmortem. No study among them measures the three as a chain.

## How to start

1. Name a primary and a secondary for each shift, with a written escalation path.
2. Write when to declare, who may declare, and when a postmortem is required, on one page.
3. Agree on one incident document with a timeline, a current commander and a list of changes made.
4. Practice a handoff of command on a small or planned event.
5. After each incident, name the postmortem author before closing it.
6. At each pager handover, go through the open actions.

Practicing incident management on small or planned events follows Google's chapter,[^managing] and defining postmortem triggers beforehand follows its postmortem chapter.[^postmortem] The order of the steps is our reading.

**Our reading:** a rotation with too many pages has no time for any of this, so fix the load first. The on-call workbook's hypothetical team had five paging incidents per shift for a year against a budget of two.[^oncall-workbook]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^oncall]: Andrea Spadaccini (2017). [Being On-Call (Site Reliability Engineering, chapter 11)](https://sre.google/sre-book/being-on-call/). Field study or report, accessed 2026-12-27.

[^oncall-workbook]: Ollie Cook, Sara Smollett, Andrea Spadaccini, Cara Donnelly, Jian Ma, Garrett Plasky (2018). [On-Call (The Site Reliability Workbook, chapter 8)](https://sre.google/workbook/on-call/). Primary source, accessed 2026-12-27.

[^managing]: Andrew Stribblehill (2017). [Managing Incidents (Site Reliability Engineering, chapter 14)](https://sre.google/sre-book/managing-incidents/). Primary source, accessed 2026-12-27.

[^response]: Jennifer Mace, Jelena Oertel, Stephen Thorne, Arup Chakrabarti, Jian Ma, Jessie Yang (2018). [Incident Response (The Site Reliability Workbook, chapter 9)](https://sre.google/workbook/incident-response/). Primary source, accessed 2026-12-27.

[^postmortem]: John Lunney, Sue Lueder (2017). [Postmortem Culture: Learning from Failure (Site Reliability Engineering, chapter 15)](https://sre.google/sre-book/postmortem-culture/). Field study or report, accessed 2026-12-27.

[^postmortem-workbook]: Daniel Rogers, Murali Suriar, Sue Lueder, Pranjal Deo, Divya Sudhakar (2018). [Postmortem Culture: Learning from Failure (The Site Reliability Workbook, chapter 10)](https://sre.google/workbook/postmortem-culture/). Primary source, accessed 2026-12-27.

[^sillito-2020]: Jonathan Sillito, Esdras Kutomi (2020). [Failures and Fixes: A Study of Software System Incident Response](https://arxiv.org/abs/2008.11192). Field study or report, accessed 2026-12-27.
