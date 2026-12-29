# Immutable infrastructure

`immutable-infrastructure` · practice · Delivery and operations · also called immutable server

A running server is never modified; a change builds a new image, and new instances replace the old ones.

* This page as Markdown: https://process-bible.koeda.me/processes/immutable-infrastructure.md
* Origin: Chad Fowler, 2013
* Starter kit: [Start immutable infrastructure](../kits/immutable-infrastructure.md)
* With AI (no-change-reported): No source read for this page reports a change because of AI.

## Words used here

| Word | What it means here |
|---|---|
| Instance | **Our reading:** one running copy created from an image or a definition, such as a virtual server. |
| Base image | The template for new servers. A change is made to it, tested and rolled out.[^morris-2013] |
| Configuration drift | Differences and unexpected changes that creep into long-running servers, because tools cannot manage their configuration completely.[^morris-2013] **Our reading:** GitOps also says "drift", for a gap between a running system and its declaration. |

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

## How to adopt it

Steps 2, 4 and 5, on scripting the image, rolling out gradually and closing access, are our reading.

1. Plan where data lives, and take instance-specific settings from outside the server.[^morris-2013]
2. Build the image by script and keep that script in version control.
3. Test the image before rolling it out.[^morris-2013]
4. Replace a few instances first, then the rest, and remove the old ones.
5. Close interactive access, and send logs elsewhere.

## How it goes wrong

- **Configuration tools still run on live instances.** Morris's description leaves configuration management out of running servers.[^morris-2013]
- **Data kept on the instance.** It is lost when the server is replaced.[^morris-2013]
- **Our reading:** someone patches a server by hand in an emergency and nobody adds the patch to the image. The next release removes it.

## Problems it addresses

* `environments-drift`: Running servers are not changed, so they stay as the image built them until they are replaced. (a study or report)[^morris-2013]

## Problems it is named as not solving

* `recovery-untested`: **Our reading:** The pattern keeps no data itself, so a team has to decide what to persist and replicate apart from the servers.[^morris-2013]

## The rows the chooser weighs

* Fits `release-cadence=continuous`: **Our reading:** Replacing instances from a tested image can become a routine step of each release.[^stella-2015]
* Strains `work-type=maintenance-operations`: **Our reading:** Without an interface over all configuration and monitoring, the approach cannot be fully realized.[^stella-2015]

## Relations

* this used-with [Blue-green deployment](blue-green-deployment.md): Both bring up new instances beside the old ones before moving traffic.
* this confused-with [GitOps](gitops.md): GitOps versions the declared state and reconciles a running system; this replaces the servers themselves.
* [Infrastructure as code](infrastructure-as-code.md) used-with this: Fowler calls the approach a good fit with immutable servers.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^morris-2013]: Kief Morris (2013). [Immutable Server](https://martinfowler.com/bliki/ImmutableServer.html). Primary source, accessed 2026-12-27.

[^stella-2015]: Josh Stella (2015). [An introduction to immutable infrastructure](https://www.oreilly.com/radar/an-introduction-to-immutable-infrastructure/). Commentary, accessed 2026-12-27.

[^cito-2015]: Jürgen Cito, Philipp Leitner, Thomas Fritz, Harald Gall (2015). [The Making of Cloud Applications – An Empirical Study on Software Development for the Cloud](https://arxiv.org/abs/1409.6502). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
