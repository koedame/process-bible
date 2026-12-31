# Starting Scrum

One product team, one-week Sprints and five templates, from the first backlog to the end of the second Sprint.

This page as Markdown: https://process-bible.koeda.me/start/scrum.md

This kit starts [Scrum](../processes/scrum.md) with one team on one product. It also covers the [Sprint](../processes/sprint.md), [Sprint Planning](../processes/sprint-planning.md), the [Daily Scrum](../processes/daily-scrum.md) and the [Sprint Review](../processes/sprint-review.md), which have no separate kit. What this kit takes from the Scrum Guide and from studies is cited on those five pages.

## Before you start

- A team, which the Scrum Guide says is typically ten or fewer people, that can finish a usable increment without waiting for another team for most items.
- One person who has the authority to order the list of wanted work. If three managers can each reorder it, settle that first.
- **Our reading:** at least one person outside the team who will use or pay for the result and can look at it every week or two.
- **Our reading:** most work can be planned a week ahead. A team that mainly answers urgent requests should look at the [Kanban Method](../processes/kanban-method.md) first.

## Smallest version

The Scrum Guide says that using only parts of Scrum is possible, but the result is not Scrum. Keep these.

- One Product Owner, one Scrum Master and the Developers, as the guide names them.
- A Product Backlog with a Product Goal, a Sprint Backlog with a Sprint Goal, and an Increment that meets a [Definition of Done](definition-of-done.md).
- Sprints of a fixed length, one month or less, each with Sprint Planning, Daily Scrums, a Sprint Review and a Sprint Retrospective.

**Our reading:** story points, burn-down charts, a paid tool and a fixed format for the meetings can all wait.

## First day

**Our reading:** this order gets a team to its first Sprint Planning by the end of one day.

1. Name the Product Owner and the Scrum Master. Everyone who builds the increment is a Developer.
2. The Product Owner writes one Product Goal and about ten items toward it in the [Product Backlog](scrum.md#file-product-backlogmd), most valuable first. Only the top three or four need detail.
3. Together, write the [Definition of Done](scrum.md#file-definition-of-donemd). List what the team can do today for every item, such as running the tests and getting a review. Leave out what nobody will do.
4. Choose a one-week Sprint and the weekday it starts.
5. Put two Sprints of events in the calendar, and invite the people who will use the result to both Sprint Reviews.
6. Hold the first Sprint Planning.

## First two weeks

Run two one-week Sprints back to back. The guide has a new Sprint start as soon as the one before it ends.

### The Sprint

Hold the end date. Return unfinished work to the Product Backlog and order it again. The guide says that during the Sprint the team makes no change that endangers the Sprint Goal, and may renegotiate scope with the Product Owner as it learns more. Only the Product Owner may cancel a Sprint.

**Our reading:** judge the length after three or four Sprints, and change it only between Sprints.

### Sprint Planning

Use the [Sprint Planning agenda](scrum.md#file-sprint-planningmd). It follows the guide's three topics: why this Sprint is valuable, what can be done and how.

1. Before the meeting, the Product Owner puts the top of the backlog in order.
2. Agree the Sprint Goal in one sentence. The guide requires it before the event ends.
3. The Developers select items through discussion with the Product Owner, as the guide describes.
4. **Our reading:** break the first few days into tasks of a day or less, and leave the rest rougher.
5. Record the goal, the items and the tasks in the [Sprint Backlog](scrum.md#file-sprint-backlogmd).

The guide allows at most eight hours for a one-month Sprint, usually less for a shorter one. **Our reading:** give a one-week Sprint two hours.

### Daily Scrum

The guide sets it at 15 minutes, at the same time and place on every working day. The Developers choose the format; the [run sheet](scrum.md#file-daily-scrummd) is one that starts from the Sprint Goal and the items in progress. It ends with a plan for the next day.

A study of 15 teams found that meetings often became status reports when members addressed the facilitator. Its authors advise dropping the question about what was done. **Our reading:** let a different Developer lead each day.

### Sprint Review

The [Sprint Review](../processes/sprint-review.md) lasts at most four hours for a one-month Sprint, says the Scrum Guide, which calls it a working session, not only a presentation. Show the increment to the invited people, and change the Product Backlog with what they say. Only work that meets the Definition of Done is presented, and the Review is never a gate to releasing it.

**Our reading:** give a one-week Sprint one hour, and run it in this order.

| Minutes | What happens | Write down |
|---|---|---|
| 5 | The Product Owner states the Product Goal, what is Done and what is not | |
| 30 | Stakeholders try the increment themselves, on a system they can reach | What they did and said |
| 10 | Say what changed around the product since the last Review | New facts and dates |
| 15 | Reorder the top of the Product Backlog together, or name who will and by when | Items added, moved or dropped |

### Sprint Retrospective

Then hold the [Sprint Retrospective](sprint-retrospective.md), which the guide gives the purpose of raising quality and effectiveness. **Our reading:** leave it with one change, put it in the next Sprint Backlog and give it a name.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Product Backlog](scrum.md#file-product-backlogmd): the Product Goal and the ordered items.
- [Sprint Backlog](scrum.md#file-sprint-backlogmd): the Sprint Goal, a three-column board and the day's plan.
- [Definition of Done](scrum.md#file-definition-of-donemd): a first list to cut down or add to.
- [Sprint Planning agenda](scrum.md#file-sprint-planningmd): the three topics, with time for each.
- [Daily Scrum run sheet](scrum.md#file-daily-scrummd): four steps in 15 minutes.

## Signs it is working, signs it is not

**Our reading:** check these at the second Retrospective.

| Working | Not working |
|---|---|
| Anyone on the team can say the Sprint Goal without looking it up | The goal is a list of ticket numbers, or there is none |
| Developers pick up the next task themselves | A lead hands out the tasks |
| Items finish through the Sprint | Most items finish, or fail to, on the last day |
| A stakeholder's comment changed the order of the backlog | The Review is the team showing slides to itself |
| Unfinished work goes back to the backlog | The end date moves |

A study of practice classed team leads who assign work on a regular basis as a clear departure from Scrum, and reports teams with no Sprint Goal. A paper built on 13 case studies reports teams that never invited stakeholders to the Review.

## What to add next

Add one at a time, when the Retrospective shows the need.

- **Planning is slow because items are unclear:** [refine the backlog](product-backlog-refinement.md) during the Sprint. A [Definition of Ready](definition-of-ready.md) is another option. The Scrum Guide does not define one.
- **Work piles up half done:** limit items in progress, for example with the [Kanban Method](../processes/kanban-method.md).
- **Defects come back:** tighten the Definition of Done, and automate the checks it names.

## Hand it to your agent

Save the five templates into `docs/scrum/` in your repository, then paste this to your coding agent.

```text
Set up Scrum working files for this repository. The templates are in docs/scrum/:
product-backlog.md, sprint-backlog.md, definition-of-done.md, sprint-planning.md
and daily-scrum.md. If one is missing, create it: a Product Goal and ordered items;
a Sprint Goal and a board with To do, In progress and Done; a checklist that every
item must pass; a Why, What and How agenda; a 15-minute daily run sheet.

1. Read the README, the build and CI configuration, the test setup and any TODO
   or issue files.
2. In definition-of-done.md, write the real commands for the automated checks.
   If there are no tests, no build or no CI, move that line under "Not yet".
   Keep the lines that a person does, such as checking the item and reviewing the
   change, and add TODO where the person is not named.
3. In product-backlog.md, add up to ten candidate items that you found in the
   repository, each with the file it came from. Mark them "proposed". Do not
   invent a Product Goal, priorities, people or dates: leave TODO for the
   Product Owner.
4. Leave sprint-backlog.md empty. The team fills it in Sprint Planning.
5. Do not ask me questions. End with a list of what a person has to decide or set
   up outside the repository, such as naming the accountabilities and putting the
   events in the calendar.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: daily-scrum.md

```markdown
# Daily Scrum (15 minutes, same time and place)

**Who:** the Developers. A different one leads each day.

Stand in front of the Sprint Backlog.

1. Read the Sprint Goal. (1 minute)
2. Go through the items in progress, the one closest to done first: what moves it next, and who does it? (8 minutes)
3. What stands in the way of the goal, and who takes it on? (4 minutes)
4. Say the plan until tomorrow and update the board. (2 minutes)

Take longer discussions to the people concerned, after the 15 minutes.
```

### File: definition-of-done.md

```markdown
# Definition of Done

An item is done when every line below is true. Work that does not meet it goes back to the Product Backlog.

- [ ] It does what the backlog item says, checked by the way written on the item.
- [ ] Automated tests cover the change and pass. Command: TODO
- [ ] The build and the lint checks pass. Command: TODO
- [ ] A second person has reviewed the change.
- [ ] It is merged into the main branch.
- [ ] User-facing documents say what changed.

## Not yet

Checks we want and cannot do today. Move one up when we can.

- TODO
```

### File: product-backlog.md

```markdown
# Product Backlog

**Product Owner:** TODO (one person)

**Product Goal:** TODO (one sentence: who can do what that they cannot do now)

Items are in order. The top one is next. Only the Product Owner changes the order.

| Order | Item | Why it matters | How we will check it | State |
|---|---|---|---|---|
| 1 | TODO | | | ready to select |
| 2 | TODO | | | needs refining |
| 3 | TODO | | | proposed |
```

### File: sprint-backlog.md

```markdown
# Sprint Backlog

**Sprint:** 1 (start date: TODO, end date: TODO)

**Sprint Goal:** TODO (one sentence: why this Sprint is worth doing)

## Board

| To do | In progress | Done (meets the Definition of Done) |
|---|---|---|
| | | |

## Today

- **Plan until the next Daily Scrum:** TODO
- **In the way, and who is on it:** none

## One change from the last Retrospective

- TODO (what, and who)
```

### File: sprint-planning.md

```markdown
# Sprint Planning (2 hours for a one-week Sprint)

**Who:** the whole Scrum Team. Others may be invited to give advice.

**Bring:** the ordered Product Backlog, the Product Goal, the Definition of Done, who is away this Sprint, and what was finished last Sprint.

| Minutes | Topic | Result |
|---|---|---|
| 20 | **Why** is this Sprint valuable? The Product Owner proposes. | A draft Sprint Goal |
| 40 | **What** can be done? Developers select items and ask questions. | Selected items |
| 50 | **How**? Developers break the first days into tasks of a day or less. | A plan |
| 10 | Read the Sprint Goal aloud and adjust the items to fit it. | A final Sprint Goal |

**Before leaving**

- [ ] The Sprint Goal is one sentence and is written in the Sprint Backlog.
- [ ] Every selected item has a way to check it.
- [ ] Each Developer knows what they start on.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
