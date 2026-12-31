# Starting evolutionary prototyping

A written scope saying the prototype is kept, a checklist for kept code, short cycles with real users and performance measured from the start.

This page as Markdown: https://process-bible.koeda.me/start/evolutionary-prototyping.md

This kit starts [evolutionary prototyping](../processes/evolutionary-prototyping.md): a prototype that is kept and grown into the product. The page cites the sources.

## Before you start

- Users cannot say what they want until they see it, and real users can try versions.
- The users' systems can accept changes you did not plan.
- **Our reading:** you can afford a design step in every cycle. Without it, build a prototype you will throw away.
- A design risk that cannot wait, such as an architecture that must scale, has its own plan.

## Smallest version

**Our reading:** this is the least we would accept.

- A written purpose, scope and decision that the code is kept.
- A design and documentation checklist that every kept piece passes.
- Cycles that each end with users trying the prototype.
- Performance measured from the start.

## First day

1. Write the [prototype charter](evolutionary-prototyping.md#file-chartermd): purpose, scope and whether the code is kept.
2. Limit the scope to a subset, often the user interface, and do not derive the whole design from it.
3. Agree on the [kept-code checklist](evolutionary-prototyping.md#file-kept-code-checklistmd).
4. **Our reading:** name the users and set the first trial date.

## First two weeks

**Our reading:** run two short cycles.

1. Design the first version, then build it.
2. Check each kept piece against the checklist.
3. Let users try it in a controlled setting, and tell them it is not a working system. Record the [trial](evolutionary-prototyping.md#file-trial-notesmd).
4. Measure the response times that matter.
5. Change the prototype, updating its design, and try it again.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Prototype charter](evolutionary-prototyping.md#file-chartermd)
- [Kept-code checklist](evolutionary-prototyping.md#file-kept-code-checklistmd)
- [Trial notes](evolutionary-prototyping.md#file-trial-notesmd)

## Signs it is working, signs it is not

**Our reading:** check these after three cycles.

| Working | Not working |
|---|---|
| A user trial changed what you build next | Users see it only at milestones |
| Code passes the checklist before it stays | Code written in a hurry is kept and documented afterwards |
| Response times are recorded each cycle | Speed is looked at just before release |
| Users know it is a prototype | Users expect a complete system soon |

## What to add next

- **Risk is mixed:** let a [spiral](spiral-model.md) cycle decide whether the next step is another prototype.
- **Users should use each version for real work:** set measured goals, as in [evolutionary delivery](evolutionary-delivery.md).
- **Architecture strains:** stop adding features and address it before going on.

## Hand it to your agent

Save the three templates into `docs/prototype/` in your repository, then paste this to your coding agent.

```text
Prepare evolutionary prototyping files for this repository. The templates are in
docs/prototype/: charter.md, kept-code-checklist.md and trial-notes.md. If one is
missing, create it with: purpose, scope and keep-or-discard decision; checks that
kept code must pass; and what users did in one trial.

1. Read the README, the source tree, the build and test setup.
2. In kept-code-checklist.md, write the real commands for tests, lint and build.
   If one does not exist, list it under "Not yet".
3. In charter.md, describe what the current code does and list candidate subsets
   for the prototype, marked "proposed". Leave the purpose, the decision to keep
   the code and the users as TODO.
4. Leave trial-notes.md empty. Do not write feature code.
5. Do not ask me questions. End with a list of what a person has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: charter.md

```markdown
# Prototype charter

**Purpose:** TODO
**In scope:** TODO (a subset, often the user interface)
**Out of scope:** TODO
**The code is:** TODO (kept, or thrown away)
**Users who will try it:** TODO
**First trial:** TODO

## Design that must not come from the prototype alone

- TODO (data, architecture, integration)

## Response times that matter

| Action | Target | Measured |
|---|---|---|
| TODO | | |
```

### File: kept-code-checklist.md

```markdown
# Kept-code checklist

A piece stays in the product when every line is true.

- [ ] Its design is written down in a few lines.
- [ ] Someone other than the writer has read it.
- [ ] Its tests pass. Command: TODO
- [ ] The build and lint checks pass. Command: TODO
- [ ] Its response time was measured, where users wait for it.
- [ ] Shortcuts left in it are listed with an owner.

## Not yet

- TODO
```

### File: trial-notes.md

```markdown
# Trial

**Version:** TODO
**Date:** TODO
**Users:** TODO
**They were told it is not a working system:** TODO

| Task tried | What happened | Change to make |
|---|---|---|
| TODO | | |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
