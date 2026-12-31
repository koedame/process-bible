# Start GitHub Flow

One main branch, a branch and pull request for each change, a check, one approval and a written deploy order.

This page as Markdown: https://process-bible.koeda.me/start/github-flow.md

This kit gives you a check workflow, a pull request template and a deploy note for one long-lived branch. The [GitHub Flow page](../processes/github-flow.md) has the reasons and the sources.

## Before you start

- One version in production. Martin Fowler writes that GitHub Flow assumes this.
- A way to deploy that you can run often, and a way to go back.
- Tests that run with one command. Scott Chacon calls keeping the main branch deployable basically the only hard rule.
- A second person to review. **Our reading:** alone, keep the pull request and the check, and skip the required approval.

## Smallest version

One long-lived branch that is always deployable. A branch for each change, a pull request, a review by someone else, a merge and a deploy.

## First day

**Our reading:** the order and timing of these steps, and of the first two weeks, are ours. Where a step names a source, the point is theirs.

1. Add the [check script](continuous-integration/check.sh) as `scripts/check.sh`, with your commands in it, and [the workflow](github-flow/ci.yml) as `.github/workflows/ci.yml`.
2. Add [the pull request template](github-flow.md#file-pull_request_templatemd) as `.github/pull_request_template.md`.
3. Protect `main`: turn on "Require a pull request before merging" with one required approval, and "Require status checks to pass before merging" with the check named `check`.
4. Turn on "Automatically delete head branches".
5. Fill in [the deploy note](github-flow.md#file-deploymd): merge then deploy, or deploy the branch then merge, and who goes back how.

## First two weeks

Step 4 matches what GitHub's own deploy tool did in 2015 with a branch that was behind. The other steps are our reading.

1. Take one small change through the whole path, deploy included.
2. Go back once on purpose, to learn that it works and how long it takes.
3. Agree when reviews happen, and look at the oldest open pull request every day.
4. Before deploying a branch, bring it up to date with `main`. A stale branch can lack changes that are already in production.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Workflow](github-flow/ci.yml): the check on every pushed branch.
- [Pull request template](github-flow.md#file-pull_request_templatemd)
- [Deploy note](github-flow.md#file-deploymd): the order, the commands and the way back.

## Signs it is working, signs it is not

**Our reading:** the pull request list shows most of these.

| Working | Not working |
|---|---|
| `main` can be deployed now | People ask whether `main` is safe |
| Pull requests merge within a day or two | Pull requests wait for days |
| Deploys are ordinary | Changes collect for a release day |
| What is merged is what is running | A deployed branch was never merged |

## What to add next

- A [merge queue](../processes/merge-queue.md) if changes that pass alone break `main` together.
- [Feature toggles](../processes/feature-toggles.md) if a change is too big for one short branch.

## Hand it to your agent

Paste this into a coding agent in your repository. Branch protection is a setting you change yourself.

```text
Set up GitHub Flow files for this repository. Work only on files; do not push, deploy or change repository settings.

1. Read the README, the build files, the CI configuration and any deploy script.
2. Create scripts/check.sh (set -eu) with the real build and test commands, make it executable and run it. If there are no tests, make it exit 1 with a message. If you cannot make a file executable, leave it as it is and tell me the command to run.
3. Create .github/workflows/ci.yml with one job named check that runs on push and pull_request, installs what the script needs and runs it. Use a current major version of each action. Give the workflow only the permission contents: read.
4. Create .github/pull_request_template.md asking: what changes and why, how it was tested, how to undo it.
5. Create docs/deploy.md: branch from main, open a pull request, one approval, then the order of merge and deploy, the exact deploy command, how to verify and how to go back. Take commands only from the repository; write TODO where there is none, including the order if nothing shows it.
6. Do not ask me questions. End by listing what I must decide and the settings I must change.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: deploy.md

```markdown
# Deploy

Our order (delete one):

- Merge into `main`, then deploy `main`.
- Deploy the reviewed branch, verify it in production, then merge. If it fails, deploy `main` again.

| Step | Command or screen | Who |
|---|---|---|
| Deploy | TODO | the author |
| Verify | TODO (what to look at, and for how long) | the author |
| Go back | TODO | anyone on the team |

A pull request is finished when its change is in `main` and running.
```

### File: pull_request_template.md

```markdown
## What changes, and why

## How it was tested

## How to undo it

- [ ] Reverting the merge and deploying again is enough.
- [ ] It needs more: <steps>
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
