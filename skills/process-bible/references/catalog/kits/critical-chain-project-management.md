# Start Critical Chain on one project

List tasks and resources, find the critical chain, move safety time into buffers and watch their use.

This page as Markdown: https://process-bible.koeda.me/start/critical-chain-project-management.md

This kit plans one project with [Critical Chain Project Management](../processes/critical-chain-project-management.md). What the kit takes from a master's thesis and other studies is cited on that page.

## Before you start

**Our reading** applies to these conditions except where one names a source.

- A project with a fairly fixed scope and one end date.
- People on the chain can work on one task at a time.
- A manager who will not treat a half-odds estimate as a promise.
- A 2003 review advises care before dropping conventional techniques, so keep those you rely on.

## Smallest version

A thesis describes these parts: estimates cut to even odds, a chain that counts resource limits, a project buffer, feeding buffers and watching their use.

**Our reading:** a spreadsheet is enough. A plan with shorter estimates and no buffer watched is only a tighter schedule.

## First day

**Our reading:** this order is ours.

1. Explain to the team that about half of tasks will run over their new estimate, and that this is expected.
2. List tasks, what each depends on and who does it in the [task list](critical-chain-project-management.md#file-task-listmd).
3. For each, write a cautious estimate and an even-odds estimate.

## First two weeks

**Our reading:** the steps in this section are ours.

1. Lay out the tasks so that nobody does two at once. The longest chain, counting both dependencies and shared people, is the critical chain.
2. Add a project buffer after it, and a feeding buffer where each side chain joins it. A thesis cites a 1999 rule of half the chain's duration for the project buffer; treat that as a starting point.
3. Note who must be warned before each critical task.
4. Start work. Twice a week, update remaining durations and the [buffer report](critical-chain-project-management.md#file-buffer-reportmd).
5. Act by thirds, for example: watch in the first, prepare a recovery plan in the second, carry it out in the third.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Task list](critical-chain-project-management.md#file-task-listmd): tasks, estimates, resources and chain.
- [Buffer report](critical-chain-project-management.md#file-buffer-reportmd): use of each buffer against progress.

## Signs it is working, signs it is not

**Our reading:** check these after two weeks.

| Working | Not working |
|---|---|
| Early finishes are handed on at once | Tasks finish exactly on the estimate |
| People say when they will run over | Overruns appear on the due day |
| Critical tasks have one owner at a time | The same person is pulled onto other work |
| Buffer use leads to a decision | The buffer is read and nothing changes |

## What to add next

**Our reading:** add one when you need it.

- **Several projects share people:** stagger their starts around the busiest resource, an idea from the [Theory of Constraints](../processes/theory-of-constraints.md).
- **A view of the task network before resources:** the [Critical Path Method](../processes/critical-path-method.md).

## Hand it to your agent

Save the two templates into `docs/ccpm/` in your repository, then paste this to your coding agent.

```text
Draft a Critical Chain plan for the next piece of work in this repository. Work
in docs/ccpm/ with task-list.md (ID, task, depends on, who, cautious estimate,
even-odds estimate, chain) and buffer-report.md (date, buffer, size, used,
chain completed, zone, action). Keep existing files and headings.

1. Read the README, roadmap, TODO and issue files and the change history.
2. In task-list.md, list the tasks the repository describes as not done, each
   with its source file and the dependencies you can justify.
3. Leave who, both estimates, the buffers and dates as TODO. Do not invent
   them. Leave buffer-report.md with its header.
4. Do not ask me questions. End with what the team has to estimate and decide,
   and how to find the critical chain once they have.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: buffer-report.md

```markdown
# Buffer report

Zones by share of the buffer used: first third, watch. Second third, plan a recovery. Last third, act.

| Date | Buffer | Size (days) | Used (days) | Share of chain completed | Zone | Action, who |
|---|---|---|---|---|---|---|
| TODO | Project | TODO | TODO | TODO | TODO | TODO |
```

### File: task-list.md

```markdown
# Task list

| ID | Task | Depends on | Who | Cautious estimate (days) | Even-odds estimate (days) | Chain (critical or feeding) |
|---|---|---|---|---|---|---|
| 1 | TODO | none | TODO | TODO | TODO | TODO |
| 2 | TODO | 1 | TODO | TODO | TODO | TODO |

| Buffer | Protects | Size (days) |
|---|---|---|
| Project | The end date | TODO |
| Feeding 1 | The point where a side chain joins | TODO |

| Critical task | Warn whom | How long before |
|---|---|---|
| TODO | TODO | TODO |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
