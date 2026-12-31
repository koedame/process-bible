# Start Lean UX

Fill the canvas, pick the riskiest valuable hypothesis and test it with the least work.

This page as Markdown: https://process-bible.koeda.me/start/lean-ux.md

This kit takes one business problem through the eight boxes of the Lean UX Canvas and one experiment. The [Lean UX page](../processes/lean-ux.md) gives the sources and links to Jeff Gothelf's own instructions for the canvas.

## Before you start

**Our reading** of what has to be in place:

- There is a business problem that does not already name its solution.
- Designers, developers and the person who owns the product can work on it together.
- You can bring users in, ideally every week.

## Smallest version

A hypothesis, its risk and value, and the least work that would show whether it holds. **Our reading:** without a result that would count against it, it is a plan written as a hypothesis.

## First day

Steps 2 to 4 follow Jeff Gothelf's guide to the canvas, and step 5 a 2026 post of his. Step 1, and doing all this on the first day, are our reading.

1. Put designers, developers and the product owner in one room with one business problem.
2. Fill the eight boxes of the [canvas](lean-ux.md#file-canvasmd), giving each business outcome a number.
3. Sort the hypotheses by risk and perceived value. High value and low risk: build, ship and measure. Low value: do not test. High value and high risk: test.
4. Take the riskiest valuable one into an [experiment card](lean-ux.md#file-experimentmd).
5. Before the test, write what result would make you pivot or drop it.

## First two weeks

Steps 3 to 5 are our reading.

1. Run the smallest experiment that answers it: an interview, a paper prototype, a landing page or an A/B test.
2. Bring customers in regularly, ideally once a week. Gothelf says that with regular testing you can cut to three participants a week.
3. Read the result against the line you wrote, then continue, pivot or drop.
4. Update the canvas and take the next risky one.
5. Book next week's participants before this week ends.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [canvas.md](lean-ux.md#file-canvasmd): the eight boxes.
- [experiment.md](lean-ux.md#file-experimentmd): one hypothesis and its test.

## Signs it is working, signs it is not

The first row is our reading.

| Working | Not working |
|---|---|
| Some hypotheses are dropped | Every hypothesis comes back confirmed |
| Outcomes name a measurable change in what people do | Outcomes read like "raise awareness" |
| The whole team sees the tests | Design happens apart from development |
| Developers start earlier | The organization still expects documents as the result |

## What to add next

**Our reading:** records of why choices were made, such as [decision records](../processes/architecture-decision-records.md), since a working product does not explain them. For delivery in Sprints, the page describes a course paper that merged Lean UX with [Scrum](../processes/scrum.md).

## Hand it to your agent

Copy the two templates into `docs/lean-ux/`, write the business problem, then paste this. Recruiting and testing stay with people.

```text
We are starting Lean UX in docs/lean-ux/.

1. Read canvas.md and experiment.md. If box 1, the business problem, is empty, ask me and stop.
2. Fill the other boxes from what this repository says. Mark every entry you inferred as "assumption".
   Where you know nothing, write "unknown". Do not invent users' words or numbers as facts.
3. Put a number you propose on each business outcome, marked "proposed".
4. Write up to five hypotheses with a guess at risk and value for each, marked "proposed".
5. Draft experiment.md for the one that is high in both, including the result that would make us drop it.
6. Do not build the prototype or report any result. Say what a person has to do next.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: canvas.md

```markdown
# Lean UX Canvas

## 1. Business problem

What has changed for the business, with no solution in it.

## 2. Business outcomes

Measurable changes in what people do, each with a number.

## 3. Users

Which people to think about first.

## 4. User outcomes and benefits

What they are trying to get done, and what they gain.

## 5. Solutions

Features, policies or changes that might help. Several, not one.

## 6. Hypotheses

We believe that [business outcome] will happen if [users] get [benefit] from [solution].

| Hypothesis | Risk | Perceived value | Action (test / build and measure / leave) |
|---|---|---|---|

## 7. The most important thing to learn

The riskiest assumption in the hypothesis chosen for testing.

## 8. The least work to learn it

The smallest experiment that answers box 7.
```

### File: experiment.md

```markdown
# Experiment card

- Hypothesis:
- Riskiest assumption:
- Experiment (interview / paper prototype / landing page / A/B test):
- Participants, and how many:
- We will pivot or drop it if (behavior, level, date):

## Result

- Date:
- What people did:
- Against the line above (holds / does not hold / cannot tell):
- Decision (continue / pivot / drop), and by whom:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
