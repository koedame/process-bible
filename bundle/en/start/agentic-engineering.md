---
type: Starter Kit
title: Starting agentic engineering
description: An instruction file, a task brief and a pre-commit checklist for working with a coding agent while staying responsible for the result.
x-pb-id: agentic-engineering
x-pb-process: agentic-engineering
x-pb-reviewed: 2026-12-27
---
This kit starts [agentic engineering](../processes/agentic-engineering.md) in one repository with one agent. What Simon Willison and Andrej Karpathy write about it is cited on that page.

## Before you start

- Tests that an agent can run. Willison lists automated testing among the practices that agents reward.
- A person on the task who can read the code and judge it.

**Our reading:** you also need these.

- Version control with a clean working tree, so that any run can be thrown away.
- An agent environment without production access or secrets it does not need.

## Smallest version

**Our reading:** drop any of these and nobody is checking the work.

- A task stated in writing, with how the result will be checked.
- A plan read by a person before large changes.
- A diff and test changes read by a person before commit.
- A lesson written into the instructions or tooling when the agent goes wrong.

## First day

**Our reading:** one small real task is enough for the first day.

1. Copy [AGENTS.md](agentic-engineering/AGENTS.md) into the repository root, or merge it into the instruction file your tool reads.
2. Write the real build, test and lint commands into it. Run each yourself.
3. Break a test on purpose and confirm that the test command fails.
4. Set what the agent may run without asking, and what it may never do.
5. Write a [task brief](agentic-engineering/task.md) for a change you know how to judge.
6. Ask for a plan, correct it, let the agent implement, and go through the [pre-commit checklist](agentic-engineering/before-commit.md).

## First two weeks

**Our reading:** widen only what you can still review.

1. Give the agent one task at a time.
2. After each surprise, add one line to the instruction file, or better, a test or a check that would catch it.
3. Try test-first on a bug: have the agent write a failing test, read it, then ask for the fix.
4. Notice which kinds of task come back right and which do not, and write that down.
5. Only then run a second agent, in its own worktree.

## Templates

- [AGENTS.md](agentic-engineering/AGENTS.md): commands, limits and what has been learned.
- [Task brief](agentic-engineering/task.md): what to change, what not to touch and how to check it.
- [Pre-commit checklist](agentic-engineering/before-commit.md): what the person reads before the commit.

## Signs it is working, signs it is not

**Our reading:** check these at the end of the second week.

| Working | Not working |
|---|---|
| You can explain every committed change | Diffs are approved by their length |
| The instruction file grew from real mistakes | The same mistake is corrected in chat again |
| Test changes are read | Tests were weakened to pass |
| A bad run is thrown away | A bad run is patched for an afternoon |
| You stop when tired | Three sessions wait for review |

Willison writes that he spends a lot of time on code review, and that running several agents at once is effective and mentally exhausting.

## What to add next

**Our reading:** add these when the first habit holds.

- [Test-Driven Development](../processes/test-driven-development.md), when changes need a tighter check.
- [Context engineering](../processes/context-engineering.md), when the instruction file grows too long to help.
- [Harness engineering](../processes/harness-engineering.md), when the same class of mistake returns.

## Hand it to your agent

Copy the three templates: `AGENTS.md` to the repository root, the other two into `docs/agent/`. Then paste this.

```text
Adapt the agent working files to this repository: AGENTS.md at the root, and
docs/agent/task.md and docs/agent/before-commit.md. If one is missing, say so and
stop.

1. Read the README, the package or build files, the CI configuration and the
   tests.
2. In AGENTS.md, fill in the commands. Run each command that only builds, tests or
   lints. Write next to it "passes", "fails" or "not run" with the reason. Where
   there is no such command, write "none".
3. Fill in the project notes with facts a newcomer would get wrong, each with the
   file that shows it. No general advice.
4. Do not change source code, tests or CI. Do not install anything globally. Leave
   task.md and before-commit.md as they are.
5. Read and write only inside this repository. Do not look at environment
   variables, home directory files or anywhere else for credentials.
6. Do not ask me questions. End with the missing checks, and remind me to decide
   what the agent may run without asking and which secrets to keep out of its reach.
```
