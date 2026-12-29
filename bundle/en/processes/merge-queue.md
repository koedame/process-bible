---
type: Process
title: Merge queue
description: Approved changes wait in line and are tested together with everything ahead of them before they reach the main branch.
x-pb-id: merge-queue
x-pb-kind: practice
x-pb-layer: code-flow
x-pb-aliases: [merge train]
x-pb-origin:
  by: [Graydon Hoare]
  year: 2013
  source: tbd-game-changers
x-pb-relations:
  - to: continuous-integration
    type: used-with
    note: The queue runs the required CI checks on each change as it will be after the merge.
  - to: trunk-based-development
    type: used-with
    note: Paul Hammant's site describes the queue as a way through the race to push to a busy trunk.
x-pb-solves:
  - problem: main-branch-breaks
    how: Each change is tested merged with the main branch and the changes ahead of it, and only a passing result is merged.
    evidence: field
    source: github-queue
x-pb-does-not-solve:
  - problem: slow-pipeline
    how: With long tests, a queue that tests one change at a time can receive changes faster than it merges them.
    evidence: field
    source: zuul-gating
  - problem: review-queues
    how: A change joins the queue after it has its required approvals, so the wait for a reviewer stays.
    evidence: reading
x-pb-fit:
  - when: { team-count: several }
    effect: fits
    why: GitHub's documentation says a queue is particularly useful on branches with a relatively high number of pull requests merging each day from many users.
    evidence: field
    source: github-queue
  - when: { release-cadence: continuous }
    effect: fits
    why: GitHub reports that its queue has become the single entry point for shipping code changes there.
    evidence: field
    source: github-2024
x-pb-ai-era:
  status: re-evaluated
  summary: Paul Hammant's site argues that the commit rate of coding agents makes a queue matter more.
  source: tbd-game-changers
x-pb-sources:
  - key: tbd-game-changers
    title: Game Changers
    author: trunkbaseddevelopment.com
    year: n.d.
    url: https://trunkbaseddevelopment.com/game-changers/index.html
    kind: commentary
    accessed: 2026-12-27
  - key: bors-readme
    title: Bors is an automated integrator for github and buildbot (README)
    author: graydon
    year: 2013
    url: https://github.com/graydon/bors
    kind: primary
    accessed: 2026-12-27
  - key: bors-2017
    title: About "semantic conflicts"
    author: bors-ng
    year: 2017
    url: https://bors.tech/essay/2017/02/02/pitch/
    kind: primary
    accessed: 2026-12-27
  - key: zuul-gating
    title: Project Gating (Zuul documentation)
    author: Zuul contributors
    year: n.d.
    url: https://zuul-ci.org/docs/zuul/latest/gating.html
    kind: primary
    accessed: 2026-12-27
  - key: github-queue
    title: Managing a merge queue
    author: GitHub
    year: n.d.
    url: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue
    kind: primary
    accessed: 2026-12-27
  - key: github-stacked
    title: Stacked pull requests (reference)
    author: GitHub
    year: n.d.
    url: https://docs.github.com/en/pull-requests/reference/stacked-pull-requests
    kind: primary
    accessed: 2026-12-27
  - key: github-2024
    title: How GitHub uses merge queue to ship hundreds of changes every day
    author: [Will Smythe, Lawrence Gripper]
    year: 2024
    url: https://blog.github.com/engineering/engineering-principles/how-github-uses-merge-queue-to-ship-hundreds-of-changes-every-day/
    kind: field
    accessed: 2026-12-27
  - key: juloori-2025
    title: "CI at Scale: Lean, Green, and Fast"
    author: [Dhruva Juloori, Zhongpeng Lin, Matthew Williams, Eddy Shin, Sonal Mahajan]
    year: 2025
    url: https://arxiv.org/abs/2501.03440
    kind: field
    accessed: 2026-12-27
  - key: jungwirth-2025
    title: Improving Merge Pipeline Throughput in Continuous Integration via Pull Request Prioritization
    author: [Maximilian Jungwirth, Martin Gruber, Gordon Fraser]
    year: 2025
    url: https://arxiv.org/abs/2508.08342
    kind: field
    accessed: 2026-12-27
x-pb-kit: merge-queue
x-pb-reviewed: 2026-12-27
---
A merge queue merges approved changes in order.[^tbd-game-changers] It tests each one together with the latest main branch and the changes ahead of it, and merges it only when the required checks pass on that combination.[^github-queue]

## At a glance

![Without a queue two changes pass alone and break the main branch together; a queue tests A, A plus B and A plus B plus C side by side, drops B and tests C again](merge-queue.svg)

Time runs from left to right. In the upper half, A and B each pass their checks alone, both merge, and the main branch fails. In the lower half, the queue starts three test runs at once, each assuming the changes ahead will pass. A passes and merges. B fails and leaves the queue, so C is tested again without it before it merges.[^github-queue]

## Words used here

| Word | What it means here |
|---|---|
| Required checks | The tests and other checks that a change must pass before it can merge.[^github-queue] |
| Eject | To drop a change from the queue without merging it, for example because a check failed or it conflicts.[^github-queue] |
| Speculative | Run on the assumption that the changes ahead will pass. If one fails, the results for the changes behind it are thrown away and those changes are tested again.[^zuul-gating] |
| Flaky test | **Our reading:** a test that sometimes fails although the change is not at fault. |

## Where it comes from

Graydon Hoare, the creator of Rust, wrote a bot called Bors in 2013 to enforce a rule: keep a repository of code that always passes all the tests.[^tbd-game-changers] Each approved change was merged onto the latest trunk and built before the trunk moved to that result.[^tbd-game-changers] Homu and bors-ng offered the same for GitHub projects, and Zuul, from OpenStack, for Gerrit.[^tbd-game-changers]

The attribution to Hoare and the order of these tools come from a secondary source. The README in the `graydon/bors` repository calls Bors an automated integrator written for the Rust project and carries a 2013 copyright line.[^bors-readme] It describes merging an approved pull request with master on a test branch, and moving master to that result after the tests pass.[^bors-readme] The sources read do not show that Bors was the first merge queue.

The bors-ng project described the problem in 2017: CI that checks each pull request in isolation can pass while the merged build fails.[^bors-2017] GitHub made its own merge queue generally available in July 2023, and bors-ng's maintainers then deprecated their public service.[^tbd-game-changers]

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

## How it goes wrong

- **CI not set up for the queue.** On GitHub, a GitHub Actions workflow that reports a required check must also run on the `merge_group` event, or the required check never reports and the merge fails.[^github-queue]
- **Flaky tests.** A false failure ejects a good change. GitHub can let a group merge when its last pull request passed, and says this can be useful with intermittent test failures.[^github-queue] **Our reading:** that option also lets a change with a real failure through if a later one hides it, so fix the flaky test.
- **Our reading:** people jump the queue for anything that feels urgent. The sign is test runs that keep restarting.

## How to adopt it

Steps 1 and 5, on checking the tests first and watching the queue afterwards, are our reading.

1. Make the checks you require reliable and note how long they take.
2. Turn on the queue for the main branch. On GitHub this is the "Require merge queue" protection setting.[^github-queue]
3. Make CI run on the queue's temporary branches.[^github-queue]
4. Set how many builds run at once; GitHub allows 1 to 100.[^github-queue]
5. Watch how often changes are ejected and how long they wait.

## How it relates

A queue reruns the checks of [continuous integration](continuous-integration.md) on the combined result.[^github-queue] It serves a busy trunk in [trunk-based development](trunk-based-development.md).[^tbd-game-changers] GitHub also lets a [stack of changes](stacked-changes.md) go through it in order. If one pull request is ejected, those above it in the stack leave too.[^github-stacked]

## What changes with AI

Paul Hammant's site argues that a queue matters more for coding agents, whose commit rate makes the race to push unwinnable without one.[^tbd-game-changers]

**Our reading:** more changes a day means more failures ahead of other changes. Check how often queued runs fail before adding agents that open changes on their own.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^tbd-game-changers]: trunkbaseddevelopment.com (n.d.). [Game Changers](https://trunkbaseddevelopment.com/game-changers/index.html). Commentary, accessed 2026-12-27.

[^bors-readme]: graydon (2013). [Bors is an automated integrator for github and buildbot (README)](https://github.com/graydon/bors). Primary source, accessed 2026-12-27.

[^bors-2017]: bors-ng (2017). [About "semantic conflicts"](https://bors.tech/essay/2017/02/02/pitch/). Primary source, accessed 2026-12-27.

[^zuul-gating]: Zuul contributors (n.d.). [Project Gating (Zuul documentation)](https://zuul-ci.org/docs/zuul/latest/gating.html). Primary source, accessed 2026-12-27.

[^github-queue]: GitHub (n.d.). [Managing a merge queue](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue). Primary source, accessed 2026-12-27.

[^github-stacked]: GitHub (n.d.). [Stacked pull requests (reference)](https://docs.github.com/en/pull-requests/reference/stacked-pull-requests). Primary source, accessed 2026-12-27.

[^github-2024]: Will Smythe, Lawrence Gripper (2024). [How GitHub uses merge queue to ship hundreds of changes every day](https://blog.github.com/engineering/engineering-principles/how-github-uses-merge-queue-to-ship-hundreds-of-changes-every-day/). Field study or report, accessed 2026-12-27.

[^juloori-2025]: Dhruva Juloori, Zhongpeng Lin, Matthew Williams, Eddy Shin, Sonal Mahajan (2025). [CI at Scale: Lean, Green, and Fast](https://arxiv.org/abs/2501.03440). Field study or report, accessed 2026-12-27.

[^jungwirth-2025]: Maximilian Jungwirth, Martin Gruber, Gordon Fraser (2025). [Improving Merge Pipeline Throughput in Continuous Integration via Pull Request Prioritization](https://arxiv.org/abs/2508.08342). Field study or report, accessed 2026-12-27.
