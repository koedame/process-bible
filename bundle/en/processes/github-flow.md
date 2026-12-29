---
type: Process
title: GitHub Flow
description: A lightweight Git workflow with one main line, a branch for each change, and a pull request before it merges.
x-pb-id: github-flow
x-pb-kind: workflow
x-pb-layer: code-flow
x-pb-aliases: [GitHub flow]
x-pb-origin:
  by: [Scott Chacon]
  year: 2011
  source: chacon-2011
x-pb-relations:
  - to: git-flow
    type: reaction-to
    note: Chacon proposed it as a much simpler process than git-flow for a team that deploys all the time.
  - to: trunk-based-development
    type: alternative-to
    note: trunkbaseddevelopment.com calls them very close when branches are merged after a prioritized review, and names where the release is made from as the crucial difference.
  - to: pull-request-review
    type: used-with
    note: Chacon's rules merge a branch after someone else has reviewed it in a pull request.
x-pb-solves:
  - problem: releases-rare
    how: Each reviewed change is deployed without waiting for a release to be put together.
    evidence: origin
    source: chacon-2011
  - problem: unfinished-blocks-release
    how: Each set of unrelated changes has its own branch, so a delay in one does not delay the others.
    evidence: origin
    source: github-docs
  - problem: main-branch-breaks
    how: The main branch is kept deployable, and a branch is merged after review once it passes CI.
    evidence: origin
    source: chacon-2011
x-pb-does-not-solve:
  - problem: review-queues
    how: Changes pass through a pull request, and the rules set no time limit for the review.
    evidence: reading
  - problem: multiple-versions
    how: It has no branch for keeping an older release patched.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: The author advises it for teams that push to production every day and are constantly testing and deploying.
    evidence: origin
    source: chacon-2011
  - when: { release-cadence: periodic }
    effect: strains
    why: The author says git-flow makes sense for formal releases weeks or months apart.
    evidence: origin
    source: chacon-2011
  - when: { team-count: many }
    effect: strains
    why: A Microsoft team with hundreds of developers said that deploying each pull request before merging it would decimate its velocity.
    evidence: field
    source: thomson-2018
x-pb-ai-era:
  status: no-change-reported
  summary: The steps on the current GitHub Docs page for GitHub flow do not mention AI agents.
  source: github-docs
x-pb-sources:
  - key: chacon-2011
    title: GitHub Flow
    author: Scott Chacon
    year: 2011
    url: https://scottchacon.com/2011/08/31/github-flow/
    kind: primary
    accessed: 2026-12-26
  - key: github-docs
    title: GitHub flow
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/get-started/using-github/github-flow
    kind: primary
    accessed: 2026-12-26
  - key: gupta-2015
    title: Deploying branches to GitHub.com
    author: Aman Gupta
    year: 2015
    url: https://github.blog/2015-06-02-deploying-branches-to-github-com/
    kind: primary
    accessed: 2026-12-26
  - key: thomson-2018
    title: "Release Flow: How We Do Branching on the VSTS Team"
    author: Edward Thomson
    year: 2018
    url: https://devblogs.microsoft.com/devops/release-flow-how-we-do-branching-on-the-vsts-team/
    kind: field
    accessed: 2026-12-26
  - key: ms-learn
    title: How Microsoft develops with DevOps
    author: Microsoft
    year: 2022
    url: https://learn.microsoft.com/en-us/devops/develop/how-microsoft-develops-devops
    kind: field
    accessed: 2026-12-26
  - key: fowler-2020
    title: Patterns for Managing Source Code Branches
    author: Martin Fowler
    year: 2020
    url: https://martinfowler.com/articles/branching-patterns.html
    kind: commentary
    accessed: 2026-12-26
  - key: tbd-alternatives
    title: Alternative branching models
    author: trunkbaseddevelopment.com
    year: n.d.
    url: https://trunkbaseddevelopment.com/alternative-branching-models/
    kind: commentary
    accessed: 2026-12-26
  - key: shakikhanli-2024
    title: "Analyzing Branching Strategies for Project Productivity: Identifying the Preferred Approach"
    author: [Ulvi Shakikhanli, Vilmos Bilicki]
    year: 2024
    url: https://publicatio.bibl.u-szeged.hu/36277/7/35079778.pdf
    kind: field
    accessed: 2026-12-26
  - key: lopes-2025
    title: "Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches"
    author: [Pedro Lopes, Paola Accioly, Paulo Borba, Vitor Menezes]
    year: 2025
    url: https://arxiv.org/abs/2507.08943
    kind: field
    accessed: 2026-12-26
  - key: github-agent-risks
    title: Risks and mitigations for GitHub Copilot cloud agent
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/risks-and-mitigations
    kind: primary
    accessed: 2026-12-26
x-pb-kit: github-flow
x-pb-reviewed: 2026-12-26
---
GitHub Flow is a Git workflow with one long-lived main line. Each change gets its own branch, is discussed in a pull request and is merged back. GitHub Docs calls it "a lightweight, branch-based workflow".[^github-docs]

## At a glance

![Three timelines of one branch: deploy after the merge in 2011, deploy before the merge in 2015, and no deploy step in the current documentation](github-flow.svg)

Time runs from left to right. In all three rows a branch leaves main, collects commits and comes back. Chacon's 2011 rules merge after a sign-off and deploy at once.[^chacon-2011] GitHub.com in 2015 deployed the branch and merged it after production had confirmed it.[^gupta-2015] The current documentation ends at merging and deleting the branch.[^github-docs]

## Words used here

| Word | What it means here |
|---|---|
| `main` | The one branch with a fixed meaning. Chacon's 2011 text calls it `master` and requires that it can be deployed at any time.[^chacon-2011] |
| Deploy | **Our reading:** to put code into production, where users meet it. The accounts on this page differ on whether this happens before or after the merge. |
| Pull request | Opened when you want feedback or help, as well as when the branch looks ready to merge.[^chacon-2011] **Our reading:** it can start long before the work is finished. |

## Where it comes from

Scott Chacon described the flow on 31 August 2011 as the way GitHub worked.[^chacon-2011] Chacon taught Git, was often asked about git-flow, and found it more complicated than most teams need. GitHub deployed every day, often several times a day, and had no real releases. It had 35 employees, of whom 15 to 20 might work on github.com at the same time.[^chacon-2011]

The 2011 rules are these:[^chacon-2011]

1. Anything in the `master` branch is deployable.
2. For new work, create a branch off `master` with a descriptive name.
3. Commit to it locally and push it to the same name on the server regularly.
4. Open a pull request when you need feedback or help, or when the branch looks ready.
5. Merge into `master` after someone else has reviewed and signed off.
6. Once it is merged and pushed, deploy immediately.

The order of merge and deploy did not stay that way. In June 2015 Aman Gupta wrote that GitHub used "a variant of the Flow pattern": code was deployed from the pull request branch and merged once it was confirmed in production.[^gupta-2015] A bad branch deploy was rolled back by deploying `master` again, and the deploy tool refused a branch until CI had run and passed, though emergencies could override this.[^gupta-2015] A branch went to production after it had passed automated tests, code review and a check in staging.[^gupta-2015]

In 2018 Edward Thomson of Microsoft quoted a GitHub guide, "Understanding GitHub Flow", with the same order: deploy the reviewed and tested branch, verify it in production, then merge.[^thomson-2018] Microsoft's documentation calls this an often overlooked part of GitHub Flow.[^ms-learn]

The GitHub Docs page read in December 2026 has six steps: create a branch, make changes, create a pull request, address review comments, merge the pull request and delete the branch. None of them is a deployment.[^github-docs] The page says the flow is useful beyond code: GitHub applies it to site policy, documentation and its roadmap.[^github-docs]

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

## How it goes wrong

- **Pull requests sit.** "Pull requests left waiting for days are long-lived feature branches by another name," says trunkbaseddevelopment.com.[^tbd-alternatives]
- **A deployed branch is never merged.** The same site warns of a small risk of regression in the next release.[^tbd-alternatives]
- **A stale branch is deployed.** It can lack changes that are already in production.[^tbd-alternatives] GitHub's deploy tool merged `master` into a branch that was behind before deploying it.[^gupta-2015]
- **Deploys queue up.** Microsoft's documentation describes repositories where several hundred developers work. If each pull request there must be deployed for testing before it merges, developers spend time waiting.[^ms-learn]
- **Our reading:** a team takes the branches and the pull requests but has no tests on them. The main line can then stop being deployable, which breaks what Chacon calls basically the only hard rule.[^chacon-2011]

## How to adopt it

Step 3 restates two of Chacon's rules, and step 5 is in GitHub's page. Steps 1, 2 and 4 are our reading.

1. Make `main` the only long-lived branch, and require a passing check and one approval before a merge.
2. Run tests on each pushed branch.
3. Start one branch per change, named for what it does, and open the pull request early if you want advice.[^chacon-2011]
4. Write down one order: merge then deploy, or deploy the branch then merge. Say who rolls back and how.
5. Delete the branch after the merge.[^github-docs]

## How it relates

[Git Flow](git-flow.md) is what Chacon was answering.[^chacon-2011] [Trunk-based development](trunk-based-development.md) is close: Thomson and Microsoft's documentation count GitHub Flow as trunk-based,[^thomson-2018][^ms-learn] while the 2025 study files it under branch-based workflows.[^lopes-2025] The pull request step is [pull request review](pull-request-review.md).

## What changes with AI

The steps on the GitHub Docs page for GitHub flow do not mention AI agents.[^github-docs]

A separate GitHub Docs page describes limits on Copilot cloud agent. The agent pushes to a single branch, its draft pull requests must be reviewed and merged by a person, and it cannot approve or merge them.[^github-agent-risks] By default, GitHub Actions workflows do not run on its code until a user with write access approves them.[^github-agent-risks]

**Our reading:** an agent fits the branch and pull request steps as they stand. The load moves to the reviewer, so count the open pull requests per reviewer before you start more agents.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^chacon-2011]: Scott Chacon (2011). [GitHub Flow](https://scottchacon.com/2011/08/31/github-flow/). Primary source, accessed 2026-12-26.

[^github-docs]: GitHub Docs (n.d.). [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow). Primary source, accessed 2026-12-26.

[^gupta-2015]: Aman Gupta (2015). [Deploying branches to GitHub.com](https://github.blog/2015-06-02-deploying-branches-to-github-com/). Primary source, accessed 2026-12-26.

[^thomson-2018]: Edward Thomson (2018). [Release Flow: How We Do Branching on the VSTS Team](https://devblogs.microsoft.com/devops/release-flow-how-we-do-branching-on-the-vsts-team/). Field study or report, accessed 2026-12-26.

[^ms-learn]: Microsoft (2022). [How Microsoft develops with DevOps](https://learn.microsoft.com/en-us/devops/develop/how-microsoft-develops-devops). Field study or report, accessed 2026-12-26.

[^fowler-2020]: Martin Fowler (2020). [Patterns for Managing Source Code Branches](https://martinfowler.com/articles/branching-patterns.html). Commentary, accessed 2026-12-26.

[^tbd-alternatives]: trunkbaseddevelopment.com (n.d.). [Alternative branching models](https://trunkbaseddevelopment.com/alternative-branching-models/). Commentary, accessed 2026-12-26.

[^shakikhanli-2024]: Ulvi Shakikhanli, Vilmos Bilicki (2024). [Analyzing Branching Strategies for Project Productivity: Identifying the Preferred Approach](https://publicatio.bibl.u-szeged.hu/36277/7/35079778.pdf). Field study or report, accessed 2026-12-26.

[^lopes-2025]: Pedro Lopes, Paola Accioly, Paulo Borba, Vitor Menezes (2025). [Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches](https://arxiv.org/abs/2507.08943). Field study or report, accessed 2026-12-26.

[^github-agent-risks]: GitHub Docs (n.d.). [Risks and mitigations for GitHub Copilot cloud agent](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/risks-and-mitigations). Primary source, accessed 2026-12-26.
