---
type: Process
title: Dual-track agile
description: Discovery work that tests ideas and delivery work that builds them run side by side, continuously.
x-pb-id: dual-track-agile
x-pb-kind: workflow
x-pb-layer: deciding-what
x-pb-aliases: [Dual-track development, Dual-track Scrum]
x-pb-origin:
  by: [Desirée Sy]
  year: 2007
  source: patton-2017
x-pb-relations:
  - to: scrum
    type: used-with
    note: Cagan wrote that Jeff Patton shared the term Dual-Track Scrum with him, and that he preferred it to Discovery Sprints.
  - to: lean-ux
    type: used-with
    note: Cagan wrote in 2012 that "Lean UX and Dual-Track Agile are made for each other."
  - to: kanban-method
    type: used-with
    note: Cagan wrote in 2012 that many teams were finding that Kanban tends to fit continuous discovery and delivery better than Scrum.
  - to: user-story-mapping
    type: used-with
    note: "Our reading: a story map can keep what discovery changes in view for the whole team."
x-pb-solves:
  - problem: discovery-stops-at-delivery
    how: Discovery happens concurrently and continuously with development work.
    evidence: field
    source: patton-2017
  - problem: building-unwanted-things
    how: Discovery tries to test ideas before anyone builds production software, and done right it substantially changes and kills many of them.
    evidence: field
    source: patton-2017
  - problem: usability-problems-stay
    how: Sy reports that Agile ways of communicating narrowed the gap between finding a usability issue and changing the product.
    evidence: origin
    source: sy-2007
  - problem: work-starts-unready
    how: Its discovery track produces validated backlog items. Cagan described teams whose poorly defined items made Sprint planning long and frustrating.
    evidence: field
    source: cagan-2012
x-pb-does-not-solve:
  - problem: dates-slip
    how: A team cannot easily predict what it will need to learn next, so discovery gives no date for a validated idea.
    evidence: reading
  - problem: code-health-declines
    how: Asking for tested and reviewed delivery work does not by itself keep the code easy to change.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: Discovery work answers questions, tests ideas and avoids, as much as possible, over-investing in what should not be built.
    evidence: field
    source: patton-2017
  - when: { requirements: evolving }
    effect: fits
    why: Sy reports that quick response to field research let her team iterate on a product's requirements.
    evidence: origin
    source: sy-2007
  - when: { customer-access: milestones-only }
    effect: strains
    why: A discovery track with nobody to observe or test with is left with the team's own opinions.
    evidence: reading
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: Discovery is expected to change and drop ideas that a fixed contract has already sold.
    evidence: reading
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Small urgent fixes rarely carry a question worth a discovery loop.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: One 2026 industrial report keeps both tracks and backlogs, but has delivery engineers increasingly do their own discovery.
  source: jansen-2026
x-pb-sources:
  - key: sy-2007
    title: "Adapting Usability Investigations for Agile User-centered Design (Journal of Usability Studies 2(3), archived copy)"
    author: Desirée Sy
    year: 2007
    url: https://web.archive.org/web/20130805043555id_/http://upassoc.org/upa_publications/jus/2007may/agile-ucd.pdf
    kind: primary
    accessed: 2026-12-27
  - key: patton-2017
    title: Dual Track Development is not Duel Track
    author: Jeff Patton
    year: 2017
    url: https://jpattonassociates.com/dual-track-development/
    kind: commentary
    accessed: 2026-12-27
  - key: cagan-2012
    title: Dual-Track Agile
    author: Marty Cagan
    year: 2012
    url: https://www.svpg.com/dual-track-agile/
    kind: commentary
    accessed: 2026-12-27
  - key: timebox-2012
    title: Time-Boxing Product Discovery
    author: Marty Cagan
    year: 2012
    url: https://www.svpg.com/time-boxing-product-discovery/
    kind: primary
    accessed: 2026-12-27
  - key: continuous-2012
    title: Continuous Discovery
    author: Marty Cagan
    year: 2012
    url: https://www.svpg.com/continuous-discovery/
    kind: primary
    accessed: 2026-12-27
  - key: model-2017
    title: Process vs. Model
    author: Marty Cagan
    year: 2017
    url: https://www.svpg.com/process-vs-model/
    kind: primary
    accessed: 2026-12-27
  - key: salah-2014
    title: "A Systematic Literature Review on Agile Development Processes and User Centred Design Integration (EASE 2014, author copy)"
    author: [Dina Salah, Richard Paige, Paul Cairns]
    year: 2014
    url: https://www-users.york.ac.uk/paul.cairns/pubs/Salah_EASE2014.pdf
    kind: field
    accessed: 2026-12-27
  - key: rinkineva-2022
    title: "How can startup companies maximize their chances of success by doing continuous product discovery? (master's thesis, Aalto University, abstract)"
    author: Tuomas Rinkineva
    year: 2022
    url: https://aaltodoc.aalto.fi/items/c8da9a44-5688-4900-ad32-cb972975be0e
    kind: field
    accessed: 2026-12-27
  - key: jansen-2026
    title: "Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market"
    author: [Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden]
    year: 2026
    url: https://arxiv.org/abs/2612.15607
    kind: field
    accessed: 2026-12-27
x-pb-kit: dual-track-agile
x-pb-reviewed: 2026-12-27
---
Dual-track agile runs two kinds of work side by side. Discovery aims at fast learning and validation, and development aims at predictability and quality.[^patton-2017] Marty Cagan wrote that the discovery track "is all about quickly generating validated product backlog items, and the Delivery track is all about generating releasable software."[^cagan-2012]

## At a glance

![Two lanes on one time axis: short discovery loops of uneven length, some ending in a dropped idea, send tested ideas down into later delivery cycles, and what each release teaches goes up into later discovery](dual-track-agile.svg)

Time runs from left to right, and the two lanes are two kinds of work done by one team.[^patton-2017] Discovery loops have uneven lengths, as the team tries to make each one as short as possible, and the team very often reshapes or drops an idea there.[^patton-2017] A tested idea moves down into a later delivery cycle. What the team learns from shipped software moves up into later discovery. A cycle does not have to end in a release, because a team may not yet have built enough to ship.[^patton-2017] **Our reading:** the delivery cycles are drawn equal and the hand-over at a cycle boundary only to keep the picture readable.

## Words used here

| Word | What it means here |
|---|---|
| Track | One of two kinds of work that run side by side.[^patton-2017] Patton says the two tracks are not two teams.[^patton-2017] |
| Discovery | The work aimed at fast learning and validation.[^patton-2017] It produces validated backlog items.[^cagan-2012] |
| Delivery | The track that generates releasable software.[^cagan-2012] Patton calls it development, and says it aims at predictability and quality.[^patton-2017] |
| Validated | Said of a backlog item that discovery has tested before it is built.[^cagan-2012] **Our reading:** a tester may use "validation" for checks on finished software. |
| Design drift | The built feature differing from the design that was tested.[^sy-2007] |

## Where it comes from

Desirée Sy's 2007 article describes what her User Experience Team at Alias, later part of Autodesk, did after the company chose Agile development for new products. Interaction designers worked in one track and developers in a separate, parallel track. The designers tested prototypes at least one cycle ahead of the developers, did contextual inquiry at least two cycles ahead, and usability tested the built version to catch design drift.[^sy-2007] The article cites earlier papers by Lynn Miller and by Sy, both from 2005, for these tracks.[^sy-2007]

The name came later. Jeff Patton writes that Cagan asked him where a model in his teaching came from, and that they found the words "dual tracks" in Sy's article. Cagan began using the term, and others followed. Patton also writes that many people doing rigorous design and validation work in Agile development had already arrived at the pattern Sy describes. He says he hates the term, because the usual picture seems to suggest different jobs for different people.[^patton-2017]

The accounts differ on who does the work. In Sy's article the tracks belong to two roles, and she adds that "interaction designers need to communicate every day with developers."[^sy-2007] A 2012 Cagan article speaks of a discovery team of product owner, lead designer and lead engineer, and a delivery team that builds the backlog.[^timebox-2012] Patton in 2017 heads a section "Two tracks, not two teams," and Cagan in 2017 says one product team is responsible for both, with product managers and designers spending most of their time on discovery and engineers on delivery.[^patton-2017][^model-2017]

Cagan has since set the name aside. A note on his 2012 article says that, from the second edition of his book Inspired, he stopped using "Dual-track Agile" because the phrase drew attention to process at the cost of principles. He uses Continuous Discovery and Continuous Delivery instead.[^cagan-2012] In 2017 he called the two-line picture a conceptual model that fits many discovery and delivery processes.[^model-2017]

## What it solves

- **Discovery that stops when building starts.** Discovery work happens at the same time as development work, continuously, and should not come before it as a stage.[^patton-2017]
- **Building ideas nobody tested.** Each discovery test ends in a decision to build, kill or keep learning.[^patton-2017]
- **Findings that arrive too late to use.** Sy reports that spreading field research through the whole development process let product improvements go into the current release, sometimes into the next working version.[^sy-2007]
- **Unvalidated backlog items.** Cagan advocated it for teams with long Sprint planning meetings over poorly defined items, and much rework because nobody had validated the items.[^cagan-2012]

## What it does not solve

- **Knowing what will be learned.** Patton writes that a team cannot easily predict what it will need to learn next.[^patton-2017] **Our reading:** a roadmap that needs a date for each validated idea will not get one from the discovery track.
- **Design work that is not risky.** Patton counts a third kind of work: tactical design that may need no validation but must still be done, often by designers ahead of development.[^patton-2017]
- **Our reading:** drawing two tracks does not by itself set meetings or engineering practices. Cagan himself calls the model process agnostic.[^model-2017] For meetings, a 2019 note on Patton's article points to his recipes for planning, standups and reviews.[^patton-2017]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Nobody yet knows what to build | fits | Discovery work answers questions, tests ideas and avoids, as much as possible, over-investing in what should not be built.[^patton-2017] |
| Requirements move with what is learned | fits | Sy reports that her team could iterate on requirements from field findings.[^sy-2007] |
| Users are reachable only at milestones | strains | **Our reading:** discovery falls back on the team's opinions. |
| Scope is fixed by a contract | strains | **Our reading:** dropping ideas conflicts with what was sold. |
| Mostly maintenance | strains | **Our reading:** a small fix rarely carries a question worth a loop. |

## Strengths and weaknesses

Sy reports that her team designed better products with the Agile versions of its user-centered design methods than with the waterfall versions. Among her reasons for preferring the new way, she writes that the most important designs come first and that "there is no effort wasted writing unused designs."[^sy-2007] This is one team's judgement of its own work, and the article gives no measured comparison.

- **Weakness:** Patton says the two-line picture can, in the worst case, be read as developers waiting weeks for product managers and designers to finish.[^patton-2017]
- **Weakness:** a review of 71 papers on combining Agile development with user-centered design, published 2000 to 2012, lists trouble choosing the size of design chunks and keeping dependent chunks in order. It covers that combination in general, not only the two-track form.[^salah-2014]
- **Weakness:** the same review reports difficulty scheduling usability tests inside short iterations and reaching the right users in time.[^salah-2014]

One 2022 Aalto University thesis on startups, of which we read the abstract, suggests that discovery should happen continuously on a track parallel to delivery. It also says that how the team is organized and how much it can decide help keep discovery from blocking delivery. It rests on interviews with product leaders at four organizations and observation at the author's employer.[^rinkineva-2022]

## How it goes wrong

- **Two teams.** Patton calls a separate discovery team a myth and asks for the whole team in discovery tasks wherever possible.[^patton-2017] A 2026 report says classic dual-track tends to separate a discovery team from a delivery team, and its authors set out to reduce that split.[^jansen-2026]
- **A phase in front.** Discovery is run before development and then ends.[^patton-2017]
- **Nothing dies.** Every idea that enters discovery comes out as a backlog item. Patton says that discovery done right substantially changes and kills many ideas.[^patton-2017]
- **Feeding the beast.** Patton writes that pressure to shorten discovery usually means the team is deciding to build before it has learned enough to be confident.[^patton-2017]
- **Mini-waterfalls.** Cagan found many people doing this inside Scrum: a product manager writes requirements and passes them to a designer, who hands designs, usually annotated wireframes, to the delivery team.[^cagan-2012]
- **Design drift.** The built feature differs from the tested design. Sy's team tested the working version to catch this.[^sy-2007]
- **Opinions for observation.** Sy warns that product teams "often rely on user opinion in situations where observation is more appropriate."[^sy-2007]

## How to adopt it

These steps come from Patton's 2017 article.[^patton-2017]

1. Keep one team. Let a product manager, a designer and a senior engineer lead discovery, and invite the rest into its tasks.
2. For one idea, write the problem you believe you are solving and for whom, the solution you would build and the measure of success.
3. Pick the assumption that worries you most and test it in a few hours to a few days.
4. Decide: build it, kill it or keep learning.
5. Put discovery work and its results where the whole team sees them.
6. After release, measure, and feed what you find into the next question.

## How it relates

Discovery is one of the two tracks; [Product Discovery](product-discovery.md) covers that side on its own. [Continuous Discovery](continuous-discovery.md) shares words with Cagan's preferred name and is a separate page about a specific framework. Cagan wrote that Patton shared the term Dual-Track [Scrum](scrum.md) with him.[^cagan-2012] He paired it with [Lean UX](lean-ux.md) and later noted that many teams were finding the [Kanban Method](kanban-method.md) a better fit than Scrum for continuous discovery and delivery.[^cagan-2012][^continuous-2012] **Our reading:** a [story map](user-story-mapping.md) is one way to show the team what discovery has changed.

## What changes with AI

**Our reading:** Sy's article of 2007 and Patton's of 2017 were written before coding agents, so neither says what agents change.

- A 2026 industrial report describes one London insurance project where domain experts and product staff built disposable prototypes that agents turned into backlog items. It kept two tracks and two backlogs and reduced the separation between the people running them.[^jansen-2026]
- The same report calls its delivery figures single-case, uncontrolled observations, and says many things changed at once.[^jansen-2026]
- **Our reading:** when a working prototype takes hours, the scarce part of discovery is people to test it with. Plan their time before adding more prototypes.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^sy-2007]: Desirée Sy (2007). [Adapting Usability Investigations for Agile User-centered Design (Journal of Usability Studies 2(3), archived copy)](https://web.archive.org/web/20130805043555id_/http://upassoc.org/upa_publications/jus/2007may/agile-ucd.pdf). Primary source, accessed 2026-12-27.

[^patton-2017]: Jeff Patton (2017). [Dual Track Development is not Duel Track](https://jpattonassociates.com/dual-track-development/). Commentary, accessed 2026-12-27.

[^cagan-2012]: Marty Cagan (2012). [Dual-Track Agile](https://www.svpg.com/dual-track-agile/). Commentary, accessed 2026-12-27.

[^timebox-2012]: Marty Cagan (2012). [Time-Boxing Product Discovery](https://www.svpg.com/time-boxing-product-discovery/). Primary source, accessed 2026-12-27.

[^continuous-2012]: Marty Cagan (2012). [Continuous Discovery](https://www.svpg.com/continuous-discovery/). Primary source, accessed 2026-12-27.

[^model-2017]: Marty Cagan (2017). [Process vs. Model](https://www.svpg.com/process-vs-model/). Primary source, accessed 2026-12-27.

[^salah-2014]: Dina Salah, Richard Paige, Paul Cairns (2014). [A Systematic Literature Review on Agile Development Processes and User Centred Design Integration (EASE 2014, author copy)](https://www-users.york.ac.uk/paul.cairns/pubs/Salah_EASE2014.pdf). Field study or report, accessed 2026-12-27.

[^rinkineva-2022]: Tuomas Rinkineva (2022). [How can startup companies maximize their chances of success by doing continuous product discovery? (master's thesis, Aalto University, abstract)](https://aaltodoc.aalto.fi/items/c8da9a44-5688-4900-ad32-cb972975be0e). Field study or report, accessed 2026-12-27.

[^jansen-2026]: Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden (2026). [Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market](https://arxiv.org/abs/2612.15607). Field study or report, accessed 2026-12-27.
