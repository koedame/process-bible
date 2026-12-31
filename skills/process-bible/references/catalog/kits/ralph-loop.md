# Start a Ralph loop

A bounded loop, a prompt file, a plan and fast checks, tried on new code in a throwaway repository.

This page as Markdown: https://process-bible.koeda.me/start/ralph-loop.md

This kit runs a [Ralph loop](../processes/ralph-loop.md) on new code. Geoffrey Huntley writes that he would not use it in an existing code base. The process page gives the sources.

## Before you start

**Our reading:** do not start without all four.

- A new repository that can be thrown away.
- A machine or container with no production access and no secrets the agent could use or publish. An unattended agent needs permission to edit and run commands.
- A spending limit set with your model provider.
- A coding agent that runs from the command line and reads a prompt on standard input.

## Smallest version

Huntley's loop is `while :; do cat PROMPT.md | claude-code ; done`: the same prompt, a new context each time, one task per loop. **Our reading:** also keep a plan file, a check that can fail, and a limit on the number of runs.

## First day

**Our reading:** this fits in one day.

1. Talk through the specifications with the agent and save one per file under `specs/`, as Huntley describes.
2. Copy [PROMPT.md](ralph-loop.md#file-promptmd), [PLAN.md](ralph-loop.md#file-planmd) and [loop.sh](ralph-loop/loop.sh) into the repository.
3. Create `check.sh` with your build and test commands, and make it fail once on purpose.
4. Run a single pass: `AGENT_CMD="your command" sh loop.sh 1`.
5. Read the diff and the plan. Fix the prompt, then run three passes while you watch.

## First two weeks

**Our reading:** lengthen runs only as far as you can review them.

1. Watch the loop. When it repeats a mistake, add a line to the prompt, as Huntley does.
2. When it goes off course, make the items smaller. He narrows to one item per loop.
3. When the plan is stale, delete it and run a pass that only rebuilds it from the specs.
4. Check the specifications when results are strange. Huntley found a contradiction in his own after a month.
5. Review before anyone depends on the code. When the codebase breaks, decide between resetting and repairing.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [PROMPT.md](ralph-loop.md#file-promptmd): the instructions every pass reads.
- [PLAN.md](ralph-loop.md#file-planmd): open and done items.
- [loop.sh](ralph-loop/loop.sh): runs a fixed number of passes and stops when the agent command exits with an error. A failing check inside a pass does not stop it.

## Signs it is working, signs it is not

**Our reading:** check after every run.

| Working | Not working |
|---|---|
| Each commit does one plan item and passes the checks | Commits mix many items |
| The plan gets shorter or more precise | The same item returns |
| Prompt changes become rarer | Placeholder code appears |
| You can read what a run produced | Unread commits pile up |

In one benchmark of long dependent tasks, a Ralph run resolved 7.84%, and other configurations with other models resolved more. **Our reading:** keep this kit to small, separable items.

## What to add next

**Our reading:** strengthen the checks before you lengthen the run. Huntley calls types, tests, static analyzers and scanners back pressure. See [harness engineering](../processes/harness-engineering.md) for the habit of fixing what surrounds the model.

## Hand it to your agent

Use this in an empty repository to prepare the files. It does not start the loop.

```text
Prepare this repository for a Ralph loop. Do not start the loop.

1. Create specs/ with one file per feature of the project described in my last line.
2. Create PLAN.md with an "Open" list of small items, each pointing to a spec, and an
   empty "Done" list.
3. Create PROMPT.md telling each pass to: read PLAN.md and specs/, finish any
   uncommitted work first, stop if no item is open, search the code before assuming
   something is missing, do exactly one open item, write no placeholders, run
   sh check.sh without editing it or the specs to make it pass, update PLAN.md,
   commit only if the check passed, and stop.
4. Create check.sh that runs the build and tests and exits non-zero on failure. While
   there is no code it should print "nothing to check yet" and exit 1.
5. Create loop.sh that requires the environment variable AGENT_CMD and a number of
   passes as its argument, pipes PROMPT.md into $AGENT_CMD that many times, and stops
   at the first pass that exits non-zero.
6. Do not ask me questions. End with what a person must set up: isolation, a spending
   limit and the agent command.

The project:
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: PLAN.md

```markdown
# Plan

## Open

- [ ] (one small item, with the spec file it comes from)

## Done
```

### File: PROMPT.md

```markdown
Read PLAN.md and the files in specs/.

1. If there are uncommitted changes, an earlier pass did not finish: finish that item first. If no item is open, say so and stop.
2. Choose the one most important open item. Do only that item.
3. Search the code before you assume something is not implemented.
4. Write the full implementation. No placeholders and no stubs.
5. Run `sh check.sh`. Fix what fails, but never edit `check.sh`, `loop.sh` or `specs/` to make it pass.
6. If it passes, update PLAN.md and commit. If you cannot make it pass, do not commit; write what blocks you under the item in PLAN.md.
7. Record anything you learned about building or testing in this file's last section.
8. Stop.

## Learned

- (nothing yet)
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
