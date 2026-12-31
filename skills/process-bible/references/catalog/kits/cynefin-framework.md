# Start using the Cynefin framework

Take one decision the team disagrees on, sort its parts by how cause and effect can be known, and act accordingly.

This page as Markdown: https://process-bible.koeda.me/start/cynefin-framework.md

This kit uses the [Cynefin framework](../processes/cynefin-framework.md) on one real decision. The wiki calls it a decision support framework and not a method, so this kit does not tell you how to do the work that follows.

## Before you start

**Our reading:** have these first.

- One open decision on which people disagree about how to proceed.
- The people who disagree, and someone who knows the subject well enough to say what analysis could find out.
- Room to act in more than one way, including a small experiment.

## Smallest version

Ask whether cause and effect are evident, can be found by analysis, or show only by interacting, and act in the way of that domain. The order of action for each domain on the sheet is the one a 2021 study paper summarises. The wiki keeps a central area, Confusion, for what cannot yet be placed.

## First day

**Our reading:** this order fits a one-hour session.

1. Write the decision in one sentence on the [decision sheet](cynefin-framework.md#file-decision-sheetmd).
2. Break it into parts that could be placed separately.
3. Each person places each part alone, then all compare.
4. Where placements differ, ask what each person knows about cause and effect. Leave a part in Confusion if you cannot agree, and split it again.
5. For each part, choose the next step from the sheet's table and name who takes it.

## First two weeks

**Our reading:** work through these in order.

1. Do the analysis for the Complicated parts.
2. For each Complex part, run a probe small enough to stop, and write beforehand what would make you continue or stop it.
3. Meet again and move any part whose placement new facts have changed. The wiki says the framework was always meant to look at how situations move.
4. Use it on a second decision only if the first session changed what someone did.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Decision sheet](cynefin-framework.md#file-decision-sheetmd): the domains, the parts of one decision and what was learned.

## Signs it is working, signs it is not

**Our reading:** check these after two weeks.

| Working | Not working |
|---|---|
| People say what they know about cause and effect | People argue about which label is right |
| Some parts get analysis and others get probes | Every part is called complex |
| A probe was stopped or widened on its stated sign | Probes run on with no sign to stop them |
| A part moved after new facts | The first placement is never revisited |

## What to add next

**Our reading:** add one when the sessions show the need.

- **The question is where to act across many components:** draw a [Wardley map](../processes/wardley-mapping.md).
- **A plan now exists and may fail:** run a [premortem](../processes/premortem.md).

## Hand it to your agent

Save the sheet into `docs/cynefin/` in your repository, then paste this to your coding agent with your decision in the first line.

```text
Decision: TODO write it in one sentence.

Prepare a Cynefin sorting of this decision. The template is
docs/cynefin/decision-sheet.md. If it is missing, create it with a table of
parts: part, what we know about cause and effect, proposed domain (Clear,
Complicated, Complex, Chaotic or Confusion), next step, owner.

1. Read the README and the code, configuration and history that bear on the
   decision.
2. Copy the template to docs/cynefin/sorting-draft.md and split the decision
   into parts. For each, write what the repository shows and what it does not.
   Propose a domain and mark it "proposed".
3. Do not choose for the team and do not fill in owners.
4. Do not ask me questions. If the decision line still says TODO, say so and
   stop. End with the questions the team should answer in the session.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: decision-sheet.md

```markdown
# Cynefin decision sheet

The decision, in one sentence:

Date and people:

## Domains

| Domain | Cause and effect | Order of action |
|---|---|---|
| Clear | Evident | Sense, categorise, respond |
| Complicated | Found by analysis or expertise | Sense, analyse, respond |
| Complex | Understood only by interacting | Probe, sense, respond |
| Chaotic | Immediate stabilising action is needed | Act, sense, respond |
| Confusion | Not yet placed | Split the issue and place the parts |

## Parts of this decision

| Part | What we know about cause and effect | Domain | Next step | Owner |
|---|---|---|---|---|

## Probes

| Probe | Sign to widen it | Sign to stop it | Look again on |
|---|---|---|---|

## What changed since last time
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
