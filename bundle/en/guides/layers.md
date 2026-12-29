---
type: Guide
title: The nine layers
description: What each layer of the catalog holds, and which layer to pick when a way of working touches several.
x-pb-id: layers
---
Every process page belongs to one layer: the part of the work it organizes. Two processes in the same layer often answer the same question, so you may have to choose between them. Two in different layers usually answer different questions, and a team can need both.

| Layer | The question it answers | Three examples |
|---|---|---|
| The whole effort | What stages does the work pass through from the first idea to the end, and what proves each one is done? | [Waterfall Model](../processes/waterfall-model.md), [Spiral Model](../processes/spiral-model.md), [ISO/IEC/IEEE 12207](../processes/iso-iec-ieee-12207-software-life-cycle-processes.md) |
| How a team runs | How does one team plan, limit and review its work from week to week? | [Scrum](../processes/scrum.md), [Kanban Method](../processes/kanban-method.md), [Sprint Retrospective](../processes/sprint-retrospective.md) |
| Deciding what to build | Who needs what, and which idea is worth building? | [Design Thinking](../processes/design-thinking.md), [Lean Startup](../processes/lean-startup.md), [User Story Mapping](../processes/user-story-mapping.md) |
| Building it right | How do people write, test, review and document the software so that it does what was meant? | [Test-Driven Development](../processes/test-driven-development.md), [Pair Programming](../processes/pair-programming.md), [Architecture Decision Records](../processes/architecture-decision-records.md) |
| How code flows | How does a change travel from one person's copy to the shared code? | [Git Flow](../processes/git-flow.md), [Trunk-Based Development](../processes/trunk-based-development.md), [Pull request review](../processes/pull-request-review.md) |
| Delivery and operations | How does the software reach its users, and who keeps it running? | [Continuous Integration](../processes/continuous-integration.md), [Canary release](../processes/canary-release.md), [Site Reliability Engineering](../processes/site-reliability-engineering.md) |
| Many teams together | How do several teams divide the work and stay in step? | [Large-Scale Scrum](../processes/large-scale-scrum.md), [Team Topologies](../processes/team-topologies.md), [Platform engineering](../processes/platform-engineering.md) |
| Steering and improving | How does an organization set its direction, follow a plan and get better at its work? | [OKR](../processes/okr.md), [Lean](../processes/lean.md), [Value Stream Mapping](../processes/value-stream-mapping.md) |
| Working with AI agents | How do people direct and check software that is written with AI? | [Spec-Driven Development](../processes/spec-driven-development.md), [Vibe coding](../processes/vibe-coding.md), [Context engineering](../processes/context-engineering.md) |

The order runs from the whole effort, through one team and its code, out to many teams and the organization. AI agents come last because they touch all of the others. The order is not a ranking, and not a sequence to adopt things in.

## When a process touches several layers

A process gets the layer of the decision it changes first. These are the cases where readers may look in the wrong place.

- **[Extreme Programming](../processes/extreme-programming.md) is in "How a team runs".** It contains engineering practices, but adopting it changes how the whole team works. Its practices have their own pages in the layers they belong to.
- **[Code review](../processes/code-review.md) and [pull request review](../processes/pull-request-review.md) are in different layers.** The first is about finding problems in a change. The second is about the gate a branch passes on its way to the shared code.
- **[Continuous Integration](../processes/continuous-integration.md) is in "Delivery and operations", [Trunk-Based Development](../processes/trunk-based-development.md) in "How code flows".** One is about keeping the whole system built and tested, the other about where changes are committed.
- **[Release planning](../processes/release-planning.md) is in "How a team runs", [release branching](../processes/release-branching.md) in "How code flows".** A plan says what goes out and when. A branch holds the code that goes out.
- **Standards are placed by what they cover.** Most cover a whole life cycle and are in "The whole effort". [ISO/IEC/IEEE 29119](../processes/iso-iec-ieee-29119-software-testing.md) covers testing and is in "Building it right".
- **A practice that uses AI is in "Working with AI agents" when it would not exist without AI.** What AI changes in an older practice is on that practice's own page, under "What changes with AI".

## Using layers to choose

Start from a [problem](../problems/index.md), not from a layer. When two candidates are in the same layer, look for a [comparison](../compare/index.md). When they are in different layers, look for a [combination](../combine/index.md). There are exceptions both ways: [Scrum with Extreme Programming](../combine/scrum-with-extreme-programming.md) combines two processes of one layer, because one leaves open what the other fills.
