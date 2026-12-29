---
type: Process
title: Chaos engineering
description: Experimenting on a running system with real-world failures, to test whether it keeps behaving normally.
x-pb-id: chaos-engineering
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-origin:
  by:
    - Netflix engineers
  year: 2016
  source: basiri-2016
x-pb-relations:
  - to: canary-release
    type: confused-with
    note: Both use a share of live traffic. Netflix engineers note that canary analysis of new code is not guaranteed to exercise the paths that handle failures in non-critical services.
x-pb-solves:
  - problem: recovery-untested
    how: Experiments inject events such as server crashes to find weaknesses, for example improper fallback settings, before they spread through the system.
    evidence: origin
    source: principles
x-pb-does-not-solve:
  - problem: test-coverage-unknown
    how: An experiment speaks only about the events that were injected, and there are far more possible events than a team can try.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: The Netflix authors say confidence from past experiments decreases as the system changes, so experiments need to run again and again.
    evidence: origin
    source: basiri-2016
  - when: { work-type: ongoing-product }
    effect: fits
    why: The method watches a measurable output of normal behavior in a system that real traffic is using.
    evidence: reading
  - when: { work-type: new-product }
    effect: strains
    why: Without real traffic there is no steady state to compare against.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: No source we read for this page reports how AI has changed the practice.
x-pb-sources:
  - key: principles
    title: Principles of Chaos Engineering
    author: Chaos community
    year: 2019
    url: https://principlesofchaos.org/
    kind: primary
    accessed: 2026-12-27
  - key: basiri-2016
    title: Chaos Engineering
    author:
      - Ali Basiri
      - Niosha Behnam
      - Ruud de Rooij
      - Lorin Hochstein
      - Luke Kosewski
      - Justin Reynolds
      - Casey Rosenthal
    year: 2016
    url: https://arxiv.org/abs/1702.05843
    kind: primary
    accessed: 2026-12-27
  - key: basiri-chap
    title: A Platform for Automating Chaos Experiments
    author:
      - Ali Basiri
      - Aaron Blohowiak
      - Lorin Hochstein
      - Casey Rosenthal
    year: 2016
    url: https://arxiv.org/abs/1702.05849
    kind: primary
    accessed: 2026-12-27
  - key: owotogbe-2024
    title: "Chaos Engineering: A Multi-Vocal Literature Review"
    author:
      - Joshua Owotogbe
      - Indika Kumara
      - Willem-Jan van den Heuvel
      - Damian Andrew Tamburri
    year: 2025
    url: https://arxiv.org/abs/2412.01416
    kind: field
    accessed: 2026-12-27
x-pb-kit: chaos-engineering
x-pb-reviewed: 2026-12-27
---

The Principles of Chaos Engineering define it as "the discipline of experimenting on a system in order to build confidence in the system’s capability to withstand turbulent conditions in production."[^principles] A team states what normal looks like, injects a real-world failure and looks for a difference.

## At a glance

![A small share of live traffic has a failure injected while another share is left alone, and a gap in the health measure between them reveals a weakness](chaos-engineering.svg)

The experiment has four steps: define a steady state as a measurable output, hypothesize that it holds in a control and an experimental group, introduce real-world events, and try to disprove the hypothesis.[^principles]

## Words used here

| Word | What it means here |
|---|---|
| Steady state | A measurable output of the system that indicates normal behavior.[^principles] |
| Control group | The part left without the injected failure. It is compared with the experimental group, which gets it.[^principles][^basiri-2016] |
| Real-world events | What an experiment introduces, such as a server crash, a severed network connection or a spike in traffic.[^principles] |
| Blast radius | How far the harm of an experiment can spread. The principles ask for it to be kept small and contained.[^principles] |
| Production | The system that handles real traffic. The principles strongly prefer to experiment there.[^principles] |

## Where it comes from

Netflix engineers described the discipline in IEEE Software in 2016.[^basiri-2016] It grew from Chaos Monkey, an internal service that terminates randomly chosen virtual machine instances in production during working hours. It was meant to push engineers to build services that survive the loss of an instance.[^basiri-2016]

The authors say its success led them further: "Chaos Kong" exercises that simulate the loss of a whole Amazon EC2 region, and Failure Injection Testing that makes requests between services fail.[^basiri-2016] A community document, the Principles of Chaos Engineering, states the discipline in general terms; it was last updated in March 2019.[^principles]

## What it solves

- It aims to find weaknesses before they affect customers, such as improper fallback settings, retry storms, overloaded dependencies and cascading failures.[^principles]
- It covers failures that come from interactions between services. The Netflix authors say that at Netflix the whole architecture cannot be reproduced for an end-to-end test.[^basiri-2016]
- It can check that a failure in a non-critical service leaves the main function working. Netflix built its automation platform for this.[^basiri-chap]

## What it does not solve

- **Our reading:** It covers only the events that are injected. The authors call how to choose experiments an open question, since many failures come from combinations of events.[^basiri-2016]
- Netflix reported that its platform could inject failures only in requests starting from its client devices, not yet in calls made while a service starts up.[^basiri-chap]
- **Our reading:** It finds weaknesses and leaves fixing them to the teams that own the services.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Frequent changes in production | Fits | Confidence from past results decreases as the system changes, so experiments are automated and repeated.[^basiri-2016] |
| Many interacting services | Fits | Interactions between services can cause unpredictable outcomes even when each service works.[^principles] |
| A test copy cannot reproduce production | Fits | The authors say a test context never reproduces every aspect of the system.[^basiri-2016] |
| No real traffic yet | Strains | **Our reading:** There is no steady state to compare against. |
| Fault injection seen as risky | Strains | A literature review reports that many teams see fault injection in production as disruptive and risky, which discourages adoption.[^owotogbe-2024] |

## Strengths and weaknesses

### Strengths

- The hypothesis is about measurable output, so it checks that the system works without first explaining how.[^principles]
- The Netflix authors call Chaos Monkey a success: by 2016, all engineers there designed their services to handle instance failures.[^basiri-2016]
- A control group gives a comparison: an experiment group sees the failure and a matching group does not.[^basiri-2016]

### Weaknesses

- Experiments in production can hurt customers, so the people running them are responsible for containing the fallout.[^principles]
- It takes specialized skill that many teams lack, according to the literature review.[^owotogbe-2024]
- **Our reading:** It needs a trusted health measure before the first experiment means anything.

## How it goes wrong

- **Our reading:** No steady state. Without a measure of normal behavior, an injected failure tells a team little.
- **Large blast radius.** The principles ask that the fallout be minimized and contained.[^principles]
- **Manual runs that stop.** The principles call manual experiments labor-intensive and unsustainable.[^principles]
- **Isolated efforts.** The review reports that without cultural alignment the practice stays confined, with limited effect on the organization.[^owotogbe-2024]

## How to adopt it

1. Pick a measurable output that shows normal behavior. Netflix uses stream starts per second.[^basiri-2016]
2. Choose a real-world event, ranked by likely impact or frequency.[^principles]
3. Write the hypothesis for a control group and an experimental group.[^principles]
4. Run it manually first, on a small share of traffic.[^basiri-2016][^basiri-chap]
5. Automate the experiment so that it runs again as the system changes.[^basiri-2016] **Our reading:** Fix the weaknesses it finds.

## How it relates

A canary release also sends part of live traffic somewhere else. Netflix engineers note that canary analysis of new code is not guaranteed to exercise the paths that handle failures in non-critical services.[^basiri-chap]

**Our reading:** [Disaster recovery testing and game days](disaster-recovery-testing-and-game-days.md) rehearse how people respond, while chaos experiments test how the system behaves.

## What changes with AI

**Our reading:** The sources on this page do not report a change due to AI. More machine-written code would not alter the method: state the normal behavior and try to disprove it.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^principles]: Chaos community (2019). [Principles of Chaos Engineering](https://principlesofchaos.org/). Primary source, accessed 2026-12-27.

[^basiri-2016]: Ali Basiri, Niosha Behnam, Ruud de Rooij, Lorin Hochstein, Luke Kosewski, Justin Reynolds, Casey Rosenthal (2016). [Chaos Engineering](https://arxiv.org/abs/1702.05843). Primary source, accessed 2026-12-27.

[^basiri-chap]: Ali Basiri, Aaron Blohowiak, Lorin Hochstein, Casey Rosenthal (2016). [A Platform for Automating Chaos Experiments](https://arxiv.org/abs/1702.05849). Primary source, accessed 2026-12-27.

[^owotogbe-2024]: Joshua Owotogbe, Indika Kumara, Willem-Jan van den Heuvel, Damian Andrew Tamburri (2025). [Chaos Engineering: A Multi-Vocal Literature Review](https://arxiv.org/abs/2412.01416). Field study or report, accessed 2026-12-27.
