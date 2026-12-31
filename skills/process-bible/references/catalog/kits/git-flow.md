# Start Git Flow

A develop branch, a runbook for features, releases and hotfixes, and a check that no fix is left behind.

This page as Markdown: https://process-bible.koeda.me/start/git-flow.md

This kit gives you a runbook for features, releases and hotfixes, a pull request template and a check workflow. The [Git Flow page](../processes/git-flow.md) has the reasons and the sources. It uses GitHub and calls the production branch `main`; Vincent Driessen's article calls it `master`.

## Before you start

- You ship numbered versions, weeks or months apart. Driessen advises a much simpler workflow for software delivered continuously. Then see [GitHub Flow](../processes/github-flow.md).
- A build and tests that run with one command. **Our reading:** the model gives no testing rules, so bring your own.
- One person who can say "this release is cut" and "this release ships".
- If you must patch several old versions, plan for it now. **Our reading:** Git Flow has no branch for that.

## Smallest version

Two permanent branches, `main` for released states and `develop` for finished work. Feature branches from `develop`, a release branch to stabilize, a hotfix branch from `main`, and a tag on each release.

## First day

**Our reading:** the order and timing of these steps, and of the first two weeks, are ours. Where a step names a source, the point is theirs.

1. Tag what is in production now.
2. Create `develop` from `main`.
3. Add [the runbook](git-flow.md#file-runbookmd) and [the pull request template](git-flow.md#file-pull_request_templatemd) as `.github/pull_request_template.md`.
4. Add [the workflow](git-flow/ci.yml) as `.github/workflows/ci.yml`, and the [check script](continuous-integration/check.sh) as `scripts/check.sh` with your commands in it.
5. In GitHub, make `develop` the default branch, so that new pull requests target it.
6. Protect `main` and `develop`: turn on "Require a pull request before merging" and "Require status checks to pass before merging", and choose the check named `check`.
7. Leave "Require linear history" off, because the model merges with merge commits. Leave "Automatically delete head branches" off, because release and hotfix branches are merged twice.

## First two weeks

The branch moves in steps 1, 3 and 4 follow Vincent Driessen's model. The limit of a few days in step 2 and the choice of practice runs are our reading.

1. Take one feature through: branch from `develop`, open a pull request, choose "Create a merge commit".
2. Keep feature branches to a few days.
3. Cut a release branch, put only fixes on it, and ship it with the runbook.
4. Rehearse a hotfix on a harmless change, and check that it reached `develop`.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Runbook](git-flow.md#file-runbookmd): commands for features, releases and hotfixes.
- [Pull request template](git-flow.md#file-pull_request_templatemd): asks for the target branch.
- [Workflow](git-flow/ci.yml): runs the check on every branch the model uses.

## Signs it is working, signs it is not

**Our reading:** the branch list and the history show these.

| Working | Not working |
|---|---|
| Features merge within days | Feature branches are weeks old |
| Only fixes land on a release branch | The release branch keeps gaining features |
| A fix on `main` is soon on `develop` | A fixed bug returns in the next release |
| Every commit on `main` has a tag | Nobody can say which commit is in production |

## What to add next

[Feature toggles](../processes/feature-toggles.md) if unfinished features miss release after release. If releases follow a timetable, see [release train](../processes/release-train.md).

## Hand it to your agent

Paste this into a coding agent in your repository. Branches and protection are yours to set up.

```text
Set up Git Flow files for this repository. Work only on files; do not create branches, tag, push or change repository settings.

1. Read the tags, branch names, changelog, version files and CI configuration.
2. Create docs/git-flow.md with exact commands. main holds released states only, each tagged; develop holds finished work. feature/* starts from develop and returns to develop. release-X.Y.Z starts from develop, takes only fixes and version changes, and is merged into main (then tagged vX.Y.Z) and into develop. hotfix-X.Y.Z starts from the tag on main and is merged into main and develop; while a release branch is open it goes into that release branch instead of develop. All merges are merge commits (--no-ff). Name the files that hold the version number.
3. Add to the docs a check for fixes left behind: git log --no-merges --oneline origin/develop..origin/main
4. Create .github/pull_request_template.md (or extend it) asking which kind of branch this is and whether the target is right.
5. Create scripts/check.sh (set -eu) with the real build and test commands, make it executable, and run it. If there are no tests, make it exit 1 with a message. Create .github/workflows/ci.yml that runs it, after installing what it needs, on pull_request and on push to main, develop, release-* and hotfix-*. Use a current major version of each action. Give the workflow only the permission contents: read. If you cannot make a file executable, leave it as it is and tell me the command to run.
6. Do not ask me questions. End by listing the branches to create and the settings to change.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: pull_request_template.md

```markdown
## What changes

## Branch

- [ ] Feature: from `develop`, into `develop`.
- [ ] Fix on a release branch: into `release-*`.
- [ ] Release: into `main`, then into `develop`.
- [ ] Hotfix: into `main`, then into `develop` (or the open release branch).
```

### File: runbook.md

```markdown
# Git Flow runbook

`main` holds released states only. `develop` holds finished work for the next release. Merge commits everywhere: on GitHub, "Create a merge commit".

## Feature

    git fetch origin
    git switch -c feature/short-name origin/develop
    git push -u origin feature/short-name

Open a pull request into `develop`. Delete the branch after the merge.

## Release

Cut when the features for this version are in:

    git fetch origin
    git switch -c release-1.4.0 origin/develop
    git push -u origin release-1.4.0

Set the version number. Only fixes and release details go on this branch.

1. Open a pull request from `release-1.4.0` into `main` and merge it.
2. Tag the result:

       git fetch origin
       git tag -a v1.4.0 -m "v1.4.0" origin/main
       git push origin v1.4.0

3. Open a pull request from `release-1.4.0` into `develop` and merge it.
4. Delete the branch: `git push origin --delete release-1.4.0`

## Hotfix

Start from the tag in production:

    git fetch origin --tags
    git switch -c hotfix-1.4.1 v1.4.0
    git push -u origin hotfix-1.4.1

Fix, set the version number, then:

1. Pull request into `main`, merge, tag `v1.4.1` as above.
2. Pull request into `develop`. If a release branch is open, merge into that branch in place of `develop`.
3. Delete the branch.

## Check for fixes left behind

    git fetch origin
    git log --no-merges --oneline origin/develop..origin/main

Nothing listed means every change on `main` is also on `develop`. While a release branch is open, a hotfix that went into it is listed until the release is merged into `develop`.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
