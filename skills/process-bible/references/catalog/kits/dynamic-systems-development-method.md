# Start DSDM

Test whether the date and the users are real, sort requirements with MoSCoW and run one timebox.

This page as Markdown: https://process-bible.koeda.me/start/dynamic-systems-development-method.md

This kit starts the core of the [Dynamic Systems Development Method](../processes/dynamic-systems-development-method.md): fixed time, involved users and scope that gives way. It does not follow the current handbook, which the process page does not cite. Check roles and products there before you claim to run DSDM.

## Before you start

- A date that matters, and requirements that are flexible and set at a high level.
- A sponsor who can decide, and at least one user who will take part throughout.
- A product whose function users can see and judge. The 1995 launch report gives this as a condition.
- If detailed requirements are fixed before development, the 1997 book's filter says the benefits will not be achieved.

## Smallest version

**Our reading:** without any one of these, the method's central trade is gone.

- A timebox with an end date that does not move.
- Requirements sorted into Must have, Should have, Could have and Won't have this time.
- Enough Should have and Could have work to give up.
- A user who reviews what is built inside the timebox.

## First day

**Our reading:** a small project can get from idea to first timebox in a day.

1. Name the sponsor and the user.
2. Answer [the feasibility questions](dynamic-systems-development-method.md#file-feasibilitymd): does DSDM suit this, can it be built, what are the risks. Stop if the date is not real or the users are not available.
3. Write the high-level requirements in [the priority list](dynamic-systems-development-method.md#file-requirementsmd) and sort them.
4. Set the first timebox of one or two weeks. The 2002 review gives a few days to a few weeks as typical.
5. Write the goal and the items on [the timebox sheet](dynamic-systems-development-method.md#file-timeboxmd).

## First two weeks

**Our reading:** the fifth and sixth steps are ours.

1. Build the Must have items first.
2. Let the user review what is built inside the timebox, and test as you go.
3. When time runs short, withdraw Could have items, then Should have items. Do not move the end.
4. At the end, record what was withdrawn and decide where it goes.
5. If you run a second timebox, use what the first one finished to size it.
6. Plan coding, review and integration practices. A 2010 comparative review, citing the 1997 book, reports that DSDM leaves detailed practices to each organization.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Feasibility questions](dynamic-systems-development-method.md#file-feasibilitymd)
- [MoSCoW priority list](dynamic-systems-development-method.md#file-requirementsmd)
- [Timebox sheet](dynamic-systems-development-method.md#file-timeboxmd)

## Signs it is working, signs it is not

**Our reading:** working:

- The timebox ended on its date and something usable was reviewed.
- Items were withdrawn without an argument about the date.
- The user's comments changed what was built.

Not working:

- Users do not take part and developers start guessing what is needed.
- Managers insist that a task takes a set number of days.
- Bugs stay unfixed unless someone escalates them, because developers focus on new functions.
- **Our reading:** nearly everything is a Must have.

## What to add next

**Our reading:** when to add each of these is our judgment.

- A timebox for fixing defects and one for regression testing, as one vendor planned for a release.
- [Scrum](scrum.md) for team routines. A 2019 review says DSDM is designed to complement it.
- [Timeboxing](timeboxing.md) on its own, if the full method is more than you need.

## Hand it to your agent

Copy the three templates into the root of your repository, then paste the text below. Priorities and the end date belong to people.

```text
This repository holds feasibility.md, requirements.md and timebox.md, a starter kit for DSDM:
fixed time, users involved, scope that gives way.
Fit them to this repository. Do not ask questions; write down assumptions instead.

1. Create docs/dsdm/ and move the three templates there. If you cannot move a file, write the copy, leave the original and tell me.
2. Read the README, any TODO or roadmap file and the test setup.
3. In requirements.md, list up to ten candidate requirements you found, each with its source file,
   under "Not yet sorted". Do not sort them into Must, Should, Could or Won't.
4. In feasibility.md, fill in only what the repository shows about technical risk. Leave the rest TODO.
5. In timebox.md, write the real test command. Leave dates and names as TODO.
Do not change code or CI.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: feasibility.md

```markdown
# Feasibility ____-__-__

Sponsor (can decide):
User who takes part throughout:

| Question | Answer | Evidence |
|---|---|---|
| Is there a date that matters, and why? | | |
| Are requirements flexible and high-level? | | |
| Can users see and judge the function? | | |
| Can the user take part throughout? | | |
| Is it technically possible? | | |
| What could stop us? | | |

Decision: go / not with DSDM. By whom:

This does not test whether people want the product. Test that another way.
```

### File: requirements.md

```markdown
# Priority list (MoSCoW)

End date of the timebox:

| Priority | Requirement | Note |
|---|---|---|
| Must have | | without it the delivery is no use |
| Should have | | important, can be withdrawn |
| Could have | | first to be withdrawn |
| Won't have this time | | agreed as out |

## Not yet sorted

-

## Changes

| Date | Item | From, to | Agreed by |
|---|---|---|---|
| | | | |
```

### File: timebox.md

```markdown
# Timebox ___ : ____-__-__ to ____-__-__ (the end does not move)

Goal:
Sponsor:        User:        Developers:
Test command:

| Item | Priority | Built | Tested | Reviewed by user |
|---|---|---|---|---|
| | Must | | | |
| | Should | | | |
| | Could | | | |

## Mid-point check (date: )

Still fits / withdraw these:

## At the end

| Withdrawn item | Goes to (next timebox / dropped) | Decided by |
|---|---|---|
| | | |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
