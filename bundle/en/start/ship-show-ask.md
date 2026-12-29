---
type: Starter Kit
title: Start Ship / Show / Ask
description: Agree on examples of the three routes, stop requiring approval to merge and read what was shown.
x-pb-id: ship-show-ask
x-pb-process: ship-show-ask
x-pb-reviewed: 2026-12-27
---
This kit gives your team written examples of which changes to ship, show or ask about, and a pull request template to match. The [Ship / Show / Ask page](../processes/ship-show-ask.md) has the reasons and the sources.

## Before you start

- No rule, law or contract requires approval of every change. If one does, do not start.
- Automated checks run on changes to the mainline, and you believe their result. **Our reading:** with weak checks, a shipped fault is found by users.
- The team can talk to each other before work starts, and trusts authors to judge their own changes.
- The team can turn off required approval. Adding labels while approval stays mandatory is not this strategy.

## Smallest version

Three routes chosen by the author. **Ship** merges into the mainline without review. **Show** opens a pull request, passes the checks and merges without waiting for people, who comment afterwards. **Ask** opens a pull request and waits for discussion. Authors merge their own pull requests, and branches are short.

## First day

The three routes are Rouan Wilsenach's. How to set them up on the first day is our reading.

1. Make the checks on the mainline run on every change, and fix the ones that fail at random.
2. Fill in [the routes](ship-show-ask/routes.md) with three examples of each from your own recent changes.
3. Remove the required approval from the branch protection rules, and keep the required checks.
4. Add [the pull request template](ship-show-ask/pull_request_template.md).
5. Send a notification for each Shown pull request, and set a time of day to read them.

## First two weeks

1. Pick a route for every change. **Our reading:** when in doubt, take the more careful one.
2. Comment on Shown changes at the agreed time, and answer with a later change where needed.
3. Talk about the approach before starting an Ask, so that the pull request is not the first discussion.
4. **Our reading:** hold a short review of the routes after two weeks: what broke, and what nobody read.

## Templates

- [Routes](ship-show-ask/routes.md)
- [Pull request template](ship-show-ask/pull_request_template.md)

## Signs it is working, signs it is not

**Our reading** of what working looks like:

- All three routes are in use.
- Shown changes get comments, and the comments change later work.

Not working:

- Everything is an Ask, and changes queue for feedback.
- People decide on an approach in the pull request without having discussed it.
- **Our reading:** merged pull requests have no comments at all.

## What to add next

[Feature toggles](../processes/feature-toggles.md), so that unfinished work can be merged safely. [Pair programming](../processes/pair-programming.md) is one way to keep the conversation going.

## Hand it to your agent

Paste this into a coding agent in your repository. Branch protection is yours to change.

```text
Introduce Ship / Show / Ask in this repository. Work only on files; do not push or change settings on the hosting service.

1. Create docs/ship-show-ask.md: Ship = merge to the mainline without review; Show = open a pull request, pass the checks, merge at once, read comments afterwards; Ask = open a pull request and wait for discussion. The author picks the route and merges. Branches are short and rebased on the mainline often. Suggest Ship for changes that follow an established pattern, small bug fixes and documentation; Show for new patterns and refactorings others should see; Ask for experiments and doubtful approaches.
2. In the same file, give examples of each route taken from this repository's git log, if it has history. If it has none, say the team must add them.
3. Create .github/pull_request_template.md (or add to the existing one) with a route choice (Show or Ask) and "what I want you to look at".
4. List the automated checks you find. If there are none, say at the top of the document that the team must not Ship or Show until there are.
5. Finish by listing the settings I must change: remove required approvals, keep required checks, set up notifications for Shown pull requests.
```
