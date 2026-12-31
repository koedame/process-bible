# Start a merge queue

Make CI run for queued changes, turn on GitHub's merge queue for the main branch and watch ejections.

This page as Markdown: https://process-bible.koeda.me/start/merge-queue.md

This kit turns on a merge queue for one repository, with a workflow and a log of ejected changes. It uses GitHub's merge queue. The [merge queue page](../processes/merge-queue.md) has the reasons, the sources and other tools.

## Before you start

- Changes that passed alone have broken the main branch together, or authors keep updating branches to merge.
- A repository GitHub offers the queue for: not one owned by a personal account, and a private one only on Enterprise Cloud.
- Required checks that fail only for real faults. **Our reading:** a flaky check throws good changes out of the queue.
- **Our reading:** with a few merges a day, requiring an up-to-date branch may be enough.

## Smallest version

The queue turned on for the main branch, and every required check also running for the queue's temporary branches.

## First day

1. Time your required checks and note which ones have failed at random lately.
2. Add `merge_group` to the triggers of each workflow that reports a required check. Start from [the workflow](merge-queue/ci.yml). Without the trigger, the check never reports and the merge fails.
3. Merge that change before you turn the queue on.
4. In the branch protection rule or ruleset for main, turn on "Require merge queue".
5. Set how many builds run at once, from 1 to 100. **Our reading:** start small, such as 5.
6. Send two pull requests through the queue and watch their runs.

## First two weeks

What a jump costs, in step 3, is from GitHub's documentation. What to do in these two weeks is our reading.

1. Record ejections and their causes in [the queue log](merge-queue.md#file-queue-logmd).
2. Fix each flaky test you find rather than loosening the queue.
3. Move a pull request to the front only when something is broken for users. A jump rebuilds every group in progress.
4. After two weeks, compare the waiting time and the number of breakages on main with what you had.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [GitHub Actions workflow](merge-queue/ci.yml) with both triggers. Replace the test step with your own.
- [Queue log](merge-queue.md#file-queue-logmd)

## Signs it is working, signs it is not

**Our reading:** working:

- Main stays green, and authors stop updating branches by hand.
- Ejections have a cause in the change itself.

Not working. The first of these is a failure GitHub documents, and the other two are our reading.

- The required check never reports and nothing merges.
- Runs keep restarting because people jump the queue.
- The same pull request is queued again and again without a change.

## What to add next

Shorter checks, since every failure ahead costs the runs behind it. If you send dependent changes, see [stacked changes](../processes/stacked-changes.md).

## Hand it to your agent

Paste this into a coding agent in your repository. Turning on the queue is a repository setting that you change yourself.

```text
Prepare this repository for GitHub's merge queue. Work only on files; do not push and do not change repository settings.

1. Find the workflows under .github/workflows/ that run on pull requests. Add the merge_group event to each one that reports a required check, keeping its other triggers and job names unchanged. If a workflow has path filters or job conditions that would skip a required check for merge_group, tell me.
2. If there is no workflow, create .github/workflows/ci.yml that runs on pull_request and merge_group, with one job named "test" that runs the repository's test command. Give it only the permission contents: read. If there is no test command, make the step fail with a message saying to add one, so that it cannot pass by accident.
3. Create docs/merge-queue.md: what the queue does, when it is allowed to jump it (only for something broken for users), and a table for ejections (date, pull request, check, cause, fixed by).
4. Finish by listing what I must do myself: merge these files first, then turn on "Require merge queue" for the main branch and make the "test" check (or your existing checks) required.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: queue-log.md

```markdown
# Merge queue log

Jump the queue only for something broken for users.

| Date | Pull request | Failed check | Cause (change, conflict with another change, flaky test, infrastructure) | Fixed by |
|---|---|---|---|---|
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
