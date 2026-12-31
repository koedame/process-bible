# Start the feature branch workflow

One short branch for each feature, reviewed in a pull request, merged when tested and then deleted.

This page as Markdown: https://process-bible.koeda.me/start/feature-branch-workflow.md

This kit is for a team that shares one repository on a host with pull requests or merge requests. The [feature branch workflow page](../processes/feature-branch-workflow.md) has the reasons and the sources.

## Before you start

The last two conditions are our reading.

- Features can be cut small enough to finish in days. Fowler says a team that finishes them in a day or two avoids the problems of delayed integration.
- There is a command that tests a branch. Without one, "completed and tested" rests on memory.
- Someone can review within a working day.

## Smallest version

A branch for each feature, a merge into the main line only when the work is completed and tested, and the branch deleted afterwards. **Our reading:** pull requests are how most teams do the review, but the workflow is the branch.

## First day

1. Add [the working agreement](feature-branch-workflow.md#file-branchingmd) to the repository and fill in the test command.
2. Add [the pull request template](feature-branch-workflow.md#file-pull_request_templatemd). On GitHub, save it as `.github/pull_request_template.md`.
3. **Our reading:** in the host's settings, require a pull request, one approval and passing checks before anything reaches the main line, and delete branches after merging.
4. Take one small feature through: branch, commit, open the pull request, review, merge, delete.

## First two weeks

1. Open one branch for each feature.
2. Merge the main line into your branch at intervals. This brings others' work to you and gives yours to nobody.
3. Review open pull requests before starting new work. Time spent waiting for review counts toward the branch's life.
4. Merge as soon as the work is completed and tested, then delete the branch.
5. **Our reading:** once a week, run [branch-age.sh](feature-branch-workflow/branch-age.sh) and talk about the oldest branch.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Working agreement](feature-branch-workflow.md#file-branchingmd)
- [Pull request template](feature-branch-workflow.md#file-pull_request_templatemd)
- [branch-age.sh](feature-branch-workflow/branch-age.sh): unmerged branches on `origin`, oldest first. It assumes the main line is `main`. A branch merged by squash stays listed until it is deleted.

## Signs it is working, signs it is not

**Our reading:** look after two weeks.

| Working | Not working |
|---|---|
| Branches are merged within days | A branch is weeks old |
| Pull requests are reviewed within a day | The queue of open pull requests gets older |
| Merged branches are gone | Nobody knows which branches are live |
| Refactoring still happens | It waits until "after the other branch" |

A long wait for review and a developer who keeps pulling from the main line and calls it integrated are both failures the page describes.

## What to add next

- If features cannot be made small, hide unfinished work with [feature toggles](../processes/feature-toggles.md).
- If branches live a day or two already, look at [trunk-based development](../processes/trunk-based-development.md).
- For the review itself, see [pull request review](../processes/pull-request-review.md).

## Hand it to your agent

Save the three templates into `docs/branching/` in your repository, then paste this to your coding agent. Branch protection is yours to set on the hosting service.

```text
Set up the feature branch workflow for this repository. The templates are in docs/branching/: branching.md (working agreement), pull_request_template.md and branch-age.sh (lists unmerged remote branches by the date of their first own commit). If one is missing, say so and write a short equivalent.

1. Read the README, the CI configuration and the test setup.
2. In docs/branching/branching.md, replace TODO test command with the real command. If there is none, leave the TODO. Use the real name of the main branch here and in branch-age.sh.
3. Copy the pull request template to the place the hosting service reads; for GitHub that is .github/pull_request_template.md.
4. Make branch-age.sh executable. If you cannot make a file executable, leave it as it is and tell me the command to run.
5. Link the working agreement from the README or CONTRIBUTING.md.
6. Work only on files: do not push, merge, delete branches or change hosting settings. Do not ask me questions. End with the settings I have to change myself and the TODOs you left.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: branching.md

````markdown
# How we branch

- One branch for each feature, started from an up-to-date `main`.
- Name it after the feature: `add-export`, `fix-login-timeout`.
- A branch should last days, not weeks. Split the feature if it will not.
- Test before asking for review: TODO test command
- Changes reach `main` through a pull request with one approval.
- Review others' pull requests before starting new work.
- Merge `main` into your branch at intervals. That does not integrate your work for anyone else.
- Merge as soon as the work is completed and tested. Then delete the branch.

```sh
git switch main
git pull --ff-only
git switch -c add-export
git push -u origin add-export
```
````

### File: pull_request_template.md

```markdown
## What this changes

## Why

## How I tested it

## Checklist
- [ ] One feature only
- [ ] Tests pass on this branch
- [ ] `main` is merged in and there are no conflicts
- [ ] Unfinished parts are left out
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
