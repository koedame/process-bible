# Release branching

`release-branching` · practice · How code flows · also called release branch, release line, stabilization branch

A branch is cut for a release, so that it can be stabilized and patched while new work goes on elsewhere.

* This page as Markdown: https://process-bible.koeda.me/processes/release-branching.md
* Origin: Brad Appleton, Stephen Berczuk, Ralph Cabrera, Robert Orenstein, 1998
* Starter kit: [Start release branching](../kits/release-branching.md)
* With AI (no-change-reported): The descriptions of release branching cited here do not mention AI agents.[^fowler-branching]

## Words used here

| Word | What it means here |
|---|---|
| Main line | The shared line where later work goes on while a release branch is finished.[^fowler-branching] A trunk-based development site calls it trunk.[^tbd-release] |
| Freeze | A stop to new changes while a release is made stable. Branching lets the rest of the team carry on.[^streamed-lines] |
| Codeline | The 1998 paper's word for a line of development, such as one for each planned release.[^streamed-lines] |
| Tag | **Our reading:** a fixed name on one commit, used to record what was released. Unlike a branch, it does not move. |

## What it solves

- **Stabilizing without a freeze.** The people working on the release remove defects, while the rest of the team keeps adding features to the main line.[^fowler-branching][^streamed-lines]
- **Patching an old version.** Software that runs on customers' machines is upgraded when each customer chooses. A team keeps a branch open for each release still in use and applies fixes there.[^fowler-branching]
- **Holding a version through a slow release step.** A branch may be handy when a committee must approve a release or an app store sits in between, though a tag is often enough.[^fowler-branching]

## What it does not solve

- **Our reading:** it does not make the main line healthy. Fowler calls release branches valuable when a team cannot keep its main line healthy, so the defects are still arriving there.[^fowler-branching]
- **Our reading:** releases do not get more frequent. The branch helps to finish one release, and each open branch is one more thing to watch.
- **Carrying changes between versions.** Fixes needed by several release lines have to be propagated from earlier to later ones. The 1998 paper warns that a propagation chain three or more levels deep can bring extremely noticeable integration work. Creating release lines later, or keeping one line per major release, lowers this risk without removing it.[^streamed-lines]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Customers run several versions | fits | Fowler calls the pattern essential when teams must manage several versions in production.[^fowler-branching] |
| Monthly releases with fixes in between | fits | A branch cut a few days before the release gives it somewhere stable while new commits go on flowing into trunk.[^tbd-release] |
| A web service deployed many times a day | strains | Adding the fix and deploying again is simpler there, so release branches are likely left out.[^swe-at-google] |
| One version in production and a main line that is always healthy | strains | Any commit on the main line can be released, and a tag records which one.[^fowler-branching] |

## Strengths and weaknesses

- **Strength:** developers keep committing to trunk at full speed while the release is prepared.[^tbd-release]
- **Strength:** the branch represents the exact code that went into the release build.[^swe-at-google]
- **Weakness:** merging fixes from the release branch back to the main line gets harder as the two diverge.[^fowler-branching]
- **Weakness:** each active release branch is another version of the code to support.[^ms-branching]

Google's book on its own engineering calls release branches generally benign compared with development branches. The main difference it gives is that a release branch is expected to be abandoned, while a development branch is expected to merge back.[^swe-at-google]

## How to adopt it

1. Decide whether you need a branch at all. You can release from a tag on the main line and create the branch from that tag only when a released version needs a fix.[^tbd-release]
2. If you do branch ahead of a release, cut late, a few days before. You may cut from an earlier commit to leave unwanted work out.[^tbd-release]
3. Run on the release branch the same automated checks that guard the main line.[^tbd-release]
4. Fix each bug on the main line first, then copy the commit to the branch. Fix on the branch first only when you cannot reproduce a bug on the main line, and accept the risk that it returns.[^tbd-release]
5. Once a release is no longer in production, delete the branch. In Git, tag the released commit first.[^tbd-release]

## How it goes wrong

- **The fix stays on the branch.** The site warns that someone who fixes a bug on the release branch may forget to copy it to trunk. Forgetting, it says, means a regression in production some weeks later.[^tbd-release]
- **The copy does not apply.** A commit copied from the main line may depend on changes made there after the branch was cut.[^fowler-branching]
- **Our reading:** features keep arriving on the release branch, which makes it a second development line. A sign is a release date that moves each time something is added.
- **Our reading:** nobody retires old branches, and every security fix then has to be considered for each of them.

## Problems it addresses

* `unfinished-blocks-release`: The release is stabilized on its own line, so development can continue elsewhere instead of freezing. (the proposer's own material)[^streamed-lines]
* `multiple-versions`: Each release has its own line, which after shipping is where its maintenance fixes are made. (the proposer's own material)[^streamed-lines]

## Problems it is named as not solving

* `releases-rare`: **Our reading:** A release branch helps to finish a release and leaves how often releases happen unchanged.

## The rows the chooser weighs

* Fits `release-cadence=periodic`: Work is organized around delivery dates, and each planned release can have a line of its own. (the proposer's own material)[^streamed-lines]
* Strains `release-cadence=continuous`: Where software is deployed from trunk many times a day, adding a fix and redeploying is easier, so release branches are likely left out. (a study or report)[^swe-at-google]

## Relations

* this alternative-to [Continuous Deployment](continuous-deployment.md): A team that deploys each change can add a fix and redeploy without a release branch.
* [Git Flow](git-flow.md) implements this: Git Flow stabilizes each release on a branch of its own.
* [GitLab Flow](gitlab-flow.md) implements this: Its release-branch variant keeps a stable branch for each minor version.
* [Release Flow](release-flow.md) implements this: Each sprint's release is deployed from a branch of its own, cut from the main branch.
* [Release train](release-train.md) used-with this: In Fowler's description each departing train becomes a release branch that accepts only fixes.
* [Trunk-Based Development](trunk-based-development.md) used-with this: Teams that release less often may cut a release branch from the trunk just before a release.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^streamed-lines]: Brad Appleton, Stephen Berczuk, Ralph Cabrera, Robert Orenstein (1998). [Streamed Lines: Branching Patterns for Parallel Software Development](https://bradapp.com/acme/branching/). Primary source, accessed 2026-12-27.

[^fowler-branching]: Martin Fowler (2020). [Patterns for Managing Source Code Branches](https://martinfowler.com/articles/branching-patterns.html). Primary source, accessed 2026-12-26.

[^tbd-release]: Paul Hammant (n.d.). [Trunk Based Development: Branch for release](https://trunkbaseddevelopment.com/branch-for-release/). Commentary, accessed 2026-12-26.

[^swe-at-google]: Titus Winters (2020). [Software Engineering at Google, chapter 16: Version Control and Branch Management](https://abseil.io/resources/swe-book/html/ch16.html). Field study or report, accessed 2026-12-26.

[^ms-branching]: Microsoft (2026). [Adopt a Git branching strategy](https://learn.microsoft.com/en-us/azure/devops/repos/git/git-branching-guidance). Commentary, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
