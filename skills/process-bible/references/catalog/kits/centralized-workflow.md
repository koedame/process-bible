# Start the centralized workflow

One shared repository, small pushes, and tests run after merging others' changes and before pushing.

This page as Markdown: https://process-bible.koeda.me/start/centralized-workflow.md

This kit is for a small team that pushes to one line of one Git repository. The [centralized workflow page](../processes/centralized-workflow.md) has the reasons and the sources.

## Before you start

The last two points are our reading.

- Everyone who changes the code can have push access. Pro Git describes this way of working for a closed project of two or three people.
- There is a test command that runs in minutes. A slow one gets skipped.
- If people outside the team send changes, use the [forking workflow](../processes/forking-workflow.md).

## Smallest version

One repository, a copy for each person, and the rule that you take in others' changes before you push your own. The repository refuses a push made from an out-of-date copy.

## First day

1. Make one repository and give the team push access.
2. Add [the working agreement](centralized-workflow.md#file-working-agreementmd) to it.
3. Add [the pre-push hook](centralized-workflow/pre-push) as `hooks/pre-push`, and a file named `check` at the root that runs the tests. Make both executable.
4. Each person reads the hook and runs `cp hooks/pre-push .git/hooks/pre-push` in their copy, and again when the hook changes. **Our reading:** copy this one file rather than point Git at the shared folder, where a new hook would run without anyone choosing it. The hook still runs the shared `check`, so whoever can push can change what runs on your machine. After a pull, look at changes to `check` and the tests before you run them.
5. **Our reading:** refuse forced pushes and deletion of the shared branch. On your own server, set `receive.denyNonFastForwards` and `receive.denyDeletes` to `true`; on a hosting service, use its branch protection.

## First two weeks

Steps 3 to 5 are our reading.

1. Update your copy before pushing, and merge what others added.
2. Run the tests after merging and before pushing, since a clean merge can still be wrong.
3. Push small changes at least once a day.
4. When the shared line breaks, whoever pushed last fixes or reverts it before other work.
5. Tag each version you release.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Working agreement](centralized-workflow.md#file-working-agreementmd)
- [pre-push hook](centralized-workflow/pre-push): runs `./check` and stops the push if it fails. It tests your working copy, so commit or set aside other edits first. `git push --no-verify` skips it.

## Signs it is working, signs it is not

**Our reading:** look after two weeks.

| Working | Not working |
|---|---|
| Pushes are small and daily | People save up work to avoid merging |
| A refused push is routine: merge, test, push | Someone forces their history over the line |
| A break is fixed the same day | Everyone assumes another person will fix it |
| The tests run before pushes | The hook is skipped as a habit |

## What to add next

- **Our reading:** run the same `./check` on a server after each push, so that a skipped hook is still caught.
- For work that must stay apart until it is done, use the [feature branch workflow](../processes/feature-branch-workflow.md) on the same repository.
- To integrate at least daily with stated rules, see [trunk-based development](../processes/trunk-based-development.md).

## Hand it to your agent

Save the two templates into `docs/team/` in your repository, then paste this to your coding agent.

```text
Set up the centralized workflow for this repository. The templates are docs/team/working-agreement.md and docs/team/pre-push (a hook that runs an executable ./check). If one is missing, say so and write a short equivalent.

1. Read the README, the build configuration and the test setup.
2. Create an executable file named check at the repository root that runs the real test command. If there are no tests, make it print that there are none and exit with status 1, and tell me.
3. Copy docs/team/pre-push to hooks/pre-push and make it executable. If you cannot make a file executable, leave it as it is and tell me the command to run.
4. In the working agreement, fill in the test command and the name of the shared branch.
5. In the README, tell each person to read hooks/pre-push and then run this once, and again when that file changes: cp hooks/pre-push .git/hooks/pre-push
6. Run ./check and report the result. Do not push, do not rewrite history and do not change server settings. Do not ask me questions. End with what I have to do by hand, including push access and refusing forced pushes.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: working-agreement.md

````markdown
# How we share the repository

Shared branch: TODO
Test command: TODO

Once in your copy, and again when `hooks/pre-push` changes, read that file and then run:

```sh
cp hooks/pre-push .git/hooks/pre-push
```

For each change:

```sh
git pull --no-rebase
./check
git push
```

- Push small changes, at least once a day.
- `./check` runs code that others pushed. After a pull, look at what changed in it before you run it.
- If a push is refused, pull, merge, test and push again. Never force it.
- If the shared branch breaks, whoever pushed last fixes or reverts it first.
- Tag each release: `git tag -a v1.0 -m "v1.0" && git push origin v1.0`
````

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
