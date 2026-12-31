# Starting the V-model

One project where every level of requirement gets its check written beside it, gates approve both, and verification runs back up the V.

This page as Markdown: https://process-bible.koeda.me/start/v-model.md

This kit starts the [V-model](../processes/v-model.md) on one project. The page cites the sources, including the paper by the proposers. For the German federal tailorable method, use the [V-Modell XT kit](v-modell-xt.md).

## Before you start

- A user or a person who speaks for users will agree how the finished system is validated.
- **Our reading:** the needs can be written now well enough to say how each would be checked. If they cannot, plan incremental releases, which the proposers draw as overlapping Vees.
- Someone who knows testing, and someone who knows how the system will be operated or built, can attend while concepts are open.
- A standard you work under may already expect this shape. The page reports that many functional safety standards for software require or expect a V-shaped model.

## Smallest version

**Our reading:** this is the least we would still call by the name.

- One document per level, from user needs down to the parts.
- Beside each requirement, how it will be verified.
- A short review as the gate for each level.
- Changes to an approved level only with the agreement of those affected.
- Verification from the bottom up, then validation with the user.

## First day

**Our reading:** this order starts at the top of the V.

1. List your levels, such as needs, system, design and parts. Copy the [level sheet](v-model.md#file-level-sheetmd) for each one.
2. With the user, write the needs and how the finished system will be validated against them.
3. Invite test, operation and manufacturing people to read what you wrote.
4. Choose who approves each level, using the [gate record](v-model.md#file-gate-recordmd).

## First two weeks

**Our reading:** the order is ours. Move on when a step is done, whatever the date.

1. Hold the first gate on the needs and their validation.
2. Write the next level down, each requirement with its check. Do not approve a level until both exist.
3. Build small models early for anything you are unsure is feasible. The paper says detailed work early in the cycle is not prohibited.
4. Hold the next gate, and repeat for each level.
5. Start the [trace table](v-model.md#file-trace-tablemd), from each need down to its checks.
6. As parts are built, run their checks from the bottom up and record the results in the table.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Level sheet](v-model.md#file-level-sheetmd): requirements and their checks for one level.
- [Gate record](v-model.md#file-gate-recordmd): what was approved, by whom, and what goes back.
- [Trace table](v-model.md#file-trace-tablemd): needs to requirements to checks to results.

## Signs it is working, signs it is not

**Our reading:** check these at each gate.

| Working | Not working |
|---|---|
| Writing a check has changed a requirement | Checks are written when integration starts |
| Developers can say which higher requirement their work serves | Developers have not seen the higher requirements |
| Test people attended the early gates | Testers first read requirements at the end |
| The trace table is current | Links are updated only before an audit |

## What to add next

- **Testers come in late:** review the test cases at each level as you write them; see the [W-model](w-model.md).
- **Heavy rework after the system design review:** the paper reads it as a probable sign that early gates were passed too soon. Look at what those gates accepted.
- **Unknowns stay large:** add risk analysis and user trials beside the V, as in the [spiral model](spiral-model.md).

## Hand it to your agent

Save the three templates into `docs/v-model/` in your repository, then paste this to your coding agent.

```text
Prepare V-model working documents for this repository. The templates are in
docs/v-model/: level-sheet.md, gate-record.md and trace-table.md. If one is
missing, create it with: requirements each with a check for one level; a gate
decision; a table from need to requirement to check to result.

1. Read the README, any requirements or design documents and the existing tests.
2. Create one level sheet for each level the repository shows evidence for, named
   level-<name>.md. Write each requirement you can quote from a document or read
   from behavior, mark it "proposed" and give its source file.
3. Beside each requirement, write the existing test that checks it, or "no check
   yet" followed by how it could be checked.
4. Fill trace-table.md from those sheets. Leave the result column empty unless
   you ran the test yourself, and then write the command.
5. Do not invent user needs, approve a gate or change source code. Do not ask me
   questions. End with a list of what a person has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: gate-record.md

```markdown
# Gate record

**Level:** TODO
**Date:** TODO
**Approved by:** TODO
**Read by test, operation and manufacturing:** TODO

- [ ] Every requirement has a way to be verified
- [ ] Every requirement comes from one above, or is a user need
- [ ] Open feasibility questions are listed with an owner

## Sent back

| Requirement | Why | Owner |
|---|---|---|
| TODO | | |

**Decision:** TODO (approve, approve after changes, repeat)
```

### File: level-sheet.md

```markdown
# Level: TODO

**Level above:** TODO
**Approved at gate:** TODO

| ID | Requirement | Comes from (ID above) | How it is verified | Status |
|---|---|---|---|---|
| TODO-1 | | | | proposed |

## Validation

Only on the top sheet: how the user will judge the finished system against these needs.

- TODO

## Not feasible yet or unsure

| Question | Small model or trial | Result |
|---|---|---|
| TODO | | |
```

### File: trace-table.md

```markdown
# Trace table

| Need | System requirement | Design or part requirement | Check | Result and date |
|---|---|---|---|---|
| TODO | | | | |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
