# DevOps

`devops` · value-set · Delivery and operations

A movement and set of shared values in which people who build software and people who run it share responsibility and automate the path between them.

* This page as Markdown: https://process-bible.koeda.me/processes/devops.md
* Origin: Patrick Debois and others, 2009
* Starter kit: nothing to start: DevOps is a set of shared values and practices with no single procedure or document to copy.
* With AI (re-evaluated): DORA's research page summarizes its 2025 report as finding that AI acts as an amplifier.[^dora]

## What people mean by it

The 2019 survey found no widely accepted definition.[^leite] The same word can name a way of working, a job or a team.

| What "we do DevOps" can mean | How to tell | What to expect |
|---|---|---|
| Developers and operators share responsibility for the running system | The people who write a change also deal with how it runs | This is the culture Wilsenach describes.[^wilsenach] |
| Someone has the job title "DevOps engineer" | The work is mostly scripting automation and delivery pipelines | The survey says this use disagrees with most academic definitions, and that the role blurs with release and build engineer.[^leite] |
| There is a "DevOps team" between developers and operators | Changes still pass from one team to another | The survey says it is unclear how such teams differ from regular operations teams.[^leite] |

**Our reading:** ask who is called when a release breaks at night, and whether the people who wrote it can fix and deploy it. The answer tells you more than the title or the team's name. A job title or a bridging team can still be a sensible step, as long as nobody takes it for the whole change.

## Words used here

| Word | What it means here |
|---|---|
| Silo | **Our reading:** a group that keeps its work and knowledge to itself and passes work on by handover. |
| Operations | **Our reading:** deploying, running and maintaining software, and the people who do it. |
| Production | **Our reading:** the running system that real users depend on. |
| Culture | Shared ways of working, here above all more collaboration between the roles of development and operations.[^wilsenach] |

## What it solves

- **The wall between builders and operators.** In the older arrangement, developers pushed to ship while operators tried to block changes to keep production stable, with long delays and mutual blame.[^leite]
- **Handovers that breed blame.** Shared responsibility encourages developers to feel the pain of operations and to simplify deployment and maintenance.[^wilsenach]
- **Slow, stressful releases.** The movement proposes practices for delivering software in short cycles.[^leite]

## What it does not solve

- **Tools alone do not deliver it.** Wilsenach says that even with the best tools, DevOps is another buzzword without the right culture.[^wilsenach]
- **It does not prescribe an organization chart.** The survey finds the literature incomplete and even contradictory on whether and how to restructure.[^leite]
- **Our reading:** it does not decide who is on call or who may deploy. A team has to settle that itself.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A team that runs the software it builds | fits | Sharing responsibility over the system's life is an aspect of the culture.[^wilsenach] |
| Changes wait for manual sign-off | strains | Removing that step is one of the shifts Wilsenach describes.[^wilsenach] |
| Few operators, many development teams | strains | Moving operators into every team is then hard.[^leite] |
| Developers are already overloaded | strains | The survey notes that pressing them to learn operations can be ineffective.[^leite] |

## Strengths and weaknesses

- **Strength:** automating testing and deployment supports collaboration, and the scripts serve as current documentation of the system.[^wilsenach]
- **Weakness:** the word means different things. Industry also uses it as a job title, against most academic definitions.[^leite]
- **Our reading:** its breadth makes it hard to say whether a team has adopted it.

DORA's research page summarizes its 2014 report as finding that DevOps is a cultural shift that drives large improvements in IT and organizational performance. Only that summary was read here, not the report.[^dora]

## How to adopt it

1. Make developers share responsibility for running what they build.[^wilsenach]
2. Automate testing, configuration and deployment.[^wilsenach]
3. Make sure production monitoring reaches the people who write the code.[^wilsenach]
4. Choose a structure on purpose: closer collaboration between departments, teams with both skills, or a temporary bridging team.[^leite]

## How it goes wrong

- **A new silo.** Creating a DevOps role or a DevOps team can perpetuate the separation it was meant to remove.[^wilsenach] The survey reports that Jez Humble criticizes such a team, while Matthew Skelton and Manuel Pais accept one that is temporary and focused on sharing practices.[^leite]
- **Unclear duties.** When developers' and operators' work overlaps and the new duties are not made plain, friction can follow.[^leite]
- **Our reading:** a team buys a pipeline tool, calls it DevOps, and still hands releases over by ticket.

## Problems it addresses

* `dev-ops-wall`: Developers and operations people work together. (the proposer's own material)[^debois]
* `releases-rare`: Its practices aim at delivering software iteratively in short cycles. (a study or report)[^leite]

## Problems it is named as not solving

* `authority-unclear`: It does not settle how an organization should be restructured, and a 2019 survey calls the literature contradictory on that. (a study or report)[^leite]

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: **Our reading:** Sharing responsibility over a system's life needs a system that someone keeps running.
* Strains `team-count=several`: A 2019 survey notes that large organizations usually have only a few operators for several development teams. (a study or report)[^leite]

## Relations

* this derived-from [Manifesto for Agile Software Development](manifesto-for-agile-software-development.md): John Willis says the movement's main ideas were heavily influenced by the Agile Manifesto.
* this derived-from [Lean Software Development](lean-software-development.md): Willis names Lean Software Development as the other strong influence.
* this used-with [Continuous Delivery](continuous-delivery.md): Many authors closely relate the two, a 2019 survey reports.
* [DevSecOps](devsecops.md) derived-from this: NIST says part of the community coined the term to stress the security team's role in DevOps.
* [Infrastructure as code](infrastructure-as-code.md) used-with this: Definitions kept as code give developers and operators one artifact to work on.
* [MLOps](mlops.md) derived-from this: Google's guide describes MLOps as applying DevOps principles to machine learning systems.
* [Platform engineering](platform-engineering.md) derived-from this: The CNCF white paper calls platform engineering an explicit form of the cooperation that DevOps promised.
* [Site Reliability Engineering](site-reliability-engineering.md) implements this: Google's book says SRE can be seen as one particular way of doing DevOps, with some extensions of its own.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^debois]: Patrick Debois (2009). [Devopsdays09 - Two Weeks Later](https://jedi.be/blog/2009/devopsdays09-two-weeks-later/). Primary source, accessed 2026-12-27.

[^wilsenach]: Rouan Wilsenach (2015). [DevOpsCulture](https://martinfowler.com/bliki/DevOpsCulture.html). Commentary, accessed 2026-12-27.

[^leite]: Leonardo Leite, Carla Rocha, Fabio Kon, Dejan Milojicic, Paulo Meirelles (2019). [A Survey of DevOps Concepts and Challenges](https://arxiv.org/abs/1909.05409). Field study or report, accessed 2026-12-27.

[^dora]: DORA (n.d.). [DORA's Research Program](https://dora.dev/research/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
