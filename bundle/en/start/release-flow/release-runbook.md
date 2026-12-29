# Release runbook

- Sprint length: 3 weeks
- Deploy command: `./deploy.sh <branch>`
- Release owner this sprint: the person on the team rota
- Required check before merge: the build and tests on the pull request

## Rules

1. All work merges into `main` by pull request with a passing build.
2. Release branches are named `releases/<name>` and are cut from `main`.
3. Release branches never merge back into `main`.
4. A fix goes to `main` first, then to the release branch. The one exception is a fix that no longer makes sense on `main`.

## Cut a release (end of sprint)

```sh
git fetch origin
git switch -c releases/S1 origin/main
git push -u origin releases/S1
```

Deploy the new branch. Roll it out in stages if the service allows.

## Fix production

1. Branch from `main`, fix, open a pull request, merge. Note the commit id of the merge.
2. Copy it to the running release:

```sh
git fetch origin
git switch -c hotfix/s1-fix origin/releases/S1
git cherry-pick -x <commit id on main>
git push -u origin hotfix/s1-fix
```

If the commit is a merge commit, add `-m 1` to the cherry-pick. If the pull request was merged by rebasing, copy all of its commits, as `<first>^..<last>`.

3. Open a pull request into `releases/S1`, merge, deploy.
4. If two releases are live, repeat for the other one.

## Retire a release

When the next release is deployed everywhere, stop using the old branch.
