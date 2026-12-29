---
type: Starter Kit
title: Start a spike
description: Answer one technical question with a small throwaway experiment inside a time limit.
x-pb-id: spike
x-pb-process: spike
x-pb-reviewed: 2026-12-27
---
A spike takes one question, a time limit and a place to write the answer. You can run one today without adopting [Extreme Programming](../processes/extreme-programming.md), where the practice is described. The [spike page](../processes/spike.md) gives the sources.

## Before you start

**Our reading** of what has to be true before you start:

- A decision is waiting, and you can say which one.
- The unknown is about code or design. A spike will not tell you what users want.
- Whoever asked accepts that the code will be deleted.

## Smallest version

A question written in one sentence, a time limit set before the work starts, an isolated experiment and a written answer. **Our reading:** without the written answer, what was learned leaves with the people who did it.

## First day

**Our reading** applies to whatever in these steps does not come from a named source.

1. Fill the top half of [spike.md](spike/spike.md): the question, the decision that depends on it, the time limit and what would count as an answer.
2. Keep the experiment apart from the product; James Shore and Shane Warden describe spikes as small, isolated experiments. **Our reading:** a branch or a separate folder that will never be merged does it.
3. Build only what answers the question. Don Wells says a spike should address only that problem, and he puts a pair on a serious difficulty.
4. When the time limit arrives, stop and write what you know, even if the answer is "not yet".
5. Delete the code, keep the note, and change the plan it affects.

For scale, James Shore and Shane Warden's public excerpt says a spike usually takes less than a day, while Wells gives a week or two for a difficulty that threatens development.

## First two weeks

**Our reading:** use spikes this way at the start.

1. When planning, ask of each doubtful item: what question would settle it?
2. Run a spike only for a question that changes what you do next.
3. After two or three, read the notes together. Check that each one changed a decision, and that no spike code reached the product.

## Templates

- [spike.md](spike/spike.md): the question, the limit and the answer, on one page.

## Signs it is working, signs it is not

**Our reading:** these are the signs to watch.

| Working | Not working |
|---|---|
| The note ends with a decision | The note ends with "needs more investigation" again and again |
| The work stops at the limit | The limit moves without anyone deciding to move it |
| Spike branches are deleted | Spike code appears in the product |

## What to add next

**Our reading:** the same time limit works for other open-ended work, as in [Timeboxing](../processes/timeboxing.md). If the spikes are about estimating stories, see [Release Planning](../processes/release-planning.md).

## Hand it to your agent

Copy [spike.md](spike/spike.md) to `docs/spikes/<short-name>.md`, fill the top half yourself, then paste this with the file name. Choosing what to do with the answer stays with you.

```text
Run the spike described in docs/spikes/<short-name>.md.

- Read the question, the decision, the time limit and "an answer is". If any of the four is empty,
  stop and ask me.
- Put all experiment code in a new folder spikes/<short-name>/ and change no other code.
  Do not add dependencies to the product.
- Build the smallest thing that answers the question. Run it. Do not report a result you did not run.
- Stop when the question is answered or the time limit is reached.
- Fill in "What we found", "Evidence", "Answer" and "What is still unknown" in the same file.
  "Not answered" is an acceptable answer.
  Replace <short name> in the title of that file.
- Do not delete the experiment or merge it. Tell me how to delete it.
```
