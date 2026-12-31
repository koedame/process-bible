# Start the forking workflow

Let outside contributors propose changes from their own forks, with rules for review and for running their code.

This page as Markdown: https://process-bible.koeda.me/start/forking-workflow.md

This kit is for the maintainer of the upstream repository, on GitHub. The [forking workflow page](../processes/forking-workflow.md) has the reasons and the sources.

## Before you start

- People you do not give push access to want to send changes.
- At least one maintainer has time to answer them. **Our reading:** without that, the queue only grows.
- **Our reading:** a small private team is better served by topic branches in one shared repository.

## Smallest version

A protected main branch that only maintainers write to, contributors who fork and open pull requests, and a maintainer who reviews and merges or closes.

## First day

GitHub's documentation describes the approval setting in step 4. Turning it on at the start, and the other four steps, are our reading.

1. Protect the main branch and give push access to maintainers only.
2. Add [CONTRIBUTING.md](forking-workflow.md#file-contributingmd) to the root of the repository.
3. Add [the pull request template](forking-workflow.md#file-pull_request_templatemd) as `.github/pull_request_template.md`.
4. In the repository's Actions settings, require approval before workflows run for outside contributors.
5. Say who reviews this week and how soon a first answer comes.

## First two weeks

1. Before you approve a workflow run, read the changes, above all anything under `.github/workflows/`.
2. Answer each new pull request within the time you promised, even if the answer is that it must wait.
3. Close what you will not take, and say why in one or two sentences.
4. **Our reading:** note the questions contributors ask twice, and put the answers in CONTRIBUTING.md.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [CONTRIBUTING.md](forking-workflow.md#file-contributingmd)
- [Pull request template](forking-workflow.md#file-pull_request_templatemd)

## Signs it is working, signs it is not

The "Working" list and the second line under "Not working" are our reading. The first line there draws on a 2022 study of abandoned pull requests.

Working:

- A first-time contributor opens a pull request without asking how.
- Pull requests get a first answer within the time you wrote down.

Not working:

- Pull requests are left by their authors after review comments, failing checks or no review at all.
- Forks fall far behind, and every pull request conflicts.

## What to add next

If pull requests arrive faster than you can read them, GitHub can cap the open pull requests of users without write access in a public repository. It can also restrict pull requests to collaborators. For the review itself, see [pull request review](../processes/pull-request-review.md).

## Hand it to your agent

Paste this into a coding agent in the upstream repository. The protection rules and the Actions approval setting are yours to change.

```text
Prepare this repository to take contributions from forks. Work only on files; do not push, and do not change settings on the hosting service.

1. Create CONTRIBUTING.md in the root (or extend the existing one). It must tell a contributor to: fork the repository; keep their main branch tracking upstream main; work on a topic branch; open a pull request against upstream main; keep the branch up to date while it is reviewed. Include the git commands, with <upstream-url> and <my-fork-url> as placeholders unless the repository has a remote. Say who reviews and how soon a first answer comes; leave <reviewers> and <first answer within> as placeholders if unknown.
2. Create .github/pull_request_template.md asking what changes, why, and how it was tested.
3. If the repository has a test command, write it in CONTRIBUTING.md. Do not invent one.
4. If there are workflows under .github/workflows/, list any that use secrets and can be triggered by pull requests. Do not edit them.
5. Finish by listing what I must do in the settings: protect main, limit push access to maintainers, require approval before workflows run for outside contributors. List the placeholders you left.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: CONTRIBUTING.md

````markdown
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
````

### File: pull_request_template.md

```markdown
## What this changes

## Why

## How I tested it

## Checklist
- [ ] One change only
- [ ] I can explain every line of it
- [ ] The branch has no conflicts with `main`
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
