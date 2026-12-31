# Impact mapping starter kit

A first map from one goal to actors, behavior changes and deliverables, with a target and a review date.

This page as Markdown: https://process-bible.koeda.me/start/impact-mapping.md

This kit produces a first impact map and ships against one branch of it. The [Impact Mapping page](../processes/impact-mapping.md) explains the four levels and what the map cannot prove.

Steps marked **Our reading** are this catalog's advice. The sources for the others are on the [Impact Mapping page](../processes/impact-mapping.md).

## Before you start

**Our reading** covers each condition below that does not name a source.

- You have a goal as Adzic describes it: it is focused on one milestone and captures value for the organization or team doing the work.
- The people who decide what gets funded can attend.
- You can observe what the actors do. If you cannot, nobody can tell whether a behavior changed.
- Deliverables can be dropped. A fixed contract list cannot.

## Smallest version

One goal, actors, the changes in their behavior you want, deliverables under each change, and a measured check on one branch.

## First day

Steps 1 to 3 follow Gojko Adzic. Step 4 follows a 2019 study by Persson and others that describes his approach. Fitting this into the first day is our reading.

Use the [workshop guide](impact-mapping.md#file-workshopmd).

1. Put one goal for one milestone at the center, such as reducing operating costs.
2. List actors, then the changes in their behavior you want, then deliverables, in that order.
3. Choose one or two impacts to work on first, and give each a target.
4. Record the current value, the minimum acceptable value and the target in the [measures table](impact-mapping.md#file-measuresmd). Not every number has to be settled that day.

## First two weeks

1. **Our reading:** get the current value measured before you change anything.
2. Ship a few deliverables from the chosen branch.
3. Measure whether the actors behave as expected. Move on once the target is met.
4. **Our reading:** hold a 30-minute review on a date set in the workshop. Close a branch, keep it or add one.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Workshop guide](impact-mapping.md#file-workshopmd)
- [Impact map](impact-mapping.md#file-mapmd)
- [Measures table](impact-mapping.md#file-measuresmd)

## Signs it is working, signs it is not

Working:

- A deliverable with no justifiable link to an impact and the goal stays out of the plan.
- **Our reading:** a branch gets closed because its target was met or missed.

Not working:

- Deliverables hang directly under the goal.
- Impacts describe your team's output, such as "release the new checkout".
- **Our reading:** the map is a picture of the existing backlog and every branch gets built.

## What to add next

- A [story map](user-story-mapping.md) for the deliverable you build. Adzic finds impact maps most useful for the higher-level view.
- **Our reading:** if a branch rests on a doubtful assumption about users, test it with the [Product Discovery kit](product-discovery.md) before building.

## Hand it to your agent

Copy the three template files into `docs/impact/` in your repository. Then paste this to your coding agent.

```text
We are preparing an impact map for the product in this repository.

Read docs/impact/workshop.md, docs/impact/map.md and docs/impact/measures.md, then the README, issues or TODO files, and the code.

Do this without stopping to ask me questions:
1. In docs/impact/map.md, propose one goal and the actors, each marked "proposal".
2. Take each planned feature you find and try to place it: which actor, which change in behavior, which goal. Add an impact only to place such a feature. If you find no feature, leave impacts and deliverables empty. List the features you cannot connect under "Not connected". Give the source file of each.
3. Write impacts as changes in an actor's behavior, never as something our team ships.
4. In docs/impact/measures.md, fill the current value only if the repository holds real data. Otherwise write "not measured", and say what would have to be recorded.

Delete the invented examples from the files you fill.

End with the choices the workshop has to make.
```

**Our reading:** the workshop, not the agent, chooses the goal and the impacts.

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: map.md

```markdown
# Impact map

Goal (one milestone):
Review date:

- Goal
  - Actor
    - Impact (change in this actor's behavior)
      - Deliverable
      - Deliverable
    - Impact
  - Actor
    - Impact

Chosen first:

## Not connected
Features that are planned but have no actor, impact or goal.

---

Example (invented):

- Goal: cut phone bookings at the gym by half before the autumn term
  - Members
    - **Chosen:** they rebook courses themselves
      - rebook link in the reminder
      - waiting list
    - they cancel earlier
      - cancel from the message
  - Front desk
    - they point callers to the online page
      - a short link printed at the desk
```

### File: measures.md

```markdown
# Measures

| Impact | How we measure it | Current value (date) | Minimum acceptable | Target | Who reads it | Review date |
|---|---|---|---|---|---|---|

## Review log

| Date | Impact | Value | Decision (move on / keep going / drop the branch) |
|---|---|---|---|

---

Example row (invented): members rebook themselves | share of rebookings made online | 12% (1 September) | 30% | 50% | front desk lead | 15 October
```

### File: workshop.md

```markdown
# Impact mapping workshop (about 2 hours)

Invite: whoever funds the work, people who know the actors, people who will build.

| Minutes | Question | Output |
|---|---|---|
| 20 | Why are we doing this milestone? | One goal, written as a result for the organization |
| 20 | Who can help or block it? | Actors |
| 30 | What should each actor do differently? | Impacts |
| 25 | What could we do to support that change? | Deliverables, several per impact where possible |
| 20 | Which one or two impacts come first? | Chosen branch, target, owner of the number |
| 5 | When do we look again? | Review date |

Check before closing: no deliverable sits directly under the goal, and no impact names something we ship.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
