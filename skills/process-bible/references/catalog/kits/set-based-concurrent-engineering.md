# Start set-based concurrent engineering

A pilot that keeps several designs open for one decision, and removes them on evidence at dated integration events.

This page as Markdown: https://process-bible.koeda.me/start/set-based-concurrent-engineering.md

This kit is for a pilot on one product or subsystem. The [set-based concurrent engineering page](../processes/set-based-concurrent-engineering.md) has the reasons and the sources.

## Before you start

- A design decision that is costly to reverse and that you cannot yet settle on facts. **Our reading:** if the answer is obvious and the schedule is tight, do not use this.
- A team that has some say over the specifications. The study behind the page found it a hard barrier when the team does not.
- Managers who accept that the pilot pays for parallel work. In that study, participants reported slightly higher development cost and longer lead time.

## Smallest version

**Our reading:** one decision, at least two designs that are really different, broad targets for the key specifications, one dated event where designs are compared, and a written reason for every design removed. Keeping one design and calling the others "backup ideas" nobody works on is not this.

## First day

**Our reading:** this order gets a core team to a filled set of options in one day.

1. Name the core team: the managers and engineers willing to try it.
2. Write the decision and its owner at the top of the [set sheet](set-based-concurrent-engineering.md#file-set-sheetmd).
3. Set a broad target for the few most important specifications. Leave the rest unconstrained.
4. List the candidate designs. Include one low-risk design.
5. For each design, write what you do not know and which test, simulation or calculation would show it cannot work.
6. Put the first integration event in the calendar.

## First two weeks

1. Run the cheapest checks first, on the designs most likely to fail them.
2. Share unfinished designs with the people who own the neighboring parts. The study found designers were not used to this.
3. Hold the integration event with the [run sheet](set-based-concurrent-engineering.md#file-integration-eventmd). Look for the region where the feasible designs of the parts overlap.
4. Remove designs only for tangible reasons, and write each one in the [removal log](set-based-concurrent-engineering.md#file-removal-logmd).
5. **Our reading:** if nothing could be removed, change the checks before the next event.
6. Wait before you write a new formal process.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Set sheet](set-based-concurrent-engineering.md#file-set-sheetmd): targets, designs and open questions.
- [Integration event run sheet](set-based-concurrent-engineering.md#file-integration-eventmd): what to bring and what to decide.
- [Removal log](set-based-concurrent-engineering.md#file-removal-logmd): each removed design and the fact that removed it.

## Signs it is working, signs it is not

**Our reading:** check these after the second integration event.

| Working | Not working |
|---|---|
| Each removal names a test, figure or constraint | Designs vanish because someone prefers another |
| Work on a removed design stops | Every design is built in full |
| Neighboring parts change their ranges after seeing each other | Designs are shown only when finished |
| The low-risk design is still in the set | The team has one favorite and no fallback |

## What to add next

- **Our reading:** record what each removal taught, where the next project will look. No firm in the study set up such a routine.
- Draw trade-off curves for the specifications that pull against each other.
- The page relates the approach to [Lean](../processes/lean.md) and to the [Stage-Gate®](../processes/stage-gate.md) process.

## Hand it to your agent

Save the three templates into `docs/sbce/` in your repository, fill in the decision at the top of the set sheet, then paste this to your coding agent.

```text
Set up a set-based design record for one decision in this repository. The templates are in docs/sbce/: set-sheet.md (decision, targets, designs, open questions), integration-event.md (run sheet) and removal-log.md (removed design, fact, evidence, date). If one is missing, create it with those contents.

1. Read the README, the design documents and the code that the decision touches. The decision is at the top of set-sheet.md. If it is still TODO, pick no decision: list up to three open design decisions you found and stop after step 5.
2. In set-sheet.md, list two or more designs that differ in approach, one of them low-risk. Mark each "proposed". Name the files each would change.
3. For each design, write what is unknown and the cheapest check that could show it cannot work.
4. Write targets only where the repository states them, and cite the file. Otherwise write TODO. Do not invent numbers, dates or people.
5. Leave removal-log.md empty. Do not remove or rank any design, and do not change code.
6. Do not ask me questions. End with a list of what the team has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: integration-event.md

```markdown
# Integration event

Date: TODO
Decision: TODO

## Bring

- The set sheet, up to date
- Results of the checks, including unfinished ones
- From each neighboring part, the range of designs it can accept

## Run

1. For each design, say what was learned since the last event.
2. Mark where the feasible ranges of the parts overlap, and where they do not.
3. Name designs that a fact now rules out. Write each in the removal log.
4. Check that a low-risk design is still open.
5. For each open design, agree the next check, who does it and by when.

This is not a status report. If no design can be removed, say which check is missing.
```

### File: removal-log.md

```markdown
# Removal log

| Date | Design removed | Fact that rules it out | Evidence (test, simulation, calculation) | What would reopen it |
|---|---|---|---|---|
```

### File: set-sheet.md

```markdown
# Set sheet

Decision: TODO
Decision owner: TODO
Next integration event: TODO

## Targets

Keep them broad. Add a row only for a specification that can remove a design.

| Specification | Acceptable range | Source of the range |
|---|---|---|
| TODO | TODO | TODO |

## Designs

| Design | Approach | Low-risk? | Unknown | Check that could rule it out | Who | Status |
|---|---|---|---|---|---|---|
| A | TODO | yes | TODO | TODO | TODO | open |
| B | TODO | no | TODO | TODO | TODO | open |

Status is "open" or "removed". A removed design gets a line in the removal log.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
