# Start Release Flow

Protect the main branch, cut one release branch per sprint and fix production through the main branch first.

This page as Markdown: https://process-bible.koeda.me/start/release-flow.md

The [Release Flow page](../processes/release-flow.md) has the reasons and the sources. This kit sets it up on one repository.

## Before you start

- You deploy on a rhythm, such as at the end of each sprint. **Our reading:** if every merge can go straight to production, skip the release branch.
- The main branch builds and its tests pass today. **Our reading:** repair that first if it does not.
- You can protect branches on your hosting service.
- You support one version in production, plus the next one while it rolls out. Old versions that customers keep need another plan.

## Smallest version

One protected main branch, short topic branches merged by pull request, a `releases/<name>` branch cut from main and deployed at the end of each sprint, and fixes that go to main first and are then cherry-picked. Release branches never merge back.

## First day

1. Protect the main branch: changes arrive by pull request, and a build must pass.
2. Restrict who can create branches under `releases/`. **Our reading:** also require a pull request and a passing build on those branches.
3. Copy [the release runbook](release-flow.md#file-release-runbookmd) into the repository and fill in the sprint length, the deploy command and who cuts the branch.
4. Add [the pull request template](release-flow.md#file-pull_request_templatemd).
5. **Our reading:** rehearse the hotfix steps on a throwaway branch named `releases/rehearsal`, then delete it.

## First two weeks

1. Keep topic branches short, and hide unfinished features behind flags.
2. At the end of the first sprint, cut `releases/<name>` from main and deploy it.
3. Fix the first urgent problem in main, then cherry-pick it to the release branch with its own pull request.
4. **Our reading:** write down every cherry-pick that failed to apply and what it depended on.
5. When the new release is everywhere, leave the old branch behind.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Release runbook](release-flow.md#file-release-runbookmd): cutting, deploying, fixing and retiring a release branch.
- [Pull request template](release-flow.md#file-pull_request_templatemd): asks whether a change must also reach the running release.

## Signs it is working, signs it is not

Working:

- Merging into main does not stop while a release rolls out.
- **Our reading:** every fix on a release branch can be found on main.

Not working, where the last two signs are our reading:

- A bug comes back with the next release, because its fix went only to the release branch.
- Pull requests are weeks old.
- Someone merges main into a release branch.

## What to add next

[Feature toggles](../processes/feature-toggles.md), if unfinished work still holds back merges. Plan when each flag is removed. If the sprint wait itself hurts, compare with [continuous delivery](../processes/continuous-delivery.md).

## Hand it to your agent

Paste this into a coding agent in your repository. Branch protection is a setting on the hosting service, which you change yourself.

```text
Set up Release Flow in this repository. Work only on files; do not push, and do not change settings on the hosting service.

1. Create docs/release-runbook.md. It must say:
   - All work merges into main by pull request with a passing build.
   - At the end of each sprint, cut releases/<name> from main and deploy it.
   - An urgent fix is merged into main first, then cherry-picked (git cherry-pick -x) to the running release branch through its own pull request.
   - Release branches never merge back into main.
   - Retire a release branch once the next release is deployed everywhere.
   Include the exact git commands for cutting a release and for a fix. Leave <sprint length>, <deploy command> and <release owner> as placeholders unless the repository already states them. If docs/release-runbook.md already exists, edit it instead of replacing it.
2. Create .github/pull_request_template.md (or add to the existing one) with a question: does this change also need to reach the running release branch?
3. If the repository has a build or test command, list it in the runbook as the check that must pass. Do not invent one.
4. Finish by listing the settings I must change myself: protect main (pull request and passing build required), require the same on releases/*, and restrict who can create releases/* branches. List any placeholder you left.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: pull_request_template.md

```markdown
## What changes and why

## Unfinished work
- [ ] Nothing unfinished is visible to users, or it is behind a flag (name it):

## Running release
- [ ] Not needed there
- [ ] Needed: cherry-pick to `releases/____` after this merges
```

### File: release-runbook.md

````markdown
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
````

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
