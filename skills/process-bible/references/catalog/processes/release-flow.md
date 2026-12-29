# Release Flow

`release-flow` · workflow · How code flows · also called Microsoft release flow

Microsoft's trunk-based branching strategy with short topic branches and a release branch for each sprint.

* This page as Markdown: https://process-bible.koeda.me/processes/release-flow.md
* Origin: The VSTS team at Microsoft, 2018
* Starter kit: [Start Release Flow](../kits/release-flow.md)
* With AI (no-change-reported): The 2018 post that describes Release Flow does not mention AI agents.[^thomson-2018]

## Words used here

| Word | What it means here |
|---|---|
| Sprint | A period of three weeks, at the end of which the team cuts a release branch.[^ms-devops] **Our reading:** here it also sets when work is deployed. |
| Topic branch | A short branch from `main` for one fix or feature, merged by pull request.[^ms-devops] |
| Release branch | A branch such as `releases/M129` that holds what is in production. It never merges back.[^ms-devops] **Our reading:** in Git Flow, a release branch does merge back. |
| Cherry-pick | To copy one commit onto another branch, here usually a fix from `main` to the release branch.[^thomson-2018][^ms-devops] |
| Buildable | **Our reading:** in a state that can be built, so that `main` is never left broken. |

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

## How to adopt it

Steps 3, 4 and 6 are rules of the flow as its team describes it. **Our reading:** steps 1, 2 and 5 set up the repository for them.

1. Protect the main branch: changes arrive by pull request, with a build that must pass.
2. Keep topic branches short, and hide unfinished features behind flags.
3. At the end of each sprint, cut `releases/<name>` from the main branch and deploy it.[^thomson-2018][^ms-devops]
4. For an urgent fix, merge it into the main branch first, then cherry-pick it to the release branch.[^thomson-2018][^ms-devops]
5. Allow only a few people to create branches under `releases/`.
6. When the new release is everywhere, leave the old branch behind.[^ms-devops]

## How it goes wrong

- **A hotfix made only on the release branch.** The bug returns with the next sprint's release. Microsoft says this is easy to do during an outage.[^ms-devops]
- **A cherry-pick that does not apply.** Fowler notes that the picked commit may depend on changes the release branch does not have.[^fowler-2020]
- **Our reading:** topic branches that stay open are a failure to watch for. Pull requests that are weeks old mean the team has feature branches again.
- **Our reading:** another is merging the main branch into a release branch. It then receives work that was meant for the next release.

## Problems it addresses

* `unfinished-blocks-release`: A release branch keeps production apart from new work, which goes on merging into the main branch. (the proposer's own material)[^thomson-2018]
* `multiple-versions`: **Our reading:** A fix goes into the main branch first and is then cherry-picked to the release branch, so the next release has it too.[^ms-devops]
* `late-integration`: Working from a single main branch virtually eliminates merge debt. (the proposer's own material)[^ms-devops]

## Problems it is named as not solving

* `work-waits-in-queues`: With a deployment at the end of each three-week sprint, a new feature could take that long to reach production. (the proposer's own material)[^thomson-2018]

## The rows the chooser weighs

* Fits `release-cadence=periodic`: The team deploys at the end of each sprint from a new release branch. (the proposer's own material)[^thomson-2018]
* Fits `team-count=many`: It was chosen where hundreds of developers would have had to queue to deploy each pull request before merging it. (the proposer's own material)[^thomson-2018]
* Strains `release-cadence=continuous`: **Our reading:** High-throughput Continuous Delivery teams can release from the trunk and skip the release branch.[^tbd-release]

## Relations

* this derived-from [Trunk-Based Development](trunk-based-development.md): Microsoft's team describes it as a trunk-based approach with a release branch every sprint.
* this alternative-to [GitHub Flow](github-flow.md): GitHub Flow as Microsoft describes it deploys a change before merging it; Release Flow merges first and deploys each sprint.
* this implements [Release branching](release-branching.md): Each sprint's release is deployed from a branch of its own, cut from the main branch.
* this used-with [Feature toggles](feature-toggles.md): Flags separate deploying a feature from showing it to users.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^thomson-2018]: Edward Thomson (2018). [Release Flow: How We Do Branching on the VSTS Team](https://devblogs.microsoft.com/devops/release-flow-how-we-do-branching-on-the-vsts-team/). Primary source, accessed 2026-12-26.

[^ms-devops]: Microsoft (2022). [How Microsoft develops with DevOps](https://learn.microsoft.com/en-us/devops/develop/how-microsoft-develops-devops). Primary source, accessed 2026-12-26.

[^hewlett-2019]: Rich Hewlett (2019). [Moving teams to Trunk Based Development (an example)](https://richhewlett.com/2019/06/20/moving-teams-to-trunk-based-development/). Field study or report, accessed 2026-12-26.

[^tbd-release]: Paul Hammant (n.d.). [Trunk Based Development: Branch for release](https://trunkbaseddevelopment.com/branch-for-release/). Commentary, accessed 2026-12-26.

[^fowler-2020]: Martin Fowler (2020). [Patterns for Managing Source Code Branches](https://martinfowler.com/articles/branching-patterns.html). Commentary, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
