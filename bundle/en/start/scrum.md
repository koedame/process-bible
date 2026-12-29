---
type: Starter Kit
title: Starting Scrum
description: One product team, one-week Sprints and five templates, from the first backlog to the end of the second Sprint.
x-pb-id: scrum
x-pb-process: scrum
x-pb-reviewed: 2026-12-27
---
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
2. The Product Owner writes one Product Goal and about ten items toward it in the [Product Backlog](scrum/product-backlog.md), most valuable first. Only the top three or four need detail.
3. Together, write the [Definition of Done](scrum/definition-of-done.md). List what the team can do today for every item, such as running the tests and getting a review. Leave out what nobody will do.
4. Choose a one-week Sprint and the weekday it starts.
5. Put two Sprints of events in the calendar, and invite the people who will use the result to both Sprint Reviews.
6. Hold the first Sprint Planning.

## First two weeks

Run two one-week Sprints back to back. The guide has a new Sprint start as soon as the one before it ends.

### The Sprint

Hold the end date. Return unfinished work to the Product Backlog and order it again. The guide says that during the Sprint the team makes no change that endangers the Sprint Goal, and may renegotiate scope with the Product Owner as it learns more. Only the Product Owner may cancel a Sprint.

**Our reading:** judge the length after three or four Sprints, and change it only between Sprints.

### Sprint Planning

Use the [Sprint Planning agenda](scrum/sprint-planning.md). It follows the guide's three topics: why this Sprint is valuable, what can be done and how.

1. Before the meeting, the Product Owner puts the top of the backlog in order.
2. Agree the Sprint Goal in one sentence. The guide requires it before the event ends.
3. The Developers select items through discussion with the Product Owner, as the guide describes.
4. **Our reading:** break the first few days into tasks of a day or less, and leave the rest rougher.
5. Record the goal, the items and the tasks in the [Sprint Backlog](scrum/sprint-backlog.md).

The guide allows at most eight hours for a one-month Sprint, usually less for a shorter one. **Our reading:** give a one-week Sprint two hours.

### Daily Scrum

The guide sets it at 15 minutes, at the same time and place on every working day. The Developers choose the format; the [run sheet](scrum/daily-scrum.md) is one that starts from the Sprint Goal and the items in progress. It ends with a plan for the next day.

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

- [Product Backlog](scrum/product-backlog.md): the Product Goal and the ordered items.
- [Sprint Backlog](scrum/sprint-backlog.md): the Sprint Goal, a three-column board and the day's plan.
- [Definition of Done](scrum/definition-of-done.md): a first list to cut down or add to.
- [Sprint Planning agenda](scrum/sprint-planning.md): the three topics, with time for each.
- [Daily Scrum run sheet](scrum/daily-scrum.md): four steps in 15 minutes.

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
