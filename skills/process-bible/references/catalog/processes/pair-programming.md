# Pair Programming

`pair-programming` · practice · Building it right · also called pairing

Two programmers write one piece of code together at one machine, one typing and one reviewing and thinking ahead, and they swap often.

* This page as Markdown: https://process-bible.koeda.me/processes/pair-programming.md
* Origin: Software practitioners (no single originator established), 1992
* Starter kit: [Start Pair Programming](../kits/pair-programming.md)
* With AI (re-evaluated): Böckeler argued in 2023 that coding assistants should make pairs better rather than replace pairing.[^bockeler-2023]

## Words used here

| Word | What it means here |
|---|---|
| Effort | **Our reading:** the working time of everyone involved, added together. Two people for one hour is two hours of effort, so a pair can finish sooner and still spend more. |
| Rotate pairs | To change who works with whom: one half of the pair leaves the story and another person joins.[^bockeler-2020] **Our reading:** this is separate from swapping keyboard and roles inside a pair. |
| Collective code ownership | The whole team owns the code, and anyone may change any part of it.[^bockeler-2020] |
| Context switch | **Our reading:** dropping one piece of work to take up another, and having to rebuild the picture of it. |

## What it solves

- **Knowledge held by one person.** Jeffries writes that pairing communicates knowledge through the team: as pairs switch, everyone gets the benefit of the others' specialized knowledge.[^jeffries-xp] Böckeler and Siessegger call knowledge sharing the least disputed benefit.[^bockeler-2020]
- **Errors found after the work is done.** With two people looking, more errors are caught on the way.[^bockeler-2020]
- **Review as a separate step.** A review picked up later needs a context switch, and the reviewer can become a bottleneck. In a pair the review happens during the writing.[^bockeler-2020]

The abstract of a 2008 study reports a survey sent to a random 10% of engineers at Microsoft, in which 22% said they pair program or had done so. It names fewer bugs, spread of code understanding and higher quality as the biggest perceived benefits.[^begel-2008] **Our reading:** these are opinions, not measurements of the code.

## What it does not solve

- **A general saving of time.** A one-day experiment hired 295 professional Java consultants, 99 working alone and 98 pairs. Its abstract reports no support for the idea that pairing in general cuts the time to correct solutions or raises the share of correct ones.[^arisholm-2007]
- **Our reading:** pairing leaves no written review record. A team that must show who approved each change still has to record it.
- **Our reading:** pairing does not stop a team building the wrong thing, since two people can share a wrong idea of what the user wants.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Junior developers on a complex system | fits | The abstract of a 2007 experiment says the gain in correct solutions on the complex system applied mainly to juniors.[^arisholm-2007] |
| Simple tasks where speed matters | mixed | The same abstract reports 20% less time on the simpler system, mainly for intermediate and senior developers, with no significant difference in correctness.[^arisholm-2007] |
| Frequent integration | fits | Böckeler and Siessegger say pairing and continuous integration go hand in hand.[^bockeler-2020] |
| Late changes are costly | fits | **Our reading:** an error caught at the keyboard never becomes a late change. |
| Well-known boilerplate | strains | Böckeler and Siessegger say a team might skip pairing here, but warn that dull work can hint at bad design.[^bockeler-2020] |
| Agents write most of the code | strains | **Our reading:** two people watching an agent is a different activity, and the practice gives no rule for it. |

## Strengths and weaknesses

- **Strength:** the Agile Alliance glossary reports that a 2009 meta-analysis of 18 studies found increased quality and compressed schedules.[^aa-pair][^zieris-2021]
- **Weakness:** the glossary reports some cost overhead from the same analysis.[^aa-pair] The 2007 abstract reports that pairs spent 84% more effort to do the tasks correctly.[^arisholm-2007]
- **The trade depends on the task.** By the glossary's account, the shorter schedules appeared mainly on simpler tasks done by junior developers, a situation that also went with lower quality.[^aa-pair] The 2007 experiment differs on who saves time: on its simpler system the shorter times applied mainly to intermediate and senior developers.[^arisholm-2007]
- **The evidence is uneven.** Zieris and Prechelt report that the meta-analysis found only weak effects and high variance between studies. They also note that 93 of the 98 pairs in the large experiment had never paired before.[^zieris-2021] The glossary says 14 of the 18 studies used students rather than professionals in realistic conditions.[^aa-pair]

The abstract of a 2000 article by Williams, Kessler, Cunningham and Jeffries says pairing yields "better products in less time", and programmers who are happier and more confident.[^williams-2000] The glossary says empirical studies "have yet to yield definite results on either benefits or costs". It reports an often cited best-case estimate of 15% overhead for systematic pairing.[^aa-pair]

## How to adopt it

These steps condense the advice of Böckeler and Siessegger, including their example of trying pairing as the default for two sprints.[^bockeler-2020]

1. Start with one pair on one reasonably well-defined task, and agree how you like to work.
2. Pick a single small goal each time, such as a failing test, and switch keyboard and roles regularly.
3. Take breaks and agree on core pairing hours.
4. Rotate pairs, but give a new partner enough time to understand the work.
5. After two sprints, ask what went well and what was hard.

## How it goes wrong

- **One partner goes silent.** The glossary says no benefit can be expected unless both are actively engaged.[^aa-pair]
- **Losing the partner.** In recorded industrial sessions, one partner sometimes dug into the task and explained too little, so the other could not follow.[^zieris-2021]
- **Drowning the partner.** The opposite case: explanations go far beyond the task. **Getting lost in the weeds** is when both chase side topics together.[^zieris-2021]
- **Keyboard hogging and micro-management.** One person never hands over, or dictates keystrokes.[^bockeler-2020]
- **Pairing all day.** Böckeler and Siessegger find eight hours of pairing unsustainable and advise six at most.[^bockeler-2020]
- **Forced on people.** The glossary says pairing cannot be fruitfully forced, above all where relationship problems get in the way.[^aa-pair]
- **Power differences.** Seniority and other hierarchies can leave one partner dominating or not listening.[^bockeler-2020]

Experience with pairing does not by itself stop partners from losing or drowning each other. Zieris and Prechelt report that years of it are neither required nor sufficient for a good session. Their study is qualitative and they say it had not reached theoretical saturation.[^zieris-2021]

## Problems it addresses

* `knowledge-silos`: Partners switch, so each person's specialized knowledge spreads through the team. (the proposer's own material)[^jeffries-xp]
* `defects-found-late`: A second person reads the code while it is typed and can catch errors before the work is finished. (a study or report)[^bockeler-2020]
* `review-queues`: Review happens during the writing, so a change need not wait for a reviewer to switch tasks. (a study or report)[^bockeler-2020]
* `code-health-declines`: A partner makes it easier to discuss names and approaches and to refactor as the code is written. (a study or report)[^bockeler-2020]

## Problems it is named as not solving

* `compliance-evidence`: **Our reading:** Sitting together leaves no record of who reviewed which change unless the team writes one.
* `user-needs-unknown`: **Our reading:** Both partners can share the same wrong idea of what the user wants.
* `dates-slip`: **Our reading:** A one-day experiment found no support for the idea that pairing in general cuts the time to correct solutions, so we do not expect it to steady dates.[^arisholm-2007]

## The rows the chooser weighs

* Fits `release-cadence=continuous`: Böckeler and Siessegger argue that review during the work suits frequent integration better than review afterward. (a study or report)[^bockeler-2020]
* Fits `cost-of-late-change=high`: **Our reading:** An error caught while typing avoids a change that would be costly later.
* Strains `who-writes-code=mostly-agents`: **Our reading:** The practice is defined around two people writing code, and it gives no rule for two people watching an agent write it.

## Relations

* this part-of [Extreme Programming](extreme-programming.md): Don Wells's rules of Extreme Programming require all production code to be written in pairs.
* this alternative-to [Pull request review](pull-request-review.md): Böckeler and Siessegger describe teams that pair by default and use pull requests for the exceptions.
* this used-with [Continuous Integration](continuous-integration.md): Böckeler and Siessegger say the two practices go hand in hand.
* this confused-with [AI pair programming](ai-pair-programming.md): Böckeler argues that a coding assistant meets few of the goals of pairing two people.
* [AI pair programming](ai-pair-programming.md) derived-from this: It borrows the name and the idea of a second mind at the keyboard, and a 2023 memo argues that it delivers only part of what two people pairing get.
* [Code review (modern code review)](code-review.md) alternative-to this: Google treats code pair-programmed with a qualified reviewer as already reviewed.
* [Mob Programming](mob-programming.md) derived-from this: Zuill's 2014 report calls it an evolutionary step beyond the pair programming of Extreme Programming.
* [Ship / Show / Ask](ship-show-ask.md) used-with this: A footnote in the article names pair programming as a technique for continuous communication in a team.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^jeffries-xp]: Ron Jeffries (2011). [What is Extreme Programming?](https://ronjeffries.com/xprog/what-is-extreme-programming/). Primary source, accessed 2026-12-27.

[^aa-pair]: Agile Alliance (n.d.). [Pair Programming (Agile Alliance glossary)](https://agilealliance.org/glossary/pair-programming/). Commentary, accessed 2026-12-27.

[^bockeler-2020]: Birgitta Böckeler, Nina Siessegger (2020). [On Pair Programming](https://martinfowler.com/articles/on-pair-programming.html). Commentary, accessed 2026-12-27.

[^williams-2000]: Laurie A. Williams, Robert R. Kessler, Ward Cunningham, Ron Jeffries (2000). [Strengthening the case for pair programming (abstract, OpenAlex record)](https://api.openalex.org/works/doi:10.1109/52.854064). Field study or report, accessed 2026-12-27.

[^arisholm-2007]: Erik Arisholm, Hans Enger Gallis, Tore Dybå, Dag I. K. Sjøberg (2007). [Evaluating Pair Programming with Respect to System Complexity and Programmer Expertise (abstract, OpenAlex record)](https://api.openalex.org/works/doi:10.1109/tse.2007.17). Field study or report, accessed 2026-12-27.

[^zieris-2021]: Franz Zieris, Lutz Prechelt (2021). [Two Elements of Pair Programming Skill](https://arxiv.org/abs/2102.06460). Field study or report, accessed 2026-12-27.

[^begel-2008]: Andrew Begel, Nachi Nagappan (2008). [Pair programming: what's in it for me? (abstract)](https://www.microsoft.com/en-us/research/publication/pair-programming-whats-in-it-for-me/). Field study or report, accessed 2026-12-27.

[^bockeler-2023]: Birgitta Böckeler (2023). [Coding assistants do not replace pair programming](https://martinfowler.com/articles/exploring-gen-ai/05-not-your-pair-programmer.html). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
