# Start rolling-wave planning

Put the whole scope in one plan, detail only what falls inside a chosen horizon, and break down the next block on a fixed cadence.

This page as Markdown: https://process-bible.koeda.me/start/rolling-wave-planning.md

This kit turns one project's plan into a [rolling-wave plan](../processes/rolling-wave-planning.md): detailed near at hand, in blocks further off. The sources are cited on that page.

## Before you start

**Our reading:** do not start until these hold.

- The work runs well past what you can describe in detail today.
- Someone owns the plan and can hold a short session on a fixed day to extend it.
- Whoever reads the dates accepts that later ones are rougher. If a contract needs the whole breakdown at signature, settle that first.

## Smallest version

One plan that holds the whole scope, a stated horizon for detail, and a fixed cadence for breaking down the block that is entering it. NASA's schedule handbook says the total scope of work should be in the schedule even where detail is missing. **Our reading:** a scheduling tool and earned value measures can wait.

## First day

**Our reading:** this order gives a usable plan by the end of a day.

1. Copy the [plan](rolling-wave-planning.md#file-planmd).
2. List the whole scope as blocks, including the work nobody can describe yet.
3. Choose the horizon. NASA says near term is typically six months to a year. A software programme described in a 2018 preprint detailed user stories only two iterations ahead. **Our reading:** a small team can start with four to six weeks.
4. Break the blocks inside the horizon into tasks with an owner and an estimate. NASA recommends tasks of one month or less for most near-term work.
5. Give each later block a rough size, and mark it as a block.
6. Write down the handovers that later blocks need from other teams, even while the blocks stay coarse.
7. Book the planning session.

## First two weeks

**Our reading:** hold the session once in this time, and monthly after that if the horizon is months long. NASA details work monthly as it comes into its near-term window.

1. Run the [wave session](rolling-wave-planning.md#file-wave-sessionmd).
2. Mark what finished, and move the horizon forward.
3. Break down the block that is entering it.
4. Add any detail that is already known about later work. NASA warns against using the method to leave such detail out.
5. Compare the end date with last time, and say what changed it.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Plan](rolling-wave-planning.md#file-planmd): the horizon, the detailed tasks, the later blocks and the handovers.
- [Wave session](rolling-wave-planning.md#file-wave-sessionmd): 45 minutes to roll the horizon forward.

## Signs it is working, signs it is not

**Our reading:** check these after the second session.

| Working | Not working |
|---|---|
| Work entering the horizon gets broken down before it starts | The team reaches a block with no tasks in it |
| Readers can tell a detailed date from a rough one | A block's date is promised as if it were planned |
| Known risks in later work are written next to the block | Surprises appear that someone already knew about |
| Every part of the scope is somewhere in the plan | Later work lives in people's heads |

## What to add next

**Our reading:** add one of these only when its problem appears.

- **The end date depends on links between tasks:** keep a [critical path](critical-path-method.md) through both the tasks and the blocks. NASA says summary tasks should still carry enough definition for that.
- **A backlog holds the near work:** pair the plan with [release planning](../processes/release-planning.md).
- **Cost has to be tracked against the plan:** NASA's earned value handbook keeps far-term work in [planning packages](../processes/earned-value-management.md).

## Hand it to your agent

Save the two templates into `docs/plan/` in your repository, then paste this to your coding agent.

```text
Set up a rolling-wave plan for this repository in docs/plan/. plan.md holds: the
horizon (a date), detailed tasks that fall before it (task, block, owner,
estimate), later blocks that only have a rough size, and handovers needed from
others. wave-session.md is the agenda for moving the horizon forward. If either
file is missing, create it.

1. Read the README, any roadmap, TODO or issue files.
2. In plan.md, replace the examples with the whole scope those files name, and
   say which file each block came from. Nothing named may be left out.
3. Break into tasks only the work that comes first and that the files describe
   well enough. Mark these tasks "proposed". Keep the rest as blocks.
4. Do not invent owners, estimates, sizes or dates: write TODO.
5. Do not ask me questions. End with a list of what people have to decide,
   starting with the horizon and the planning cadence.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: plan.md

```markdown
# Plan

The entries are examples. Replace them with yours.

**Updated:** TODO
**Detailed up to (the horizon):** TODO (date)
**Next wave session:** TODO

## Detailed: before the horizon

| Task | Block | Owner | Estimate (days) | Waits for | State |
|---|---|---|---|---|---|
| Write the sign-in screen | Accounts | TODO | 3 | | not started |
| Send the password reset email | Accounts | TODO | 2 | sign-in screen | not started |

## In blocks: after the horizon

Dates and sizes here are rough. Do not quote them as planned.

| Block | What it covers | Rough size | What we already know | Break down by |
|---|---|---|---|---|
| Payments | Take money online | 6 weeks | The provider is not chosen | TODO |
| Reporting | Monthly figures for owners | 3 weeks | | TODO |

## Handovers from others

| What we need | From whom | For which block | Needed by |
|---|---|---|---|
| Access to a payment test account | Finance | Payments | TODO |
```

### File: wave-session.md

```markdown
# Wave session (45 minutes)

| Minutes | What happens |
|---|---|
| 10 | Mark finished tasks. Carry unfinished ones forward with a new estimate |
| 5 | Move the horizon date forward |
| 20 | Break the block that is now inside the horizon into tasks, with the people who will do them |
| 5 | Update later blocks: new knowledge, new risks, new or dropped scope |
| 5 | Compare the end date with last time and note what changed it |

**Changed since the last session:** TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
