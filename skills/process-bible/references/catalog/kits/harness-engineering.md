# Start harness engineering

Log the mistakes a coding agent makes, fix each with an instruction, a tool or a check, and see whether it comes back.

This page as Markdown: https://process-bible.koeda.me/start/harness-engineering.md

This kit sets up [harness engineering](../processes/harness-engineering.md) in one repository: an instruction file, one command that runs the checks, and a log of mistakes. The process page gives the sources.

## Before you start

**Our reading:** you need all three.

- A coding agent that you already use in this repository.
- At least one check that runs from the command line, such as tests, a linter or a type checker.
- One person who decides whether a result is wrong.

## Smallest version

Mitchell Hashimoto's account is that when an agent makes a mistake, you change its instructions or tools so that the mistake does not come back. **Our reading:** the minimum is a mistake you observed, one change in the repository that answers it, and a later look at whether it recurred.

## First day

**Our reading:** this fits in one day.

1. Copy [AGENTS.md](harness-engineering.md#file-agentsmd) to the repository root. If your agent reads another file name, use that one. Fill in the commands and leave the mistakes section empty.
2. Copy [check.sh](harness-engineering/check.sh) to `scripts/check.sh`, put your real commands in it and run it until it passes.
3. Copy [mistakes.md](harness-engineering.md#file-mistakesmd) to `docs/mistakes.md`.
4. Give the agent a small real task. Write down each thing it got wrong.
5. Fix one of them, in this order of preference: a test or lint rule, a script the agent can run, a line in the instruction file.

Hashimoto reports using the instruction file for simple things, such as wrong commands, and building tools such as screenshot scripts or filtered test runs.

## First two weeks

**Our reading:** work in this order.

1. After each task, add the mistakes you saw to the log. Fix the ones you expect to see again.
2. Run the cheap checks close to the change. Birgitta Böckeler's article advises running checks as early as their cost allows.
3. Tell the agent about every script you add, in the instruction file.
4. When a logged mistake comes back, do not add a second sentence that says the same thing. Turn the rule into a check, or make the instruction concrete.
5. At the end, read the instruction file from the top and delete lines that no longer matter.

A 2026 study found that context files added inference cost without a general gain in task success, and that repository overviews did not help. It studied Python tasks. **Our reading:** keep the file to commands and observed mistakes.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [AGENTS.md](harness-engineering.md#file-agentsmd): commands, limits and a section for observed mistakes.
- [check.sh](harness-engineering/check.sh): one command that runs every check and fails if any fails.
- [mistakes.md](harness-engineering.md#file-mistakesmd): what went wrong, what changed, whether it came back.

## Signs it is working, signs it is not

**Our reading:** look at the log after two weeks.

| Working | Not working |
|---|---|
| Most fixed mistakes have not come back | The same row is logged again and again |
| Several fixes are tests, rules or scripts | Every fix is one more line of prose |
| The agent runs the check command before it reports | A person finds failures the check would have caught |
| Lines get removed as well as added | The instruction file only grows |

## What to add next

**Our reading:** add one when the log asks for it.

- **Behavior is wrong but checks pass:** write the test first, as in [Test-Driven Development](../processes/test-driven-development.md). Böckeler calls functional behavior the hard part.
- **The agent misunderstands the task:** write what you want before the work starts. Checks do not reliably catch this.
- **The session fills with irrelevant material:** see [context engineering](../processes/context-engineering.md).

## Hand it to your agent

Paste this to your coding agent in the repository. Branch protection and required CI checks are settings that a person makes on your Git hosting service.

```text
Set up a harness for coding agents in this repository.

1. Read the README, the build and CI configuration and the test setup.
2. Create scripts/check.sh: a shell script that starts with "set -eu" and runs the
   test, lint and type-check commands that this repository already has, one per line.
   Do not add tools or dependencies. If there is no such command, make the script
   print "no checks configured" and exit 1. Make it executable and run it. If you cannot
   make a file executable, leave it as it is and tell me the command to run.
3. Create AGENTS.md at the root, under 40 lines, with these sections: Commands (the
   real ones, including scripts/check.sh), Before you report (run scripts/check.sh and
   say what it printed), Do not (only limits that the repository itself states, or TODO),
   and Mistakes to avoid (empty). Do not write an overview of the code.
4. If AGENTS.md or scripts/check.sh already exists, do not overwrite it. Show what you
   would add instead.
5. Create docs/mistakes.md with a table: Date, What the agent did, What we changed,
   Came back?
6. Do not ask me questions. End with the result of scripts/check.sh and a list of what
   a person has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: AGENTS.md

```markdown
# Instructions for coding agents

## Commands

- Install: TODO
- Run all checks: `scripts/check.sh`
- Run one test: TODO

## Before you report

Run `scripts/check.sh`. Say what it printed. If it fails and you cannot fix it, say so; do not call the task done.

## Do not

- Do not delete or skip a failing test to make the checks pass.
- Do not change files outside the task you were given. Name what else you noticed.

## Mistakes to avoid

Add a line only after an agent made the mistake here. Say what to do instead.

- (none yet)
```

### File: mistakes.md

```markdown
# Agent mistakes

One row per mistake seen. "What we changed" names the test, rule, script or instruction line.

| Date | What the agent did | What we changed | Came back? |
|---|---|---|---|
|  |  |  |  |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
