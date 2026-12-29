---
type: Starter Kit
title: Starting evolutionary prototyping
description: A written scope saying the prototype is kept, a checklist for kept code, short cycles with real users and performance measured from the start.
x-pb-id: evolutionary-prototyping
x-pb-process: evolutionary-prototyping
x-pb-reviewed: 2026-12-27
---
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

1. Write the [prototype charter](evolutionary-prototyping/charter.md): purpose, scope and whether the code is kept.
2. Limit the scope to a subset, often the user interface, and do not derive the whole design from it.
3. Agree on the [kept-code checklist](evolutionary-prototyping/kept-code-checklist.md).
4. **Our reading:** name the users and set the first trial date.

## First two weeks

**Our reading:** run two short cycles.

1. Design the first version, then build it.
2. Check each kept piece against the checklist.
3. Let users try it in a controlled setting, and tell them it is not a working system. Record the [trial](evolutionary-prototyping/trial-notes.md).
4. Measure the response times that matter.
5. Change the prototype, updating its design, and try it again.

## Templates

- [Prototype charter](evolutionary-prototyping/charter.md)
- [Kept-code checklist](evolutionary-prototyping/kept-code-checklist.md)
- [Trial notes](evolutionary-prototyping/trial-notes.md)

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
