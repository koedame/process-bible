# Start with Disciplined Agile

Record a life cycle, the factors that shape your choices and one choice per decision, then revisit them one at a time.

This page as Markdown: https://process-bible.koeda.me/start/disciplined-agile.md

This kit starts one team with [Disciplined Agile](../processes/disciplined-agile.md) by writing down its choices. It does not list the toolkit's process goals or their options. For those, use the authors' material, which the Disciplined Agile page cites.

## Before you start

- A team that is free to choose some of how it works. **Our reading:** if every practice is mandated, there is nothing to choose.
- **Our reading:** someone who knows several of the options, or has time to read about them. The framework offers choices and does not make them.

## Smallest version

**Our reading:** a life cycle with its phases and milestones, the factors that apply to you, and a written choice for each decision the current phase needs.

## First day

**Our reading:** spend half a day on this, so that choosing does not take weeks.

1. Copy [way-of-working.md](disciplined-agile.md#file-way-of-workingmd). Name the phases. The 2011 paper uses Inception, Construction and Transition.
2. Mark the factors that apply. The authors name team size, geography, organization, compliance, domain and technical complexity.
3. For each decision in the current phase, write the simplest option you would accept. The rows in the template are our starting set and not the framework's goal names.
4. Put a date on the next milestone.

## First two weeks

The milestones in step 3, with an explicit check on whether to go on, come from Scott Ambler and Mark Lines. Steps 1 and 2 are our reading of how to work between them.

1. Work as written. Change only what a factor calls for.
2. At the retrospective, revisit one choice. Write the old one, the new one and why.
3. At a milestone, decide explicitly whether to continue, using [milestone.md](disciplined-agile.md#file-milestonemd). The five milestones run from stakeholder consensus to production ready.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layout of these files, including their columns and agendas, is ours.

- [Way of working](disciplined-agile.md#file-way-of-workingmd): life cycle, factors, choices and their history.
- [Milestone decision](disciplined-agile.md#file-milestonemd): one page per gate.

## Signs it is working, signs it is not

**Our reading:** check after a month.

| Working | Not working |
|---|---|
| A choice was changed because of something that happened | The file has not changed since the first day |
| A new member can read how the team works in ten minutes | The team uses the labels and works as before |
| A milestone once led to a change of plan | Every milestone passes on a document |

## What to add next

- **Our reading:** read the options for the goal that hurts most, in the authors' material, and try one.
- For several teams, the authors say a large team split into subteams may need a leadership team of leads, product owners and architecture owners.

## Hand it to your agent

Save the two templates into `docs/way-of-working/`, then paste this.

```text
Describe how this repository's team works today, in docs/way-of-working/. The templates are
way-of-working.md and milestone.md. If one is missing, create it: phases, context factors and a
table of decision, current choice, why and date; and a one-page milestone decision.

1. Read the README, contribution guide, CI and deployment configuration, test setup and recent
   git history.
2. Fill the choices table only with what files show, and cite the file in the "why" column. Where
   nothing shows a choice, write TODO.
3. Do not recommend new practices and do not use framework jargon for what you find.
4. Change no file outside docs/way-of-working/. Do not ask questions. End with the TODO rows.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: milestone.md

```markdown
# Milestone decision: (name)

**Date:**
**Who decides:**

1. What did this milestone ask us to show?
2. What can we show? Link to the running software, test results or agreement.
3. What are the largest remaining risks?

**Decision:** continue / change course / stop

**What changes because of it:**
```

### File: way-of-working.md

```markdown
# Our way of working

## Life cycle

| Phase | Ends with milestone | Planned date |
|---|---|---|
| Inception | Stakeholder consensus | |
| Construction, early | Proven architecture (shown with working code) | |
| Construction | Project viability | |
| Construction, end | Sufficient functionality | |
| Transition | Production ready | |

**Current phase:**

## Factors that apply to us

Team size / geography / organization / compliance / domain / technical complexity:

## Choices

| Decision | What we do now | Why | Since |
|---|---|---|---|
| How we agree what to build | | | |
| How we plan the next piece | | | |
| How we design and record design | | | |
| How we test | | | |
| How we review changes | | | |
| How we release | | | |
| How we improve this table | | | |

## Changes

| Date | Decision | From | To | Reason |
|---|---|---|---|---|
| | | | | |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
