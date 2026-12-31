# Start Product Backlog refinement

A short recurring session and an item template that gets the top of the backlog small and clear.

This page as Markdown: https://process-bible.koeda.me/start/product-backlog-refinement.md

This kit sets up [Product Backlog refinement](../processes/product-backlog-refinement.md), the ongoing work of splitting and detailing items until they fit in a Sprint. The sources for what it states are listed on that page.

## Before you start

- One ordered list of work, with someone who decides its order.
- The people who will do the work can attend. The Developers size the items.
- **Our reading:** skip the meeting if items already reach planning small and understood.

## Smallest version

- The items the team expects to take next, split until each can be Done within one Sprint.
- Order, size and description added as you go.
- What is still unknown written on the item, with who will find out.

## First day

1. **Our reading:** book 45 minutes in the middle of a Sprint.
2. Sort the top ten items with whoever decides the order. Delete what nobody expects to build.
3. Take the top item. Rewrite it with [the item template](product-backlog-refinement.md#file-item-templatemd).
4. If it is too big for a Sprint, split it, using [the session guide](product-backlog-refinement.md#file-session-guidemd).
5. Stop when time is up, even if few items are done.

## First two weeks

Our reading: use these two weeks to find out how much refinement your team needs.

1. Hold one or two sessions per Sprint and record how long they take.
2. Stop refining once the next Sprint or two are covered.
3. At Sprint Planning, note each item that raised a question nobody had asked.
4. Feed those questions back into the session guide.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Item template](product-backlog-refinement.md#file-item-templatemd)
- [Session guide](product-backlog-refinement.md#file-session-guidemd)

## Signs it is working, signs it is not

**Our reading:** working:

- Sprint Planning gets shorter.
- Developers have seen every item at the top before planning.

**Our reading:** not working:

- Items months away are detailed and then dropped.
- Only two people attend, and others meet items for the first time in planning.
- The session turns into designing the solution in full.

## What to add next

**Our reading:** add these when planning shows the need.

- A [Definition of Ready](../processes/definition-of-ready.md) if items keep stalling on the same missing information.
- A story map when a long list hides which pieces a user needs together.

## Hand it to your agent

Copy the two templates into the root of your repository, then paste the text below. The agent drafts; the team decides order and size.

```text
This repository holds item-template.md and session-guide.md, a starter kit for Product Backlog
refinement. Draft material for the next session. Do not ask questions; write down open points.

1. Move both files into docs/refinement/. If you cannot move a file, write the copy, leave
   the original and tell me.
2. Find candidate work in the repository (a backlog or todo file, TODO comments, README plans).
   Draft up to five items as docs/refinement/items/NN-short-name.md using the template, smallest
   useful slice first. If you find no candidates, write none and say so in docs/refinement/notes.md.
3. In each item, separate what the repository states from what you assume. Put every assumption
   under "Still unknown" with "who finds out" left empty.
4. Do not give sizes and do not set priorities: the team does that.
5. Do not change any file outside docs/refinement/.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: item-template.md

```markdown
# <item title>

**For whom and why:** a returning customer wants to repeat an order without searching again.

**What changes:** an "Order again" button on each past order adds its products to the basket.

**How we will know it works:**
- Products still on sale are added with the same quantities.
- A product no longer sold is named in a message.

**Out of scope:** editing the old order.

**Still unknown (who finds out):** what to do when a price has changed (Product Owner).

**Size (Developers):**
```

### File: session-guide.md

```markdown
# Refinement session, 45 minutes

For each item from the top:

1. The person who decides the order says who needs it and why (2 min).
2. Developers ask questions. Write the answers on the item, or the question under "Still unknown".
3. Can it be Done within one Sprint? If not, split it.
4. Developers size it.

## Ways to split

- By step of what the user does: add first, then edit.
- By rule: the common case first, exceptions after.
- By data: one format or country first.
- By unknown: a time-boxed investigation, then the work.

Stop when the next one or two Sprints are covered.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
