# Spike

`spike` · practice · How a team runs · also called Spike solution

A short, throwaway experiment that answers one technical or design question before the work is planned or built.

* This page as Markdown: https://process-bible.koeda.me/processes/spike.md
* Origin: Extreme Programming, 1999
* Starter kit: [Start a spike](../kits/spike.md)
* With AI (no-change-reported): The sources read for this page do not discuss spikes with AI agents.

## Words used here

| Word | What it means here |
|---|---|
| Story | **Our reading:** a short description of something the customer needs, which the team estimates. A spike can make that estimate more reliable.[^wells-spike] |
| Throw it away | To discard the spike's code once it has answered its question.[^wells-spike][^shore-spike] **Our reading:** what was learned is kept. |
| Technical investigation | A small experiment in code that informs a decision.[^shore-spike] **Our reading:** it is narrower than general research or reading. |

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

## How to adopt it

1. **Our reading:** write the question in one sentence and the decision that depends on it.
2. **Our reading:** set a short time limit first. For scale, Shore and Warden's public excerpt says a spike usually takes less than a day, and Wells gives a week or two for a serious difficulty.[^shore-spike][^wells-spike]
3. Build only what answers the question, and keep the experiment isolated.[^wells-spike][^shore-spike]
4. **Our reading:** write the answer where the team plans its work, then delete the code.
5. **Our reading:** if the time runs out without an answer, decide whether to buy more time or to change the plan.

## How it goes wrong

- **Our reading:** the experiment is kept because it works, and its shortcuts become part of the product.
- **Our reading:** the spike has no end date and becomes a hidden project.
- **Our reading:** it answers a question nobody had to decide, and the time is lost.

## Problems it addresses

* `big-risks-ignored`: A pair works on a technical difficulty that threatens to hold up development, ignoring other concerns. (the proposer's own material)[^wells-spike]
* `estimates-unreliable`: The experiment is used to make a story estimate more reliable. (the proposer's own material)[^wells-spike]

## Problems it is named as not solving

* `user-needs-unknown`: **Our reading:** A spike answers a question about the code or design, not about what people want.
* `unfinished-counted-done`: **Our reading:** Code from a spike is mostly not good enough to keep, so a feature built on it is not finished.

## The rows the chooser weighs

* Strains `requirements=unknown`: **Our reading:** A spike needs a question that can be stated; without one it turns into open-ended exploring.
* Fits `cost-of-late-change=high`: **Our reading:** Cheap experiments are worth most where a wrong technical choice is expensive to reverse.
* Fits `work-type=maintenance-operations`: **Our reading:** An unfamiliar fault or upgrade can be probed before anyone promises a date.

## Relations

* this part-of [Extreme Programming](extreme-programming.md): It is one of the practices XP teams use while planning and building.
* this used-with [Timeboxing](timeboxing.md): A short time limit keeps a spike small.
* this confused-with [Evolutionary prototyping](evolutionary-prototyping.md): An evolutionary prototype is kept and grown, while a spike is meant to be discarded.
* [Example Mapping](example-mapping.md) used-with this: Wynne names a spike as one way to get information that the conversation lacks.
* [Release Planning](release-planning.md) used-with this: A spike can make a risky story estimate more reliable.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^wells-spike]: Don Wells (1999). [Spike Solution (Extreme Programming website)](http://www.extremeprogramming.org/rules/spike.html). Primary source, accessed 2026-12-26.

[^shore-spike]: James Shore, Shane Warden (2021). [Spike Solutions (public excerpt from The Art of Agile Development, second edition)](https://www.jamesshore.com/v2/books/aoad2/spike_solutions). Commentary, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
