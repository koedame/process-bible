# Start Crystal Clear

Place the project on the Crystal scale, then start one small co-located team with three properties.

This page as Markdown: https://process-bible.koeda.me/start/crystal.md

This kit starts Crystal Clear, the member of the [Crystal](../processes/crystal.md) family for one small team that sits together. For larger projects it only tells you where you land on the scale. The sources for what it states are listed on the process page.

## Before you start

- One team of 3 to 10 people in one room or adjacent offices.
- A sponsor, a senior designer, designer-programmers and a user who can give part of their time.
- A project where a defect costs comfort or money. The 2002 review says Crystal Clear is not suitable for life-critical systems.
- Skill in design, review and testing that the team already has. **Our reading:** Crystal will not supply it.

## Smallest version

Alistair Cockburn's slides give seven properties of successful projects. To get started, they set these three.

- Delivery to users every month or two.
- The team sits next to each other.
- A reflection workshop every month.

## First day

1. Place the project on the scale in [the project sheet](crystal.md#file-project-sheetmd): how many people, and what a defect can lose.
2. Name the sponsor, the senior designer and the user.
3. **Our reading:** move the desks so that the team sits together.
4. Set the date of the first delivery, at most two months out, and say which users receive it.
5. Write the team's first [conventions](crystal.md#file-conventionsmd). **Our reading:** one page is enough.
6. Put a one-hour reflection workshop in the calendar for each month.

## First two weeks

1. Integrate at least twice a week.
2. When a question for an expert user comes up, note when it was asked and when it was answered. The check is an answer in less than three days.
3. Add the other properties as you go: personal safety, focus, access to expert users, configuration management, automated tests and frequent integration.
4. **Our reading:** show a user something running before the second week ends.
5. **Our reading:** hold the first [reflection workshop](crystal.md#file-reflectionmd) at the end of week two, earlier than usual, while the habits are new.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Project sheet](crystal.md#file-project-sheetmd): the scale, the people and the seven properties.
- [Conventions](crystal.md#file-conventionsmd): how this team works, changed at each workshop.
- [Reflection workshop](crystal.md#file-reflectionmd): keep, try and ongoing problems.

## Signs it is working, signs it is not

Users received running, tested, usable functions at least twice in the last six months. That is the slides' check for delivery.

**Our reading:** also working:

- Conventions have changed since the first day.
- People say what is going wrong in front of the sponsor or senior designer.

**Our reading:** not working:

- The same problem appears on the chart three months running.
- Documents are written that nobody reads. Students in one course called some work products busy work.
- A team picks its checks by headcount and ignores what a defect could cost.

## What to add next

**Our reading:** when to add each of these is our judgment.

- Practices from [Extreme Programming](extreme-programming.md) or [Scrum](scrum.md). A 2002 review says Crystal allows them to replace some of its own.
- A heavier color when people or criticality grow. Cockburn's 2024 article names Clear, Yellow and Orange.
- Above about 50 people, choose another method for coordination.

## Hand it to your agent

Copy the three templates into the root of your repository, then paste the text below. Seating, the sponsor and delivery dates are people's decisions.

```text
This repository holds project-sheet.md, conventions.md and reflection.md, a starter kit for
Crystal Clear. Fit them to this repository. Do not ask questions; write down assumptions instead.

1. Create docs/crystal/ and move the three templates there. If you cannot move a file, write
   the copy, leave the original and tell me.
2. Read the README, CI files, test setup and git log.
3. In conventions.md, write the real commands to build and test, and where code is integrated.
   Where something does not exist, write "not yet".
4. In project-sheet.md, fill the "Seen in the repository" cell of the "Technical environment" row:
   say what you found for automated tests, configuration management and frequent integration.
   Leave the other rows, the scale, names and dates as TODO.
5. End with a list of what a person has to decide.
Do not change code or CI.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: conventions.md

```markdown
# Our conventions

Changed at the monthly reflection workshop. Last change:

- Where we sit:
- Hours we are all here:
- Build command:
- Test command:
- We integrate into:          at least twice a week
- Delivery to users every:
- Who we ask about user questions, and how:
- Work products we keep (and who reads each):
- Quiet time:
```

### File: project-sheet.md

```markdown
# Project sheet

## Where we are on the scale

- People to coordinate:      (1 to 6 / up to 20 / up to 40 / up to 100)
- Worst a defect can lose:   comfort / discretionary money / essential money / life

Crystal Clear fits one co-located team of 3 to 10 where the loss is comfort or money.

## People

- Sponsor:
- Senior designer:
- Designer-programmers:
- User (part time):

## Seven properties

| Property | How we check it | Seen in the repository | Where we stand |
|---|---|---|---|
| Frequent delivery | Users got running, tested functions twice in six months | | |
| Reflective improvement | A workshop about once a month changed something | | |
| Close communication | The team can ask each other without booking a meeting | | |
| Personal safety | People report problems to those above them | | |
| Focus | Each person knows their top priorities and gets quiet time | | |
| Access to expert users | An expert answers in less than three days | | |
| Technical environment | Automated tests, configuration management, integration twice a week | | |

Next delivery to users (date and who receives it):
```

### File: reflection.md

```markdown
# Reflection workshop ____-__-__ (about one hour)

Post this where people see it until the next one.

| Keep these | Try these |
|---|---|
| | |

## Ongoing problems

| Problem | Since | Who will do what |
|---|---|---|
| | | |

Conventions changed today:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
