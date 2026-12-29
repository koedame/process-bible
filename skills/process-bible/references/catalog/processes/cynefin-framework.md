# Cynefin framework

`cynefin-framework` · framework · Steering and improving · also called Cynefin

A decision support framework that asks what kind of situation you are in before you choose how to act.

* This page as Markdown: https://process-bible.koeda.me/processes/cynefin-framework.md
* Origin: Dave Snowden, 1999
* Starter kit: [Start using the Cynefin framework](../kits/cynefin-framework.md)
* With AI (no-change-reported): The Cynefin wiki and company pages read for this entry do not discuss AI.[^wiki]

## Words used here

| Word | What it means here |
|---|---|
| Complicated | Cause and effect exist, but finding the relationship takes expertise or analysis.[^domains] |
| Complex | A system that can only be understood by interacting with it.[^wiki] **Our reading:** everyday speech often uses it for "very complicated". Here the two are separate domains. |
| Constraints | **Our reading:** what limits how a system can behave. The wiki says the type of constraint, or its absence, defines order, complexity and chaos.[^domains] |
| Probe | **Our reading:** a first action in a complex situation, taken to see what happens before deciding how to respond. |
| Aporetic | The part of the central area where an issue is broken down until its parts can be moved into other domains.[^domains] |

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

## How to adopt it

Step 1, starting from a disputed decision, is our reading.

1. Take one real decision the team disagrees on.
2. Ask whether cause and effect are evident, can be found by analysis, or show only by interacting.[^wiki]
3. Act in the way of that domain. A study paper summarises them as sense, categorise, respond when simple, and sense, analyse, respond when complicated. When complex it is probe, sense, respond, and when chaotic act, sense, respond.[^kemell]
4. Leave room for Confusion, the central domain, and split the issue until parts can be placed.[^domains]
5. **Our reading:** revisit the placement when new facts arrive.

## How it goes wrong

- **Treating it as a two-by-two.** The wiki lists this as a misconception: the domains are not quadrants.[^wiki]
- **Sorting once.** The wiki says some people take a static view, but the framework was always meant to look at how situations move.[^wiki]
- **Overconfidence in a rule.** The wiki draws the boundary between Clear and Chaotic as a cliff, where too much faith in rigid constraints leads to collapse.[^domains]
- **Our reading:** a team calls its own work complex to avoid analysing it. Ask what an expert would be able to find out.

## Problems it addresses

* `one-size-process`: It rests on bounded applicability, so the approach is chosen after judging which domain a situation is in. (the proposer's own material)[^wiki]

## Problems it is named as not solving

* `priorities-unaligned`: **Our reading:** Sorting situations into domains does not say which of them to work on first.

## The rows the chooser weighs

* Fits `work-type=new-product`: **Our reading:** A new product mixes questions that analysis can settle with ones only an experiment can, and the framework separates them.
* Strains `audit=traceability-required`: **Our reading:** A sorting that depends on who sorts is hard to defend as evidence in a review.

## Relations

* [Wardley Mapping](wardley-mapping.md) used-with this: Wardley calls the two different but complementary and warns against merging their terms.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^wiki]: Cynefin.io (2021). [Cynefin (Cynefin.io wiki, framework as at February 2021)](https://cynefin.io/wiki/Cynefin). Primary source, accessed 2026-12-27.

[^domains]: Cynefin.io (n.d.). [Cynefin Domains (Cynefin.io wiki)](https://cynefin.io/wiki/Cynefin_Domains). Primary source, accessed 2026-12-27.

[^kemell]: Kai-Kristian Kemell, Eveliina Ventilä, Petri Kettunen, Tommi Mikkonen (2021). [Amidst Uncertainty -- or Not? Decision-Making in Early-Stage Software Startups](https://arxiv.org/abs/2102.06501). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
