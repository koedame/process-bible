# GitHub Flow

`github-flow` · workflow · How code flows · also called GitHub flow

A lightweight Git workflow with one main line, a branch for each change, and a pull request before it merges.

* This page as Markdown: https://process-bible.koeda.me/processes/github-flow.md
* Origin: Scott Chacon, 2011
* Starter kit: [Start GitHub Flow](../kits/github-flow.md)
* With AI (no-change-reported): The steps on the current GitHub Docs page for GitHub flow do not mention AI agents.[^github-docs]

## Words used here

| Word | What it means here |
|---|---|
| `main` | The one branch with a fixed meaning. Chacon's 2011 text calls it `master` and requires that it can be deployed at any time.[^chacon-2011] |
| Deploy | **Our reading:** to put code into production, where users meet it. The accounts on this page differ on whether this happens before or after the merge. |
| Pull request | Opened when you want feedback or help, as well as when the branch looks ready to merge.[^chacon-2011] **Our reading:** it can start long before the work is finished. |

## What it solves

- **Releases that have to be assembled.** A hotfix and a small feature go through the same process, and each can be deployed as soon as it is reviewed.[^chacon-2011]
- **Knowing what to branch from.** `master` is the one branch with a fixed meaning, and it is safe to branch from or deploy.[^chacon-2011]
- **One change held up by another.** With a branch for each set of unrelated changes, a delay in one does not delay the rest.[^github-docs]
- **Work nobody else can see.** Branches are pushed to the server all the time, so a fetch shows what others are working on, and the work is backed up.[^chacon-2011]

## What it does not solve

- **Our reading:** it does not make review quick. A change waits at the pull request for as long as the reviewer takes.
- It does not cover several versions in production. Martin Fowler writes that GitHub Flow assumes a single version in production.[^fowler-2020]
- **Our reading:** deploying, watching and rolling back are left to you. GitHub's accounts describe its own way: a chat bot deployed,[^chacon-2011] and a bad branch deploy was undone by deploying `master`.[^gupta-2015] The current documentation page lists no deployment at all.[^github-docs]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Production deploys every day, with constant testing | fits | Chacon advises picking something this simple.[^chacon-2011] |
| Formal releases weeks or months apart, with hotfixes and maintenance branches | strains | Chacon says git-flow makes sense here.[^chacon-2011] |
| Hundreds of developers, each pull request deployed before merge | strains | Microsoft's VSTS team merged over 200 pull requests a day on average, and said deploying each one first would decimate its velocity.[^thomson-2018] |

## Strengths and weaknesses

Chacon's own view is that the flow is easy to learn, needs no helper script and works from a Git GUI.[^chacon-2011] Chacon also reports that the same steps handle one commit that took ten minutes and a branch of 50 commits that took two weeks.[^chacon-2011] That is the proposer's account, with no comparison measured.

- **Association:** a 2024 study of over 50,000 GitHub projects names GitHub Flow as the commonest of three strategies among highly productive ones: 45.8% in mono-repository projects and 45.3% in multi-repository projects.[^shakikhanli-2024]
- **Our reading:** that study cannot show that the flow made any project productive. It compares who uses what, and it does not say how it assigned a strategy to a repository.
- **Weakness:** Thomson writes that the system worked well for GitHub but did not scale to the needs of the VSTS team. With hundreds of developers, deploying before merging would have them contending for production.[^thomson-2018]

A 2025 study of Brazilian developers counts GitHub Flow among branch-based workflows, which some of its participants valued for organized code and for keeping features apart. Two survey answers are counted as GitHub Flow, and no factors are reported for it alone.[^lopes-2025]

## How to adopt it

Step 3 restates two of Chacon's rules, and step 5 is in GitHub's page. Steps 1, 2 and 4 are our reading.

1. Make `main` the only long-lived branch, and require a passing check and one approval before a merge.
2. Run tests on each pushed branch.
3. Start one branch per change, named for what it does, and open the pull request early if you want advice.[^chacon-2011]
4. Write down one order: merge then deploy, or deploy the branch then merge. Say who rolls back and how.
5. Delete the branch after the merge.[^github-docs]

## How it goes wrong

- **Pull requests sit.** "Pull requests left waiting for days are long-lived feature branches by another name," says trunkbaseddevelopment.com.[^tbd-alternatives]
- **A deployed branch is never merged.** The same site warns of a small risk of regression in the next release.[^tbd-alternatives]
- **A stale branch is deployed.** It can lack changes that are already in production.[^tbd-alternatives] GitHub's deploy tool merged `master` into a branch that was behind before deploying it.[^gupta-2015]
- **Deploys queue up.** Microsoft's documentation describes repositories where several hundred developers work. If each pull request there must be deployed for testing before it merges, developers spend time waiting.[^ms-learn]
- **Our reading:** a team takes the branches and the pull requests but has no tests on them. The main line can then stop being deployable, which breaks what Chacon calls basically the only hard rule.[^chacon-2011]

## Problems it addresses

* `releases-rare`: Each reviewed change is deployed without waiting for a release to be put together. (the proposer's own material)[^chacon-2011]
* `unfinished-blocks-release`: Each set of unrelated changes has its own branch, so a delay in one does not delay the others. (the proposer's own material)[^github-docs]
* `main-branch-breaks`: The main branch is kept deployable, and a branch is merged after review once it passes CI. (the proposer's own material)[^chacon-2011]

## Problems it is named as not solving

* `review-queues`: **Our reading:** Changes pass through a pull request, and the rules set no time limit for the review.
* `multiple-versions`: **Our reading:** It has no branch for keeping an older release patched.

## The rows the chooser weighs

* Fits `release-cadence=continuous`: The author advises it for teams that push to production every day and are constantly testing and deploying. (the proposer's own material)[^chacon-2011]
* Strains `release-cadence=periodic`: The author says git-flow makes sense for formal releases weeks or months apart. (the proposer's own material)[^chacon-2011]
* Strains `team-count=many`: A Microsoft team with hundreds of developers said that deploying each pull request before merging it would decimate its velocity. (a study or report)[^thomson-2018]

## Relations

* this reaction-to [Git Flow](git-flow.md): Chacon proposed it as a much simpler process than git-flow for a team that deploys all the time.
* this alternative-to [Trunk-Based Development](trunk-based-development.md): trunkbaseddevelopment.com calls them very close when branches are merged after a prioritized review, and names where the release is made from as the crucial difference.
* this used-with [Pull request review](pull-request-review.md): Chacon's rules merge a branch after someone else has reviewed it in a pull request.
* [Forking workflow](forking-workflow.md) used-with this: GitHub's guide to contributing follows GitHub flow with a fork, a branch and a pull request.
* [Git Flow](git-flow.md) alternative-to this: GitHub Flow keeps one long-lived branch and deploys each change once it is merged.
* [GitLab Flow](gitlab-flow.md) reaction-to this: It adds guidance on deployments, environments, releases and issues that the text found missing from GitHub flow.
* [Release Flow](release-flow.md) alternative-to this: GitHub Flow as Microsoft describes it deploys a change before merging it; Release Flow merges first and deploys each sprint.

## Comparisons, combinations and tools

* Comparison: [Trunk-Based Development, GitHub Flow, GitLab Flow and Git Flow](../compare/branching-models.md)

## Sources

[^chacon-2011]: Scott Chacon (2011). [GitHub Flow](https://scottchacon.com/2011/08/31/github-flow/). Primary source, accessed 2026-12-26.

[^github-docs]: GitHub Docs (n.d.). [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow). Primary source, accessed 2026-12-26.

[^gupta-2015]: Aman Gupta (2015). [Deploying branches to GitHub.com](https://github.blog/2015-06-02-deploying-branches-to-github-com/). Primary source, accessed 2026-12-26.

[^thomson-2018]: Edward Thomson (2018). [Release Flow: How We Do Branching on the VSTS Team](https://devblogs.microsoft.com/devops/release-flow-how-we-do-branching-on-the-vsts-team/). Field study or report, accessed 2026-12-26.

[^ms-learn]: Microsoft (2022). [How Microsoft develops with DevOps](https://learn.microsoft.com/en-us/devops/develop/how-microsoft-develops-devops). Field study or report, accessed 2026-12-26.

[^fowler-2020]: Martin Fowler (2020). [Patterns for Managing Source Code Branches](https://martinfowler.com/articles/branching-patterns.html). Commentary, accessed 2026-12-26.

[^tbd-alternatives]: trunkbaseddevelopment.com (n.d.). [Alternative branching models](https://trunkbaseddevelopment.com/alternative-branching-models/). Commentary, accessed 2026-12-26.

[^shakikhanli-2024]: Ulvi Shakikhanli, Vilmos Bilicki (2024). [Analyzing Branching Strategies for Project Productivity: Identifying the Preferred Approach](https://publicatio.bibl.u-szeged.hu/36277/7/35079778.pdf). Field study or report, accessed 2026-12-26.

[^lopes-2025]: Pedro Lopes, Paola Accioly, Paulo Borba, Vitor Menezes (2025). [Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches](https://arxiv.org/abs/2507.08943). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
