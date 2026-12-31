# Start service design on one customer task

Research one task with customers and frontline staff, draw its service blueprint, and name who will make each back-stage change.

This page as Markdown: https://process-bible.koeda.me/start/service-design.md

This kit runs a first round of [service design](../processes/service-design.md) on one task. What it takes from the handbook's website, studies and cases is cited on that page.

## Before you start

- One task that a customer completes, such as renewing a permit.
- You can talk to customers and to frontline staff. The handbook warns that maps by people with only superficial knowledge are often very biased.
- **Our reading:** for each part of the task you can name who has the authority to change it, including in other departments or organizations.

## Smallest version

**Our reading:** research, one blueprint, a tried-out change and a named owner for its implementation. The blueprint sets what the customer meets (front stage) beside the work behind it (back stage), with a line of visibility between them. Dropping the back stage leaves a screen or journey map exercise.

## First day

**Our reading:** this order starts research before anyone draws a solution.

1. Pick the task and fill in the [brief](service-design.md#file-briefmd).
2. List who can change each part of it.
3. Arrange to talk with a few customers and frontline staff, and to watch the task being done.
4. Prepare the [research sheet](service-design.md#file-research-sheetmd).

## First two weeks

**Our reading:** these steps may overlap. A thesis that took its activities from the handbook ran research and ideation at the same time.

1. Research: talk to customers and frontline staff, and write one sheet per session.
2. Map: draw the customer's steps on the [blueprint](service-design.md#file-blueprintmd), then front stage, back stage and support. Mark the source of each cell, and write "guess" where there is none.
3. Ideate: devise several changes.
4. Prototype: rehearse or mock up the ones worth trying, with staff and customers. Return to research when a trial raises a question.
5. Implementation: agree an owner for each back-stage change on the [change list](service-design.md#file-changesmd), and involve the staff who will deliver it.

In one health system, staff who had not helped design a change quickly criticized it. A three-week "soft start", in which staff could discuss, try and adjust the design before it went live, went better in that single case.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layouts and questions in these templates are ours.

- [Brief](service-design.md#file-briefmd): task, people and limits.
- [Research sheet](service-design.md#file-research-sheetmd): one per conversation or observation.
- [Service blueprint](service-design.md#file-blueprintmd): the rows and columns.
- [Change list](service-design.md#file-changesmd): owners and the later check.

## Signs it is working, signs it is not

**Our reading:** check before you call the design finished.

| Working | Not working |
|---|---|
| Each step on the map points to a person seen or heard | The map was drawn in the office |
| Frontline staff correct the blueprint | Staff first see it at roll-out |
| Changes include back-stage work | Every change is a new screen |
| Each change has an owner and a date | The project ends with a presentation |

## What to add next

- **The team has no shared way to diverge and narrow:** borrow the [Double Diamond](../processes/double-diamond.md).
- **The service is health care:** look at [Experience-Based Co-Design](../processes/experience-based-co-design.md).
- **Months after launch:** check the live service again, against what research found.

## Hand it to your agent

Save the four templates into `docs/service-design/`, fill in the task in `brief.md`, then paste this. People do the research; the agent sorts it and reads the systems. Keep the filled research sheets where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
We are doing service design on one customer task. The templates are in
docs/service-design/: brief.md, research-sheet.md, blueprint.md and changes.md.
If the task in brief.md is empty or the file is missing, create the file with the
headings Task, Customer, Who can change what, and stop.

1. Read brief.md, any filled research sheets, and the code and docs of this repository.
2. In blueprint.md, fill the support-process and back-stage cells that the repository
   shows. Give the file for each.
3. Fill customer steps and front stage only from research sheets or the repository,
   with the source in the cell. Where there is no source, write "guess".
4. Write docs/service-design/interview-questions.md: questions for customers and for
   frontline staff about each "guess" and each gap.
5. Do not invent customers, quotes, staff or owners. Leave changes.md empty.
6. Do not ask me questions. End with what a person has to find out next.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: blueprint.md

```markdown
# Service blueprint: ______________

Put the source in each cell, as (sheet 3) or (file), or write "guess".

| Row | Step 1 | Step 2 | Step 3 | Step 4 |
|---|---|---|---|---|
| Customer action | | | | |
| Front stage (what the customer meets) | | | | |
| **Line of visibility** | | | | |
| Back stage (work the customer does not see) | | | | |
| Support processes and systems | | | | |
| Pain points | | | | |
```

### File: brief.md

```markdown
# Service design brief

**Task the customer completes:** ______________
**Customer:** ______________
**Starts when:** ______________
**Ends when:** ______________
**Why now:** ______________
**Out of scope:** ______________

## Who can change what

| Part of the task | Team or organization | Person who can approve a change |
|---|---|---|
| | | |
```

### File: changes.md

```markdown
# Changes

| Change | Stage (front or back) | Tried how, with whom | Owner | Staff involved | Goes live | Check again on |
|---|---|---|---|---|---|---|
| | | | | | | |
```

### File: research-sheet.md

```markdown
# Research sheet

**Date:** ______________
**Who:** customer / frontline staff (role: ______________)
**Method:** interview / watched the task

## Ask

- Tell me about the last time you did this. What happened first?
- Where did you wait, repeat something or ask for help?
- What did you do outside the official way?
- Who did you depend on?

## What we saw

## What they said (their words)

## Surprises and open questions
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
