# Start an on-call rotation

Agree what may page and how fast to answer, name a primary and a secondary, and count every page.

This page as Markdown: https://process-bible.koeda.me/start/on-call-rotation.md

This kit starts an [on-call rotation](../processes/on-call-rotation.md) for one service. That page has the sources and the reasons.

## Before you start

- A service that needs someone to act outside planned work.
- Enough people. Google's minimum for round-the-clock cover from one site, with a primary and a secondary, is eight engineers. **Our reading:** with fewer, narrow the covered hours and say so to the business.
- **Our reading:** check what your employment terms and local law require for standby and night work before anyone takes a shift.

## Smallest version

**Our reading:** below this line it is whoever happens to notice.

- A written response time, agreed with the business.
- A primary and a secondary for every covered hour.
- A written escalation path.
- A list of which alerts may page.
- A count of pages per shift, with a limit.
- Pay or time off for out-of-hours work.

## First day

**Our reading:** this order leads to a first shift.

1. Fill in [the on-call policy](on-call-rotation.md#file-policymd). For a starting point, Google's typical response times are 5 minutes for user-facing services and 30 minutes for less urgent ones.
2. List every alert that pages today. Turn off paging for those nobody can act on, and keep them visible elsewhere.
3. Put the next eight weeks into [the schedule](on-call-rotation/schedule.csv).
4. Send a test page to the primary, leave it unanswered and see that it reaches the secondary.
5. Check that both can reach the logs, the deployment tool and the runbooks from where they will be.

## First two weeks

**Our reading:** work through these in order.

1. Let new members shadow an experienced one before they hold the pager, as one team in Google's workbook did.
2. Record every page in [the page log](on-call-rotation/page-log.csv).
3. At each change of shift, go through [the handoff](on-call-rotation.md#file-handoffmd).
4. After two shifts, fix or remove the noisiest alert.
5. Compare the pages per shift with your limit. Google allows at most two incidents in a 12-hour shift.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [On-call policy](on-call-rotation.md#file-policymd): response time, paging rules, limits and pay.
- [Schedule](on-call-rotation/schedule.csv): who is primary and secondary each week.
- [Page log](on-call-rotation/page-log.csv): one row per page.
- [Handoff](on-call-rotation.md#file-handoffmd): what the next person needs to know.

## Signs it is working, signs it is not

**Our reading:** check these after one full round of the rotation.

| Working | Not working |
|---|---|
| Pages are answered within the agreed time | The same two people answer whoever is scheduled |
| Each page asks a person to do something | People acknowledge and go back to sleep |
| Pages per shift stay under the limit | Planned work stops in the on-call week |
| Noisy alerts get fixed | The log shows the same alert week after week |

## What to add next

**Our reading:** add one when the log shows the need.

- **Large outages have no leader:** start [incident command](incident-command-system-for-software-incidents.md).
- **Quiet shifts leave people unready:** rehearse with [a role-play](disaster-recovery-testing-and-game-days.md). Google's chapter suggests "Wheel of Misfortune".
- **The same page returns:** review it with a [blameless postmortem](blameless-postmortem.md).

## Hand it to your agent

Save the four templates into `docs/oncall/` in your repository, then paste this to your coding agent.

```text
Set up on-call files for this repository. The templates are in docs/oncall/:
policy.md, schedule.csv, page-log.csv and handoff.md. If one is missing, create
it: response time, what may page, escalation, a page limit and pay; a weekly
schedule with primary and secondary; one row per page; a handoff note.

1. Read the README, monitoring and alerting configuration, deployment files and
   any runbooks.
2. Create docs/oncall/alerts.md: every alert defined in the repository, with its
   file, its condition, whether it says what a person should do, and the runbook
   if there is one. If there are no alert definitions, say so. Do not invent
   alerts or thresholds.
3. Leave names, dates, response times and pay as TODO.
4. Do not change alerting configuration and do not send anything.
5. Do not ask me questions. End with a list of what a person has to decide or set
   up in the paging tool.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: handoff.md

```markdown
# On-call handoff

From: TODO  To: TODO  Date: TODO

- Still open:
- Changes made as workarounds that need undoing:
- Releases or maintenance planned in the coming shift:
- Alerts that were noisy:
- Anything else to watch:

The person taking over replies to confirm that pages now reach them.
```

### File: policy.md

```markdown
# On-call policy: TODO service

## Cover

- Hours covered: TODO
- Shift length and change time: TODO
- Primary answers within: TODO minutes
- If there is no answer after TODO minutes, the page goes to the secondary, then to TODO.

## What may page

An alert pages only when all three are true:

- Users are affected now, or will be soon.
- A person has to act.
- The alert says where to start.

Everything else becomes a ticket or a dashboard.

## Limit

At most TODO incidents per shift. Above that, we reduce the causes before adding features.

## What the primary does

- Answer, then make the service work again. Finding the cause can follow.
- Ask for help early.
- Write each page in the log.

## Pay and rest

- Standby: TODO
- Being paged out of hours: TODO
- Time off after a night page: TODO

## Joining and swapping

- New members shadow for TODO shifts first.
- Swaps are written in the schedule before they start.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
