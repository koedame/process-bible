# Dual-track agile

`dual-track-agile` · workflow · Deciding what to build · also called Dual-track development, Dual-track Scrum

Discovery work that tests ideas and delivery work that builds them run side by side, continuously.

* This page as Markdown: https://process-bible.koeda.me/processes/dual-track-agile.md
* Origin: Desirée Sy, 2007
* Starter kit: [Dual-track agile starter kit](../kits/dual-track-agile.md)
* With AI (re-evaluated): One 2026 industrial report keeps both tracks and backlogs, but has delivery engineers increasingly do their own discovery.[^jansen-2026]

## Words used here

| Word | What it means here |
|---|---|
| Track | One of two kinds of work that run side by side.[^patton-2017] Patton says the two tracks are not two teams.[^patton-2017] |
| Discovery | The work aimed at fast learning and validation.[^patton-2017] It produces validated backlog items.[^cagan-2012] |
| Delivery | The track that generates releasable software.[^cagan-2012] Patton calls it development, and says it aims at predictability and quality.[^patton-2017] |
| Validated | Said of a backlog item that discovery has tested before it is built.[^cagan-2012] **Our reading:** a tester may use "validation" for checks on finished software. |
| Design drift | The built feature differing from the design that was tested.[^sy-2007] |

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

## How to adopt it

These steps come from Patton's 2017 article.[^patton-2017]

1. Keep one team. Let a product manager, a designer and a senior engineer lead discovery, and invite the rest into its tasks.
2. For one idea, write the problem you believe you are solving and for whom, the solution you would build and the measure of success.
3. Pick the assumption that worries you most and test it in a few hours to a few days.
4. Decide: build it, kill it or keep learning.
5. Put discovery work and its results where the whole team sees them.
6. After release, measure, and feed what you find into the next question.

## How it goes wrong

- **Two teams.** Patton calls a separate discovery team a myth and asks for the whole team in discovery tasks wherever possible.[^patton-2017] A 2026 report says classic dual-track tends to separate a discovery team from a delivery team, and its authors set out to reduce that split.[^jansen-2026]
- **A phase in front.** Discovery is run before development and then ends.[^patton-2017]
- **Nothing dies.** Every idea that enters discovery comes out as a backlog item. Patton says that discovery done right substantially changes and kills many ideas.[^patton-2017]
- **Feeding the beast.** Patton writes that pressure to shorten discovery usually means the team is deciding to build before it has learned enough to be confident.[^patton-2017]
- **Mini-waterfalls.** Cagan found many people doing this inside Scrum: a product manager writes requirements and passes them to a designer, who hands designs, usually annotated wireframes, to the delivery team.[^cagan-2012]
- **Design drift.** The built feature differs from the tested design. Sy's team tested the working version to catch this.[^sy-2007]
- **Opinions for observation.** Sy warns that product teams "often rely on user opinion in situations where observation is more appropriate."[^sy-2007]

## Problems it addresses

* `discovery-stops-at-delivery`: Discovery happens concurrently and continuously with development work. (a study or report)[^patton-2017]
* `building-unwanted-things`: Discovery tries to test ideas before anyone builds production software, and done right it substantially changes and kills many of them. (a study or report)[^patton-2017]
* `usability-problems-stay`: Sy reports that Agile ways of communicating narrowed the gap between finding a usability issue and changing the product. (the proposer's own material)[^sy-2007]
* `work-starts-unready`: Its discovery track produces validated backlog items. Cagan described teams whose poorly defined items made Sprint planning long and frustrating. (a study or report)[^cagan-2012]

## Problems it is named as not solving

* `dates-slip`: **Our reading:** A team cannot easily predict what it will need to learn next, so discovery gives no date for a validated idea.
* `code-health-declines`: **Our reading:** Asking for tested and reviewed delivery work does not by itself keep the code easy to change.

## The rows the chooser weighs

* Fits `requirements=unknown`: Discovery work answers questions, tests ideas and avoids, as much as possible, over-investing in what should not be built. (a study or report)[^patton-2017]
* Fits `requirements=evolving`: Sy reports that quick response to field research let her team iterate on a product's requirements. (the proposer's own material)[^sy-2007]
* Strains `customer-access=milestones-only`: **Our reading:** A discovery track with nobody to observe or test with is left with the team's own opinions.
* Strains `work-type=fixed-scope-contract`: **Our reading:** Discovery is expected to change and drop ideas that a fixed contract has already sold.
* Strains `work-type=maintenance-operations`: **Our reading:** Small urgent fixes rarely carry a question worth a discovery loop.

## Relations

* this used-with [Scrum](scrum.md): Cagan wrote that Jeff Patton shared the term Dual-Track Scrum with him, and that he preferred it to Discovery Sprints.
* this used-with [Lean UX](lean-ux.md): Cagan wrote in 2012 that "Lean UX and Dual-Track Agile are made for each other."
* this used-with [Kanban Method](kanban-method.md): Cagan wrote in 2012 that many teams were finding that Kanban tends to fit continuous discovery and delivery better than Scrum.
* this used-with [User Story Mapping](user-story-mapping.md): Our reading: a story map can keep what discovery changes in view for the whole team.
* [Continuous Discovery (Opportunity Solution Tree)](continuous-discovery.md) confused-with this: Our reading: the two are easy to mix up, since both describe discovery work that goes on while software is being delivered.
* [Lean UX](lean-ux.md) alternative-to this: A 2022 course paper merged Lean UX and Scrum into one process, instead of running the parallel tracks of dual-track agile.
* [Product Discovery](product-discovery.md) part-of this: Dual-track agile runs discovery and delivery side by side, as two tracks.

## Comparisons, combinations and tools

* Combination: [Scrum with dual-track agile](../combine/scrum-with-dual-track-agile.md)

## Sources

[^sy-2007]: Desirée Sy (2007). [Adapting Usability Investigations for Agile User-centered Design (Journal of Usability Studies 2(3), archived copy)](https://web.archive.org/web/20130805043555id_/http://upassoc.org/upa_publications/jus/2007may/agile-ucd.pdf). Primary source, accessed 2026-12-27.

[^patton-2017]: Jeff Patton (2017). [Dual Track Development is not Duel Track](https://jpattonassociates.com/dual-track-development/). Commentary, accessed 2026-12-27.

[^cagan-2012]: Marty Cagan (2012). [Dual-Track Agile](https://www.svpg.com/dual-track-agile/). Commentary, accessed 2026-12-27.

[^model-2017]: Marty Cagan (2017). [Process vs. Model](https://www.svpg.com/process-vs-model/). Primary source, accessed 2026-12-27.

[^salah-2014]: Dina Salah, Richard Paige, Paul Cairns (2014). [A Systematic Literature Review on Agile Development Processes and User Centred Design Integration (EASE 2014, author copy)](https://www-users.york.ac.uk/paul.cairns/pubs/Salah_EASE2014.pdf). Field study or report, accessed 2026-12-27.

[^rinkineva-2022]: Tuomas Rinkineva (2022). [How can startup companies maximize their chances of success by doing continuous product discovery? (master's thesis, Aalto University, abstract)](https://aaltodoc.aalto.fi/items/c8da9a44-5688-4900-ad32-cb972975be0e). Field study or report, accessed 2026-12-27.

[^jansen-2026]: Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden (2026). [Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market](https://arxiv.org/abs/2612.15607). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
