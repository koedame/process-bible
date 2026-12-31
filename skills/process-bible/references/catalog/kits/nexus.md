# Start Nexus

Three or more Scrum Teams on one backlog, an Integration Team and a daily check for integration trouble.

This page as Markdown: https://process-bible.koeda.me/start/nexus.md

This kit starts [Nexus](../processes/nexus.md) for about three to nine [Scrum](../processes/scrum.md) teams on one product. It follows version 1.0 of the Nexus Guide, from July 2015, as the Nexus page does. Check the current guide before you rely on a rule.

## Before you start

Unless a line names the guide, these conditions are **Our reading**.

- The guide describes Nexus for about three to nine Scrum Teams on one Product Backlog. Your teams share one, or can be put on one.
- Their work has to fit together in one product. Without shared work, there is nothing to integrate.
- There is one environment where all the teams' work can run together, or someone can build it this month.

## Smallest version

The guide says that its roles, artifacts, events and rules cannot be changed, and that using only parts is not Nexus. It adds these to Scrum:

- A Nexus Integration Team: a Product Owner, a Scrum Master and integration members.
- A Nexus Sprint Backlog and one shared Definition of Done for the Integrated Increment.
- Refinement across teams, and events for planning, a daily check, review and retrospective.

## First day

**Our reading:** this order fits one day with a few people from each team.

1. Name the Product Owner, and the members of the Integration Team. Give that work priority over their other work.
2. Put all items into one Product Backlog.
3. Write the shared [Definition of Done](nexus.md#file-definition-of-donemd).
4. Refine the next items together and record which team takes each and what it depends on, in the [Nexus Sprint Backlog](nexus.md#file-sprint-backlogmd).
5. Set up one shared build or environment, or name who will.

## First two weeks

1. Plan the Sprint together, and keep dependencies visible on the board.
2. **Our reading:** every team integrates into the shared environment at least daily.
3. Each day, hold the [Nexus Daily Scrum](nexus.md#file-daily-scrummd) before the teams' own Daily Scrums. Representatives take integration issues back to their teams.
4. At the end, hold one Nexus Sprint Review of the Integrated Increment.
5. Run the [retrospective](nexus.md#file-retrospectivemd) and ask what was left undone and why.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layout of these files, including their columns and agendas, is ours.

- [Nexus Sprint Backlog](nexus.md#file-sprint-backlogmd): items, teams and dependencies.
- [Definition of Done](nexus.md#file-definition-of-donemd): for the Integrated Increment.
- [Nexus Daily Scrum](nexus.md#file-daily-scrummd): the daily integration check.
- [Nexus Retrospective](nexus.md#file-retrospectivemd): three parts, from shared issues to actions.

## Signs it is working, signs it is not

**Our reading:** check these at the second retrospective.

| Working | Not working |
|---|---|
| The product runs as a whole before the Review | Parts are first joined in the last days |
| Teams fix their own integration faults | The Integration Team does all the merging |
| A dependency is known before the item is taken | A team is blocked mid-Sprint by work nobody mentioned |
| The daily check ends with named follow-ups | It has become a status report |

## What to add next

**Our reading** of where to go next:

- Automate the integration and the tests first. The meetings report faults and do not prevent them.
- Reduce a recurring dependency by moving work or skills between teams.

## Hand it to your agent

Save the four templates into `docs/nexus/`, then paste this.

```text
Set up Nexus working files in docs/nexus/. The templates are sprint-backlog.md,
definition-of-done.md, daily-scrum.md and retrospective.md. If one is missing, create it: a board
of items with team and dependencies; a shared checklist for the Integrated Increment; a daily
integration check run sheet; a three-part retrospective.

1. Read the README, CI configuration, test setup and directory layout.
2. In definition-of-done.md, write the real commands that build and test the whole product. Under
   "Not yet", list what the repository cannot do, such as running all parts together.
3. Write docs/nexus/integration.md: how the parts are built together today, which directories look
   like they depend on each other (cite the import or config that shows it), and what is missing
   for daily integration.
4. Do not invent teams, people or priorities; write TODO. Change no file outside docs/nexus/.
   Do not ask questions.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: daily-scrum.md

```markdown
# Nexus Daily Scrum

**Who:** a representative from each team.
**When:** daily, before the teams' own Daily Scrums.

1. Did yesterday's work integrate? Show the latest build result.
2. What is broken or conflicting between teams?
3. Which new dependencies did anyone find?
4. For each: which team takes it back to its Daily Scrum, and who is the contact?

Solve nothing long here. The people concerned talk afterward.
```

### File: definition-of-done.md

```markdown
# Definition of Done for the Integrated Increment

All teams follow it.

- [ ] The work of all teams is in one shared line.
- [ ] The whole product builds from that line.
- [ ] Tests that cross team boundaries pass.
- [ ] It runs in a shared environment where people can try it.

## Not yet

-
```

### File: retrospective.md

```markdown
# Nexus Retrospective

## 1. Representatives: shared issues

What affected more than one team?

## 2. Each team: in its own retrospective

Which shared issues did we see, and what will we do about them?

## 3. Representatives: actions

| Issue | Action | Who | Look again on |
|---|---|---|---|
| | | | |

What was left undone this Sprint, and why?
```

### File: sprint-backlog.md

```markdown
# Nexus Sprint Backlog

**Sprint goal for the product:**

| Item | Team | Needs first (item or team) | State |
|---|---|---|---|
| | | | To do / In progress / Integrated / Done |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
