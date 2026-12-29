# GitLab Flow runbook

Keep the sections for your case and delete the rest.

## Every change

    git fetch origin
    git switch -c 42-short-name origin/main
    git push -u origin 42-short-name

`42` is the issue number. Open a merge request into `main`.

## Promote (environment or production branches)

Open a merge request from the upstream branch into the next one: `main` into `pre-production`, then `pre-production` into `production`. With no `pre-production`, `main` into `production`. Never commit on a downstream branch first.

A hotfix goes into `main` first and then downstream. Where it needs more manual testing, open merge requests from the feature branch to the downstream branches.

## Cut a release branch

    git fetch origin
    git switch -c 2-3-stable origin/main
    git tag -a v2.3.0 -m "v2.3.0"
    git push -u origin 2-3-stable v2.3.0

## Patch a released version

1. Fix on `main` through a merge request.
2. Copy the commit:

       git fetch origin
       git switch -c backport-fix origin/2-3-stable
       git cherry-pick -x <commit on main>
       git push -u origin backport-fix

3. Open a merge request into `2-3-stable`.
4. After the merge, raise the patch version with a new tag (`v2.3.1`).
