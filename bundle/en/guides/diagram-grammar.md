---
type: Guide
title: Diagram grammar
description: The shapes, colors and axes every figure in this catalog uses, so that one idea looks the same everywhere.
x-pb-id: diagram-grammar
---
A figure here has to show the shape of a way of working: how long it takes to learn something, where work splits and joins, where the options widen. Boxes with names in them, joined by lines, do not pass. The test is to cover the figure: if the text then needs an extra paragraph to say the same thing, the figure is doing its work.

The parts described here are in [`tools/lib/draw.js`](../../../tools/lib/draw.js).

## What a figure declares

Every SVG names what it makes visible in `data-pb-shows`, with one or more of these values. The checks reject a figure with none, or with a word of its own.

| Value | The reader can see | Drawn as |
|---|---|---|
| `time` | what happens in what order, and for how long | a horizontal axis |
| `feedback-delay` | how long work runs before someone judges it | arcs from where work is planned to where it is judged |
| `divergence-convergence` | the range of options widening and narrowing | height of a fan of lines |
| `branch-merge` | lines of work splitting and joining | lanes, forks and merge rings |
| `wip-limit` | how much is started and not finished, and what caps it | stacked cards or an amber area |
| `gate` | a decision that work must pass | a vertical bar across the path |
| `handoff` | which role passes what to whom | lanes and straight arrows between them |
| `abstraction-level` | how general or detailed a step is | vertical position |
| `relation` | how one process is tied to another | one row per process, and a line whose shape names the tie |

## Axes

- Time runs from left to right. No figure runs it from top to bottom or around a circle.
- On a time axis, an arrow points left only when the work itself goes back to be done again. A plan that is already over cannot be changed, so what is learned goes forward, into a later plan.
- Where height carries a meaning, such as a count, a range of options, a level of abstraction or a lane, it carries one, and the figure says which.
- Figures that compare processes use the same scale, so that a longer line means a longer time.
- A figure that is not measured data says "Schematic" inside it.

## Shapes

| Idea | Shape | Part |
|---|---|---|
| A moment, such as a meeting | filled dot | `event` |
| A fixed stretch of time | pale box | `timebox` |
| The wait from a plan to its judgement | arc from where work is planned forward to where it is judged; its width is the wait | `delayArc` |
| What was learned, used in a later plan | squared arrow from the moment it is learned to the plan it changes | `carry` |
| Going back to do work again | arc pointing left, to where the work starts over | `returnArc` |
| Going back with no fixed schedule | the same arc, dashed | `returnArc` with `optional` |
| Something released | flag on a pole | `release` |
| A decision to pass | solid vertical bar | `gate` |
| A decision that can be set to pass without stopping | dashed vertical line, with a written label | `line` in `ghost` |
| Work held or waiting | stacked cards, one per item | `heldItems` |
| A change | small dot on a line | `commit` |
| Two lines of work joining | ring | `merge` |
| A line of work leaving or rejoining | S-shaped curve | `branchLine` |
| An option dropped | cross at the end of a dashed line | `reject` |
| A hand-off | straight arrow from one lane to another | `handoff` |
| A measured span | line with a tick at each end | `span` |
| One item waiting before work on it starts | thin amber line from the moment it arrives to where work on it begins, with the wait written on it | `path` in `wait` |
| An item finished, among several on one axis | short upright green bar at the end of its line | `line` in `done` |
| A force for or against a change | labeled upright arrow, up toward the new and down toward the old | `line` and `arrowHead` |
| A release cut across a map | solid line across every column, ending in a flag | `line` in `measure`, then `release` |
| The thinnest path that works from end to end | line through the first item of each column, with a written label | `path` in `done` |
| A wanted outcome, and one served badly | short bar; the badly served one is heavy and red, with a written key | `line` in `axis` or `urgent` |
| A doubt, conflict or abnormality marked on a line of work | red diamond above the line, with a written key | `polygon` in `urgent-fill` |
| A mistake that stays hidden until it is found | thin amber line from where the mistake is made, ending in a red diamond where it is found, with the mistake written on it | `line` in `wait`, then `polygon` in `urgent-fill` |
| Votes gathering on one item | straight arrows from below, ending at the item | `line` in `measure`, then `arrowHead` |
| A process in a list of processes over the years | small upright mark at its year, stacked when two share a year | `tick` |
| One process grew out of another | solid line with an arrowhead at the newer one | `line` in `work`, then `arrowHead` |
| One process answers another | zigzag, with an arrowhead at the answer | `zigzag`, then `arrowHead` |
| One process is part of another | two parallel lines | `doubled` |
| One process is a way to do another | line ending in a ring | `line` in `measure`, then `merge` |
| Two processes are used together | thin line | `line` in `axis` |
| One process can stand in for another | dashed line | `line` in `ghost` |
| Two processes are often mistaken for each other | dotted line | `dotted` |
| A change copied to another branch | dashed S-shaped curve | `branchLine` in `ghost` |

An idea that is not in this table gets a row here before it gets a shape in a figure.

## Colors and lines

Color is chosen by class, never by a `fill` or `stroke` attribute. A figure must carry the shared `<style>` unchanged.

| Meaning | Light | Dark | Classes |
|---|---|---|---|
| Background | `#ffffff` | `#0d1117` | `bg` |
| Text and marks | `#1f2328` | `#e6edf3` | `ink-fill`, `measure`, `reject` |
| Axes, notes, dropped paths | `#59636e` | `#9198a1` | `axis`, `ghost`, `note` |
| Work as it flows | `#0969da` | `#58a6ff` | `work`, `commit`, `merge` |
| Done and released | `#1a7f37` | `#3fb950` | `done`, `done-fill` |
| Feedback | `#8250df` | `#bc8cff` | `loop`, `loop-head` |
| Waiting and work in progress | `#9a6700` | `#e3b341` | `wait`, `wait-fill`, `card` |
| Urgent fix, defect or need served badly | `#cf222e` | `#ff7b72` | `urgent`, `urgent-fill` |

Text can take the color of what it names with `on-work`, `on-done`, `on-loop`, `on-wait` and `on-urgent`. Color is never the only difference: each meaning also has its own shape or a written label.

Line widths are part of the style: 3 for work, 2.5 for feedback, 1 for axes.

## Layout

- 720 units wide, with 20 units of margin. The height is whatever the content needs.
- The first line states what to look for, in the class `strong`. A second line, in `note`, states what is schematic.
- Text is 14 units, and notes are 13.
- Labels do not cross lines. Move the label, not the meaning. The checks reject a label that a path runs through or that runs past the edge of the figure, estimating its width from its length.

## Drawing one

1. Add `tools/figures/<name>.js`, exporting `file`, `title`, `shows`, `height` and `body`. Look at [the Scrum figure](../../../tools/figures/scrum.js).
2. Run `node tools/build-figures`. It writes the SVG beside the page.
3. Open the SVG in a browser in light and in dark mode, or render both to PNG, and look. Overlaps and clipped text are only visible this way.
4. On the page, give the figure alt text and then one paragraph that says what it shows.

`npm test` fails when an SVG and its source differ. Edit the source, not the SVG.

## What not to draw

Each of these was found in a figure of this catalog.

| Drawn | What the reader takes from it | Fix |
|---|---|---|
| On a time axis, arrows from a review back to the planning before it | The team runs the finished Sprint again | Draw the arc forward from the plan to the judgement, and an arrow on into the next plan. The checks reject an arrow that points into the past unless it is a `returnArc` |
| An arc or a line through a label | The label belongs to that line, or is crossed out | Move the label, or the end of the arc |
| A commit on `master` with no release flag, on a page that says each one is a release | The page and the figure disagree | Start the branch from the tagged commit |
| "at any time" on an arc whose source says only that a team can go back | A claim the page does not support | Write the words of the source |
| A release flag at the end of every cycle, where the source says each cycle ends in something that could be released | The team ships every cycle | Flag only some cycles, and say in the figure that not every cycle releases |
| A label longer than the space left in the frame | A sentence that stops in the middle | Shorten it or break it in two. The checks estimate the width of every label, and the page tests of the site measure it in a browser |
| A rework arrow from a review to the last thing written, labeled as redoing the whole document | Only that last part is written again | End the arrow where the document starts |
| Boxes that widen one after another, where the source says the cost jumps after a number of fixes | The cost grows steadily | Draw equal boxes, then wide ones |
| A rejected product on the arc that goes back to the start | Rejected work is done again | Keep the arc for redevelopment and end rejection with `reject` |
| A pale box on every phase, where the source fixes no length | Each phase has a fixed length | Separate phases with lines, and box only a stretch that a source or a labeled reading calls fixed |
| A dot on a time axis for an edition whose year the page does not mention | A dated fact with no source | Say it on the page with its source, or take it off the figure. The checks reject a year in a figure that the page does not state |

Words in a figure are claims. Check each one beside the source of the page, as you check the text.

## Examples

- [Scrum](../processes/scrum.md): three feedback loops of different lengths on one axis.
- [Git Flow](../processes/git-flow.md): branches that fork and merge against the same time.
- [Double Diamond](../processes/double-diamond.md): options widening and narrowing twice.
- [Kanban Method](../processes/kanban-method.md): work in progress with and without a limit.

The figures on the map page of the website are drawn from the frontmatter of the pages when the site is built, with the same parts.

Draw your own picture of a process. Do not copy the figure from its source.
