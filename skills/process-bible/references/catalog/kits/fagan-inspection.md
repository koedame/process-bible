# Start formal inspection

One costly kind of work, a moderator who is not the author, entry criteria, a timed meeting and a defect log.

This page as Markdown: https://process-bible.koeda.me/start/fagan-inspection.md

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
2. Fill in [the entry and exit criteria](fagan-inspection.md#file-criteriamd), and write a [checklist](fagan-inspection.md#file-checklistmd) of at most ten questions.
3. Name the moderator, the reader, the recorder and the inspectors: three to six people, author and moderator included.
4. The moderator checks the entry criteria, then sends the work, the checklist and the documents it must agree with.
5. If the inspectors do not know the area, the author gives a short overview.

## First two weeks

The roles, limits and follow-up in these steps are from NASA's standard, except where a step is marked.

1. Each inspector reads alone and sends defects and questions to the moderator at least a work day before the meeting.
2. Plan the pages by rate. The standard suggests starting maximum rates, such as 10 pages an hour for source code.
3. Meet for about two hours at most. The reader takes the group through the work, and the recorder writes each defect in [the log](fagan-inspection.md#file-defect-logmd).
4. Record defects and leave fixes to the author. Move solution talk to a separate hour, if anyone wants it.
5. The author reworks. The moderator verifies the major fixes and decides whether to inspect again.
6. If an inspector has not prepared, reschedule or go on without that person, as the standard allows the moderator to do.
7. **Our reading:** run two or three inspections before judging it, and after ten compare defects found with hours spent.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Entry and exit criteria](fagan-inspection.md#file-criteriamd)
- [Inspection checklist](fagan-inspection.md#file-checklistmd): a first list for interface requirements.
- [Defect log](fagan-inspection.md#file-defect-logmd): defects, severity, verification and effort.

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

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: checklist.md

```markdown
# Inspection checklist: interface requirements

1. Does each interface name its sender, its receiver and what starts the exchange?
2. Is every data item defined with type, unit, range and what an absent value means?
3. Is the behavior on error, timeout and repeated message stated?
4. Can each requirement be tested, with a result that passes or fails?
5. Does any statement use a word such as "fast" or "usually" with no number?
6. Do two statements contradict each other?
7. Does it agree with the documents above it, and is each need there covered?
8. Is anything required that no higher document or user asked for?
```

### File: criteria.md

```markdown
# Entry and exit criteria

Work product: TODO   Version: TODO

## Entry: the moderator checks before anyone reads

- [ ] The author says the work is complete enough to inspect.
- [ ] It has a version that will not change until rework.
- [ ] Automated checks that apply to it (spelling, lint, compile) pass.
- [ ] The documents it must agree with are attached.
- [ ] The size fits a meeting of about two hours at the planned rate.

## Exit: the moderator checks after rework

- [ ] Every major defect is corrected and verified.
- [ ] Every minor defect is corrected or has a recorded reason to leave it.
- [ ] Open questions have an owner and a date.
- [ ] The log has the effort spent and the decision on re-inspection.
```

### File: defect-log.md

```markdown
# Defect log

Work product: TODO   Version: TODO   Meeting date: TODO
Moderator: TODO   Author: TODO   Reader: TODO   Recorder: TODO

Major: would cause a failure or wrong behavior. Minor: everything else.

| No. | Location | Defect | Severity | Owner | Verified by |
|---|---|---|---|---|---|
| 1 | | | | | |

## Effort

| Stage | People | Hours in total |
|---|---|---|
| Planning and overview | | |
| Preparation | | |
| Meeting | | |
| Rework and follow-up | | |

Pages inspected: TODO   Re-inspection: yes / no
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
