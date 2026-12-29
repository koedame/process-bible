# Release Planning

`release-planning` · practice · How a team runs

Choose which stories go into each release, and roughly when, by negotiating scope and date.

* This page as Markdown: https://process-bible.koeda.me/processes/release-planning.md
* Origin: Extreme Programming, 1999
* Starter kit: [Start release planning](../kits/release-planning.md)
* With AI (no-change-reported): The material read for this page does not discuss AI agents.

## Words used here

| Word | What it means here |
|---|---|
| Release | **Our reading:** a set of working software handed to its users. It usually spans several iterations. |
| User stories | The items that the developers estimate and the customer arranges into releases.[^wells-planning] |
| Iterations | Short periods of work, each planned in detail only just before it begins.[^wells-planning] **Our reading:** Scrum calls its version a Sprint. |
| Project velocity | The team's measured pace, used to turn iterations into scope or estimated weeks into a number of iterations.[^wells-planning] |
| Ideal programming weeks | The unit in which developers estimate each story.[^wells-planning] **Our reading:** it is not calendar time. |

## What it solves

- **Who decides what.** The page separates business decisions from technical ones and gives rules for negotiating a schedule everyone can commit to.[^wells-planning]
- **Date or scope.** A team can plan by time, multiplying iterations by project velocity, or by scope, dividing estimated weeks by velocity.[^wells-planning]
- **A plan management dislikes.** The page forbids changing estimates to fit and asks the team to negotiate the plan instead.[^wells-planning]

## What it does not solve

- **Our reading:** it does not protect quality under deadline pressure. Wells warns that quality below excellent has unforeseen effects on the other three variables, which may not become obvious until the project slows badly just before the deadline.[^wells-planning]
- **Our reading:** a date stays uncertain, because the forecast rests on the current pace.
- **Our reading:** whether a release is worth shipping is a separate judgment.

## When it fits, when it strains

- **Our reading:** it fits when releases are periodic, because each one is a natural unit to plan.
- **Our reading:** it strains when every change ships as soon as it is ready, because there is no release to fill.
- **Our reading:** it strains with several dependent teams, which need to plan with each other too.

## Strengths and weaknesses

- **Our reading:** the trade between date and scope is made openly, with both sides in the room. The page names four variables (scope, resources, time and quality) and says no one can control all four.[^wells-planning]
- **Our reading:** it needs someone who can make business choices in the room, so a team without one will struggle.

## How to adopt it

1. Write the stories and get estimates from those who will build them.[^wells-planning]
2. Ask the customer to put them in order of importance.[^wells-planning]
3. Arrange cards into the first release, aiming at a usable and testable system.[^wells-planning]
4. Plan by time or by scope using your measured pace.[^wells-planning]
5. **Our reading:** revisit the later releases after each iteration with the pace you actually measured.

## How it goes wrong

- **Estimates edited to please.** The page warns that underestimating now causes problems later.[^wells-planning]
- **Hiring into a deadline.** The page says to let developers moderate the customer's wish to have the project done at once by hiring too many people at one time.[^wells-planning]
- **Our reading:** the first plan is treated as fixed, and later learning is ignored.

## Problems it addresses

* `scope-priority-fights`: The customer decides priority and developers estimate, then developers, customers and managers negotiate until all can agree to the plan. (the proposer's own material)[^wells-planning]
* `plan-cannot-change`: **Our reading:** Iterations are planned in detail only just before each begins, not in advance.[^wells-planning]

## Problems it is named as not solving

* `dates-slip`: **Our reading:** A plan built on hopeful estimates slips however carefully the meeting is run.
* `cross-team-dependencies`: **Our reading:** The Wells page on release planning describes no step for coordinating several teams.

## The rows the chooser weighs

* Fits `release-cadence=periodic`: **Our reading:** Each release is a natural unit to plan and then replan.
* Strains `release-cadence=continuous`: **Our reading:** With no release boundary, the plan has little to hang on.
* Strains `team-count=many`: **Our reading:** One meeting of one team cannot settle dependencies between teams.

## Relations

* this part-of [Extreme Programming](extreme-programming.md): It is the XP meeting that creates the plan for the overall project.
* this used-with [User Stories](user-stories.md): Stories are estimated and arranged into releases.
* this used-with [Planning Poker](planning-poker.md): It was designed for estimating stories in this meeting.
* this used-with [Spike](spike.md): A spike can make a risky story estimate more reliable.
* [#NoEstimates](noestimates.md) used-with this: A release can be steered by a budget, a delivery rate and repeated scope decisions.
* [Planning Game](planning-game.md) confused-with this: Don Wells writes that the release planning meeting was called the planning game.
* [Planning Poker](planning-poker.md) part-of this: Grenning designed it for the estimating step of XP release planning.
* [Rolling-wave planning](rolling-wave-planning.md) used-with this: A release plan can name later releases coarsely while the next one is broken down.
* [Sprint Planning](sprint-planning.md) confused-with this: Release planning looks ahead to a release, while Sprint Planning plans one Sprint.
* [User Story Mapping](user-story-mapping.md) used-with this: Lines across the map group stories into releases.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^wells-planning]: Don Wells (1999). [Release Planning (extremeprogramming.org)](http://www.extremeprogramming.org/rules/planninggame.html). Primary source, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
