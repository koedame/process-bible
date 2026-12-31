# Starting agentic engineering

An instruction file, a task brief and a pre-commit checklist for working with a coding agent while staying responsible for the result.

This page as Markdown: https://process-bible.koeda.me/start/agentic-engineering.md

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

1. Copy [AGENTS.md](agentic-engineering.md#file-agentsmd) into the repository root, or merge it into the instruction file your tool reads.
2. Write the real build, test and lint commands into it. Run each yourself.
3. Break a test on purpose and confirm that the test command fails.
4. Set what the agent may run without asking, and what it may never do.
5. Write a [task brief](agentic-engineering.md#file-taskmd) for a change you know how to judge.
6. Ask for a plan, correct it, let the agent implement, and go through the [pre-commit checklist](agentic-engineering.md#file-before-commitmd).

## First two weeks

**Our reading:** widen only what you can still review.

1. Give the agent one task at a time.
2. After each surprise, add one line to the instruction file, or better, a test or a check that would catch it.
3. Try test-first on a bug: have the agent write a failing test, read it, then ask for the fix.
4. Notice which kinds of task come back right and which do not, and write that down.
5. Only then run a second agent, in its own worktree.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [AGENTS.md](agentic-engineering.md#file-agentsmd): commands, limits and what has been learned.
- [Task brief](agentic-engineering.md#file-taskmd): what to change, what not to touch and how to check it.
- [Pre-commit checklist](agentic-engineering.md#file-before-commitmd): what the person reads before the commit.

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

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: AGENTS.md

```markdown
# Working in this repository

## Commands

- Install:
- Build:
- Test:
- Lint and types:

## How to work

- For a change that touches more than one file, propose a plan and wait.
- Do the task in the brief and nothing else. Mention other problems instead of fixing them.
- Run the tests and lint commands before saying you are done, and show what they printed.
- If something could not be run or checked, say so.

## Do not

- Edit, skip or delete a test to make it pass.
- Commit, push or deploy unless asked.
- Read or print secrets.
- Delete files you did not create without asking.

## Project notes

Facts a newcomer would get wrong.

## Learned from mistakes

One line each, with the date. Delete a line when a test or check now covers it.
```

### File: before-commit.md

```markdown
# Before commit

- [ ] I read the whole diff.
- [ ] I read the changes to tests, and none got weaker.
- [ ] I ran the checks, or saw their output from this state of the code.
- [ ] I tried the changed behavior myself where a test cannot.
- [ ] No new dependency, network call or permission that I did not expect.
- [ ] No secret or personal data in the diff.
- [ ] I can explain the change without the chat in front of me.
- [ ] What went wrong on the way is written into AGENTS.md or a check.
```

### File: task.md

```markdown
# Task: <one line>

## Why

## Change

What should be different for a user or caller when this is done.

## Leave alone

Files, interfaces or behavior that must not change.

## Check

The commands to run, and what to try by hand.

## Context

Where to start reading, and decisions already made.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
