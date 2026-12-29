# Merge queue

`merge-queue` · practice · How code flows · also called merge train

Approved changes wait in line and are tested together with everything ahead of them before they reach the main branch.

* This page as Markdown: https://process-bible.koeda.me/processes/merge-queue.md
* Origin: Graydon Hoare, 2013
* Starter kit: [Start a merge queue](../kits/merge-queue.md)
* With AI (re-evaluated): Paul Hammant's site argues that the commit rate of coding agents makes a queue matter more.[^tbd-game-changers]

## Words used here

| Word | What it means here |
|---|---|
| Required checks | The tests and other checks that a change must pass before it can merge.[^github-queue] |
| Eject | To drop a change from the queue without merging it, for example because a check failed or it conflicts.[^github-queue] |
| Speculative | Run on the assumption that the changes ahead will pass. If one fails, the results for the changes behind it are thrown away and those changes are tested again.[^zuul-gating] |
| Flaky test | **Our reading:** a test that sometimes fails although the change is not at fault. |

## What it solves

- **Changes that pass alone and fail together.** The queue tests the combination before it reaches the main branch.[^bors-2017]
- **Updating a branch by hand before each merge.** The queue gives the protection of requiring an up-to-date branch, without the author updating it and waiting for checks again.[^github-queue]
- **Merging one change at a time when tests are slow.** Zuul tests queued changes in parallel, assuming each one ahead will pass, with the same result as testing them one by one.[^zuul-gating]

## What it does not solve

- **Our reading:** it finds only what the checks find. A conflict in behavior that no test covers reaches the main branch.
- **Failures still cost time.** When a change ahead fails, the changes behind it are tested again without it. In Zuul's worst case, changes are tested one at a time.[^zuul-gating]
- **Small changes stuck behind large ones.** Uber's engineers report that SubmitQueue processed changes in the order they were submitted, so a quick change could wait for a large, conflicting one ahead. An earlier bypass feature addressed this only partly, and their 2025 paper describes further changes to reduce the wait.[^juloori-2025]
- **Our reading:** it does not shorten the wait for review. It acts after approval.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many people merge into one branch every day | fits | GitHub says a queue is particularly useful there.[^github-queue] |
| Long test runs and many changes | strains | A BMW monorepo averaged 60 minutes per test run, which would allow 24 merges a day one at a time, too few for its load.[^jungwirth-2025] |
| Many failing runs in the queue | strains | Each failure cancels the runs built on top of it.[^jungwirth-2025] |
| A repository on GitHub.com owned by a personal account, or a private one outside Enterprise Cloud | strains | GitHub's queue is not offered there.[^github-queue] |
| **Our reading:** a few merges a day | strains | A rule that a branch must be up to date may be enough. |

## Strengths and weaknesses

- **Strength:** GitHub reports that over 500 engineers merge 2,500 pull requests a month into its large monorepo through the queue, and that the average wait to ship a change fell by 33%.[^github-2024] The queue replaced GitHub's own batching system.[^github-2024] **Our reading:** the authors work at the company that sells the feature.
- **Strength:** a pull request with failing checks or conflicts leaves the queue, and those behind it are rebuilt without it.[^github-queue]
- **Weakness:** when a change fails, speculative results are discarded, and frequent failures can use much test capacity for little gain.[^zuul-gating]
- **Weakness:** moving one pull request to the front of GitHub's queue rebuilds every one in progress.[^github-queue]

Two studies tested other ways to schedule a queue's work. Uber's authors compared its Go, iOS and Android monorepos before and after their changes to SubmitQueue. CI resource use fell by about 53% and 95th-percentile waiting time by 37%.[^juloori-2025] At BMW, a simulation that postponed likely failures to outside business hours merged up to 212 pull requests per day in business hours on average, against 199 for first-in, first-out. The p-values ran from 0.02 to 0.06, partly above the paper's own 0.05 threshold.[^jungwirth-2025]

## How to adopt it

Steps 1 and 5, on checking the tests first and watching the queue afterwards, are our reading.

1. Make the checks you require reliable and note how long they take.
2. Turn on the queue for the main branch. On GitHub this is the "Require merge queue" protection setting.[^github-queue]
3. Make CI run on the queue's temporary branches.[^github-queue]
4. Set how many builds run at once; GitHub allows 1 to 100.[^github-queue]
5. Watch how often changes are ejected and how long they wait.

## How it goes wrong

- **CI not set up for the queue.** On GitHub, a GitHub Actions workflow that reports a required check must also run on the `merge_group` event, or the required check never reports and the merge fails.[^github-queue]
- **Flaky tests.** A false failure ejects a good change. GitHub can let a group merge when its last pull request passed, and says this can be useful with intermittent test failures.[^github-queue] **Our reading:** that option also lets a change with a real failure through if a later one hides it, so fix the flaky test.
- **Our reading:** people jump the queue for anything that feels urgent. The sign is test runs that keep restarting.

## Problems it addresses

* `main-branch-breaks`: Each change is tested merged with the main branch and the changes ahead of it, and only a passing result is merged. (a study or report)[^github-queue]

## Problems it is named as not solving

* `slow-pipeline`: With long tests, a queue that tests one change at a time can receive changes faster than it merges them. (a study or report)[^zuul-gating]
* `review-queues`: **Our reading:** A change joins the queue after it has its required approvals, so the wait for a reviewer stays.

## The rows the chooser weighs

* Fits `team-count=several`: GitHub's documentation says a queue is particularly useful on branches with a relatively high number of pull requests merging each day from many users. (a study or report)[^github-queue]
* Fits `release-cadence=continuous`: GitHub reports that its queue has become the single entry point for shipping code changes there. (a study or report)[^github-2024]

## Relations

* this used-with [Continuous Integration](continuous-integration.md): The queue runs the required CI checks on each change as it will be after the merge.
* this used-with [Trunk-Based Development](trunk-based-development.md): Paul Hammant's site describes the queue as a way through the race to push to a busy trunk.
* [Stacked changes](stacked-changes.md) used-with this: GitHub's merge queue takes a stack's pull requests in order.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^tbd-game-changers]: trunkbaseddevelopment.com (n.d.). [Game Changers](https://trunkbaseddevelopment.com/game-changers/index.html). Commentary, accessed 2026-12-27.

[^bors-2017]: bors-ng (2017). [About "semantic conflicts"](https://bors.tech/essay/2017/02/02/pitch/). Primary source, accessed 2026-12-27.

[^zuul-gating]: Zuul contributors (n.d.). [Project Gating (Zuul documentation)](https://zuul-ci.org/docs/zuul/latest/gating.html). Primary source, accessed 2026-12-27.

[^github-queue]: GitHub (n.d.). [Managing a merge queue](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue). Primary source, accessed 2026-12-27.

[^github-2024]: Will Smythe, Lawrence Gripper (2024). [How GitHub uses merge queue to ship hundreds of changes every day](https://blog.github.com/engineering/engineering-principles/how-github-uses-merge-queue-to-ship-hundreds-of-changes-every-day/). Field study or report, accessed 2026-12-27.

[^juloori-2025]: Dhruva Juloori, Zhongpeng Lin, Matthew Williams, Eddy Shin, Sonal Mahajan (2025). [CI at Scale: Lean, Green, and Fast](https://arxiv.org/abs/2501.03440). Field study or report, accessed 2026-12-27.

[^jungwirth-2025]: Maximilian Jungwirth, Martin Gruber, Gordon Fraser (2025). [Improving Merge Pipeline Throughput in Continuous Integration via Pull Request Prioritization](https://arxiv.org/abs/2508.08342). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
