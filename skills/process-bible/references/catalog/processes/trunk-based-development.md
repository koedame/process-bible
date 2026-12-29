# Trunk-Based Development

`trunk-based-development` · workflow · How code flows · also called TBD

A branching model in which developers integrate small changes into one shared trunk and avoid long-lived development branches.

* This page as Markdown: https://process-bible.koeda.me/processes/trunk-based-development.md
* Origin: Software teams, Paul Hammant (documenter), 1995
* Starter kit: [Start Trunk-Based Development](../kits/trunk-based-development.md)
* With AI (changed): The documenting site says coding agents change the scale and not the principle, with commit queues and AI-led review to keep up.[^tbd-5min]

## What people mean by it

The name overlaps with continuous integration. Martin Fowler writes that tools used on feature branches blurred the meaning of "Continuous Integration", so some people started to say "Trunk-Based Development" instead. He notes that some make subtle distinctions between the two without a consistent usage, and he keeps the older name.[^fowler-2020] The site trunkbaseddevelopment.com says the two overlap widely: the branching model concentrates on source control and the developer's obligations, while continuous integration gives equal weight to machines that warn early.[^tbd-context]

| What "we do trunk-based development" can mean | How to tell | What to expect |
|---|---|---|
| Branches of a couple of days at most, as the site describes | Each branch has one developer or pair and is deleted after the merge | The model this page describes[^tbd-slfb] |
| Merging at least once a day, as DORA describes it | Branches typically last no more than a few hours | A stricter limit than the site's[^dora-tbd] |
| A branch called trunk that takes merges often | Several developers share side branches, or branches outlive a couple of days | The site says this is not the model, however often they merge.[^tbd-wrong] |

**Our reading:** ask how old the oldest unmerged branch is today, and how many people have committed to it.

## Words used here

| Word | What it means here |
|---|---|
| Trunk | The one branch that developers collaborate on, often named `main`.[^tbd-home] Fowler calls it a common synonym for mainline.[^fowler-2020] |
| Release branch | A branch cut just for one release, which takes fixes copied from the trunk.[^tbd-5min][^tbd-release] **Our reading:** unlike in Git Flow, it is not merged back. |
| Cherry-pick | To copy one commit onto another branch.[^tbd-release] |
| Build | **Our reading:** compiling and testing the code, usually run by a script or a server. A broken build means that this fails. |
| Build cop | A person who deals with a broken trunk.[^tbd-observed] |
| Feature flag | A switch that controls what an application can do.[^tbd-flags] **Our reading:** here it keeps unfinished work out of sight while its code is already on the trunk. |

## What it solves

- **Large merges.** DORA says fewer lines of development and small, frequent merges make merging less complex. Long-lived branches need bigger merges, stabilization and code freezes.[^dora-tbd]
- **Changes hidden from each other.** The site says code outside the shared branch may duplicate work, or be incompatible with it, without anyone seeing until the merge.[^tbd-5min]
- **Waiting to be releasable.** The aim is a trunk that could go live at short notice.[^tbd-5min]

## What it does not solve

- **A trunk that never breaks.** The site says the trunk will be found broken occasionally, and describes automatic rollback and a build cop for that.[^tbd-observed]
- **Changes that conflict in meaning.** Two changes can merge with no textual conflict and still break each other. The site says only the build can catch this.[^tbd-direct]
- **Slow review.** DORA lists a heavy review process as a common obstacle: when review is laborious and takes hours or days, developers batch up changes.[^dora-tbd]
- **Our reading:** switching branch models adds no tests. A team without a fast, trustworthy build has to build one first.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Releases many times a day | fits | No release branch is needed; changes are deployed from the trunk.[^dora-tbd] |
| Monthly releases | fits | A branch cut a few days before the release gives a stable place while the trunk moves on.[^tbd-release] |
| Tasks that take more than a couple of days | strains | The site expects pressure to group developers on a side branch and merge later.[^tbd-factors] |
| A build of 30 minutes or more | strains | The site says developers then manage only a couple of commits a day.[^tbd-factors] |
| Work run as waterfall | strains | The site says such a team is not close to the "do not break the build" habit the model needs.[^tbd-factors] |
| A team that does not keep its mainline healthy | strains | Fowler, writing about continuous integration, says feature branching is better for teams that do not and that need release branches to stabilize.[^fowler-2020] |

A 2025 study of Brazilian developers reports that trunk-based work favors projects that move fast, with experienced and smaller teams, and says the link to experience and team size needs further investigation.[^lopes-2025] Only 6 of its 50 analyzed survey responses came from trunk-based users, and the authors avoid drawing conclusions from their statistical tests.[^lopes-2025] The site, in contrast, reports very large teams in one trunk.[^tbd-home] **Our reading:** team size alone does not decide it.

## Strengths and weaknesses

- **Strength:** DORA's analysis of its 2016 and 2017 data found higher delivery and operational performance in teams with three or fewer active branches, daily merges to the trunk, and no code freezes or integration phases.[^dora-tbd] We read this page, not the two reports it links.
- **Strength:** Microsoft, describing its own teams, says working out of a single main branch virtually eliminates merge debt. It names repositories with several hundred developers. This is its own account, with no comparison.[^ms-devops]
- **Strength:** Rich Hewlett reports that moving five sprint teams from separate branches to one trunk ended the merging at the end of each sprint and improved cycle time.[^hewlett-2019] It is a single account and gives no figure for the gain.
- **Weakness:** Hewlett also says feature flags added complexity and technical debt, and that getting teams to remove old flags proved harder than expected.[^hewlett-2019]
- **Weakness:** in the 2025 study's survey, seven mentions raised the concern that it could perform worse when a project has many contributors, features and tasks.[^lopes-2025]

A master's thesis followed a large company, Adyen, as it began moving from trunk-based development to merge requests. Its trunk-based setup had no separate branches, and review came after a change reached the trunk. With merge requests, the median time to close a review fell from about five days to 16 hours, and comments per review rose. Most of the eight developers interviewed afterwards also said development had slowed.[^deboer-2021] **Our reading:** review moved before the merge and the review tool changed too, so this does not rank the two models. Review is still the part to watch.

## How to adopt it

The steps with footnotes rest on those sources. **Our reading:** step 2 is how to get the build ready for them.

1. Pick one trunk and stop creating long-lived development branches.[^tbd-home]
2. Make the build and tests fast enough to run before every push, and run them again on the trunk.
3. Keep any branch to a day or two and to one developer or pair, and delete it after the merge.[^tbd-slfb]
4. Split tasks so that each change can go live on its own. Hide the unfinished ones behind a flag.[^tbd-home]
5. Agree that review happens as soon as a change is ready.[^dora-tbd]
6. Release from the trunk. If releases are far apart, cut a branch just before each one, fix bugs on the trunk and cherry-pick them across.[^tbd-5min][^tbd-release]

## How it goes wrong

- **Fixing on the release branch.** A fix made there may never reach the trunk, and the next release can then bring the bug back.[^tbd-wrong]
- **Code freezes.** The site treats a freeze, or backing unready commits out before a release, as a sign the model is not working.[^tbd-wrong]
- **Review left in a queue.** A change is submitted and its author starts something else. DORA advises reviewing at the moment the code is ready.[^dora-tbd]
- **Merging without tests.** DORA says tests must run against changes before they are committed, to keep the trunk working.[^dora-tbd]
- **Flags that stay.** The site warns that flags are often forgotten once the team moves to new work.[^tbd-flags]

## Problems it addresses

* `late-integration`: Small merges at least daily replace the large, complex merges of long-lived branches. (a study or report)[^dora-tbd]
* `unfinished-blocks-release`: Unfinished work can sit behind a feature flag, so a release is cut without waiting for it. (the proposer's own material)[^tbd-release]

## Problems it is named as not solving

* `review-queues`: It needs quick review and does not supply it, and reviews that are laborious and take hours or days push developers back to large batches. (a study or report)[^dora-tbd]
* `main-branch-breaks`: The site that documents it says the trunk will still be found broken occasionally. (the proposer's own material)[^tbd-observed]

## The rows the chooser weighs

* Fits `release-cadence=continuous`: Teams with a higher release cadence release directly from the trunk. (the proposer's own material)[^tbd-5min]
* Fits `release-cadence=periodic`: A release branch cut just before the release gives a stable place while work on the trunk goes on. (the proposer's own material)[^tbd-release]
* Fits `team-count=many`: The site reports that Google keeps 35,000 developers and QA automators in one trunk. (the proposer's own material)[^tbd-home]
* Strains `who-writes-code=mostly-agents`: At agent commit rates, the site says, committing straight to the trunk needs a commit queue, a fast local build and agents that talk before touching shared code. (the proposer's own material)[^tbd-direct]

## Relations

* this used-with [Continuous Integration](continuous-integration.md): The documenting site says the two overlap widely, and DORA calls trunk-based development a required practice for continuous integration.
* this used-with [Feature toggles](feature-toggles.md): A flag keeps unfinished work on the trunk from taking effect in a release.
* this used-with [Release branching](release-branching.md): Teams that release less often may cut a release branch from the trunk just before a release.
* this used-with [Branch by abstraction](branch-by-abstraction.md): It lets a long replacement proceed on the trunk without a long-lived branch.
* [Feature branch workflow](feature-branch-workflow.md) alternative-to this: Trunk-based development has people merge into one shared branch at least daily instead of holding a feature apart.
* [Git Flow](git-flow.md) alternative-to this: Trunk-based development merges small changes into one line at least daily.
* [GitHub Flow](github-flow.md) alternative-to this: trunkbaseddevelopment.com calls them very close when branches are merged after a prioritized review, and names where the release is made from as the crucial difference.
* [Merge queue](merge-queue.md) used-with this: Paul Hammant's site describes the queue as a way through the race to push to a busy trunk.
* [Release Flow](release-flow.md) derived-from this: Microsoft's team describes it as a trunk-based approach with a release branch every sprint.
* [Stacked changes](stacked-changes.md) used-with this: Paul Hammant's site says Jujutsu and Sapling make stacks of small commits easy, which suits the small-commit habit of trunk-based development.
* [Strangler fig](strangler-fig.md) used-with this: The Trunk Based Development site describes strangulation as a way to make a large change while staying able to go live.

## Comparisons, combinations and tools

* Comparison: [Trunk-Based Development, GitHub Flow, GitLab Flow and Git Flow](../compare/branching-models.md)
* Combination: [Trunk-Based Development with Feature toggles and Continuous Delivery](../combine/releasing-from-the-trunk.md)

## Sources

[^tbd-home]: Paul Hammant (n.d.). [Trunk Based Development: Introduction](https://trunkbaseddevelopment.com/). Primary source, accessed 2026-12-26.

[^tbd-context]: Paul Hammant (n.d.). [Trunk Based Development: Context](https://trunkbaseddevelopment.com/context/). Primary source, accessed 2026-12-26.

[^tbd-5min]: Paul Hammant (n.d.). [Trunk Based Development: Five-minute overview](https://trunkbaseddevelopment.com/5-min-overview/). Primary source, accessed 2026-12-26.

[^tbd-slfb]: Paul Hammant (n.d.). [Trunk Based Development: Short-Lived Feature Branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/). Primary source, accessed 2026-12-26.

[^tbd-release]: Paul Hammant (n.d.). [Trunk Based Development: Branch for release](https://trunkbaseddevelopment.com/branch-for-release/). Primary source, accessed 2026-12-26.

[^tbd-direct]: Paul Hammant (n.d.). [Trunk Based Development: Committing straight to the trunk](https://trunkbaseddevelopment.com/committing-straight-to-the-trunk/). Primary source, accessed 2026-12-26.

[^tbd-factors]: Paul Hammant (n.d.). [Trunk Based Development: Deciding factors](https://trunkbaseddevelopment.com/deciding-factors/). Primary source, accessed 2026-12-26.

[^tbd-observed]: Paul Hammant (n.d.). [Trunk Based Development: Observed habits](https://trunkbaseddevelopment.com/observed-habits/). Primary source, accessed 2026-12-26.

[^tbd-wrong]: Paul Hammant (n.d.). [Trunk Based Development: You're doing it wrong](https://trunkbaseddevelopment.com/youre-doing-it-wrong/). Primary source, accessed 2026-12-26.

[^tbd-flags]: Paul Hammant (n.d.). [Trunk Based Development: Feature flags](https://trunkbaseddevelopment.com/feature-flags/). Primary source, accessed 2026-12-26.

[^dora-tbd]: DORA (n.d.). [DORA capabilities: Trunk-based development](https://dora.dev/capabilities/trunk-based-development/). Field study or report, accessed 2026-12-26.

[^fowler-2020]: Martin Fowler (2020). [Patterns for Managing Source Code Branches](https://martinfowler.com/articles/branching-patterns.html). Commentary, accessed 2026-12-26.

[^lopes-2025]: Pedro Lopes, Paola Accioly, Paulo Borba, Vitor Menezes (2025). [Choosing the Right Git Workflow: A Comparative Analysis of Trunk-based vs. Branch-based Approaches](https://arxiv.org/abs/2507.08943). Field study or report, accessed 2026-12-26.

[^deboer-2021]: T. de Boer (2021). [From Trunk-Based to Merge Requests: A Field Study at Adyen (master's thesis)](https://repository.tudelft.nl/record/uuid:8852d755-5ece-4c3e-98ca-70a0782a31cc). Field study or report, accessed 2026-12-26.

[^hewlett-2019]: Rich Hewlett (2019). [Moving teams to Trunk Based Development (an example)](https://richhewlett.com/2019/06/20/moving-teams-to-trunk-based-development/). Field study or report, accessed 2026-12-26.

[^ms-devops]: Microsoft (2022). [How Microsoft develops with DevOps](https://learn.microsoft.com/en-us/devops/develop/how-microsoft-develops-devops). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
