---
type: Process
title: DevOps
description: A movement and set of shared values in which people who build software and people who run it share responsibility and automate the path between them.
x-pb-id: devops
x-pb-kind: value-set
x-pb-layer: delivery-operations
x-pb-origin:
  by: [Patrick Debois and others]
  year: 2009
  source: debois
x-pb-relations:
  - to: manifesto-for-agile-software-development
    type: derived-from
    note: John Willis says the movement's main ideas were heavily influenced by the Agile Manifesto.
  - to: lean-software-development
    type: derived-from
    note: Willis names Lean Software Development as the other strong influence.
  - to: continuous-delivery
    type: used-with
    note: Many authors closely relate the two, a 2019 survey reports.
x-pb-solves:
  - problem: dev-ops-wall
    how: Developers and operations people work together.
    evidence: origin
    source: debois
  - problem: releases-rare
    how: Its practices aim at delivering software iteratively in short cycles.
    evidence: field
    source: leite
x-pb-does-not-solve:
  - problem: authority-unclear
    how: It does not settle how an organization should be restructured, and a 2019 survey calls the literature contradictory on that.
    evidence: field
    source: leite
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: Sharing responsibility over a system's life needs a system that someone keeps running.
    evidence: reading
  - when: { team-count: several }
    effect: strains
    why: A 2019 survey notes that large organizations usually have only a few operators for several development teams.
    evidence: field
    source: leite
x-pb-ai-era:
  status: re-evaluated
  summary: DORA's research page summarizes its 2025 report as finding that AI acts as an amplifier.
  source: dora
x-pb-sources:
  - key: debois
    title: "Devopsdays09 - Two Weeks Later"
    author: Patrick Debois
    year: 2009
    url: https://jedi.be/blog/2009/devopsdays09-two-weeks-later/
    kind: primary
    accessed: 2026-12-27
  - key: allspaw
    title: Slides for Velocity Talk 2009
    author: John Allspaw
    year: 2009
    url: https://www.kitchensoap.com/2009/06/23/slides-for-velocity-talk-2009/
    kind: primary
    accessed: 2026-12-27
  - key: willis
    title: DevOps and Overcoming the Great Divide
    author: John Willis
    year: 2023
    url: https://itrevolution.com/articles/devops-and-overcoming-the-great-divide/
    kind: primary
    accessed: 2026-12-27
  - key: kim
    title: "The Three Ways: The Principles Underpinning DevOps"
    author: Gene Kim
    year: 2012
    url: https://itrevolution.com/articles/the-three-ways-principles-underpinning-devops/
    kind: primary
    accessed: 2026-12-27
  - key: wilsenach
    title: DevOpsCulture
    author: Rouan Wilsenach
    year: 2015
    url: https://martinfowler.com/bliki/DevOpsCulture.html
    kind: commentary
    accessed: 2026-12-27
  - key: leite
    title: A Survey of DevOps Concepts and Challenges
    author: [Leonardo Leite, Carla Rocha, Fabio Kon, Dejan Milojicic, Paulo Meirelles]
    year: 2019
    url: https://arxiv.org/abs/1909.05409
    kind: field
    accessed: 2026-12-27
  - key: dora
    title: DORA's Research Program
    author: DORA
    year: n.d.
    url: https://dora.dev/research/
    kind: field
    accessed: 2026-12-27
x-pb-kit: { none: "DevOps is a set of shared values and practices with no single procedure or document to copy." }
x-pb-reviewed: 2026-12-27
---
DevOps is a movement aimed at removing the silos between software development and operations.[^wilsenach] A 2019 survey says it has no widely accepted definition, and defines it as a collaborative effort to automate continuous delivery while guaranteeing correctness and reliability.[^leite]

## At a glance

![Two time lines. With developers and operators apart, changes collect, cross a wall as a ticket, wait, and developers hear from production late. With shared responsibility, each change is released and developers hear from production soon after](devops.svg)

The figure is schematic. In the upper picture, work crosses from developers to operators and waits, so what production shows reaches the developers late. In the lower one, both share the path to production, and production is heard from after each release.[^leite][^wilsenach]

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

## Where it comes from

In June 2009, John Allspaw published the slides of a talk at the Velocity conference titled "10+ Deploys Per Day: Dev and Ops Cooperation at Flickr".[^allspaw] Willis says Allspaw and Paul Hammond gave that talk, and that it pushed Patrick Debois to organize a conference in Ghent called DevOps Days later that year.[^willis]

Debois wrote in November 2009 that for years, at Agile conferences, promoting developers and operations working together had felt like preaching in the desert. He also wrote that the ideas were still in a very early state.[^debois]

The accounts of the name differ. Willis recalls Andrew Clay Shafer using the hashtag #DevOps during the 2009 talk.[^willis] The 2019 survey says the movement was coined "DevOps" in 2008.[^leite]

Willis and Damon Edwards later summed it up as CAMS: culture, automation, measurement and sharing. Jez Humble added lean, giving CALMS.[^willis]

Gene Kim described three underlying principles in 2012. The first is flow from development to operations to the customer. The second is faster and stronger feedback from right to left. The third is a culture of continual experimentation and learning.[^kim]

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

## How it goes wrong

- **A new silo.** Creating a DevOps role or a DevOps team can perpetuate the separation it was meant to remove.[^wilsenach] The survey reports that Jez Humble criticizes such a team, while Matthew Skelton and Manuel Pais accept one that is temporary and focused on sharing practices.[^leite]
- **Unclear duties.** When developers' and operators' work overlaps and the new duties are not made plain, friction can follow.[^leite]
- **Our reading:** a team buys a pipeline tool, calls it DevOps, and still hands releases over by ticket.

## How to adopt it

1. Make developers share responsibility for running what they build.[^wilsenach]
2. Automate testing, configuration and deployment.[^wilsenach]
3. Make sure production monitoring reaches the people who write the code.[^wilsenach]
4. Choose a structure on purpose: closer collaboration between departments, teams with both skills, or a temporary bridging team.[^leite]

## How it relates

Willis says the [Agile Manifesto](manifesto-for-agile-software-development.md) and [Lean Software Development](lean-software-development.md) had a strong influence on its main ideas.[^willis] [Continuous delivery](continuous-delivery.md) is closely tied to it.[^leite] The survey also describes [site reliability engineering](site-reliability-engineering.md) as a strategy that changes the operations engineer's role.[^leite] 

**Our reading:** [DevSecOps](devsecops.md) adds security to the same idea, and [platform engineering](platform-engineering.md) builds on it.

## What changes with AI

DORA's research page summarizes its 2025 report: AI acts as an amplifier, and the greatest returns come from attention to the underlying social and technical systems.[^dora]

**Our reading:** if that holds, agents writing more code puts more weight on a working path to production. A wall between teams would be met more often.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^debois]: Patrick Debois (2009). [Devopsdays09 - Two Weeks Later](https://jedi.be/blog/2009/devopsdays09-two-weeks-later/). Primary source, accessed 2026-12-27.

[^allspaw]: John Allspaw (2009). [Slides for Velocity Talk 2009](https://www.kitchensoap.com/2009/06/23/slides-for-velocity-talk-2009/). Primary source, accessed 2026-12-27.

[^willis]: John Willis (2023). [DevOps and Overcoming the Great Divide](https://itrevolution.com/articles/devops-and-overcoming-the-great-divide/). Primary source, accessed 2026-12-27.

[^kim]: Gene Kim (2012). [The Three Ways: The Principles Underpinning DevOps](https://itrevolution.com/articles/the-three-ways-principles-underpinning-devops/). Primary source, accessed 2026-12-27.

[^wilsenach]: Rouan Wilsenach (2015). [DevOpsCulture](https://martinfowler.com/bliki/DevOpsCulture.html). Commentary, accessed 2026-12-27.

[^leite]: Leonardo Leite, Carla Rocha, Fabio Kon, Dejan Milojicic, Paulo Meirelles (2019). [A Survey of DevOps Concepts and Challenges](https://arxiv.org/abs/1909.05409). Field study or report, accessed 2026-12-27.

[^dora]: DORA (n.d.). [DORA's Research Program](https://dora.dev/research/). Field study or report, accessed 2026-12-27.
