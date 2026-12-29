# Git Flow

`git-flow` · workflow · How code flows · also called git-flow, GitFlow

A Git branching model with two permanent branches and three kinds of short-lived ones, built around releases.

* This page as Markdown: https://process-bible.koeda.me/processes/git-flow.md
* Origin: Vincent Driessen, 2010
* Starter kit: [Start Git Flow](../kits/git-flow.md)
* With AI (no-change-reported): Neither the original article nor its 2020 note mentions AI agents.[^driessen]

## Words used here

| Word | What it means here |
|---|---|
| `master` | The permanent branch that holds released states only, each tagged.[^driessen] **Our reading:** in trunk-based work, the main branch takes new work directly, before any release. |
| `develop` | The permanent branch with the latest finished work for the next release.[^driessen] |
| Release branch | A branch cut from `develop` to finish one release, taking only fixes and version details.[^driessen] |
| Hotfix | An urgent fix to what is released, started from `master`.[^driessen] |
| Release | A version that goes out, recorded as a tagged commit on `master`.[^driessen] |

## What it solves

- **Fixing what is out while new work goes on.** A hotfix starts from the released state, so unfinished features do not go out with the fix.[^driessen]
- **Stabilizing a release without stopping development.** Once a release branch is cut, only fixes go into it, and work on later releases continues on `develop`.[^driessen]
- **Knowing what was released.** Every commit on `master` is a release with a tag.[^driessen]

## What it does not solve

- **Our reading:** it does not shorten the wait between finishing a change and users getting it. The wait is built in: work collects on `develop` until someone cuts a release.
- **Our reading:** painful merges can still happen. A feature branch that lives for weeks still meets everyone else's changes at the end.
- **Our reading:** testing and review have no rules here, and deployment gets a single remark about a Git hook on `master`.[^driessen] A branch can be merged while the code in it is broken.
- **Our reading:** patching an older release has no kind of branch. Hotfixes start from the version now in production, so a team with several versions in the field has to add its own.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Formal releases, weeks or months apart | fits | Each release gets a branch to stabilize it.[^driessen] Chacon advises Git Flow for this case.[^chacon-2011] |
| Several versions in use at once | fits | The author says Git Flow may still suit such software.[^driessen] See the gap for older releases above. |
| Web service deployed continuously | strains | The author advises a much simpler workflow.[^driessen] |

Scott Chacon made the same point from GitHub's side in 2011. GitHub deployed several times a day, so it kept one deployable main line with a branch for each change, and called that GitHub Flow.[^chacon-2011]

## Strengths and weaknesses

- **Strength:** every supporting branch has a stated branch to start from and branches to merge into.[^driessen]
- **Strength:** developers in a 2025 study valued branch-based workflows, a group that includes Git Flow and GitHub Flow, for isolating work, keeping code organized and maintaining released versions.[^lopes-2025]
- **Weakness:** Chacon found it more complicated than most teams need. The helper script that enforces it works on the command line and not in a Git GUI.[^chacon-2011]
- **Weakness:** respondents in the same 2025 study said that more branches, above all long-lived ones, are harder to manage and keep up to date.[^lopes-2025]

The study had 50 usable survey answers and 22 interviews, all from Brazilian developers, and only six answers came from users of trunk-based development.[^lopes-2025] **Our reading:** it cannot rank Git Flow against that way of working.

## How to adopt it

Step 1 applies the author's 2020 advice, and the branch rules in steps 2 to 6 are Driessen's.[^driessen] **Our reading:** protecting the two lines and keeping feature branches to a few days are additions of this page.

1. Check that you ship versions. If every merge goes to production, use [GitHub Flow](github-flow.md) or [trunk-based development](trunk-based-development.md).
2. Create `develop` from `master` and protect both.
3. Branch each feature from `develop` and merge it back with `--no-ff`, keeping branches to a few days.
4. Cut `release-<version>` when the features for that version are in, and allow only fixes on it.
5. Merge the release into `master`, tag it, and merge it back into `develop`.
6. For an urgent fix, branch from the tag on `master` and merge into both lines. While a release branch is open, merge into it in place of `develop`.

## How it goes wrong

- **Adopted as the default.** Its author warns against treating it, or any model, as a cure for every project.[^driessen]
- **Feature branches live too long.** DORA reports that long-lived branches need larger and more complex merges, stabilization periods and code freezes.[^dora-tbd]
- **Our reading:** a hotfix is merged into `master` and never carried back, and the next release brings the bug back.
- **Our reading:** the release branch turns into a second development branch because features keep being added to it.

## Problems it addresses

* `multiple-versions`: A hotfix branches from the tagged release in production, leaving unfinished work behind. (the proposer's own material)[^driessen]
* `unfinished-blocks-release`: A release branch takes only bug fixes while features for later releases wait. (the proposer's own material)[^driessen]

## Problems it is named as not solving

* `releases-rare`: **Our reading:** Finished work waits on develop until a release branch carries it out.

## The rows the chooser weighs

* Fits `release-cadence=periodic`: Explicitly versioned software gets a branch to stabilize each release. (the proposer's own material)[^driessen]
* Strains `release-cadence=continuous`: The author advises a much simpler workflow for software delivered continuously. (the proposer's own material)[^driessen]

## Relations

* this alternative-to [GitHub Flow](github-flow.md): GitHub Flow keeps one long-lived branch and deploys each change once it is merged.
* this alternative-to [Trunk-Based Development](trunk-based-development.md): Trunk-based development merges small changes into one line at least daily.
* this implements [Release branching](release-branching.md): Git Flow stabilizes each release on a branch of its own.
* [Collective Code Construction Contract](collective-code-construction-contract.md) alternative-to this: C4 bans topic branches in the project repository and releases by tagging main.
* [GitHub Flow](github-flow.md) reaction-to this: Chacon proposed it as a much simpler process than git-flow for a team that deploys all the time.
* [GitLab Flow](gitlab-flow.md) reaction-to this: GitLab's 2014 text calls git-flow too complex for most uses.

## Comparisons, combinations and tools

* Comparison: [Trunk-Based Development, GitHub Flow, GitLab Flow and Git Flow](../compare/branching-models.md)

## Sources

[^driessen]: Vincent Driessen (2010). [A successful Git branching model (January 2010, with a note added in March 2020)](https://nvie.com/posts/a-successful-git-branching-model/). Primary source, accessed 2026-12-26.

[^chacon-2011]: Scott Chacon (2011). [GitHub Flow](https://scottchacon.com/2011/08/31/github-flow/). Commentary, accessed 2026-12-26.

[^dora-tbd]: DORA (n.d.). [DORA capabilities: Trunk-based development](https://dora.dev/capabilities/trunk-based-development/). Field study or report, accessed 2026-12-26.

[^lopes-2025]: Pedro Lopes, Paola Accioly, Paulo Borba, Vitor Menezes (2025). [Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches](https://arxiv.org/abs/2507.08943). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
