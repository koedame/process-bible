# Start ITIL-style service management

Record incidents and problems, and give each kind of change a named authority, a window and a way back.

This page as Markdown: https://process-bible.koeda.me/start/itil.md

This kit takes a first slice of [ITIL](../processes/itil.md): incidents, problems and changes. It follows a Cabinet Office guide written in ITIL's language and DORA's research on change approval, both cited on that page. It is not taken from the ITIL books and does not cover the latest edition.

## Before you start

- One service with users who can be told whom to contact.
- Support from senior management. A review cites a study that calls it the most important requirement for success.
- **Our reading:** if a contract or an auditor names an ITIL edition, work from that edition's own publications.

## Smallest version

**Our reading:** one contact point, one record of incidents and problems, and a written rule for who authorizes each kind of change.

The guide treats an incident as an unplanned service event. It becomes a problem when it cannot be fixed at once or is likely to recur.

## First day

**Our reading:** this order gets the records in use.

1. Publish one way for users to report a fault, and say what response they can expect.
2. Start [the incident and problem log](itil/incident-problem-log.csv) with the faults still open.
3. Fill in [who authorizes changes](itil.md#file-change-authoritymd). The guide normally gives each change a named authority and owner.
4. Try [the change record](itil.md#file-change-recordmd) on the next change already planned, with its window and back-out plan.
5. Say who takes an emergency change. The guide lets the owner proceed without authorization, while doing everything possible to inform those affected.

## First two weeks

**Our reading:** work through these in order.

1. Log every incident. Open a problem for those that were not fixed at once or are likely to recur.
2. Give each problem an owner who finds the root cause or shows that it is not your own.
3. Meet for half an hour a week on open problems and coming changes.
4. Have a peer review routine changes inside the team, with automated tests, so that few need an outside approver, as DORA advises.
5. Start recording change lead time and change fail rate, which DORA uses to improve the process.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Incident and problem log](itil/incident-problem-log.csv): one row per incident or problem.
- [Change record](itil.md#file-change-recordmd): what, who authorized, when and how to go back.
- [Who authorizes changes](itil.md#file-change-authoritymd): routine, normal and emergency changes.

## Signs it is working, signs it is not

**Our reading:** check these after two months.

| Working | Not working |
|---|---|
| Users use the one contact point | They call someone they know in IT |
| Problems get causes and close | The same incident is logged again and again |
| Routine changes go out the same day | Changes wait for a weekly meeting |
| Records are used to decide something | Records are filled in afterwards for the audit |

## What to add next

**Our reading:** add one practice at a time, when a record shows the need.

- Forecast capacity, which the guide also covers.
- Agree written service levels with the people who depend on the service.
- Review serious incidents with a [blameless postmortem](blameless-postmortem.md).

## Hand it to your agent

Save the three templates into `docs/service/` in your repository, then paste this to your coding agent. If other people can read the repository, keep the filled log and change records in a private place, because they name people and list faults that are still open.

```text
Set up service management records for this repository. The templates are in
docs/service/: incident-problem-log.csv, change-record.md and
change-authority.md. If one is missing, create it: a log of incidents and
problems; a change record with authority, owner, window and back-out plan; rules
for who authorizes routine, normal and emergency changes.

1. Read the README, CI and deployment files, review settings kept in the
   repository and the git log.
2. Create docs/service/changes-today.md: how a change reaches production as the
   repository shows it, which checks run, how to roll back, and "not found" for
   what you cannot see.
3. In change-authority.md, list as candidates for routine changes only kinds of
   change that automated checks cover, with the file that shows the check. Mark
   them "proposed". Leave names, windows and service levels as TODO.
4. Change no configuration and do not add an approval step.
5. Do not ask me questions. End with a list of what a person has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: change-authority.md

```markdown
# Who authorizes changes

| Kind | Examples | Authority | Checks before it goes | Notice |
|---|---|---|---|---|
| Routine: done often, low risk, easy to undo | TODO | a peer in the team | automated tests and review | recorded after |
| Normal: anything else | TODO | TODO named person | review, test, back-out plan | TODO days before |
| Emergency: waiting would cause more harm | TODO | the change owner may act | back-out plan if possible | tell those affected at once, record after |

Look at this table again every TODO months. Move a normal change to routine when it has gone well TODO times.
```

### File: change-record.md

```markdown
# Change: TODO number and title

- Kind: routine / normal / emergency
- Owner:
- Authorized by, and when:
- Window:

## What changes and why

## Who is affected, and who has been told

## How we know it worked

## Back-out plan

Steps, and the point at which we use them:

## Result

- Done / backed out / failed:
- Time from commit or request to production:
- Incidents caused:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
