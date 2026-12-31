# Start Continuous Integration

One command that builds and tests, run on every push to the main branch, and a team that merges every day.

This page as Markdown: https://process-bible.koeda.me/start/continuous-integration.md

This kit gives you one command that builds and tests, a workflow that runs it on the main branch and team rules. The workflow uses GitHub Actions; any build server can do the same. The [Continuous Integration page](../processes/continuous-integration.md) has the reasons and the sources.

## Before you start

- Everything needed to build the product is in version control, with one main branch.
- Some automated tests exist. Martin Fowler says Continuous Integration will not work without self-testing code.
- **Our reading:** the team agrees that a broken main branch comes before new work.

## Smallest version

Everyone merges into the main branch at least once a day, a build with tests checks each merge, and a failure is fixed or reverted at once. A build server on long-lived branches is not this.

## First day

**Our reading:** the order and timing of these steps, and of the first two weeks, are ours. Where a step names a source, the point is theirs.

1. Copy [the check script](continuous-integration/check.sh) to `scripts/check.sh`, put your build and test commands in it, and make it executable with `chmod +x`.
2. Run it on a fresh clone and fix what depends on your own machine.
3. Add [the workflow](continuous-integration/ci.yml) as `.github/workflows/ci.yml`. Add the steps that install your language and dependencies before the check.
4. Agree [the team rules](continuous-integration.md#file-working-agreementmd).
5. Push a change and watch the run.

## First two weeks

Steps 2 and 3, and the first cut in step 1, follow Martin Fowler's article on the practice. Going on toward one day, and step 4, are our reading.

1. List the branches and their ages. If they live for ten days, first cut them to five, then toward one.
2. Hide unfinished features: add the interface last, or use a feature flag.
3. Keep the build fast. Fowler cites the [Extreme Programming](extreme-programming.md) guideline of ten minutes.
4. Write down each broken build, how long it stayed broken and why.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Check script](continuous-integration/check.sh): the one command that people and the server both run.
- [GitHub Actions workflow](continuous-integration/ci.yml): runs it on pushes to main and on pull requests.
- [Team rules](continuous-integration.md#file-working-agreementmd)

## Signs it is working, signs it is not

Jez Humble, co-author of *Continuous Delivery*, offers a check: everyone pushes to trunk daily, every commit runs the unit tests, and a broken build is typically fixed within 10 minutes.

**Our reading:** the signs in this table are ours.

| Working | Not working |
|---|---|
| Merges are small and dull | A branch is merged once, when the feature is done |
| A red build is someone's next task | People push on top of a red build |
| People trust a failure | A test is rerun until it passes, or removed as unreliable |

## What to add next

A [deployment pipeline](../processes/deployment-pipeline.md), which takes the build that passed toward production.

## Hand it to your agent

Paste this into a coding agent in your repository. Protecting the branch is a setting you change yourself.

```text
Set up Continuous Integration files for this repository. Work only on files; do not push and do not change repository settings.

1. Read the README and build files to find the real build and test commands.
2. Create scripts/check.sh: a shell script with "set -eu" that runs those commands. Make it executable. If there is no test command, make the script print "add a test command to scripts/check.sh" and exit 1, so that it cannot pass by accident. Run it and report the result. If you cannot make a file executable, leave it as it is and tell me the command to run.
3. Create .github/workflows/ci.yml (or add to the existing workflow) that runs on push to the main branch and on pull_request, installs what the script needs, and runs scripts/check.sh. Use a current major version of each action. Give a new workflow only the permission contents: read.
4. Create docs/continuous-integration.md with these rules: merge to main at least once a day; run scripts/check.sh before pushing; fix or revert a red main at once; do not disable a test to get green without an issue and an owner; hide unfinished features.
5. Do not ask me questions. End by listing the settings I must change myself, such as requiring the check on the main branch.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: working-agreement.md

```markdown
# Integration rules

1. Everyone merges into main at least once a day.
2. Run `./scripts/check.sh` before you push.
3. A red main is fixed or reverted before anyone starts new work. Whoever pushed last looks first.
4. Nobody pushes on top of a red build, except the fix.
5. A test that fails at random gets an owner and a date. It is not rerun until green.
6. Unfinished work reaches main only where users cannot see it.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
