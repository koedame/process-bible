# Feature toggles

`feature-toggles` · practice · How code flows · also called feature flags, feature bits, feature flippers

A switch in the code decides at build or run time whether a feature is used, so it can ship before it is released.

* This page as Markdown: https://process-bible.koeda.me/processes/feature-toggles.md
* Origin: Flickr, 2009
* Starter kit: [Start with feature toggles](../kits/feature-toggles.md)
* With AI (no-change-reported): Pete Hodgson's article on feature toggles does not mention AI agents.[^hodgson]

## Words used here

| Word | What it means here |
|---|---|
| Deploy | To put code into an environment such as production, where it may stay switched off.[^hodgson] |
| Release | To let users see a feature. A toggle separates this from deploying.[^hodgson] **Our reading:** elsewhere a release is often a numbered version that ships. |
| Dark | **Our reading:** deployed but not yet visible to users. Hodgson calls such code latent.[^hodgson] |
| Toggle router | The part of the code that decides, for a given toggle, which path runs.[^hodgson] |
| Entry point | The place that leads users to a feature, such as a control in the user interface.[^fowler-flag] |

## What it solves

- **Deploying without releasing.** Unfinished code can reach production as dormant code that may never be turned on.[^hodgson]
- **Working on one shared branch.** Release toggles let a team that practices continuous delivery check in work in progress and still deploy that branch at any time.[^hodgson]
- **Exposing a change gradually.** A toggle router can turn a feature on for a random one percent of users. The team monitors business measures for both groups before turning it on for everyone.[^hodgson]
- **Switching off in a hurry.** An ops toggle lets operators disable or degrade a feature quickly in production.[^hodgson]

## What it does not solve

- **Our reading:** it does not remove the work of testing. It adds paths, and a flag that hides a feature says nothing about whether the feature works.
- **Testing is added.** Each toggle can double part of the testing, and many toggles multiply the possible states. Testing every combination is usually not needed.[^hodgson]
- **Removing flags is added work.** Once the feature has bedded down in production, someone has to delete the flag's definition and the code that uses it.[^fowler-flag]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A feature takes longer than the time between releases | fits | A flag hides it while everyone keeps working on the main line.[^fowler-flag] |
| A team that keeps its shared branch deployable | fits | Release toggles are built for that case.[^hodgson] |
| The feature can be split into parts that are safe to release | strains | Fowler puts that first and release flags last.[^fowler-flag] |
| The feature can be built completely before its entry point is added | strains | Fowler prefers adding the entry point last to using a flag.[^fowler-flag] |

## Strengths and weaknesses

- **Strength:** deploying code and releasing a feature can happen at different times. Hodgson calls release toggles the most common way to do that.[^hodgson]
- **Strength:** where a flag can be static, its setting can live in version control and pass through the same pipeline as a code change. Hodgson says this gives repeatable builds.[^hodgson]
- **Weakness:** flags multiply, and each one adds conditional logic or an abstraction and a testing burden. Hodgson says savvy teams treat them as inventory with a carrying cost.[^hodgson]
- **Weakness:** forgetting to wrap an entry point in the user interface in the flag exposes the feature, and that is awkward to test for.[^fowler-flag]

A 2020 preprint identified 17 toggle practices from 99 items such as blog posts and videos, plus 10 peer-reviewed papers. It also surveyed practitioners and got 20 responses from at least 17 companies.[^mahdavi] All 20 respondents used a dedicated tool to create and manage toggles. The clean-up practices, which include removing toggles, were the least used group. That held in the survey and in material published about 38 companies. Material that omits a practice does not show that a company skips it.[^mahdavi] The study describes what companies do and does not measure the effect of using toggles.[^mahdavi]

## How to adopt it

1. First try to release the feature in small safe parts, or add its entry point last.[^fowler-flag]
2. If you still need a flag, put the test only at the entry points that lead users to the feature.[^fowler-flag]
3. Keep the off state as the old behavior, and test the configuration you expect to run, plus the fallback with the new flags off.[^hodgson]
4. Keep static flags in version control next to the code, and let the running system show their current state.[^hodgson]
5. Create the task to remove a release flag when you create the flag, or set a date on it.[^hodgson]

## How it goes wrong

- **Flags are never removed.** Fowler warns of a pile of toggles that nobody can remember how to use.[^fowler-flag] **Our reading:** one sign is a flag whose owner and removal date nobody can name.
- **An old flag gets a new meaning.** In 2012 an update at Knight Capital reused a toggle by mistake and switched on code that had been unused for eight years. The preprint puts the loss at nearly 400 million dollars.[^mahdavi] Hodgson calls it a 460 million dollar mistake, with flag management as one fault among others.[^hodgson]
- **Our reading:** only the new path is tested, and turning the flag off in an incident breaks the system.
- **Our reading:** flags replace smaller releases. A team that could have shipped the parts one by one carries a switch for months instead.

## Problems it addresses

* `unfinished-blocks-release`: Unfinished work ships switched off, so a release does not wait for it. (a study or report)[^hodgson]
* `late-integration`: Long work goes into the shared branch in pieces behind a switch instead of waiting on a branch of its own. (a study or report)[^hodgson]
* `bad-release-hits-everyone`: A new code path can be turned on for a small share of users while the rest stay on the old one. (a study or report)[^hodgson]
* `rollback-hard`: An operator can switch a new feature off in production, given a flag that changes without a new release. (a study or report)[^hodgson]

## Problems it is named as not solving

* `regressions`: **Our reading:** A switch hides a code path and does not test it, so both the old and the new path still need tests.

## The rows the chooser weighs

* Fits `release-cadence=continuous`: Release flags let work in progress sit on the shared branch while that branch stays deployable. (a study or report)[^hodgson]
* Strains `release-cadence=single-delivery`: **Our reading:** With one delivery there is no running system to switch on later, while each flag still adds paths to test.

## Relations

* this used-with [Continuous Integration](continuous-integration.md): A flag keeps a half-built feature hidden while the team keeps integrating it into the main line.
* this used-with [Canary release](canary-release.md): The same switch can turn a change on for a small group of users first.
* [Branch by abstraction](branch-by-abstraction.md) used-with this: A toggle can decide which implementation behind the abstraction runs.
* [Dark launching](dark-launching.md) used-with this: A flag switches the hidden call off quickly if it hurts performance.
* [Feature branch workflow](feature-branch-workflow.md) alternative-to this: A branch keeps unfinished work off the main line, and a toggle keeps it in the main line but switched off.
* [Progressive delivery](progressive-delivery.md) used-with this: Feature flags are another of the skills he names.
* [Release Flow](release-flow.md) used-with this: Flags separate deploying a feature from showing it to users.
* [Ship / Show / Ask](ship-show-ask.md) used-with this: The article gives feature toggles as one way to keep the mainline releasable.
* [Trunk-Based Development](trunk-based-development.md) used-with this: A flag keeps unfinished work on the trunk from taking effect in a release.

## Comparisons, combinations and tools

* Combination: [Trunk-Based Development with Feature toggles and Continuous Delivery](../combine/releasing-from-the-trunk.md)

## Sources

[^fowler-flag]: Martin Fowler (2010). [Feature Flag](https://martinfowler.com/bliki/FeatureFlag.html). Primary source, accessed 2026-12-26.

[^hodgson]: Pete Hodgson (2016). [Feature Toggles (aka Feature Flags)](https://martinfowler.com/articles/feature-toggles.html). Field study or report, accessed 2026-12-26.

[^mahdavi]: Rezvan Mahdavi-Hezaveh, Jacob Dremann, Laurie Williams (2020). [Software Development with Feature Toggles: Practices used by Practitioners](https://arxiv.org/abs/1907.06157). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
