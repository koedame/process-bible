---
type: Process
title: Ship / Show / Ask
description: A branching strategy in which the author of each change decides whether to merge without review, merge and then discuss, or discuss before merging.
x-pb-id: ship-show-ask
x-pb-kind: workflow
x-pb-layer: code-flow
x-pb-origin:
  by: [Rouan Wilsenach]
  year: 2021
  source: wilsenach
x-pb-relations:
  - to: pull-request-review
    type: reaction-to
    note: Wilsenach keeps pull requests and drops approval as a condition for merging them.
  - to: continuous-integration
    type: used-with
    note: The article relies on Continuous Integration and Continuous Delivery techniques to keep the mainline releasable.
  - to: feature-toggles
    type: used-with
    note: The article gives feature toggles as one way to keep the mainline releasable.
  - to: pair-programming
    type: used-with
    note: A footnote in the article names pair programming as a technique for continuous communication in a team.
x-pb-solves:
  - problem: change-approval-slow
    how: Approval is no longer a condition for merging, and the author picks which changes wait for feedback.
    evidence: origin
    source: wilsenach
  - problem: review-queues
    how: Changes that are Shown go live without waiting, which relieves a queue of changes waiting for approval.
    evidence: origin
    source: wilsenach
x-pb-does-not-solve:
  - problem: compliance-evidence
    how: Some teams will not have much flexibility, because certain highly regulated industries require an approval or review process for every change.
    evidence: origin
    source: wilsenach
  - problem: main-branch-breaks
    how: A change that is shipped or shown reaches the mainline before any person reviews it, so the automated checks have to catch the fault.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: The article says the strategy combines the features of pull requests with the ability to keep shipping changes.
    evidence: origin
    source: wilsenach
  - when: { audit: traceability-required }
    effect: strains
    why: Certain highly regulated industries require an approval or review process for every change.
    evidence: origin
    source: wilsenach
  - when: { who-writes-code: mostly-agents }
    effect: strains
    why: The choice of route rests on trust and shared quality standards, which a team has to settle anew for work an agent wrote.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The 2021 article does not mention AI agents.
  source: wilsenach
x-pb-sources:
  - key: wilsenach
    title: Ship / Show / Ask
    author: Rouan Wilsenach
    year: 2021
    url: https://martinfowler.com/articles/ship-show-ask.html
    kind: primary
    accessed: 2026-12-27
  - key: celebrate
    title: "Engineering Culture at celebrate company: Ship / Show / Ask"
    author: celebrate company
    year: n.d.
    url: https://kartenmacherei.github.io/engineering-culture/technical-foundation/ship-show-ask.html
    kind: field
    accessed: 2026-12-27
  - key: agarwal-2026
    title: "3100 Opinions on Code Review in an AI World: Building Causal Theory from Practitioner Discourse"
    author: [Shyam Agarwal, Courtney Miller, Christian Kästner, Bogdan Vasilescu]
    year: 2026
    url: https://arxiv.org/abs/2607.07980
    kind: field
    accessed: 2026-12-27
x-pb-kit: ship-show-ask
x-pb-reviewed: 2026-12-27
---
Ship/Show/Ask is a branching strategy in which each change takes one of three routes. Ship merges it into the mainline without review. Show opens a pull request and merges it at once. Ask opens a pull request and waits for discussion before merging.[^wilsenach]

## At a glance

![Three routes on one time axis: a shipped change goes live without waiting for anyone, a shown change merges after automated checks and gets comments later, and an asked change waits for feedback before it merges](ship-show-ask.svg)

Time runs from left to right, and each row takes the same change by one route. The shipped change goes straight to the mainline, with the usual Continuous Integration techniques to make it safe. The shown change passes its automated checks on a branch and merges, and comments arrive after the merge and can shape a later change. The asked change stays on its branch until people have answered. A flag marks a change on its way to production; the figure does not time the deployment, and the author decides when a change goes live. The article asks for Continuous Integration techniques to keep the mainline releasable, but names a wait for automated checks only under Show.[^wilsenach]

## Words used here

| Word | What it means here |
|---|---|
| Mainline | The shared line of code that every change ends up on.[^wilsenach] **Our reading:** teams often name it `main`, `master` or trunk. |
| Releasable | In a state that could go out to users. The team uses techniques such as feature toggles to keep the mainline that way.[^wilsenach] |
| Pull request | Here a way to show a change or to start a discussion. Approval is not required to merge it.[^wilsenach] **Our reading:** in many teams a pull request cannot merge without one. |

## Where it comes from

Rouan Wilsenach published the strategy on 8 September 2021, after using it with their own teams.[^wilsenach] It answers a problem Wilsenach saw with pull requests as the main way to contribute code. Integration was delayed, pull requests sometimes sat and went stale or grew, and reviewers with too many of them clicked "Approve" without talking about the code.[^wilsenach]

The article sets these rules:[^wilsenach]

- Review or approval is not required for a pull request to be merged.
- People merge their own pull requests, so the author chooses between Show and Ask and decides when the change goes live.
- The team uses Continuous Integration and Continuous Delivery techniques, such as feature toggles, to keep the mainline releasable.
- Branches are short-lived and rebased on the mainline often.

Wilsenach suggests Ship for a feature that follows an established pattern, an unremarkable bug fix or a documentation update. Show suits a new pattern or a refactoring others should see. Ask suits an experiment or an approach the author doubts.[^wilsenach]

## What it solves

- **A wait on every change.** Waiting for approval takes time, and more Showing releases some of that pressure.[^wilsenach]
- **Changes nobody discusses.** In teams that always commit straight to the mainline, and above all in teams that talk too little, problems can surface weeks later. Showing the interesting changes starts that conversation sooner.[^wilsenach]

## What it does not solve

- **Design agreed too late.** By the time a pull request is opened, time has gone into a solution that may not be the best one, so the article tells teams to talk before they start.[^wilsenach]
- **Missing trust.** The article calls an approval step a band-aid that will not fix a trust problem, and proposes training, discussion and ensemble programming to build trust.[^wilsenach]
- **Our reading:** it does not make the mainline safe. A shipped or shown change relies on the automated checks, and a team with weak checks finds the fault in production. The article asks teams to keep the mainline releasable with techniques such as feature toggles.[^wilsenach]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Changes go live continuously | fits | The strategy combines pull request features with the ability to keep shipping changes.[^wilsenach] |
| Familiar work, high trust, shared quality standards | fits | The team will Ship more.[^wilsenach] |
| New team or new kind of work | fits, with more Show and Ask | There is more need for conversation.[^wilsenach] |
| Review required for every change by regulation | strains | Some teams will not have much flexibility.[^wilsenach] |
| No safe way to put changes on the mainline | strains | The team needs techniques that keep the mainline releasable.[^wilsenach] |

## Strengths and weaknesses

- **Strength:** the team keeps pull requests and their tools, and each author can still hold back a change for discussion.[^wilsenach]
- celebrate company publishes it as an engineering guideline. The guideline ties Ship to trivial changes with no technical or architectural decision. It says this works best for codebases with high quality standards, such as high test coverage and static analysis.[^celebrate]
- **Our reading:** the author judges the risk of their own change. A change the author wrongly thinks routine reaches the mainline unread.
- **Our reading:** the evidence is thin. We found one company's guideline and no study that measures what happens to teams that adopt the strategy.

## How it goes wrong

- **Everything is an Ask.** If too many changes queue for feedback, the feedback gets worse or progress slows.[^wilsenach]
- **The pull request replaces the conversation.** People decide on an approach without discussing it, and reviewers then find it harder to suggest another one.[^wilsenach]
- **Branches live long.** The bigger the change and the longer the branch, the worse the late-design problem becomes.[^wilsenach]
- **Our reading:** nobody reads what was Shown. The sign is a list of merged pull requests with no comments.

## How to adopt it

**Our reading:** a team that works through pull requests could move to the three routes in these five steps.

1. Make the checks on the mainline run on every change, and fix what makes them unreliable.
2. Stop requiring approval to merge, and let authors merge their own pull requests.
3. Agree on a few examples of each route from your own code.
4. Send a notification for each Shown pull request, and set a time of day to read them.
5. After a month, look at the faults that reached users and at the Shown changes without comments, and adjust the examples.

## How it relates

It starts from [pull request review](pull-request-review.md) and removes the required approval. It leans on [Continuous Integration](continuous-integration.md) and [feature toggles](feature-toggles.md) to keep merged work safe to release. [Pair programming](pair-programming.md) is one way to keep the team talking continuously.

## What changes with AI

The 2021 article does not mention AI agents.[^wilsenach]

A 2026 preprint measured public GitHub repositories with pull requests from both coding agents and people. Averaged per repository from about May 2025 to February 2026, 34.5% of merged agent pull requests and 30.5% of merged human ones had no human review. By February 2026, the overall agent rate had fallen to roughly 12%, against about 14% for people. The authors say a finding can reverse under a different, equally defensible analysis choice. Their example is whether agent pull requests get more or less independent review than human ones.[^agarwal-2026]

**Our reading:** an agent cannot carry the trust the three routes rest on. Let the person who is accountable for the change pick the route, and count a Show as done only when a person has read it.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^wilsenach]: Rouan Wilsenach (2021). [Ship / Show / Ask](https://martinfowler.com/articles/ship-show-ask.html). Primary source, accessed 2026-12-27.

[^celebrate]: celebrate company (n.d.). [Engineering Culture at celebrate company: Ship / Show / Ask](https://kartenmacherei.github.io/engineering-culture/technical-foundation/ship-show-ask.html). Field study or report, accessed 2026-12-27.

[^agarwal-2026]: Shyam Agarwal, Courtney Miller, Christian Kästner, Bogdan Vasilescu (2026). [3100 Opinions on Code Review in an AI World: Building Causal Theory from Practitioner Discourse](https://arxiv.org/abs/2607.07980). Field study or report, accessed 2026-12-27.
