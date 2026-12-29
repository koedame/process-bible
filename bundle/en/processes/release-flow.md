---
type: Process
title: Release Flow
description: Microsoft's trunk-based branching strategy with short topic branches and a release branch for each sprint.
x-pb-id: release-flow
x-pb-kind: workflow
x-pb-layer: code-flow
x-pb-aliases: [Microsoft release flow]
x-pb-origin:
  by: [The VSTS team at Microsoft]
  year: 2018
  source: thomson-2018
x-pb-relations:
  - to: trunk-based-development
    type: derived-from
    note: Microsoft's team describes it as a trunk-based approach with a release branch every sprint.
  - to: github-flow
    type: alternative-to
    note: GitHub Flow as Microsoft describes it deploys a change before merging it; Release Flow merges first and deploys each sprint.
  - to: release-branching
    type: implements
    note: Each sprint's release is deployed from a branch of its own, cut from the main branch.
  - to: feature-toggles
    type: used-with
    note: Flags separate deploying a feature from showing it to users.
x-pb-solves:
  - problem: unfinished-blocks-release
    how: A release branch keeps production apart from new work, which goes on merging into the main branch.
    evidence: origin
    source: thomson-2018
  - problem: multiple-versions
    how: A fix goes into the main branch first and is then cherry-picked to the release branch, so the next release has it too.
    evidence: reading
    source: ms-devops
  - problem: late-integration
    how: Working from a single main branch virtually eliminates merge debt.
    evidence: origin
    source: ms-devops
x-pb-does-not-solve:
  - problem: work-waits-in-queues
    how: With a deployment at the end of each three-week sprint, a new feature could take that long to reach production.
    evidence: origin
    source: thomson-2018
x-pb-fit:
  - when: { release-cadence: periodic }
    effect: fits
    why: The team deploys at the end of each sprint from a new release branch.
    evidence: origin
    source: thomson-2018
  - when: { team-count: many }
    effect: fits
    why: It was chosen where hundreds of developers would have had to queue to deploy each pull request before merging it.
    evidence: origin
    source: thomson-2018
  - when: { release-cadence: continuous }
    effect: strains
    why: High-throughput Continuous Delivery teams can release from the trunk and skip the release branch.
    evidence: reading
    source: tbd-release
x-pb-ai-era:
  status: no-change-reported
  summary: The 2018 post that describes Release Flow does not mention AI agents.
  source: thomson-2018
x-pb-sources:
  - key: thomson-2018
    title: "Release Flow: How We Do Branching on the VSTS Team"
    author: Edward Thomson
    year: 2018
    url: https://devblogs.microsoft.com/devops/release-flow-how-we-do-branching-on-the-vsts-team/
    kind: primary
    accessed: 2026-12-26
  - key: ms-devops
    title: How Microsoft develops with DevOps
    author: Microsoft
    year: 2022
    url: https://learn.microsoft.com/en-us/devops/develop/how-microsoft-develops-devops
    kind: primary
    accessed: 2026-12-26
  - key: ms-branching
    title: Adopt a Git branching strategy
    author: Microsoft
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/devops/repos/git/git-branching-guidance
    kind: primary
    accessed: 2026-12-26
  - key: guereca-2019
    title: Improving Azure DevOps cherry-picking
    author: Begona Guereca
    year: 2019
    url: https://devblogs.microsoft.com/devops/improving-azure-devops-cherry-picking/
    kind: primary
    accessed: 2026-12-26
  - key: hewlett-2019
    title: Moving teams to Trunk Based Development (an example)
    author: Rich Hewlett
    year: 2019
    url: https://richhewlett.com/2019/06/20/moving-teams-to-trunk-based-development/
    kind: field
    accessed: 2026-12-26
  - key: tbd-release
    title: "Trunk Based Development: Branch for release"
    author: [Paul Hammant]
    year: n.d.
    url: https://trunkbaseddevelopment.com/branch-for-release/
    kind: commentary
    accessed: 2026-12-26
  - key: fowler-2020
    title: Patterns for Managing Source Code Branches
    author: Martin Fowler
    year: 2020
    url: https://martinfowler.com/articles/branching-patterns.html
    kind: commentary
    accessed: 2026-12-26
x-pb-kit: release-flow
x-pb-reviewed: 2026-12-26
---
Release Flow is the name Microsoft's VSTS team gave its branching strategy, and Microsoft's Azure Repos guidance points to it when describing what the Azure DevOps team does.[^thomson-2018][^ms-branching] Everyone works from one main branch in a trunk-based way, the team cuts a release branch every sprint, and urgent changes are cherry-picked from the main branch into it.[^thomson-2018][^ms-branching]

## At a glance

![Short topic branches merge into main; release branches M129 and M130 are cut at sprint ends and never merge back; a hotfix goes to main and then to M129](release-flow.svg)

Time runs from left to right over three-week sprints. Topic branches leave `main` and return quickly.[^ms-devops] At the end of a sprint a release branch is cut and deployed, and it never merges back.[^thomson-2018][^ms-devops] A fix for production lands on `main` first and is then copied to the running release branch.[^thomson-2018][^ms-devops] A change merged early in a sprint waits for that sprint's end.[^thomson-2018] The record of use outside Microsoft found for this page is small: one first-person account of a team that says it followed the model.[^hewlett-2019]

## Words used here

| Word | What it means here |
|---|---|
| Sprint | A period of three weeks, at the end of which the team cuts a release branch.[^ms-devops] **Our reading:** here it also sets when work is deployed. |
| Topic branch | A short branch from `main` for one fix or feature, merged by pull request.[^ms-devops] |
| Release branch | A branch such as `releases/M129` that holds what is in production. It never merges back.[^ms-devops] **Our reading:** in Git Flow, a release branch does merge back. |
| Cherry-pick | To copy one commit onto another branch, here usually a fix from `main` to the release branch.[^thomson-2018][^ms-devops] |
| Buildable | **Our reading:** in a state that can be built, so that `main` is never left broken. |

## Where it comes from

Edward Thomson of Microsoft described it on 19 April 2018, in answer to the question of how Microsoft does its branching. There was no single answer: some teams, such as Windows, kept their own strategy.[^thomson-2018]

The VSTS team had once used a multi-level branching scheme that needed a full-time person for merging. It changed as the team moved from an on-premises product shipping every few years to a cloud service. It rejected GitHub Flow, which deploys a pull request to production before merging it: at over 200 pull requests a day, deploying each one first would have cut its speed severely.[^thomson-2018] Microsoft's Learn site, in an article updated in November 2022, presents this as the Microsoft release flow.[^ms-devops]

The rules are these:[^ms-devops]

| Branch | Starts from | Ends | Holds |
|---|---|---|---|
| `main` (`master` in 2018[^thomson-2018]) | permanent | | all new work, kept buildable |
| topic branch | `main` | merged by pull request | one bug fix or feature |
| `releases/M129` | `main`, at the end of sprint 129 | abandoned once the next release is everywhere | what is in production, plus cherry-picked fixes |

Release branches never merge back into the main branch.[^ms-devops]

Microsoft's pages describe two orders for a hotfix. The 2018 post and the Learn article make the change on the main branch first and cherry-pick it to the release branch.[^thomson-2018][^ms-devops] The post makes one exception, for a fix that no longer makes sense on the main branch.[^thomson-2018] A 2019 post on the same blog mentions Release Flow as a workflow that uses cherry-picks. It then walks through a general scenario, with a hotfix made on a branch off the release branch and cherry-picked to `master` afterwards.[^guereca-2019] The Azure Repos guidance teaches that release-branch-first order too, and says the Azure DevOps team does it the other way round.[^ms-branching]

## What it solves

- **Waiting to deploy before merging.** Developers keep merging into the main branch, and deployments are batched into timed releases.[^ms-devops]
- **New work disturbing production.** The release branch isolates what is in production while development continues.[^thomson-2018]
- **A fix lost at the next release.** Because the next release branches from the main branch, a fix made there first is in it.[^ms-devops]
- **Merge debt.** Microsoft says a single main branch virtually eliminates it.[^ms-devops]

## What it does not solve

- **Delay to users.** A new feature could take up to the three-week sprint to reach production, and a flag may still keep it from some users when it arrives.[^thomson-2018]
- **Two versions live at once.** While a release rolls out ring by ring, two release branches are in production, and a hotfix might have to go to both.[^ms-devops]
- **Our reading:** it is not a plan for supporting old versions that customers keep. In Microsoft's account the old branch is abandoned when the rollout ends.[^ms-devops]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A service deployed on a fixed rhythm | fits | Each sprint ends with a new release branch and its deployment.[^thomson-2018] |
| Hundreds of developers in one repository | fits | They merge without waiting for a deployment slot.[^ms-devops] |
| Every merge can go straight to production | strains | **Our reading:** the release branch adds a step with nothing to protect. Fowler writes that most of the best teams with a single version in production do not use release branches.[^fowler-2020] |
| A small team whose deployment queue is short | strains | **Our reading:** the problem that led Microsoft away from GitHub Flow is not there yet. |

## Strengths and weaknesses

- Microsoft says a cherry-pick to the release branch opens a pull request of its own, which gives the fix the traceability and reliability of branch policies.[^ms-devops] This is the account of the company that runs the flow, with no comparison.
- **Strength:** Rich Hewlett reports that an enterprise team with five sprint teams adopted one trunk with a monthly release branch, following this model. The merge and test cycle before a release had taken 3 to 8 days; end-of-sprint merging was no longer needed.[^hewlett-2019]
- **Weakness:** fixing on the main branch first takes a few extra minutes, which the 2018 post says is worth it.[^thomson-2018]
- **Weakness:** in Hewlett's account, feature toggles added complexity and technical debt, and the team was still struggling to remove old ones as fast as it added new ones. He calls the debt temporary and worth it.[^hewlett-2019]

Hewlett's team did not follow the hotfix order: fixes could be made on either branch, and those on the release branch were merged back weekly.[^hewlett-2019] **Our reading:** the account supports one trunk with release branches more than the whole set of rules.

## How it goes wrong

- **A hotfix made only on the release branch.** The bug returns with the next sprint's release. Microsoft says this is easy to do during an outage.[^ms-devops]
- **A cherry-pick that does not apply.** Fowler notes that the picked commit may depend on changes the release branch does not have.[^fowler-2020]
- **Our reading:** topic branches that stay open are a failure to watch for. Pull requests that are weeks old mean the team has feature branches again.
- **Our reading:** another is merging the main branch into a release branch. It then receives work that was meant for the next release.

## How to adopt it

Steps 3, 4 and 6 are rules of the flow as its team describes it. **Our reading:** steps 1, 2 and 5 set up the repository for them.

1. Protect the main branch: changes arrive by pull request, with a build that must pass.
2. Keep topic branches short, and hide unfinished features behind flags.
3. At the end of each sprint, cut `releases/<name>` from the main branch and deploy it.[^thomson-2018][^ms-devops]
4. For an urgent fix, merge it into the main branch first, then cherry-pick it to the release branch.[^thomson-2018][^ms-devops]
5. Allow only a few people to create branches under `releases/`.
6. When the new release is everywhere, leave the old branch behind.[^ms-devops]

## How it relates

It is a form of [trunk-based development](trunk-based-development.md) with [release branching](release-branching.md) at the end of each sprint. [GitHub Flow](github-flow.md) is what Microsoft's team compared it with and did not adopt. [Feature toggles](feature-toggles.md) let code deploy before users see it. [Git Flow](git-flow.md) also has release branches, but merges them back, and keeps a second permanent branch.

## What changes with AI

Neither the 2018 post nor the Learn article mentions AI agents.[^thomson-2018][^ms-devops]

**Our reading:** agents that open many pull requests add load to the checks and reviews before the merge. If more of them merge, each sprint's release also carries more change to verify.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^thomson-2018]: Edward Thomson (2018). [Release Flow: How We Do Branching on the VSTS Team](https://devblogs.microsoft.com/devops/release-flow-how-we-do-branching-on-the-vsts-team/). Primary source, accessed 2026-12-26.

[^ms-devops]: Microsoft (2022). [How Microsoft develops with DevOps](https://learn.microsoft.com/en-us/devops/develop/how-microsoft-develops-devops). Primary source, accessed 2026-12-26.

[^ms-branching]: Microsoft (2026). [Adopt a Git branching strategy](https://learn.microsoft.com/en-us/azure/devops/repos/git/git-branching-guidance). Primary source, accessed 2026-12-26.

[^guereca-2019]: Begona Guereca (2019). [Improving Azure DevOps cherry-picking](https://devblogs.microsoft.com/devops/improving-azure-devops-cherry-picking/). Primary source, accessed 2026-12-26.

[^hewlett-2019]: Rich Hewlett (2019). [Moving teams to Trunk Based Development (an example)](https://richhewlett.com/2019/06/20/moving-teams-to-trunk-based-development/). Field study or report, accessed 2026-12-26.

[^tbd-release]: Paul Hammant (n.d.). [Trunk Based Development: Branch for release](https://trunkbaseddevelopment.com/branch-for-release/). Commentary, accessed 2026-12-26.

[^fowler-2020]: Martin Fowler (2020). [Patterns for Managing Source Code Branches](https://martinfowler.com/articles/branching-patterns.html). Commentary, accessed 2026-12-26.
