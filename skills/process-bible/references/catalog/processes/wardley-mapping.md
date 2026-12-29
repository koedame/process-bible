# Wardley Mapping

`wardley-mapping` · framework · Steering and improving · also called Wardley map

Draw the components a user need depends on, by how visible they are and how far they have evolved.

* This page as Markdown: https://process-bible.koeda.me/processes/wardley-mapping.md
* Origin: Simon Wardley, 2005
* Starter kit: [Start Wardley mapping](../kits/wardley-mapping.md)
* With AI (no-change-reported): The 2015 and 2016 posts read for this page do not say how mapping changes with AI.[^intro]

## Words used here

| Word | What it means here |
|---|---|
| Component | Something a need depends on, placed as one item on the map. For a cup of tea, the author names the kettle, water, cup, electricity and tea.[^intro] |
| Value chain | The chain of needs from the user's need down to the components that meet it.[^intro] **Our reading:** it is not a sequence of work steps, as a value stream is. |
| Evolution | How a component changes under supply and demand competition, from uncertain and rare toward common and stable.[^intro] **Our reading:** it does not mean new versions of a product. |
| Genesis | The left end of the axis, where things are uncertain, rare and constantly changing.[^intro][^exploring] |
| Commodity | Toward the right end, where things are common, well understood and stable.[^intro] |

## What it solves

- **Strategy without a picture of the ground.** Wardley says maps give position and movement, which he calls essential for strategic play.[^must-die]
- **One method for a whole project.** Significant projects have components at every stage, he says, so they need a mix of methods.[^must-die]
- **The same thing built many times.** Comparing maps from across an organisation exposes duplication and bias.[^intro]
- **No shared language.** Sharing a map lets others challenge its assumptions.[^doctrine]

## What it does not solve

- **Knowing what users need.** The map is anchored on the user need, and Wardley calls finding it extremely tricky.[^doctrine]
- **Proof that the strategy is right.** He makes no grand claim about how much it will improve strategic play and suggests trying it for a few days.[^intro]
- **Our reading:** it does not place components for you. Two people can put the same one in different stages, and the argument that follows is part of the work.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many groups building similar things | fits | Comparing maps shows duplication.[^intro] |
| A choice between building and buying | fits | Wardley says different methods, including insourcing and outsourcing, apply to different areas of a map.[^must-die] |
| One small maintenance team | strains | **Our reading:** there is little choice of position to argue about. |
| A group unwilling to be challenged | strains | Wardley says there is little point in sharing maps if nobody will challenge them.[^doctrine] |

## Strengths and weaknesses

James Findlay, who wrote as a technology leader at the Department for Transport and as chief information officer of HS2, describes using maps to compare value to users with evolution. He says it helped him talk with technical and non-technical stakeholders. He adds that it was early, and probably too early to see the full benefits.[^findlay]

- **Our reading:** a claim such as "this is our advantage" gets a place on a chart where it can be disputed.
- **Our reading:** placement looks precise. A dot drawn at one point can be a guess.

## How to adopt it

Wardley's steps run from user need to action.[^intro]

1. Name the user and what they need, not what you want to sell.
2. List the value chain the need depends on, from visible to hidden.
3. Place each component on the evolution axis.
4. Challenge the map for bias and duplication, and share it.
5. Decide where you could act before asking why.
6. Choose methods by component, act, and draw it again.

He advises spending at most a couple of days to reach the first action.[^intro]

## How it goes wrong

- **A diagram with no evolution.** Wardley says that a value chain alone is of almost no use for understanding an environment, since it shows nothing about how things change.[^intro]
- **Confusing other diagrams with maps.** He lists value stream maps and system diagrams as useful but not maps in his sense.[^must-die]
- **One component, two placements.** Wardley calls it bias when one group believes a component should be custom built and a larger group treats it as a commodity.[^intro]
- **Our reading:** the map is drawn once for a presentation and never updated, although the components keep moving.

## Problems it addresses

* `strategy-blind`: A map shows the position of components and how they are moving, so choices about where to act can be argued from it. (the proposer's own material)[^must-die]
* `one-size-process`: Methods are chosen component by component, according to how evolved each one is. (the proposer's own material)[^must-die]

## Problems it is named as not solving

* `user-needs-unknown`: The map starts from the user need, and Wardley says users and experts are usually wrong about needs where a component is changing stage or is still uncharted. (the proposer's own material)[^doctrine]

## The rows the chooser weighs

* Fits `team-count=many`: Maps from several groups can be compared to find the same thing being built more than once. (the proposer's own material)[^intro]
* Strains `work-type=maintenance-operations`: **Our reading:** Day-to-day fixes rarely turn on a choice about how components are evolving.

## Relations

* this derived-from [OODA loop](ooda-loop.md): Wardley says the cycle he uses with maps is John Boyd's OODA loop.
* this used-with [Cynefin framework](cynefin-framework.md): Wardley calls the two different but complementary and warns against merging their terms.
* [EventStorming](eventstorming.md) used-with this: The official description calls Big Picture a possible complement to strategic tools like Wardley Maps.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^must-die]: Simon Wardley (2015). [Why Agile, Lean and Six Sigma must die (Bits or pieces?)](https://blog.gardeviance.org/2015/06/why-agile-lean-and-six-sigma-must-die.html). Primary source, accessed 2026-12-27.

[^intro]: Simon Wardley (2015). [An introduction to Wardley (value chain) mapping](https://blog.gardeviance.org/2015/02/an-introduction-to-wardley-value-chain.html). Primary source, accessed 2026-12-27.

[^exploring]: Simon Wardley (2016). [Exploring the map (Bits or pieces?)](https://blog.gardeviance.org/2016/08/exploring-map.html). Primary source, accessed 2026-12-27.

[^doctrine]: Simon Wardley (2016). [Doctrine (Bits or pieces?)](https://blog.gardeviance.org/2016/08/doctrine.html). Primary source, accessed 2026-12-27.

[^findlay]: James Findlay (2014). [Guest post: mapping the way to a strategy (Government technology blog)](https://governmenttechnology.blog.gov.uk/2014/04/16/guest-post-mapping-the-way-to-a-strategy/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
