# Start release branching

Tag releases, branch only when a release needs its own line, fix on main first and retire old branches.

This page as Markdown: https://process-bible.koeda.me/start/release-branching.md

This kit gives you a branch register, a runbook of Git commands and a pull request template for release branches. The [release branching page](../processes/release-branching.md) has the reasons and the sources.

## Before you start

- You must stabilize a release while other work goes on, or patch a version that customers still run.
- If you deploy the main branch many times a day, you probably do not need this. Google's book on its own engineering says adding the fix and deploying again is simpler then.
- A main branch whose build passes. **Our reading:** a release branch does not repair an unhealthy one.

## Smallest version

A tag on every release. A branch only when one is needed, taking only what that release needs, deleted when the release is no longer in use.

## First day

**Our reading:** the order and timing of these steps, and of the first two weeks, are ours. Where a step names a source, the point is theirs.

1. List the versions in use in [the branch register](release-branching.md#file-registermd).
2. Tag the current release.
3. Decide: branch a few days before a release, or later from its tag when a fix is needed.
4. Add [the runbook](release-branching.md#file-runbookmd) and [the pull request template](release-branching.md#file-pull_request_templatemd) to the repository.
5. Run on `release/*` the same automated checks as on the main branch. Leave out jobs that deploy, publish or use secrets.

## First two weeks

The order of fixes in step 1 is the site's advice. Steps 2 and 3 are our reading.

1. Fix each bug on main first, then copy the commit to the release branch, as a [trunk-based development](trunk-based-development.md) site advises. It keeps fixing on the branch first for bugs you cannot reproduce on main.
2. Review the register weekly, and add a date to each branch for when support ends.
3. Rehearse one hotfix before you need it.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Runbook](release-branching.md#file-runbookmd): the Git commands for tagging, branching, fixing and retiring.
- [Branch register](release-branching.md#file-registermd)
- [Pull request template](release-branching.md#file-pull_request_templatemd)

## Signs it is working, signs it is not

**Our reading:** the register shows most of these.

| Working | Not working |
|---|---|
| Work on main never stops for a release | Features keep arriving on the release branch |
| Every fix on a branch can be found on main | A fixed bug returns in a later release |
| Each open branch matches a version in use | Nobody knows whether an old branch matters |

## What to add next

[Feature toggles](../processes/feature-toggles.md) if unfinished work forces early branches. If releases follow a fixed timetable, see [release train](../processes/release-train.md).

## Hand it to your agent

Paste this into a coding agent in your repository.

```text
Set up release branching in this repository. Work only on files; do not push, tag, create branches or change settings.

1. Read the tags, the branch names, the changelog and the CI configuration.
2. Create docs/release-runbook.md with exact git commands for: tagging a release with an annotated tag vX.Y.Z; creating release/X.Y from a tag or an earlier commit; fixing on main first and copying with git cherry-pick -x through a pull request into the release branch; tagging the patch release; deleting a retired branch after checking its last release is tagged.
3. Create docs/release-branches.md: a table of branch, version in production, who uses it, support ends and owner. Fill only what the repository shows; use TODO otherwise.
4. If the tests run only on main, make them run on pushes and pull requests to release/** too. Do this only for workflows that build and test. If a workflow also deploys, publishes or uses secrets, leave it as it is and tell me, so that a release branch cannot start a deployment.
5. Add to .github/pull_request_template.md (create it if missing) a question: which release branches also need this change?
6. Do not ask me questions. End by listing what I must decide and the settings I must change.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: pull_request_template.md

```markdown
## What changes

## Releases
- [ ] No release branch needs this.
- [ ] These need it: <branches>. I will open the copies after this merges.
- [ ] This is a copy (`git cherry-pick -x`) of a commit on main: <link>.
```

### File: register.md

```markdown
# Release branches in use

| Branch | Latest tag | Who runs it | Support ends | Owner |
|---|---|---|---|---|
```

### File: runbook.md

```markdown
# Release branches

## Tag a release

    git fetch origin
    git tag -a v2.3.0 -m "v2.3.0" <commit>
    git push origin v2.3.0

## Create a branch for it

From the tag when a released version needs a fix, or from a chosen commit a few days before a release:

    git switch -c release/2.3 v2.3.0
    git push -u origin release/2.3

## Fix a bug

1. Fix it on main through a pull request. Note the commit that landed.
2. Copy it:

       git fetch origin
       git switch -c backport-fix origin/release/2.3
       git cherry-pick -x <commit on main>
       git push -u origin backport-fix

3. Open a pull request into `release/2.3`. The same checks as on main must pass.
4. After the merge, tag the patch release (`v2.3.1`).

If the copy does not apply, the fix may depend on a change made on main after the branch was cut. Write the fix for the branch and say so in the pull request.

## Retire a branch

Check that the last released commit is tagged, then delete the branch:

    git fetch origin
    git tag --contains origin/release/2.3
    git push origin --delete release/2.3
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
