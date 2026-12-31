# Starting Research-Plan-Implement

Three stage prompts, a research file and a plan file, tried on one change in code that someone on the task knows.

This page as Markdown: https://process-bible.koeda.me/start/research-plan-implement.md

This kit runs [Research-Plan-Implement](../processes/research-plan-implement.md) on one change in an existing codebase. The method and its limits are HumanLayer's account, cited on that page.

## Before you start

- A change in existing code that is too large or unclear for one session. The author says the approach probably is not right for most teams.
- At least one person who knows that part of the code. The author says you probably need an expert.
- A budget. The author's text reports a team of three averaging about $12,000 a month on Opus.

**Our reading:** start from a clean working tree, and set a spending limit with your model provider.

## Smallest version

Three sessions: research written to a file, a plan written to a file, then implementation that starts from the plan. A person reads the research and the plan. **Our reading:** if nobody reads them, the stages only carry mistakes forward.

## First day

**Our reading:** pick a change whose answer you roughly know, so that you can judge the research.

1. Copy the [three prompts](research-plan-implement.md#file-promptsmd).
2. Start a new session and run the research prompt. It writes a file from [research.md](research-plan-implement.md#file-researchmd).
3. Read the research. If it is wrong, discard it, say what it missed and run it again.
4. Start a new session with the research file and run the plan prompt, using [plan.md](research-plan-implement.md#file-planmd).
5. Read the plan and correct the steps, files and checks.

## First two weeks

**Our reading:** judge the method on a few changes before making it a rule.

1. Implement the first plan phase by phase, running each phase's check.
2. For a long task, write progress into the plan and start a new session from it. The author aims to keep the context window about 40% to 60% full.
3. Put the plan in the pull request, so the reviewer can read it first.
4. Try two more changes. Note for each where a person caught an error: research, plan or code.
5. Decide which changes are too small for this, and do those directly.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Stage prompts](research-plan-implement.md#file-promptsmd): one for each stage.
- [research.md](research-plan-implement.md#file-researchmd): files, flow and likely cause.
- [plan.md](research-plan-implement.md#file-planmd): phases, files, checks and progress.

## Signs it is working, signs it is not

**Our reading:** check after the third change.

| Working | Not working |
|---|---|
| You reject or correct research sometimes | Research is accepted unread |
| The plan is quicker to review than the diff | The plan is as long as the diff |
| A new session continues from the file | It has to read everything again |
| Errors are caught in research or plan | They appear after implementation |

The author reports a failed attempt to remove Hadoop dependencies from parquet-java, where research did not go deep enough.

## What to add next

**Our reading:** change one thing at a time.

- **Research keeps missing the same area:** write a short note about that area and give it to the research stage.
- **The window still fills:** make phases smaller.
- **Instructions repeat across tasks:** see [context engineering](../processes/context-engineering.md).

## Hand it to your agent

Copy `research.md`, `plan.md` and `prompts.md` into `thoughts/_templates/`. Write your task in the last line, then paste this as the research stage.

```text
Research one task. Do not plan a solution and do not change code. The templates are
in thoughts/_templates/: research.md, plan.md and prompts.md. If one is missing,
say so and stop.

1. Read the code involved in the task in my last line: where it starts, what it
   calls, what tests cover it.
2. Write thoughts/<short-task-name>/research.md from research.md. Give a file and
   line for each statement. Separate what you read from what you infer.
3. Keep it short enough to review: include what the planner needs, not a log of
   your search.
4. Create or change no other file. Do not ask me questions; list what you could
   not find out. Then stop.

The task:
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: plan.md

```markdown
# Plan: <task>

Research: research.md

## Result wanted

## Not doing

## Phases

| Phase | Files | Exact change | Verified by |
|---|---|---|---|

## Progress

| Phase | Done on | Check result | Differences from the plan |
|---|---|---|---|
```

### File: prompts.md

````markdown
# Stage prompts

Start each stage in a new session.

## Research

```text
Research this task and change no code: <task>.
Write thoughts/<task>/research.md in the shape of thoughts/_templates/research.md,
with a file and line for each statement. Then stop.
```

## Plan

```text
Read thoughts/<task>/research.md. Write thoughts/<task>/plan.md in the shape of
thoughts/_templates/plan.md: phases, exact files, and how each phase is verified.
Change no code. Then stop.
```

## Implement

```text
Read thoughts/<task>/plan.md. Do the first phase that is not done, and run its
check. Record the result under Progress in the plan. If the code does not match the
plan, stop and say how. Stop after one phase.
```
````

### File: research.md

```markdown
# Research: <task>

- Date and commit:

## The task as understood

## Files involved

| File and lines | What it does here |
|---|---|

## How it flows today

## Likely cause, or where the change belongs

Say how sure you are and why.

## Existing tests

## Not found out
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
