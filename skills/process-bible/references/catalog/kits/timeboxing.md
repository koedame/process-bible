# Start timeboxing

Fix an end time before the work starts, rank the work, stop at the end and review it.

This page as Markdown: https://process-bible.koeda.me/start/timeboxing.md

This kit sets up one box for one person or team. The [timeboxing page](../processes/timeboxing.md) gives the sources. If your team already runs [Sprints](../processes/sprint.md), you have timeboxes; use this for work outside them.

## Before you start

**Our reading:** a box suits the work when these hold.

- The goal can be split into parts, some of which may be left out. A task that is worthless until complete needs a different tool.
- Someone can say which parts matter most.
- Urgent interruptions are rare enough, or have their own person.

## Smallest version

An end time agreed in advance, a goal, a stop when the time is up, and a look at what was achieved. **Our reading:** a box whose end can move is a target date.

## First day

Steps 1 and 4 are our reading.

1. Pick a length short enough to tell early whether you are on track. For a first box, a few hours or one week.
2. Write the goal at the top of [box.md](timeboxing.md#file-boxmd).
3. List the parts and rank them. DSDM uses MoSCoW: Must, Should, Could and Won't.
4. Agree now what "done" means, and reserve time inside the box for checking and review.
5. Start, stop at the end, and fill in the review.

## First two weeks

**Our reading:** handle the next few boxes like this.

1. Run several boxes of the same length, so that you can compare them.
2. Move unfinished work back to the list and rank it again. It does not carry into the next box by itself.
3. If every box ends with Must items open, put less in, and keep the end where it is.
4. After a few boxes, decide whether to change the length.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [box.md](timeboxing.md#file-boxmd): goal, ranked work, definition of done and the end review.

## Signs it is working, signs it is not

**Our reading:** these are the signs to watch.

| Working | Not working |
|---|---|
| Lower-ranked items are sometimes left out | Everything is a Must |
| The review happens on time, finished or not | The box is extended "just this once" |
| Testing stays in the box | Testing is cut to make the end look met |
| Defects have a place in the ranking | Only new features ever make it in |

## What to add next

**Our reading:** for releases built from several boxes, see [Release Planning](../processes/release-planning.md). The page reports one company that planned a quality box at the start of a release and a regression box at its end.

## Hand it to your agent

Copy [box.md](timeboxing.md#file-boxmd) to `docs/timebox.md`, write the goal and the end time, then paste this. Ranking is your call: the agent only proposes.

```text
Help me run the timebox in docs/timebox.md.

1. If the goal or the end time is empty, stop and ask me.
2. Read the repository, then propose work items under Must, Should, Could and Won't, and a
   definition of done that can be checked. Mark the ranking "proposed" and wait for me to confirm it
   before doing any of the work.
3. After I confirm, work in rank order. Check the current time before starting each item.
4. Do not move the end time. When it arrives, stop, even in the middle of an item.
5. Fill in the review section: done, not done, and what goes back to the list. Count an item as done
   only if it meets the definition of done.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: box.md

```markdown
# Timebox

- Goal:
- Starts:
- Ends (fixed):
- Who ranks the work:

## Done means

- [ ] It does what the item says, and someone checked it
- [ ] Tests or a manual check are recorded
- [ ] It is where the next person will look for it

## Work, most important first

| Rank | Item | Done? |
|---|---|---|
| Must | | |
| Should | | |
| Could | | |
| Won't (this box) | | |

Time kept for review inside the box:

## At the end

- Goal met, partly met or not met:
- Done:
- Not done, back to the list:
- What we change in the next box (one thing, or nothing):
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
