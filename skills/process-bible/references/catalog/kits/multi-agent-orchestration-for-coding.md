# Start with parallel coding agents

A review from several angles first, then a few self-contained tasks with their own files and one-at-a-time review.

This page as Markdown: https://process-bible.koeda.me/start/multi-agent-orchestration-for-coding.md

This kit starts [multi-agent orchestration](../processes/multi-agent-orchestration-for-coding.md) with a few workers. The sources on that page disagree about whether to do this at all.

## Before you start

**Our reading:** you need all three.

- One agent already does useful work in this repository, and its changes get reviewed.
- Checks that run without a person.
- Work that splits into parts which do not share files or wait for each other.

For sequential work, edits to one file or many dependencies, Anthropic's guide to agent teams says one session or subagents work better.

## Smallest version

**Our reading:** two or more agents with separate written tasks, one place where results come together, and a person who reviews them one at a time.

## First day

The guide says to begin with work that writes no code. **Our reading:** the rest of this order is one way to do that.

1. Choose one question worth several views, such as reviewing a pull request for security, performance and test coverage.
2. Write one [brief](multi-agent-orchestration-for-coding.md#file-briefmd) for each worker.
3. Start the workers with your tool's own feature, or in separate sessions.
4. Read every report. Note which findings were wrong or repeated.
5. Note the tokens used. Teams use significantly more than one session.

## First two weeks

1. **Our reading:** move to code once the reports are useful. Fill in the [task sheet](multi-agent-orchestration-for-coding.md#file-tasksmd) with a separate set of files for each task.
2. Start with few workers. The guide suggests three to five for most workflows. **Our reading:** two is enough to begin.
3. **Our reading:** give each worker its own branch or worktree, so that one cannot overwrite another.
4. Watch progress and redirect a worker that drifts, as the guide advises.
5. Merge one change at a time with the [merge checklist](multi-agent-orchestration-for-coding.md#file-merge-checklistmd). **Our reading:** start no new task while unreviewed changes wait.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [tasks.md](multi-agent-orchestration-for-coding.md#file-tasksmd): tasks, owned files and state.
- [brief.md](multi-agent-orchestration-for-coding.md#file-briefmd): what one worker is told.
- [merge-checklist.md](multi-agent-orchestration-for-coding.md#file-merge-checklistmd): checks before a result is joined.

## Signs it is working, signs it is not

**Our reading:** look after a week.

| Working | Not working |
|---|---|
| Workers finish without asking about each other | Workers edit the same files |
| Review keeps up with output | Changes queue for review |
| Combined results pass the checks | Each part passes and the whole fails |
| The extra tokens bought something you can name | One agent would have done it as well |

## What to add next

**Our reading:** add a lead or planner only when splitting the work by hand is the slow part. Cursor reports planner and worker roles with a judge on very long runs; that is its own experiment. To run one task after another instead, see the [Ralph loop](../processes/ralph-loop.md).

## Hand it to your agent

Paste this with your goal in the last line. It plans the split and stops before any worker starts.

```text
Plan how to split the goal in my last line among parallel coding agents. Do not write
product code and do not start any agent.

1. Read the repository.
2. Write docs/agents/tasks.md: a table with Task, Files it may change, Depends on,
   Done when. Two tasks must not change the same file. If the goal cannot be split that
   way, say so and give one task.
3. Write one file docs/agents/brief-N.md per task with the headings Goal, Files you own,
   Do not touch, Context to read, Done when, Report back. Each brief must be usable by
   an agent that has seen nothing else.
4. Do not ask me questions. End with the order to merge in and what a person must check.

The goal:
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: brief.md

```markdown
# Worker brief

**Goal:** (one deliverable, in one or two sentences)

**Files you own:** (change only these)

**Do not touch:** (shared interfaces, other tasks' files)

**Context to read:** (paths; say what was already tried or ruled out)

**Done when:** (a command that passes, or a document with named contents)

**Report back:** what changed, what you ran and what it printed, what is unfinished, and any assumption about another task.
```

### File: merge-checklist.md

```markdown
# Before joining one worker's result

- [ ] It changed only the files the task owns.
- [ ] A person has read the diff.
- [ ] The checks pass on the main branch with this change applied, not only on the worker's branch.
- [ ] Its assumptions about other tasks are true.
- [ ] The task sheet is updated.
```

### File: tasks.md

```markdown
# Tasks

No two open tasks may own the same file.

| Task | Owner | Files it may change | Depends on | Done when | State |
|---|---|---|---|---|---|
| 1 |  |  | none |  | open |
| 2 |  |  | none |  | open |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
