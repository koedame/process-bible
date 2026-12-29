---
type: Guide
title: Writing a comparison or combination page
description: How to pick the question, the rows, the figure, the sources and the verdict for a page about two or more processes.
x-pb-id: authoring-comparisons
---
A process page answers "is this worth trying here?". A comparison answers "which of these?". A combination answers "can I run these together, and what do I have to change?". The rules of [writing a process page](authoring.md) hold here too. This page adds what is different, and two finished pages show the shape: [Scrum and the Kanban Method](../compare/scrum-vs-kanban-method.md) and [Scrum with Extreme Programming](../combine/scrum-with-extreme-programming.md).

## Comparison or combination

Ask what the reader does next. If they adopt one and leave the other, write a comparison. If they keep both running, write a combination. When both happen, write the comparison and use "How they relate" for the joint use, unless joint use needs steps of its own.

## Order of work

1. **Read the process pages, to the end.** They are your only material. Do not open new sources for this page.
2. **Write the reader's question in one sentence.** For the first sample: "requests keep breaking our plan; which of the two?"
3. **Write the answer in one or two sentences.** It becomes the opening paragraph. If you cannot write it, you do not have a page yet.
4. **Draw the figure.** It has to show the difference the answer rests on.
5. **Write the table, then the rest.** Cut every row that does not help with the question.
6. **Run the checks and look at the figure** in light and in dark.

If the process pages contradict each other or their sources, do not smooth it over and do not edit them. Leave the point out and report it.

## Names and frontmatter

- **File name and `x-pb-id`.** `<a>-vs-<b>` for a comparison and `<a>-with-<b>` for a combination, from the ids of the processes. With three or more, name the shared question, such as `branching-models`.
- **`title`.** "A and B" for a comparison, "A with B" for a combination. The title names no winner.
- **`description`.** The difference, or what each side brings, in one sentence. A reader who sees only this line in a list should learn something.
- **`x-pb-items`.** The processes that get a column, in the order of the columns. A practice that is only mentioned is linked in the text and stays out of the list. The checks reject an item that the text never links to.
- **`x-pb-reviewed`.** The earliest `x-pb-reviewed` among the process pages you took claims from. You did not open the sources again, so the page cannot be fresher than the oldest page behind it. Whoever reopens every source may set the date of that day.

## Sections

The order is fixed and the checks enforce it. The lengths are not: give the space to the section that decides the question.

| Comparison | What it holds |
|---|---|
| Opening paragraph | Each process in one cited sentence, then the answer |
| At a glance | The figure and what it shows |
| Words used here (when the processes use one word for different things, or different words for one thing) | One table: the word, then what it means in each process |
| Side by side | One table |
| Which one to pick | Situations in the reader's terms, each with a pick and a reason. Include one poor reason to pick |
| How they relate | Whether one can follow, contain or join the other, with a link to the page about it |
| What the choice leaves open | What neither solves, and what the evidence does not show |

| Combination | What it holds |
|---|---|
| Opening paragraph | What each brings, then the verdict and its ground |
| At a glance | The figure and what it shows |
| Words used here (when needed, as for a comparison) | One table: the word, then what it means in each process |
| Who covers what | One table |
| Where they overlap | Two things that do the same job, and which one to keep |
| Where they pull apart | What gets harder because both are there, and what to do about it |
| How to start | Numbered steps, the first possible this week. End by saying which steps follow a source |

For a `clashes` page, "Where they overlap" says why people try the pair, and "How to start" says how to choose one or how to keep them apart.

## Choosing the rows

- **A row is a question, and every column answers that same question.** "What bounds the work?" works. "Roles" does not, because one cell ends up listing titles and the other saying "none".
- **Keep a row only if the answers differ in a way that could change the choice.** Five to seven rows are enough. If both cells say the same, write it once in the text.
- **Each column shows a cost.** One row asks how the process goes hollow or what it costs, and every column answers it.
- **Each column speaks its own process's words.** Do not settle on one word for both. Where two words name the same thing, say that they correspond, in "Words used here" or in the cell.
- **Each cell carries its own evidence:** a `[^key]`, or `**Our reading:**` at its start. The checks reject a cell with neither. The first cell is the question and needs none.
- **No ticks, stars or scores.** They hide who judged and on what.
- **Give the columns equal care.** If one column is all sources and the other all "Our reading", look on the process page again before you go on.

## Drawing the difference

The [diagram grammar](diagram-grammar.md) says what each shape means. For two or more processes, three more rules apply.

- **One scale for all.** Put every process against the same axis with the same start: time, number of items open, or how long until someone checks. If they share no scale, the figure compares nothing.
- **The same input for all.** Same team, same items, same event, and equal work drawn equally long. Only what the process causes may differ. When the numbers are invented, say so in the figure ("example numbers") and in the text.
- **Draw what each one costs.** In the first sample the request finishes five days sooner on one side, and item 4 finishes five days later.

What to put on the axis:

| The processes differ in | Put on one axis | Then show |
|---|---|---|
| when work may start or change | days | one event arriving, and its wait on each side |
| how soon mistakes are seen | time since the work began | an arc per check |
| how code is shared | days | the branches of the same changes, and where they join |
| how much is decided in advance | the life of the project | the share of decisions already fixed |
| who decides | steps of one piece of work | the lane that holds the decision at each step |

For a combination, put both processes on one axis and mark where they meet. The reader should see the gap that one leaves and the other fills, or the point where both want the same thing. Two separate drawings side by side are not a combination.

A row of labeled boxes joined by lines is not a figure here. Cover the words: if nothing can be learned from the shapes, choose another axis.

## Copying sources

- **Copy the whole entry** from the process page, with its `accessed` date. Every URL has to be on a process page already, and the checks reject one that is not. If a new source is needed, it goes on the process page first.
- **Rename keys that say nothing here.** Many process pages call their main source `guide`. Rename each one after its subject, such as `scrum-guide` and `kanban-guide`, even when only one of them would collide.
- **Take claims from any process page you link to.** The renegotiation of a Sprint's scope is on the [Sprint](../processes/sprint.md) page, and the cost of pairing is on the [Pair Programming](../processes/pair-programming.md) page.
- **Keep the limits of a claim.** "Managers estimated", "one interviewed expert" and "in a one-day experiment" travel with the number. A number from one study does not go beside a number from another as if they had been measured together.

## When to write "Our reading"

A source describes its own process. It almost never says that its process is better than the other one, or when to prefer it. So:

- What one process says or what a study found about it: cite it.
- Any sentence that ranks, picks, or explains a difference: `**Our reading:**`.
- A sentence with a cited fact and a conclusion: split it. The fact gets the source, and the conclusion gets the mark.

Then take a position. "It depends on your context" is not a reading. Name what it depends on, and say what you would pick on each side. If a study does compare the processes, cite it and say whom it studied. If none does, say so under "What the choice leaves open" or at the end of "Where they pull apart".

## Deciding the verdict

`x-pb-verdict` takes one of two values, and the site prints it as a sentence. Use this test:

1. For each process, list the rules its own source calls essential. Practices it only suggests do not count.
2. Ask whether one team, on the same work, can keep every rule on all lists.
3. If it can, write `works-together`, even when the pair costs effort. If it would have to break one, write `clashes`.

| Pair | Essential rules | Verdict |
|---|---|---|
| Scrum with Extreme Programming | Scrum asks for all of its events and leaves techniques open. XP brings techniques and says the team may change the rules | `works-together` |
| A made-up pair: one process whose source says that work is integrated every day, and one whose source says that it stays apart until a release | No change can follow both | `clashes` |

The opening paragraph states the ground of the verdict as "Our reading". There is no third value. If the pair works only under a condition, write `works-together` and put the condition in the opening paragraph. If the condition is that one side gives up an essential rule, it is `clashes`.

"Where they pull apart" is never empty. A pair with no friction was not looked at closely enough.

## Mistakes made while writing the samples

**The example numbers favored one side.** The items had different lengths, and the Kanban row finished everything earlier for no reason that the method causes.

- Before: items of different lengths, chosen by eye.
- After: eight items of five days in both rows. The same amount is finished on day 20, and only the order differs.

**One source covered a whole row.** The process-page check asks for one source per row, so a cell about the other process passed without any. The checks now reject it on these pages.

- Before: `| What bounds the work? | The length of the Sprint.[^scrum-guide] | A limit on open items. |`
- After: `| What bounds the work? | The length of the Sprint.[^scrum-guide] | A limit on open items.[^kanban-guide] |`

**One voice became a finding.** The process page says that one of five interviewed experts described it.

- Before: "Teams visualize and limit work, but improve together less."
- After: "One interviewed expert describes teams that visualize and limit work, but value explicit policies and improving together less."

**A copied claim grew on the way.** The process page lists "collective ownership" and says no more about it.

- Before: `Anyone may improve any part of the code.[^beck-1999]`
- After: `The team owns it collectively.[^beck-1999]`

**A line for all rows ran through the labels of one.** The arrival of the request was one upright line across the whole figure, and it crossed "Sprint Planning".

- Before: one line from the top row to the bottom row.
- After: one line per row, at the same day, with the labels in the gap between them.

## Mistakes to avoid

**The headline of the figure tells half of the trade.**

- Before: "Kanban lets an urgent request start sooner."
- After: "Scrum bounds the time and Kanban bounds the count, so a late request waits differently."

**The figure draws the strictest case as the rule.** The Scrum row makes the request wait for the next Sprint, but the guide lets a team renegotiate scope.

- Before: "In Scrum the request waits for the next Sprint."
- After: "The upper row assumes the team keeps the Sprint's scope. The guide does let the team renegotiate it with the Product Owner, as long as the Sprint Goal is not endangered."

**The overlap is described and not decided.**

- Before: "Both have a planning meeting, so teams should align them."
- After: "Hold one meeting, Sprint Planning. Bring XP's number to it, and leave the last word on the amount with the Developers."

## Before you hand it over

- The opening paragraph answers the question without the rest of the page.
- Every number and every "one study" matches the process page it came from. Compare them side by side.
- A supporter of each process would call its column fair.
- The figure can be read with the text covered, in light and in dark.
- `tools/build-figures`, `tools/build-index`, `tools/check-bundle` and `npm test` in `tools` report no problem.
