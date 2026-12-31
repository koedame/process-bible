# Start Wardley mapping

Map what one user needs, place each component by how evolved it is, and take one action within two days.

This page as Markdown: https://process-bible.koeda.me/start/wardley-mapping.md

This kit draws a first [Wardley map](../processes/wardley-mapping.md) for one user need and takes it to one action. Simon Wardley advises spending at most a couple of days to get there.

## Before you start

- A user you can name and a need you can state.
- People who will challenge the map. Wardley says there is little point in sharing maps if nobody will.
- **Our reading:** a choice in front of you, such as whether to build or buy a part.

## Smallest version

A user need, the chain of components it depends on from visible to hidden, and each placed from genesis through custom built and product to commodity. Wardley says a value chain without the evolution axis lacks context about change.

## First day

Wardley's steps run from user need to action. **Our reading:** get as far as a challenged map on the first day.

1. Name the user and what they need, not what you want to sell.
2. List the components the need depends on in the [map sheet](wardley-mapping.md#file-map-sheetmd).
3. Draw them on a board: height for visibility to the user, left to right for evolution.
4. Ask someone outside the drafting group to challenge placements, and note each dispute.
5. Look for the same component built twice, or treated as custom by one group and as a commodity by another.

## First two weeks

**Our reading:** work through these in order.

1. Decide where you could act, before asking why.
2. Pick one action, choose the method to suit that component, and start it.
3. Show the map to a second group and compare theirs, if they draw one.
4. Draw it again with what the action taught you, and keep the old version.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Map sheet](wardley-mapping.md#file-map-sheetmd): the user need, components, dependencies, disputes and the chosen action.

## Signs it is working, signs it is not

**Our reading:** check these when you redraw.

| Working | Not working |
|---|---|
| Someone disputed a placement and said why | Everyone nodded |
| The map changed a choice about one component | It was made for a slide |
| Different components are handled differently | One method is applied to all of them |
| The second version differs from the first | Nobody has opened it since |

## What to add next

**Our reading:** add one when the map shows the need.

- **Parts of the work are uncertain in different ways:** sort them with the [Cynefin framework](../processes/cynefin-framework.md), without forcing its terms onto the evolution axis.
- **Events move faster than the map:** read about the [OODA loop](../processes/ooda-loop.md), the cycle Wardley says he follows.

## Hand it to your agent

Save the sheet into `docs/wardley/` in your repository, then paste this to your coding agent.

```text
Draft material for a Wardley map of this repository's product. The template is
docs/wardley/map-sheet.md. If it is missing, create it with: user, need, a
component table (component, what it depends on, visibility high/medium/low,
evolution genesis/custom built/product/commodity, reason), disputes and next
action.

1. Read the README, the dependency manifests and any deployment configuration.
2. Copy the template to docs/wardley/draft.md. Write the user and need only as
   far as the documentation states them, marked "from README, unconfirmed".
3. List up to fifteen components with their dependencies and a proposed
   placement. Give the reason, and mark every placement "guess".
4. Do not choose an action; leave that section for the team.
5. Do not ask me questions. End with the three placements you are least sure of.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: map-sheet.md

```markdown
# Wardley map sheet

- User:
- Need, in the user's words:
- Date and who drew it:

## Components

Start with the need and work down to what is less visible.

| Component | Depends on | Visibility to the user (high, medium, low) | Evolution (genesis, custom built, product, commodity) | Why there |
|---|---|---|---|---|

## Disputes

| Component | One view | Other view | What would settle it |
|---|---|---|---|

## Duplication

The same component built more than once, or placed differently by two groups:

## Where we could act

| Option | Component | Method that suits it |
|---|---|---|

## Chosen action

- Action:
- Owner:
- Draw the map again on:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
