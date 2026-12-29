---
type: Process
title: OODA loop
description: John Boyd's model of observing, orienting, deciding and acting, in which orientation shapes all the other three.
x-pb-id: ooda-loop
x-pb-kind: management-cycle
x-pb-layer: steering-improving
x-pb-aliases: [Observe-Orient-Decide-Act, Boyd cycle]
x-pb-origin:
  by: [John R. Boyd]
  year: 1995
  source: essence
x-pb-relations:
  - to: pdca-pdsa-cycle
    type: used-with
    note: Richards names the PDCA cycle as one way of generating new actions.
x-pb-solves:
  - problem: plan-cannot-change
    how: Feedback from decisions and actions flows back into observation, so the picture of the situation keeps changing.
    evidence: reading
    source: essence
x-pb-does-not-solve:
  - problem: no-regular-improvement
    how: The sketch sets no time at which a team stops to look at how it works.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: Boyd frames the loop around a reality that is uncertain and changing.
    evidence: reading
    source: essence
  - when: { audit: traceability-required }
    effect: strains
    why: Boyd's sketch lets action follow orientation directly, without an explicit decision that someone could record.
    evidence: reading
  - when: { team-count: many }
    effect: strains
    why: Acting without explicit orders rests on a shared orientation, which is harder to build across many teams.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page report no change to the loop because of AI.
  source: richards
x-pb-sources:
  - key: essence
    title: The Essence of Winning and Losing
    author: John R. Boyd
    year: 2010
    url: https://www.coljohnboyd.com/documents/1995-06-28__Boyd_John_R__The_Essence_of_Winning_and_Losing__PPT-PDF.pdf
    kind: primary
    accessed: 2026-12-27
  - key: richards
    title: "Boyd's OODA Loop"
    author: Chet Richards
    year: 2020
    url: https://www.coljohnboyd.com/documents/2020__Richards_Chet__Boyds_OODA_Loop.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: tanui
    title: "Application of Boyd's OODA loop to emergency response (abstract)"
    author: David J. Tanui
    year: 2021
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:34812481%20AND%20SRC:MED&format=json&resultType=core
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: ooda-loop
x-pb-reviewed: 2026-12-27
---
The OODA loop names four activities: observe, orient, decide and act. In John Boyd's own sketch of it, orientation shapes observation, decision and action, and is shaped in turn by feedback from them.[^essence]

## At a glance

![Two passes of observe, orient, decide and act on a time axis, with a taller orient block, implicit guidance from orient straight to act and to the next observation, and feedback from decide and act carried into that observation](ooda-loop.svg)

The figure is schematic and unrolls Boyd's sketch along time. Decisions are hypotheses and actions are tests.[^essence] Orientation can guide action directly, without passing through a decision, and it also guides what is observed.[^essence] Feedback from deciding and acting reaches the next observation.[^essence]

## Words used here

| Word | What it means here |
|---|---|
| Orientation | Where observations are turned into a picture of the situation, through culture, heritage, experience, new information and analysis. Richards describes it as our mental models of reality.[^essence][^richards] |
| Implicit guidance | The link by which orientation drives action without an explicit decision.[^essence][^richards] |
| Analysis and synthesis | Drawing concepts from several domains and combining them into ideas for new actions.[^richards] |
| Tempo | **Our reading:** how quickly one side acts and goes round again, compared with the other. |

## Where it comes from

Boyd was a United States Air Force colonel.[^richards] Chet Richards, who worked with him,[^essence] writes that Boyd used the term for about 20 years without an explicit definition, before he drew a sketch of it.[^richards] The sketch is in "The Essence of Winning and Losing", first dated 28 June 1995 and cited here in an August 2010 edition, which Richards calls Boyd's final presentation.[^essence][^richards]

The loop is widely drawn as four steps in a circle. Richards reports that Boyd never drew it like that in any of his works.[^richards] He also reports that Boyd never made the claim "that going through any loop more quickly gave a decisive advantage", although a 1987 statement of Boyd's praises faster tempo.[^richards]

## What it solves

- **Acting on an old picture.** Observation takes in unfolding circumstances, outside information and the interaction with the environment, and feedback returns to it.[^essence]
- **Waiting for explicit orders.** Richards explains that in conflict and competition, actions should most of the time flow from orientation directly, without explicit commands such as written or detailed verbal ones.[^richards]
- **One way of seeing.** Boyd holds that without analysis and synthesis across several domains or channels, new ways of dealing with unfamiliar events cannot evolve.[^essence]

## What it does not solve

- **Our reading:** it does not tell you the right decision. The sketch shows what feeds a decision and gives no rule for making one.
- **Being faster.** Richards writes that acting at a faster tempo is often useful but "is not a good general principle for success in competitions". He does call going through the learning loop faster than a competitor "not a bad general principle", provided each pass improves orientation.[^richards]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| An uncertain, changing situation with an opponent or a competitor | fits | Boyd frames the loop as what lets you shape and adapt to such a reality.[^essence] |
| Every decision must be traceable | strains | **Our reading:** action that skips an explicit decision leaves no record of one. |
| Many teams without common experience | strains | Richards warns that implicit guidance does not always work, and some people must be led explicitly.[^richards] |

## Strengths and weaknesses

A 2021 journal article proposes the loop as a ready-made resource for emergency response. Its abstract presents this as an argument and describes no trial.[^tanui] None of the sources cited here measures what adopting the loop changes in a software team.

- **Our reading:** it puts the team's picture of the world, not its speed, at the center.
- **Our reading:** "OODA" is often used to mean a fast four-step cycle, which drops most of what Boyd drew.
- **Our reading:** a weakness is that it gives no procedure. A team cannot check whether it is following the loop, and it is easy to cut it down to a circle of four steps.

## How it goes wrong

- **A circle of four steps.** Richards writes that much of the loop's power is lost when it is seen as a simple, sequential and circular pattern.[^richards]
- **Speed for its own sake.** Going through a loop without learning anything wastes time and money, and going faster wastes more.[^richards]
- **Implicit too soon.** Relying on implicit guidance with people who are not ready for it goes badly.[^richards]

## How to adopt it

1. **Our reading:** write down what your picture of the situation assumes, and where each observation comes from.
2. Seek information and ideas from more than one domain.[^essence]
3. Treat a decision as a hypothesis and the action as its test.[^essence]
4. Practice common actions until the team can start them without instructions, and keep inventing new ones. Richards warns that a team which only drills its current actions becomes predictable.[^richards]
5. Review afterwards what the action showed, to improve those actions and add new ones.[^richards]

## How it relates

[Wardley Mapping](wardley-mapping.md) uses the loop as part of its account of strategy. The [PDCA / PDSA cycle](pdca-pdsa-cycle.md) is another repeated loop; Richards names it as one way of generating new actions.[^richards]

## What changes with AI

**Our reading:** AI tools can shorten the time to observe and to act. They do not check the team's orientation for it, and a wrong picture then produces wrong actions sooner.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^essence]: John R. Boyd (2010). [The Essence of Winning and Losing](https://www.coljohnboyd.com/documents/1995-06-28__Boyd_John_R__The_Essence_of_Winning_and_Losing__PPT-PDF.pdf). Primary source, accessed 2026-12-27.

[^richards]: Chet Richards (2020). [Boyd's OODA Loop](https://www.coljohnboyd.com/documents/2020__Richards_Chet__Boyds_OODA_Loop.pdf). Commentary, accessed 2026-12-27.

[^tanui]: David J. Tanui (2021). [Application of Boyd's OODA loop to emergency response (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:34812481%20AND%20SRC:MED&format=json&resultType=core). Commentary, accessed 2026-12-27.
