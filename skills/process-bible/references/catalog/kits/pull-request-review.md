# Start pull request review

A protected main branch, one required approval, a short pull request template and an agreed time to answer.

This page as Markdown: https://process-bible.koeda.me/start/pull-request-review.md

This kit sets up [pull request review](../processes/pull-request-review.md) on GitHub. What a reviewer reads for is in the [code review kit](code-review.md). The reasons and the sources are on the process page.

## Before you start

- A repository on GitHub where your plan offers protected branches, and someone with admin rights on it.
- At least two people with write access. Authors cannot approve their own pull requests.
- **Our reading:** tests or a build that run on pull requests, if you mean to require a check.

## Smallest version

**Our reading:** every change reaches the main branch through a pull request that a second person has approved.

## First day

**Our reading:** this order protects the branch and merges one reviewed change the same day.

1. Add [the pull request template](pull-request-review.md#file-pull_request_templatemd) as `.github/pull_request_template.md`.
2. Set up the branch as [the protection sheet](pull-request-review.md#file-branch-protectionmd) describes, and write your choices on it.
3. Tell the team how soon a request gets a first answer.
4. Open a small pull request, and have a colleague review and merge it.
5. Try to merge one without an approval, to see that the rule holds, administrators included.

## First two weeks

**Our reading:** the order of these steps is ours. Where a step names a source, the point is theirs.

1. Keep each pull request small enough to read in one sitting.
2. Open a draft early when the approach is in doubt, so that the reviewer sees it before it is built.
3. When an approval is followed by new commits, check that your choice about stale approvals did what you meant.
4. At the end of the second week, list how long pull requests waited and what the comments were about.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Pull request template](pull-request-review.md#file-pull_request_templatemd)
- [Branch protection sheet](pull-request-review.md#file-branch-protectionmd): each setting, what it does and your choice.

## Signs it is working, signs it is not

**Our reading:** check these after two weeks.

| Working | Not working |
|---|---|
| A request gets an answer within the agreed time | Pull requests sit for days |
| Comments ask about behavior and design | A large diff is approved with no comment |
| Nobody bypasses the rule | Administrators merge past it when in a hurry |
| The description says why | The description is empty or repeats the title |

## What to add next

Add one when you see the need.

- **The main branch breaks after merging:** require branches to be up to date, or use a [merge queue](../processes/merge-queue.md).
- **Small changes wait too long:** consider [Ship / Show / Ask](../processes/ship-show-ask.md), if no rule demands approval of every change.
- **Agents or bots approve:** decide whether their approval counts. GitHub lets administrators allow Copilot's approval to count, and it is off by default.

## Hand it to your agent

Save the two templates into `docs/review/`, then paste this. Branch protection is yours to set on the screen.

```text
Set up pull request review files for this repository on GitHub. Work only on files; do not
push, and do not change repository settings or call the GitHub API. The templates are in
docs/review/: pull_request_template.md and branch-protection.md. If one is missing, create it:
a template with "What changes and why", "How to check it" and "Where to look"; a sheet listing
the branch protection settings with an empty "Our choice" column.

1. Read the README, the workflows under .github/workflows and the test setup.
2. Create .github/pull_request_template.md from the template, or add the missing headings to an
   existing one. Under "How to check it", name the real commands of this repository. If there
   are none, keep a TODO.
3. In branch-protection.md, list the job names of workflows that run on pull_request as
   candidates for required status checks. If there are none, say so there. Leave "Our choice"
   empty.
4. Do not ask me questions. End with the exact settings I have to change on GitHub.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: branch-protection.md

```markdown
# Branch protection for `main`

On GitHub: repository Settings, then Branches, then add a protection rule for `main`.
A repository that uses rulesets has the same choices under Settings, Rules.

| Setting on the screen | What it does | Our choice |
|---|---|---|
| Require a pull request before merging | No direct pushes to the branch | |
| Require approvals (1) | A second person approves | |
| Dismiss stale pull request approvals when new commits are pushed | An approval covers only what was read | |
| Require status checks to pass before merging | Named checks must succeed | |
| Require branches to be up to date before merging | Checks run against the current `main`, at the cost of more updates | |
| Do not allow bypassing the above settings | The rule applies to administrators too | |

Required status checks (job names):

- TODO

A request for review gets a first answer within: TODO
```

### File: pull_request_template.md

```markdown
## What changes and why

## How to check it (commands you ran, or steps to follow)

## Where to look (what to read first, what you doubt)

## Checklist

- [ ] The change is small enough to read in one sitting
- [ ] Tests are included, or the reason they are not is written above
- [ ] Documents that users or developers read are still true
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
