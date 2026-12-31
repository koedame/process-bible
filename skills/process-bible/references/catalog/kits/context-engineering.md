# Start context engineering

A short instruction file, rules that load only where they apply, a check the agent can run and a log that shows what helped.

This page as Markdown: https://process-bible.koeda.me/start/context-engineering.md

This kit sets up [context engineering](../processes/context-engineering.md) for a coding agent in one repository. The process page gives the sources.

## Before you start

**Our reading:** you need all three.

- A coding agent that reads a project instruction file.
- A command that shows whether a change works.
- A few tasks of the kind you actually give the agent, to compare before and after.

## Smallest version

Claude Code's documentation advises keeping the project instruction file short and limited to what the code cannot show, and giving the agent a check it can run. **Our reading:** also compare one task with and without what you added, or you do not know that it helped.

## First day

**Our reading:** this fits in one day.

1. Give the agent a real task before you add anything. Note what it did not know in [context-log.md](context-engineering.md#file-context-logmd).
2. Copy [instructions.md](context-engineering.md#file-instructionsmd) to the file your agent reads. Fill in only what the agent cannot find by reading the repository.
3. Name the check command there, and run it yourself once.
4. Repeat the task from the same starting commit in a new session. Note the difference.
5. Delete any line that made no difference and that you would not miss. One run is weak evidence, so keep lines that guard against costly mistakes.

## First two weeks

**Our reading:** work in this order.

1. Clear the context between unrelated tasks, as Claude Code's documentation advises.
2. When you have corrected the same thing twice, write it down. The documentation gives that as a sign that a line is worth adding.
3. Move a rule that matters in one folder only into a rule file or instruction file scoped to that folder. Use your tool's documentation for the format.
4. Send large reads to a subagent if your tool has them, so that only a summary comes back.
5. A rule that must have no exception does not belong in prose alone. Claude Code's documentation puts such rules in hooks. A test or CI check serves the same end.
6. At the end, read the instruction file from the top and cut what is stale or obvious.

Birgitta Böckeler advises building up rules gradually. A 2026 study found that context files did not generally raise task success and added inference cost, and that repository overviews did not help.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [instructions.md](context-engineering.md#file-instructionsmd): commands, what the code cannot show and pointers to scoped rules.
- [context-log.md](context-engineering.md#file-context-logmd): what was missing, what you added and whether it changed the result.

## Signs it is working, signs it is not

**Our reading:** look after two weeks.

| Working | Not working |
|---|---|
| You repeat fewer corrections | The same explanation is typed into each session |
| The file stays about the same size as lines come and go | It only grows |
| Each line can be traced to a task that needed it | Lines were copied from someone else's setup |
| The agent runs the check before it reports | It reports success that the check would refute |

## What to add next

**Our reading:** add one when the log asks for it.

- **Mistakes keep returning despite the file:** turn them into checks and tools, as in [harness engineering](../processes/harness-engineering.md).
- **One task needs research before any change:** see [Research-Plan-Implement](../processes/research-plan-implement.md).
- **A procedure is needed only now and then:** put it in a skill or a separate document that the agent loads on demand.

## Hand it to your agent

Paste this to your coding agent in the repository.

```text
Prepare the context that coding agents load in this repository.

1. Read the README, the build and CI configuration, the test setup and any existing
   instruction files.
2. Create AGENTS.md at the root, under 30 lines, with these sections: Commands (real
   ones only, or TODO), What the code does not show (only facts written down somewhere
   in the repository that a reader of the code would miss, each with its source file,
   or TODO), and Rules for one folder (a list of pointers, or "none yet"). Do not
   write an overview of the code.
3. If AGENTS.md or another instruction file already exists, do not overwrite it.
   List the lines you would add or remove, with the reason.
4. Create docs/context-log.md with a table: Date, Task, What the agent lacked,
   What we added, Did the result change?
5. Do not ask me questions. End with the commands you could not verify and the facts
   a person should add.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: context-log.md

```markdown
# Context log

| Date | Task | What the agent lacked | What we added or removed | Did the result change? |
|---|---|---|---|---|
|  |  |  |  |  |
```

### File: instructions.md

```markdown
# Instructions for coding agents

## Commands

- Check a change: TODO
- Run one test: TODO

## What the code does not show

Decisions, constraints and procedures that reading the repository would not reveal. Delete the examples.

- (example) Dates in the public API are UTC; the admin screen converts them.
- (example) Do not edit files under `generated/`; run the generator.

## Rules for one folder

Point to the file, and keep the rule there.

- (none yet)
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
