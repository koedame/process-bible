---
type: Starter Kit
title: Start formal inspection
description: One costly kind of work, a moderator who is not the author, entry criteria, a timed meeting and a defect log.
x-pb-id: fagan-inspection
x-pb-process: fagan-inspection
x-pb-reviewed: 2026-12-27
---
This kit starts an inspection of the kind described on the [Fagan inspection page](../processes/fagan-inspection.md). The stages and limits below come from NASA's formal inspection standard, NASA-STD-8739.9, which NASA lists as inactive. It is not a copy of Fagan's own procedure, and it does not make you compliant with any standard.

## Before you start

- One kind of work where a late defect is expensive, such as interface requirements or a safety-related module.
- At least three people. NASA's standard names the roles of author, moderator, reader and recorder; one person may hold more than one, but the author may not be moderator or reader.
- A moderator who does not manage the author. The standard bars managers from moderating.
- An agreement that defect data is never used to judge people, which the standard also requires.

## Smallest version

**Our reading:** the work passes an entry check, each inspector reads it alone, a moderated meeting records defects, and someone verifies the fixes. Without the solo reading it is only a meeting.

## First day

**Our reading:** the first day prepares one inspection; the meeting comes later.

1. Choose a piece of work of a few pages.
2. Fill in [the entry and exit criteria](fagan-inspection/criteria.md), and write a [checklist](fagan-inspection/checklist.md) of at most ten questions.
3. Name the moderator, the reader, the recorder and the inspectors: three to six people, author and moderator included.
4. The moderator checks the entry criteria, then sends the work, the checklist and the documents it must agree with.
5. If the inspectors do not know the area, the author gives a short overview.

## First two weeks

The roles, limits and follow-up in these steps are from NASA's standard, except where a step is marked.

1. Each inspector reads alone and sends defects and questions to the moderator at least a work day before the meeting.
2. Plan the pages by rate. The standard suggests starting maximum rates, such as 10 pages an hour for source code.
3. Meet for about two hours at most. The reader takes the group through the work, and the recorder writes each defect in [the log](fagan-inspection/defect-log.md).
4. Record defects and leave fixes to the author. Move solution talk to a separate hour, if anyone wants it.
5. The author reworks. The moderator verifies the major fixes and decides whether to inspect again.
6. If an inspector has not prepared, reschedule or go on without that person, as the standard allows the moderator to do.
7. **Our reading:** run two or three inspections before judging it, and after ten compare defects found with hours spent.

## Templates

- [Entry and exit criteria](fagan-inspection/criteria.md)
- [Inspection checklist](fagan-inspection/checklist.md): a first list for interface requirements.
- [Defect log](fagan-inspection/defect-log.md): defects, severity, verification and effort.

## Signs it is working, signs it is not

**Our reading:** check these after the third inspection.

| Working | Not working |
|---|---|
| Inspectors arrive with findings | The meeting is the first time anyone reads the work |
| The log has major defects that testing would have met later | The log is all spelling and layout |
| The meeting ends on time with the planned pages | Pages are rushed at the end |
| Authors volunteer work | Authors hide it until it is finished |

## What to add next

Add one when you see the need.

- **The same defect returns:** add it to the checklist, or remove its cause in the template or tool that produced it.
- **Code changes are too frequent for meetings:** use [code review](code-review.md) for them and keep inspection for the costly few.

## Hand it to your agent

Save the three templates into `docs/inspection/`, then paste this. The agent prepares; people inspect.

```text
Prepare an inspection package in this repository. Work only on files. The templates are in
docs/inspection/: criteria.md, checklist.md and defect-log.md. If one is missing, create it:
entry and exit criteria; a checklist of at most ten questions; a log with columns for location,
description, severity (major or minor), owner and verified by, plus effort spent.

1. Find the work product to inspect: the file I named, or else the requirements or interface
   document in the repository. If there are several, take the first and say which.
2. Create docs/inspection/package.md naming the work product, its version (the commit), the
   documents it must agree with, and TODO for moderator, reader, recorder, inspectors and date.
3. Adapt checklist.md to this kind of work product, at most ten questions.
4. In criteria.md, mark each entry criterion you can verify from the repository as met or not
   met, with the reason. Leave the others as TODO.
5. Do not record defects in the log: inspectors do that after reading alone. Do not ask me
   questions. End with what people have to decide.
```
