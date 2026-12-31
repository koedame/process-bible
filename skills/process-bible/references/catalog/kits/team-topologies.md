# Start with Team Topologies

Follow one flow of work that keeps waiting, name the teams and interactions around it, and change one of them.

This page as Markdown: https://process-bible.koeda.me/start/team-topologies.md

This kit applies [Team Topologies](../processes/team-topologies.md) to one flow of work across a few teams. It does not produce a new org chart. The proposers say that if that is your aim, you should consider other methods.

## Before you start

Our reading of what you need first:

- At least two teams that depend on each other. With one team there are no interactions to design.
- One flow of work that keeps waiting, such as a kind of change that takes weeks.
- Someone who can change what at least one of the teams is responsible for.

## Smallest version

**Our reading:** one flow, the type of each team that touches it, the mode of each interaction and one change with a review date. The types and modes are the proposers'. They also say that using only one part is unlikely to achieve much, so naming the types alone is not enough.

## First day

**Our reading:** this order produces a picture of one flow in a day.

1. Pick the flow. Follow two or three recent items and mark where each waited, in the [flow sheet](team-topologies.md#file-flow-sheetmd).
2. Ask the affected teams what loads them most. Creditas used conversations and a short survey.
3. Name each team's type: stream-aligned, enabling, complicated subsystem or platform.
4. Name each interaction's mode: collaboration, X-as-a-Service or facilitation. Write "none of these" where that is true.
5. Choose one change and write it in the sheet.

## First two weeks

**Our reading:** work through these in order.

1. For each team in the flow, write a [team page](team-topologies.md#file-team-apimd) that says what it owns and how to work with it. Capra Consulting had not given this priority early enough and found responsibilities unclear.
2. Start the one change. Give any collaboration an end date.
3. If the gap is a skill, set up an enabling effort with a narrow aim and a measure.
4. If the gap is a service, build only what the teams need, following the thinnest viable platform idea.
5. Set the date to look at the boundaries again. The proposers expect them to change.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Flow sheet](team-topologies.md#file-flow-sheetmd): waits, loads, team types, interactions and the one change.
- [Team page](team-topologies.md#file-team-apimd): what a team owns and how to reach it.

## Signs it is working, signs it is not

**Our reading:** check these at the review date.

| Working | Not working |
|---|---|
| Items in the flow wait less than before | Only team names changed |
| People know whom to ask | Requests are passed between teams |
| Collaborations have ended or been renewed on purpose | Collaboration has no end |
| Teams say the load is bearable | A team still owns more than it can follow |

## What to add next

**Our reading:** add one when the review shows the need.

- **Several teams need the same service:** read about [platform engineering](../processes/platform-engineering.md).
- **Hand-offs inside one team's flow remain:** draw it with [value stream mapping](../processes/value-stream-mapping.md).

## Hand it to your agent

Save the two templates into `docs/teams/` in your repository, then paste this to your coding agent.

```text
Prepare a Team Topologies review from this repository. The templates are
docs/teams/flow-sheet.md and docs/teams/team-api.md. If one is missing, create
it: a flow sheet with waits, loads, team types (stream-aligned, enabling,
complicated subsystem, platform), interaction modes (collaboration,
X-as-a-Service, facilitation) and one change with a review date; a team page
with what the team owns, services, how to ask and current interactions.

1. Read the README, any CODEOWNERS file, the directory layout and the git log.
2. Create docs/teams/draft.md: the areas of the code, who is listed as owner,
   and which areas often change in the same commits. Cite the file or command
   behind each line.
3. If there is a CODEOWNERS file, copy team-api.md once per listed team and fill
   only what the repository shows. Leave the rest as TODO.
4. Do not assign team types, rank people or propose a reorganisation.
5. Do not ask me questions. End with what a person has to find out from the
   teams.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: flow-sheet.md

```markdown
# Flow sheet: TODO name of the flow

- Date and who filled it in:
- Look at the boundaries again on:

## Recent items

| Item | Started | Finished | Where it waited | For whom |
|---|---|---|---|---|

## Teams in this flow

| Team | Type (stream-aligned, enabling, complicated subsystem, platform) | What loads it most |
|---|---|---|

## Interactions

| Between | Mode (collaboration, X-as-a-Service, facilitation, none of these) | Until when |
|---|---|---|

## The one change

- What changes:
- Which wait it should shorten:
- Owner:
- How we will tell:
```

### File: team-api.md

```markdown
# Team: TODO name

- Type: stream-aligned / enabling / complicated subsystem / platform
- Flow or part it looks after:

## We own

## We do not own

Things people often ask us that belong elsewhere, and where.

## What we provide

| Service or interface | Documentation | Who uses it |
|---|---|---|

## How to work with us

- Where to ask:
- When to expect an answer:

## Current interactions

| With | Mode | Purpose | Ends on |
|---|---|---|---|
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
