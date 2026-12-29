---
type: Process
title: Immutable infrastructure
description: A running server is never modified; a change builds a new image, and new instances replace the old ones.
x-pb-id: immutable-infrastructure
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-aliases: [immutable server]
x-pb-origin:
  by: [Chad Fowler]
  year: 2013
  source: stella-2015
x-pb-relations:
  - to: blue-green-deployment
    type: used-with
    note: Both bring up new instances beside the old ones before moving traffic.
  - to: gitops
    type: confused-with
    note: GitOps versions the declared state and reconciles a running system; this replaces the servers themselves.
x-pb-solves:
  - problem: environments-drift
    how: Running servers are not changed, so they stay as the image built them until they are replaced.
    evidence: field
    source: morris-2013
x-pb-does-not-solve:
  - problem: recovery-untested
    how: The pattern keeps no data itself, so a team has to decide what to persist and replicate apart from the servers.
    evidence: reading
    source: morris-2013
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: Replacing instances from a tested image can become a routine step of each release.
    evidence: reading
    source: stella-2015
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Without an interface over all configuration and monitoring, the approach cannot be fully realized.
    evidence: reading
    source: stella-2015
x-pb-ai-era:
  status: no-change-reported
  summary: No source read for this page reports a change because of AI.
x-pb-sources:
  - key: morris-2013
    title: Immutable Server
    author: Kief Morris
    year: 2013
    url: https://martinfowler.com/bliki/ImmutableServer.html
    kind: primary
    accessed: 2026-12-27
  - key: stella-2015
    title: An introduction to immutable infrastructure
    author: Josh Stella
    year: 2015
    url: https://www.oreilly.com/radar/an-introduction-to-immutable-infrastructure/
    kind: commentary
    accessed: 2026-12-27
  - key: cito-2015
    title: "The Making of Cloud Applications – An Empirical Study on Software Development for the Cloud"
    author: [Jürgen Cito, Philipp Leitner, Thomas Fritz, Harald Gall]
    year: 2015
    url: https://arxiv.org/abs/1409.6502
    kind: field
    accessed: 2026-12-27
x-pb-kit: immutable-infrastructure
x-pb-reviewed: 2026-12-27
---
In immutable infrastructure, something that has been instantiated is never changed; to make a change you replace it with another instance.[^stella-2015] Kief Morris described the server form as one that, once deployed, is "never modified, merely replaced with a new updated instance".[^morris-2013]

## At a glance

![A new image is built and tested, new servers start from it and take over the traffic while the old servers are torn down, and the data is kept apart from both](immutable-infrastructure.svg)

A change is made to the base image, tested and rolled out; the old servers are then removed.[^morris-2013] Morris says to consider which data must be persisted, and replicated in order to scale.[^morris-2013]

## Words used here

| Word | What it means here |
|---|---|
| Instance | **Our reading:** one running copy created from an image or a definition, such as a virtual server. |
| Base image | The template for new servers. A change is made to it, tested and rolled out.[^morris-2013] |
| Configuration drift | Differences and unexpected changes that creep into long-running servers, because tools cannot manage their configuration completely.[^morris-2013] **Our reading:** GitOps also says "drift", for a gap between a running system and its declaration. |

## Where it comes from

Chad Fowler coined the term "immutable infrastructure" in a 2013 blog post, according to a 2015 O'Reilly article by Josh Stella.[^stella-2015] Stella adds that others had spoken about similar ideas and that no rigorous definition existed yet.[^stella-2015]

In June 2013 Morris published "Immutable Server" on Martin Fowler's site. A note there credits Ben Butler-Cole with coining that name on an internal mailing list.[^morris-2013] Morris presents it as the logical conclusion of earlier ideas about servers that can be rebuilt at will.[^morris-2013]

## What it solves

- **Configuration drift.** Servers that are replaced do not collect the drift and unexpected changes of long-running, repeatedly configured ones.[^morris-2013]
- **Uncertainty about what is running.** Stella argues that with automated replacement you know what is running and how it behaves.[^stella-2015]
- **Compromises that linger.** He also argues that regenerating instances mitigates many errors and threats, detected or not.[^stella-2015]

## What it does not solve

- **State.** Servers are thrown away, so data that must last has to be planned for separately.[^morris-2013]
- **Settings that differ between instances.** They should come from outside the server, for example from instance metadata.[^morris-2013]
- **Our reading:** a flaw in the image is copied to every instance built from it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Cloud environments where every part has an interface | fits | Stella says the approach is fully realized only there.[^stella-2015] |
| Services that must scale and recover quickly | fits | Morris reports that fast start of new instances was a key driver for Netflix.[^morris-2013] |
| **Our reading:** slow image builds | strains | Small fixes queue behind a long build, and people are tempted to patch in place. |

## Strengths and weaknesses

- In an interview study, four developers who deploy on infrastructure services called redeploying on each infrastructure change immutable infrastructure. One said they no longer put SSH keys into instances.[^cito-2015] This reports use, not results.
- **Strength:** Stella argues that updates can become routine, with fewer failures.[^stella-2015]
- **Weakness:** it needs full automation of the runtime environment.[^stella-2015]
- **Our reading:** debugging a fault is harder when you may not log in, so logs and metrics must leave the server.

## How it goes wrong

- **Configuration tools still run on live instances.** Morris's description leaves configuration management out of running servers.[^morris-2013]
- **Data kept on the instance.** It is lost when the server is replaced.[^morris-2013]
- **Our reading:** someone patches a server by hand in an emergency and nobody adds the patch to the image. The next release removes it.

## How to adopt it

Steps 2, 4 and 5, on scripting the image, rolling out gradually and closing access, are our reading.

1. Plan where data lives, and take instance-specific settings from outside the server.[^morris-2013]
2. Build the image by script and keep that script in version control.
3. Test the image before rolling it out.[^morris-2013]
4. Replace a few instances first, then the rest, and remove the old ones.
5. Close interactive access, and send logs elsewhere.

## How it relates

New instances started beside old ones look like [blue-green deployment](blue-green-deployment.md). **Our reading:** blue-green is about switching traffic, and this is about never editing servers. [GitOps](gitops.md) is a different idea: it keeps a running system matching a declaration.

## What changes with AI

**Our reading:** the rule suits coding agents, because an agent's change has to pass through the image build and its tests.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^morris-2013]: Kief Morris (2013). [Immutable Server](https://martinfowler.com/bliki/ImmutableServer.html). Primary source, accessed 2026-12-27.

[^stella-2015]: Josh Stella (2015). [An introduction to immutable infrastructure](https://www.oreilly.com/radar/an-introduction-to-immutable-infrastructure/). Commentary, accessed 2026-12-27.

[^cito-2015]: Jürgen Cito, Philipp Leitner, Thomas Fritz, Harald Gall (2015). [The Making of Cloud Applications – An Empirical Study on Software Development for the Cloud](https://arxiv.org/abs/1409.6502). Field study or report, accessed 2026-12-27.
