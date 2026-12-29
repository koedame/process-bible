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
