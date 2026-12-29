---
type: Process
title: Cynefin framework
description: A decision support framework that asks what kind of situation you are in before you choose how to act.
x-pb-id: cynefin-framework
x-pb-kind: framework
x-pb-layer: steering-improving
x-pb-aliases: [Cynefin]
x-pb-origin:
  by: [Dave Snowden]
  year: 1999
  source: wiki
x-pb-relations: []
x-pb-solves:
  - problem: one-size-process
    how: It rests on bounded applicability, so the approach is chosen after judging which domain a situation is in.
    evidence: origin
    source: wiki
x-pb-does-not-solve:
  - problem: priorities-unaligned
    how: Sorting situations into domains does not say which of them to work on first.
    evidence: reading
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: A new product mixes questions that analysis can settle with ones only an experiment can, and the framework separates them.
    evidence: reading
  - when: { audit: traceability-required }
    effect: strains
    why: A sorting that depends on who sorts is hard to defend as evidence in a review.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The Cynefin wiki and company pages read for this entry do not discuss AI.
  source: wiki
x-pb-sources:
  - key: wiki
    title: Cynefin (Cynefin.io wiki, framework as at February 2021)
    author: Cynefin.io
    year: 2021
    url: https://cynefin.io/wiki/Cynefin
    kind: primary
    accessed: 2026-12-27
  - key: domains
    title: Cynefin Domains (Cynefin.io wiki)
    author: Cynefin.io
    year: n.d.
    url: https://cynefin.io/wiki/Cynefin_Domains
    kind: primary
    accessed: 2026-12-27
  - key: company
    title: About the Cynefin Framework
    author: The Cynefin Co
    year: n.d.
    url: https://thecynefin.co/about-us/about-cynefin-framework/
    kind: primary
    accessed: 2026-12-27
  - key: kemell
    title: "Amidst Uncertainty -- or Not? Decision-Making in Early-Stage Software Startups"
    author: [Kai-Kristian Kemell, Eveliina Ventilä, Petri Kettunen, Tommi Mikkonen]
    year: 2021
    url: https://arxiv.org/abs/2102.06501
    kind: field
    accessed: 2026-12-27
  - key: with-cynefin
    title: "Bits or pieces? (post of 10 January 2024 on combining maps with Cynefin)"
    author: Simon Wardley
    year: 2024
    url: https://blog.gardeviance.org/2024/01/i-am-occasionally-asked-how-to-combine.html
    kind: primary
    accessed: 2026-12-27
x-pb-kit: cynefin-framework
x-pb-reviewed: 2026-12-27
---
Cynefin is a framework for working out what kind of problem you face before deciding how to act. Its wiki calls it a decision support framework, not a method or a model.[^wiki] The name is Welsh, and the wiki renders it as "the place of your multiple belongings".[^wiki]

## At a glance

![A time axis crossing five lanes, one per domain. A line goes back and forth between Complex and Complicated, rises to Clear, falls off a cliff to Chaotic, passes through Confusion and returns to Complex](cynefin-framework.svg)

The picture is schematic: the lanes are not a scale, and the wiki says the domains are not quadrants. Clear and Complicated are ordered, where cause and effect are evident or can be found by analysis. In Complex systems the only way to understand is to interact. In Chaotic ones immediate stabilising action is needed.[^wiki] The wiki calls repeated movement between Complex and Complicated the most stable, with some material moved to Clear when it is stable enough and the move is low-risk. It draws the edge from Clear to Chaotic as a cliff, and names the aporetic part of the central area as the normal target for leaving an involuntary chaos.[^domains] The action words under each lane are as a study paper summarises them.[^kemell]

## Words used here

| Word | What it means here |
|---|---|
| Complicated | Cause and effect exist, but finding the relationship takes expertise or analysis.[^domains] |
| Complex | A system that can only be understood by interacting with it.[^wiki] **Our reading:** everyday speech often uses it for "very complicated". Here the two are separate domains. |
| Constraints | **Our reading:** what limits how a system can behave. The wiki says the type of constraint, or its absence, defines order, complexity and chaos.[^domains] |
| Probe | **Our reading:** a first action in a complex situation, taken to see what happens before deciding how to respond. |
| Aporetic | The part of the central area where an issue is broken down until its parts can be moved into other domains.[^domains] |

## Where it comes from

Dave Snowden created it. The wiki says it emerged at the close of the 1990s, amid disquiet about organisational design and information management. The first reference to Cynefin as a framework is Snowden's introduction to *Liberating Knowledge*, a 1999 publication of the CBI.[^wiki] This page takes 1999 as the year.

The wiki names Max Boisot's I-Space as the initial inspiration. It cites a 2007 Harvard Business Review article by Snowden and Mary Boone, and says that, alongside it, the framework took off in Agile software development.[^wiki] We did not read that article for this page. Cynefin is a registered trademark.[^wiki]

## What it solves

- **One method for everything.** The wiki names "the principle of bounded applicability: there are few, if any, context-free solutions but many valid context-specific ones".[^wiki]
- **Not knowing when to change approach.** The wiki calls it a way to decide what method to adopt and when to change it.[^wiki]
- **Our reading:** naming the domain lets a team say why one person wants an experiment and another wants a plan.

## What it does not solve

- **Doing the work.** It is not itself a method; it helps to decide which method to use.[^wiki]
- **Agreement on where a case belongs.** In a study of one software startup, two authors sorted 136 decisions separately and first disagreed on 47 of them.[^kemell]
- **Our reading:** it does not set priorities. Two complex problems are both complex, and the framework does not say which to work on.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Work with both known and unknown parts | fits | **Our reading:** each part can be handled in its own way. |
| Crisis response | fits | The wiki says the framework is used in settings from strategy review to crisis management.[^wiki] |
| A team that wants a checklist | strains | The wiki says it is not a method.[^wiki] |
| Decisions that must be justified in an audit | strains | **Our reading:** the domain is a judgement, and another group may judge otherwise. |

## Strengths and weaknesses

In the startup study, 63 of 136 decisions were judged simple, 46 complicated, 21 complex and none chaotic. The authors conclude that the firm did not work in a chaotic environment.[^kemell] It was a single case, data came from the founder, and the authors note the limits to generalising.[^kemell]

- **Our reading:** it makes people state what they know about cause and effect before they argue about methods.
- **Our reading:** its terms have richer meanings on the wiki than in casual use, so two users may mean different things by "complex".

## How it goes wrong

- **Treating it as a two-by-two.** The wiki lists this as a misconception: the domains are not quadrants.[^wiki]
- **Sorting once.** The wiki says some people take a static view, but the framework was always meant to look at how situations move.[^wiki]
- **Overconfidence in a rule.** The wiki draws the boundary between Clear and Chaotic as a cliff, where too much faith in rigid constraints leads to collapse.[^domains]
- **Our reading:** a team calls its own work complex to avoid analysing it. Ask what an expert would be able to find out.

## How to adopt it

Step 1, starting from a disputed decision, is our reading.

1. Take one real decision the team disagrees on.
2. Ask whether cause and effect are evident, can be found by analysis, or show only by interacting.[^wiki]
3. Act in the way of that domain. A study paper summarises them as sense, categorise, respond when simple, and sense, analyse, respond when complicated. When complex it is probe, sense, respond, and when chaotic act, sense, respond.[^kemell]
4. Leave room for Confusion, the central domain, and split the issue until parts can be placed.[^domains]
5. **Our reading:** revisit the placement when new facts arrive.

## How it relates

[Wardley mapping](wardley-mapping.md) is sometimes used beside it. Simon Wardley writes that Cynefin terms cannot be put onto the evolution axis of a map, and that the two are different but complementary.[^with-cynefin]

## What changes with AI

The wiki and company pages read for this entry do not discuss AI.[^wiki][^company]

- **Our reading:** an assistant gives a fluent answer in every domain. In a complex situation, treat that answer as a probe to test, not as analysis.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^wiki]: Cynefin.io (2021). [Cynefin (Cynefin.io wiki, framework as at February 2021)](https://cynefin.io/wiki/Cynefin). Primary source, accessed 2026-12-27.

[^domains]: Cynefin.io (n.d.). [Cynefin Domains (Cynefin.io wiki)](https://cynefin.io/wiki/Cynefin_Domains). Primary source, accessed 2026-12-27.

[^company]: The Cynefin Co (n.d.). [About the Cynefin Framework](https://thecynefin.co/about-us/about-cynefin-framework/). Primary source, accessed 2026-12-27.

[^kemell]: Kai-Kristian Kemell, Eveliina Ventilä, Petri Kettunen, Tommi Mikkonen (2021). [Amidst Uncertainty -- or Not? Decision-Making in Early-Stage Software Startups](https://arxiv.org/abs/2102.06501). Field study or report, accessed 2026-12-27.

[^with-cynefin]: Simon Wardley (2024). [Bits or pieces? (post of 10 January 2024 on combining maps with Cynefin)](https://blog.gardeviance.org/2024/01/i-am-occasionally-asked-how-to-combine.html). Primary source, accessed 2026-12-27.
