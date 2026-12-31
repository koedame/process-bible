# Start incident command

Agree when to declare an incident, name four roles, and rehearse once with one shared document.

This page as Markdown: https://process-bible.koeda.me/start/incident-command-system-for-software-incidents.md

This kit starts the [Incident Command System for software incidents](../processes/incident-command-system-for-software-incidents.md) in one team. That page has the sources and the reasons.

## Before you start

**Our reading:** have these first.

- A service whose failure someone outside the team would notice.
- A way for an alert or a report to reach a person, such as an [on-call rotation](on-call-rotation.md).
- At least two people who can change the running system, and agreement that the commander may tell them to stop.

## Smallest version

**Our reading:** below this line it is a group chat during an outage.

- Written conditions for declaring an incident.
- One incident commander, named out loud. The commander holds every role not yet delegated.
- One place to talk and one incident document.
- Only the operations role changes the system, as Google's chapter has it.
- A handoff of command that the new commander acknowledges.

## First day

**Our reading:** this order gets the team to one rehearsal by the end of the day.

1. Fill in the conditions at the top of [roles and declaration](incident-command-system-for-software-incidents.md#file-rolesmd). Google's chapter gives needing a second team and an outage that customers see as reasons its author's team declares.
2. Name where you will talk, and where incident documents are kept.
3. Copy [the incident document](incident-command-system-for-software-incidents.md#file-incident-documentmd) to that place and check that everyone can edit it.
4. Read the roles together. Say who can act as commander and who as operations.
5. Pick a past outage and replay it for half an hour, with the document open and a named commander.
6. Change whatever got in the way.

## First two weeks

**Our reading:** work through these in order.

1. Declare for the next small event that meets a condition, even if one person could fix it.
2. Within a few days of it, read the document together and correct the conditions and templates.
3. If no event comes, rehearse again with someone else as commander. Google's chapter advises practicing on small or planned events.
4. Practice one [handoff](incident-command-system-for-software-incidents.md#file-handoffmd), including the acknowledgment.
5. Give each incident a follow-up with a [blameless postmortem](blameless-postmortem.md).

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Roles and declaration](incident-command-system-for-software-incidents.md#file-rolesmd): when to declare and who does what.
- [Incident document](incident-command-system-for-software-incidents.md#file-incident-documentmd): status, roles, changes and timeline.
- [Handoff](incident-command-system-for-software-incidents.md#file-handoffmd): what the next commander is told and answers.

## Signs it is working, signs it is not

**Our reading:** check these after the third incident or rehearsal.

| Working | Not working |
|---|---|
| Anyone joining can name the commander from the document | People ask in chat who is in charge |
| Changes to the system are listed with a name and a time | Two people change things without telling each other |
| The people waiting get updates without asking | Managers interrupt the person who is fixing |
| Incidents are declared early and some turn out small | They are declared after hours of informal work |

## What to add next

**Our reading:** add one when an incident shows the need.

- **Rehearsals feel stale:** plan [drills and game days](disaster-recovery-testing-and-game-days.md).
- **The same repair is typed by hand each time:** make it a [ChatOps](chatops.md) command.
- **The response is short and the causes return:** follow postmortem actions to closure.

## Hand it to your agent

Save the three templates into `docs/incidents/` in your repository, then paste this to your coding agent.

```text
Set up incident response files for this repository. The templates are in
docs/incidents/: roles.md, incident-document.md and handoff.md. If one is
missing, create it: declaration conditions and four roles (incident commander,
operations, communication, planning); an incident document with status, roles,
a log of changes and a timeline; a handoff note that the new commander
acknowledges.

1. Read the README, the deployment and monitoring configuration and any runbooks.
2. In roles.md, under "This service", write what users would see if it failed,
   with the file that told you. Leave TODO for names, channels and time limits.
3. Create docs/incidents/mitigations.md: the ways this repository already offers
   to undo or contain a fault (roll back, turn off a flag, restart, scale), each
   with the command and the file it came from. Write only commands you found.
   If you found none, say so in the file.
4. Do not change code or configuration, and do not run anything that reaches a
   live system.
5. Do not ask me questions. End with a list of what a person has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: handoff.md

```markdown
# Handoff of command

The outgoing commander says or writes:

- Impact now:
- What we believe is happening, and how sure we are:
- Changes made so far, and which are still in place:
- Work in progress, and who has it:
- Next decision to make, and by when:
- Who is waiting for an update:

The incoming commander answers: "I am the incident commander now."

The outgoing commander then records the time in the incident document and tells the team.
```

### File: incident-document.md

```markdown
# Incident: TODO short name

- Declared: TODO date and time, with time zone
- Status: investigating / mitigating / monitoring / closed
- Impact on users: TODO
- Talking in: TODO

## Roles

| Role | Now | Since |
|---|---|---|
| Incident commander | TODO | |
| Operations | | |
| Communication | | |
| Planning | | |

## Next steps

- TODO (who)

## Changes made to the system

| Time | Who | Change | How to undo it |
|---|---|---|---|

## Timeline

| Time | What was seen or decided |
|---|---|

## Updates sent

| Time | To | Text |
|---|---|---|

## Follow-ups

- [ ] TODO (owner)
```

### File: roles.md

```markdown
# Incident roles and declaration

## Declare an incident when any of these is true

- A second team is needed.
- Users or customers can see the failure.
- One person has worked on it for TODO minutes without a fix.
- Data may be lost or exposed.

If unsure, declare. Closing a small incident costs little.

## Roles

The commander holds every role that has not been handed to someone.

| Role | Does | Does not |
|---|---|---|
| Incident commander | Sets priorities, hands out roles, decides on handoffs | Type fixes while others are available |
| Operations | Changes the system, says what was changed | Act without telling the commander |
| Communication | Sends updates to the people waiting, keeps the document current | Promise a time nobody has estimated |
| Planning | Files follow-ups, tracks handoffs and what was changed from normal | Steer the fix |

## This service

- Users would see: TODO
- We talk in: TODO
- Incident documents are kept in: TODO
- Updates go to: TODO, every TODO minutes
- Who can act as commander: TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
