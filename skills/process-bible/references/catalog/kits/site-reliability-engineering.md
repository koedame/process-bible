# Start Site Reliability Engineering

One service, one availability target, a record of where operations time goes and a written postmortem after incidents.

This page as Markdown: https://process-bible.koeda.me/start/site-reliability-engineering.md

This kit starts [Site Reliability Engineering](../processes/site-reliability-engineering.md) (SRE) on one service. **Our reading:** it can start with the people who already run the service, before anyone is called an SRE.

## Before you start

**Our reading:** check these first.

- A service that is running and has users.
- A product owner who can accept a target below 100%.
- A way to count failed and successful requests, or another measure of what users experience.
- A manager who will back holding a release, and who will move manual work to developers when it grows.

## Smallest version

An agreed availability target, a measure of the time spent on operations work, a rule for both, and a postmortem after each significant incident. Google caps tickets, on-call and manual tasks at 50% of SREs' time. **Our reading:** renaming a team without the target and the measure changes nothing.

## First day

**Our reading:** this order gives you something to argue about by evening.

1. Choose one service.
2. Fill in [the service sheet](site-reliability-engineering.md#file-service-sheetmd): what users do, what counts as failure and a proposed target.
3. Take last month's numbers and see whether the target would have been met.
4. Start [the time log](site-reliability-engineering.md#file-time-logmd). Everyone who runs the service writes down operations work as it happens.
5. Book a half hour with the product owner to agree the target.

## First two weeks

**Our reading:** do these in order.

1. Agree the target and write it on the service sheet with the names of those who agreed.
2. Write down what happens when the budget is spent. The [error budget policy kit](error-budget-policy.md) has the text to start from.
3. Total the time log. If operations work is above half, agree which work goes back to the developers.
4. Pick one repeated manual task and automate it.
5. Write a [postmortem](site-reliability-engineering.md#file-postmortemmd) for the next significant incident, or for the last one. The book asks for it whether or not anyone was paged, without blame.
6. Put the actions of the postmortem in the backlog with owners.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Service sheet](site-reliability-engineering.md#file-service-sheetmd): indicator, target and agreement.
- [Time log](site-reliability-engineering.md#file-time-logmd): operations work and engineering work by week.
- [Postmortem](site-reliability-engineering.md#file-postmortemmd): what happened and what changes.

## Signs it is working, signs it is not

**Our reading:** look after a quarter. DORA's 2022 survey found that the practices did not predict better reliability until a team had reached a certain level of adoption, so do not judge sooner on reliability alone.

| Working | Not working |
|---|---|
| A release was discussed using the remaining budget | The target is a number nobody looks at |
| Operations time is measured every week | The time log stopped after the first week |
| Manual work was handed back or automated | The same queue has a new team name |
| Postmortem actions get finished | The same incident happens again |

## What to add next

**Our reading:** add one when you miss it: an [on-call rotation](../processes/on-call-rotation.md), a [Production Readiness Review](../processes/production-readiness-review.md) before taking on a new service, or an [incident command system](../processes/incident-command-system-for-software-incidents.md) when incidents need several people.

## Hand it to your agent

Save the three templates into `docs/sre/`, then paste this to your coding agent.

```text
Set up reliability working files for this repository. Work only on files; do not push, do not change monitoring or alerting and do not call any running system.

1. Read the README, the service code, the CI and deployment configuration and any monitoring or alerting files.
2. Write a new file, docs/sre/service-<name>.md, in the shape of service-sheet.md, and leave the blank sheet unchanged. List what users do with the service and where the code shows it. Propose one indicator per user action, and say whether the repository already records what it needs. Leave the target, owner and agreement as TODO.
3. Keep time-log.md and postmortem.md blank. If any of the three templates is missing, create it: a sheet with indicator, target, window and agreement; a weekly log of operations and engineering hours; a blame-free postmortem with timeline, causes and actions with owners.
4. List in docs/sre/gaps.md the manual operations steps the repository shows, with the file for each.
5. Do not invent traffic, targets, incidents or people. Do not ask me questions. End with what a person has to agree or measure.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: postmortem.md

```markdown
# Postmortem: <what users saw>

Date of incident:
Author:

This review looks for causes in the system and the process. It blames no one.

## Impact

Who was affected, for how long, and how much of the error budget was used:

## Timeline

| Time | What happened or what we did |
|---|---|

## Causes

## How we found out, and how we could have found out sooner

## What went well

## Actions

| Action | Prevents, detects or mitigates | Priority | Owner | Due |
|---|---|---|---|---|
```

### File: service-sheet.md

```markdown
# Service: <name>

Product owner:
Who runs it:

## What users do

| User action | Counts as a failure when | Where it is measured |
|---|---|---|

## Target

| Indicator | Target | Window | Last window's result |
|---|---|---|---|
| Successful requests / all requests | TODO % | 4 weeks | TODO |

Error budget for the window: (100% minus the target) of all requests.

## Agreed by

| Role | Name | Date |
|---|---|---|
| Product owner | | |
| Developers | | |
| Operations | | |

Next review:

## When operations work passes half of our time

TODO: which work goes to the developers, and who decides.
```

### File: time-log.md

```markdown
# Operations time log

Operations work: tickets, on-call and manual tasks. Engineering work: anything that removes or reduces them, and other project work.

## Entries

| Date | Person | Task | Hours | Done before? | Could be automated? |
|---|---|---|---|---|---|

## Week totals

| Week | Operations hours | All working hours | Operations share | Above 50%? |
|---|---|---|---|---|
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
