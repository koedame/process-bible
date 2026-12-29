---
type: Process
title: Spike
description: A short, throwaway experiment that answers one technical or design question before the work is planned or built.
x-pb-id: spike
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-aliases: [Spike solution]
x-pb-origin:
  by: [Extreme Programming]
  year: 1999
  source: wells-spike
x-pb-relations:
  - to: extreme-programming
    type: part-of
    note: It is one of the practices XP teams use while planning and building.
  - to: timeboxing
    type: used-with
    note: A short time limit keeps a spike small.
  - to: evolutionary-prototyping
    type: confused-with
    note: An evolutionary prototype is kept and grown, while a spike is meant to be discarded.
x-pb-solves:
  - problem: big-risks-ignored
    how: A pair works on a technical difficulty that threatens to hold up development, ignoring other concerns.
    evidence: origin
    source: wells-spike
  - problem: estimates-unreliable
    how: The experiment is used to make a story estimate more reliable.
    evidence: origin
    source: wells-spike
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: A spike answers a question about the code or design, not about what people want.
    evidence: reading
  - problem: unfinished-counted-done
    how: Code from a spike is mostly not good enough to keep, so a feature built on it is not finished.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: strains
    why: A spike needs a question that can be stated; without one it turns into open-ended exploring.
    evidence: reading
  - when: { cost-of-late-change: high }
    effect: fits
    why: Cheap experiments are worth most where a wrong technical choice is expensive to reverse.
    evidence: reading
  - when: { work-type: maintenance-operations }
    effect: fits
    why: An unfamiliar fault or upgrade can be probed before anyone promises a date.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page do not discuss spikes with AI agents.
x-pb-sources:
  - key: wells-spike
    title: Spike Solution (Extreme Programming website)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/spike.html
    kind: primary
    accessed: 2026-12-26
  - key: shore-spike
    title: "Spike Solutions (public excerpt from The Art of Agile Development, second edition)"
    author: [James Shore, Shane Warden]
    year: 2021
    url: https://www.jamesshore.com/v2/books/aoad2/spike_solutions
    kind: commentary
    accessed: 2026-12-26
  - key: review-2002
    title: "Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)"
    author: [Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta]
    year: 2002
    url: https://arxiv.org/abs/1709.08439
    kind: commentary
    accessed: 2026-12-26
  - key: jansen-2026
    title: "Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market"
    author: [Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden]
    year: 2026
    url: https://arxiv.org/abs/2612.15607
    kind: field
    accessed: 2026-12-26
x-pb-kit: spike
x-pb-reviewed: 2026-12-26
---
A spike is a very simple program written to explore a solution to one tough technical or design problem, and then usually thrown away.[^wells-spike] Don Wells described it in 1999 as a practice of Extreme Programming, meant to reduce risk or make a story estimate more reliable.[^wells-spike] 1999 is the date on that page; the page does not say when the practice began.

## At a glance

![A side path leaves the planned work, runs for a short time, ends in an answer that goes back into planning, and its code is usually discarded](spike.svg)

Time runs from left to right. A spike branches off the planned work for a short time to answer one question.[^wells-spike][^shore-spike] **Our reading:** the part of the plan that depends on the answer waits, and the answer goes back into planning. The code is usually thrown away.[^wells-spike]

## Words used here

| Word | What it means here |
|---|---|
| Story | **Our reading:** a short description of something the customer needs, which the team estimates. A spike can make that estimate more reliable.[^wells-spike] |
| Throw it away | To discard the spike's code once it has answered its question.[^wells-spike][^shore-spike] **Our reading:** what was learned is kept. |
| Technical investigation | A small experiment in code that informs a decision.[^shore-spike] **Our reading:** it is narrower than general research or reading. |

## Where it comes from

Wells's page on XP says that when a technical difficulty threatens to hold up development of the system, a pair of developers should spend a week or two on the problem and reduce the potential risk. A spike should address only that problem, and the team should expect to throw it away.[^wells-spike]

A 2002 review of agile methods says the XP book Extreme Programming Installed suggests spikes as a way to estimate the difficulty and duration of tasks, and calls a spike a short throwaway experiment in code.[^review-2002] The public excerpt of James Shore and Shane Warden's book describes spikes as small, isolated experiments, usually under a day, that are discarded once the question is answered.[^shore-spike]

## What it solves

- **Deciding blind.** The public excerpt of Shore and Warden's book presents a spike as a technical investigation, a small experiment in code that informs a decision.[^shore-spike]
- **Estimates that are guesses.** Wells gives more reliable estimates as one of the two aims.[^wells-spike]
- **A difficulty that could hold up development.** Wells puts a pair on the problem for a week or two.[^wells-spike]

## What it does not solve

- **Production code.** Wells notes that most spikes are not good enough to keep.[^wells-spike]
- **Our reading:** it does not tell you whether the feature is wanted. Finding that out takes users.
- **Our reading:** where several teams share the consequences, a design discussion is still needed.

## When it fits, when it strains

- **Our reading:** it fits when a wrong technical choice would be expensive to undo, because a short experiment is cheap by comparison.
- **Our reading:** it fits maintenance work on unfamiliar parts, where the team can probe a part before it promises a date.
- **Our reading:** it strains when nobody can state the question, because exploring has no end.

## Strengths and weaknesses

- **Our reading:** the cost is small and known compared with building the wrong thing.
- **Our reading:** what was learned stays in the pair's heads unless someone writes down the answer.

## How it goes wrong

- **Our reading:** the experiment is kept because it works, and its shortcuts become part of the product.
- **Our reading:** the spike has no end date and becomes a hidden project.
- **Our reading:** it answers a question nobody had to decide, and the time is lost.

## How to adopt it

1. **Our reading:** write the question in one sentence and the decision that depends on it.
2. **Our reading:** set a short time limit first. For scale, Shore and Warden's public excerpt says a spike usually takes less than a day, and Wells gives a week or two for a serious difficulty.[^shore-spike][^wells-spike]
3. Build only what answers the question, and keep the experiment isolated.[^wells-spike][^shore-spike]
4. **Our reading:** write the answer where the team plans its work, then delete the code.
5. **Our reading:** if the time runs out without an answer, decide whether to buy more time or to change the plan.

## How it relates

It is part of [Extreme Programming](extreme-programming.md).[^wells-spike] **Our reading:** it helps [Release Planning](release-planning.md) by shrinking a risk before an estimate, and a time limit on it works like a [Timebox](timeboxing.md). Shore and Warden's excerpt separates it from a walking skeleton, which is bare-bones, end-to-end code that begins the production implementation.[^shore-spike] **Our reading:** an [evolutionary prototype](evolutionary-prototyping.md) is also meant to grow, unlike a spike.

## What changes with AI

The XP page and the book excerpt read for this page do not mention AI.[^wells-spike][^shore-spike]

- The abstract of one industrial report describes an "executable discovery" pipeline in which domain experts build disposable prototypes and agents convert them into backlog items. The report does not call them spikes, and it describes a single, uncontrolled case.[^jansen-2026]
- **Our reading:** when building an experiment takes minutes, set time aside to read the result and to throw the code away.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^wells-spike]: Don Wells (1999). [Spike Solution (Extreme Programming website)](http://www.extremeprogramming.org/rules/spike.html). Primary source, accessed 2026-12-26.

[^shore-spike]: James Shore, Shane Warden (2021). [Spike Solutions (public excerpt from The Art of Agile Development, second edition)](https://www.jamesshore.com/v2/books/aoad2/spike_solutions). Commentary, accessed 2026-12-26.

[^review-2002]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)](https://arxiv.org/abs/1709.08439). Commentary, accessed 2026-12-26.

[^jansen-2026]: Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden (2026). [Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market](https://arxiv.org/abs/2612.15607). Field study or report, accessed 2026-12-26.
