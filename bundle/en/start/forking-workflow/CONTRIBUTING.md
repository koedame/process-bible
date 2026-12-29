# Contributing

Changes come in as pull requests from your own fork. You do not need push access to this repository.

## Set up once

1. Fork this repository on GitHub.
2. Clone your fork and add this repository as `upstream`:

```sh
git clone <your fork URL>
cd <repository>
git remote add upstream <this repository URL>
```

## For each change

```sh
git switch main
git pull --ff-only upstream main
git switch -c short-name-for-the-change
# edit, test, commit
git push -u origin short-name-for-the-change
```

Open a pull request against `main` of this repository. Make one change per pull request. For a large change, open an issue first so that we can agree on the approach.

## While it is reviewed

Bring in newer upstream work when we ask, or when there is a conflict:

```sh
git fetch upstream
git merge upstream/main
git push
```

If your fork contains Actions workflows, allowing maintainers to edit your branch also lets them edit those workflows, which can reveal your fork's secrets. Leave that option off if that matters to you.

## What to expect

A maintainer gives a first answer within one week. We may decline a change; we will say why. Workflows on your first pull requests run after a maintainer approves them.
