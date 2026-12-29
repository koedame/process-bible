---
type: Starter Kit
title: Start stacking changes
description: Take one feature that needs two dependent changes, send the first for review and build the second on top of it.
x-pb-id: stacked-changes
x-pb-process: stacked-changes
x-pb-reviewed: 2026-12-27
---
The [stacked changes page](../processes/stacked-changes.md) has the reasons and the sources. One author can start this without asking the whole team to change tools.

## Before you start

- You often wait for one change to merge before you can start the next.
- Your reviewers agree to read the bottom change first.
- On GitHub, all branches of a stack must be in the same repository. Contributors who work from forks cannot use GitHub's stacks.
- **Our reading:** if CI runs a long pipeline on every revision, count the extra runs before you start.

## Smallest version

Two changes where the second is built on the first, each reviewed on its own, merged from the bottom up, and the upper one rebased when the lower one changes.

## First day

Google's guide to small changes is behind steps 2 and 3, including the rule that each layer leaves the system working. Setting a base branch as in step 4 is how GitHub's stacked pull requests work. The choice of feature and the template are our reading.

1. Pick one feature that needs two changes, such as a schema and then the code that reads it.
2. Write down the layers before you write code. Each must leave the system working once merged.
3. Send the first for review and start the second on top of it straight away.
4. Open the second with its base set to the first branch, and use [the pull request text](stacked-changes/stack-pull-request.md).

## First two weeks

1. Stack the next two or three features that have a real dependency. Leave independent changes unstacked.
2. Rebase upper layers with a tool, such as `gh stack rebase` on GitHub. ghstack, Sapling and Graphite are others.
3. **Our reading:** without such a tool, `git rebase --update-refs` moves the local branches of a stack together. Force-push each one afterwards with `--force-with-lease`.
4. Adopt [the stacking rules](stacked-changes/stacking-rules.md), and change the limits after two weeks of use.

## Templates

- [Pull request text for one layer](stacked-changes/stack-pull-request.md)
- [Stacking rules](stacked-changes/stacking-rules.md)

## Signs it is working, signs it is not

**Our reading** of what working looks like:

- Authors start the next change the day they send the previous one.
- Each layer can be reviewed without reading the ones above it.

Not working:

- Restacking is done by hand and ends in conflicts.
- A layer breaks the build on its own.
- **Our reading:** an author has many open layers and none merged.

## What to add next

A [merge queue](../processes/merge-queue.md), if the main branch breaks or merging the layers takes long. GitHub can send a stack through it.

## Hand it to your agent

Paste this into a coding agent in your repository, and fill in the feature.

```text
Set up stacked changes for this repository. Work only on files and local branches; do not push and do not open pull requests.

1. Create docs/stacking.md with these rules: a stack is for changes that depend on each other; each layer does one thing and leaves the system working once merged; review and merge from the bottom; at most 3 open layers per author; after a lower layer changes, rebase the layers above it with a tool (gh stack rebase, or git rebase --update-refs) and push them with --force-with-lease.
2. Create .github/pull_request_template.md (or add to the existing one) with: what this layer does; the branch it is based on; what comes above it.
3. If I named a feature here: <feature>, propose the layers as a list (name, contents, how each stays working). Do not write the code yet. If I named none, skip this step.
4. Finish by saying which of the tools above are installed, by checking their version commands.
```
