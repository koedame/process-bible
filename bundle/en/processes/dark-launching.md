---
type: Process
title: Dark launching
description: New back-end behavior is called by real users' requests without them seeing it, to learn how it behaves before it is announced.
x-pb-id: dark-launching
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-aliases: [dark launch, shadow launch]
x-pb-origin:
  by: [Facebook (credited as pioneer by Schermann and colleagues)]
  year: 2018
  source: schermann
x-pb-relations:
  - to: canary-release
    type: confused-with
    note: Some people say dark launch when they mean a canary, which shows the change to a few users.
  - to: feature-toggles
    type: used-with
    note: A flag switches the hidden call off quickly if it hurts performance.
x-pb-solves:
  - problem: bad-release-hits-everyone
    how: The extra load of a new back-end feature can be measured before the feature is announced.
    evidence: field
    source: fowler-dark
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: Users cannot tell the new behavior is there, so a dark launch says nothing about whether they want it.
    evidence: reading
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: The method needs existing user interactions that can call the new behavior.
    evidence: reading
  - when: { work-type: new-product }
    effect: strains
    why: A product with no users yet has no real traffic to copy.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: Martin Fowler's note on dark launching does not mention AI agents.
  source: fowler-dark
x-pb-sources:
  - key: fowler-dark
    title: Dark Launching
    author: Martin Fowler
    year: 2020
    url: https://martinfowler.com/bliki/DarkLaunching.html
    kind: primary
    accessed: 2026-12-27
  - key: schermann
    title: "We're Doing It Live: A Multi-Method Empirical Study on Continuous Experimentation"
    author: [Gerald Schermann, Jürgen Cito, Philipp Leitner, Uwe Zdun, Harald C. Gall]
    year: 2018
    url: https://eprints.cs.univie.ac.at/5953/1/paper-1.pdf
    kind: field
    accessed: 2026-12-27
  - key: sre-canary
    title: Canarying Releases (Site Reliability Workbook, chapter 16)
    author: [Alec Warner, Štěpán Davidovič]
    year: 2018
    url: https://sre.google/workbook/canarying-releases/
    kind: field
    accessed: 2026-12-27
x-pb-kit: dark-launching
x-pb-reviewed: 2026-12-27
---
Dark launching takes new or changed back-end behavior and calls it from existing users without them being able to tell. It is done to assess the added load and performance effect before a public announcement.[^fowler-dark]

## At a glance

![A user's request is answered by the old path while a hidden call runs the new code and drops its result, until the feature is revealed](dark-launching.svg)

Time runs from left to right. While the feature is dark, each request also calls the new code, and the user sees nothing of it. Once its performance is acceptable, the entry point is added and the feature is visible.[^fowler-dark]

## What people mean by it

Fowler writes that the term's use has drifted since it first appeared. He has heard people say "dark launch" for canary releases and other forms of partial release.[^fowler-dark]

| What "we dark launched it" can mean | How to tell | What to expect |
|---|---|---|
| Existing users trigger the new code and cannot tell | No user sees a result from the new code | Evidence about load and performance before the announcement[^fowler-dark] |
| Some users already have the feature | Those users can see or use it | A canary or another partial release, which can also test what users choose to do[^fowler-dark] |

**Our reading:** ask whether any user can see the result of the new code today. If the answer is yes, plan for user-facing faults and support questions.

## Words used here

| Word | What it means here |
|---|---|
| Launch | Here, making the new capability visible and announcing it, which can come well after its code is in production.[^fowler-dark] |
| Load | **Our reading:** the work that the hidden calls put on the running system, seen as added time and demand on resources. |
| Feature flag | A switch that turns the hidden call on and off in production.[^fowler-dark] |
| Canary release | A release to some users first. Fowler points to it for features that depend on a user's choice.[^fowler-dark] |
| Traffic teeing | **Our reading:** sending a copy of live traffic to a separate test environment. A dark launch runs the new code in production.[^fowler-dark] |

## Where it comes from

A 2018 study of continuous experimentation calls dark or shadow launching a practice pioneered by Facebook.[^schermann] It gives no year for the start, so the year shown for this page is that of the study. Martin Fowler's note of 29 April 2020 describes it.[^fowler-dark]

Fowler's example is a shop that adds product recommendations to its checkout. The checkout calls the recommendation engine as it would in production and does not show the results.[^fowler-dark]

## What it solves

- **Seeing the load before the launch.** The new code does all the work it would do when released, so its effect on the site can be watched.[^fowler-dark]
- **Comparing a rewrite with the original.** The system can run the old code and the new, compare what they produce and send the user only one answer.[^fowler-dark]
- **Tuning unseen.** With a feature flag the call can be switched off before anyone notices a problem, then tuned and tried again.[^fowler-dark]

## What it does not solve

- **It does not test what users choose to do.** Fowler says it works best for processes that enhance existing interactions, and points to a canary release for anything that depends on a user's choice.[^fowler-dark]
- **Our reading:** dropping the result checks nothing. Without a comparison or a metric, a wrong answer from the new code goes unnoticed.
- **Our reading:** it does not make writes safe. A hidden call that sends a message or changes stored data still does so.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| New work can hang behind an action users already take | fits | The hidden call rides on that interaction.[^fowler-dark] |
| The feature depends on the user choosing it | strains | A canary release is the way to test that.[^fowler-dark] |
| The team lacks the scale for dark launches | strains | One interviewee in the study gave that as the reason for not using them.[^schermann] |
| The new code shares a cache or another store with the old | strains | The Google SRE Workbook warns, for traffic teeing to a test system, that a shared cache can invalidate performance measurements.[^sre-canary] |

## Strengths and weaknesses

- **Strength:** users are not shown an unfinished feature while its performance is studied.[^fowler-dark]
- **Weakness:** the hidden calls add time and load to the system, which is what the method is there to measure.[^fowler-dark]
- **Weakness:** a related technique, traffic teeing to a test environment, is often more complicated to set up than a canary and does not adequately identify risk in stateful systems.[^sre-canary]

The same 2018 study found dark launches rarely used among its interviewees. One said the company lacked the necessary scale, and another saw no pressing need.[^schermann]

## How it goes wrong

- **The hidden call hurts real users.** It can slow the checkout and the whole site. A flag that switches it off limits the damage.[^fowler-dark]
- **Our reading:** the hidden call stays in place after the launch, and nobody remembers why the old path still calls two services.

## How to adopt it

1. Build the new behavior into production releases with no user interface for it.[^fowler-dark]
2. Call it from the existing flow as you would when it is live, and do not show the result.[^fowler-dark]
3. Put the call behind a feature flag so it can be switched off in production.[^fowler-dark]
4. **Our reading:** check that the hidden call cannot write, charge or send anything.
5. Add the entry point once performance is acceptable.[^fowler-dark]

## How it relates

[Feature toggles](feature-toggles.md) switch the hidden call on and off.[^fowler-dark] A [canary release](canary-release.md) shows the change to a few users, so it answers questions a dark launch cannot.[^fowler-dark]

## What changes with AI

Fowler's note does not mention AI agents.[^fowler-dark]

**Our reading:** running a rewrite written by an agent beside the original and comparing answers is one way to check it on real inputs.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^fowler-dark]: Martin Fowler (2020). [Dark Launching](https://martinfowler.com/bliki/DarkLaunching.html). Primary source, accessed 2026-12-27.

[^schermann]: Gerald Schermann, Jürgen Cito, Philipp Leitner, Uwe Zdun, Harald C. Gall (2018). [We're Doing It Live: A Multi-Method Empirical Study on Continuous Experimentation](https://eprints.cs.univie.ac.at/5953/1/paper-1.pdf). Field study or report, accessed 2026-12-27.

[^sre-canary]: Alec Warner, Štěpán Davidovič (2018). [Canarying Releases (Site Reliability Workbook, chapter 16)](https://sre.google/workbook/canarying-releases/). Field study or report, accessed 2026-12-27.
