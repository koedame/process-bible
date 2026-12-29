# Sprint Review

`sprint-review` · practice · How a team runs

A working session near the end of a Sprint where the Scrum Team and stakeholders inspect the result and work together on what to do next.

* This page as Markdown: https://process-bible.koeda.me/processes/sprint-review.md
* Origin: Ken Schwaber, Jeff Sutherland, 1995
* Starter kit: part of [Scrum](scrum.md): [Starting Scrum](../kits/scrum.md)
* With AI (re-evaluated): A proposal keeps the event and sets aside human time in it for acceptance and risk calls.[^sdad-2026]

## Words used here

| Word | What it means here |
|---|---|
| Stakeholders | **Our reading:** people outside the Scrum Team with an interest in the product, such as users and those who pay for it. |
| Increment | A usable step toward the Product Goal.[^guide] **Our reading:** it is working product, and a slide about it does not count. |
| Product Goal | A future state of the product that the team plans against.[^guide] |
| Product Backlog | What the product still needs, listed in order.[^guide] |
| Definition of Done | The quality work must meet before it can be presented or released.[^guide] |

## What it solves

- **Results seen too late.** The team presents its work to key stakeholders, and progress toward the Product Goal is discussed.[^guide]
- **A plan cut off from its surroundings.** Attendees go over what was done and what has changed around them, and collaborate on what to do next.[^guide]
- **A backlog that goes stale.** It may be adjusted there to meet new opportunities.[^guide]

## What it does not solve

- **Release approval.** An increment may be delivered before the Sprint ends, and the guide says the Review should never be considered a gate to releasing value.[^guide]
- **Unfinished work.** Items that do not meet the Definition of Done cannot be released or presented, and go back to the Product Backlog.[^guide]
- **Our reading:** it is not user research. Stakeholders say what they think of a result, which is not the same as watching the people who use it.

## When it fits, when it strains

- **Our reading:** it fits products whose direction is still being found, where the result itself changes what people want next.
- **Our reading:** it strains when stakeholders appear only at milestones, because there is nobody to answer.
- **Our reading:** it strains under a fixed-scope contract, where changing course means renegotiating.

## Strengths and weaknesses

- **Strength:** it gives every Sprint a set point for showing work to stakeholders.[^guide]
- **Our reading:** problems of direction can then surface within one Sprint.
- **Strength:** a paper built on 13 case studies found that letting stakeholders try the product themselves tended to draw out more constructive feedback than formal presentations.[^verwijs-2022]
- **Weakness:** in the same cases, only a few teams used it to reflect on the larger objective and inform the next steps.[^verwijs-2022]

## How to adopt it

The guide calls the Review a working session.[^guide] **Our reading:** these five steps are a routine for running it that way.

1. Invite the people who use or pay for the result, and keep the same time each Sprint.
2. Show working software, on an environment they can reach.
3. Let them try it, and write down what they do and say.
4. Report progress toward the Product Goal, and what changed around the product.
5. Reorder the Product Backlog before leaving, or name who will.

## How it goes wrong

- **Nobody comes.** Some teams in the case studies never invited stakeholders.[^verwijs-2022]
- **Slides instead of software.** Teams that released less often frequently showed static presentations or release logs rather than a working increment.[^verwijs-2022]
- **Our reading:** it turns into acceptance by a manager, and the team stops showing anything uncertain.

## Problems it addresses

* `stakeholder-feedback-late`: Key stakeholders see the results of the work at least once every Sprint. (the proposer's own material)[^guide]
* `plan-cannot-change`: Attendees collaborate on what to do next, and the Product Backlog may be adjusted. (the proposer's own material)[^guide]

## Problems it is named as not solving

* `defects-found-late`: Only work that already meets the Definition of Done may be presented, so checking has to happen earlier. (the proposer's own material)[^guide]
* `user-needs-unknown`: **Our reading:** Hearing opinions about a result is not the same as watching people use it.

## The rows the chooser weighs

* Fits `requirements=evolving`: What has changed around the product is discussed with the result in view. (the proposer's own material)[^guide]
* Fits `release-cadence=continuous`: Work can be delivered before the Review, which should never be considered a gate to releasing it. (the proposer's own material)[^guide]
* Strains `customer-access=milestones-only`: **Our reading:** Without stakeholders in the room, the session becomes a report inside the team.
* Strains `work-type=fixed-scope-contract`: **Our reading:** Feedback that changes what to build has to pass through the contract first.

## Relations

* this part-of [Scrum](scrum.md): It is one of the events the Scrum Guide defines.
* this part-of [Sprint](sprint.md): It is the second to last event of a Sprint.
* [Sprint Retrospective](sprint-retrospective.md) confused-with this: The Review looks at what was built, the Retrospective at how the team worked.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^verwijs-2022]: Christiaan Verwijs, Daniel Russo (2022). [A Theory of Scrum Team Effectiveness](https://arxiv.org/abs/2105.12439). Field study or report, accessed 2026-12-26.

[^sdad-2026]: Vu Hung Nguyen, Thanh Nguyen (2026). [SDAD: Spec-Driven Agentic Development for the AI-Native SDLC](https://arxiv.org/abs/2608.20341). Commentary, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
