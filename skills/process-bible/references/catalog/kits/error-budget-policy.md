# Start an error budget policy

One indicator, one target and a signed page that says when releases stop and who decides.

This page as Markdown: https://process-bible.koeda.me/start/error-budget-policy.md

This kit writes an [error budget policy](../processes/error-budget-policy.md) for one service. The policy text is our own wording, with thresholds that follow the SRE workbook's example for an invented game service.

## Before you start

The first condition comes from the SRE workbook. The other three are our reading.

- A service level objective that all stakeholders approve. The workbook lists this, and an organization-wide commitment to use the budget, as preconditions.
- A measure of successful and failed requests that has been recording for at least four weeks.
- Releases often enough that stopping them would mean something.
- One named person who settles disputes, senior enough to hold a release.

## Smallest version

One indicator, a target, a window, what stops when the budget is exceeded, what is exempt and who decides. **Our reading:** without the agreement of the people who must obey it, the page is a wish.

## First day

**Our reading:** draft the page today and leave signing for later.

1. Define one indicator of what users experience.
2. Compute the last four weeks with [the budget sheet](error-budget-policy.md#file-budget-sheetmd).
3. Copy [the policy](error-budget-policy.md#file-policymd) and fill in the target, the exemptions and the names.
4. Send it to the product owner, the developers and the people who run the service.

A target of 99.9% over a million requests allows 1,000 failed requests.

## First two weeks

**Our reading:** do these in order.

1. Collect objections and change the target or the rules. The workbook says to iterate until all parties will agree to enforce it.
2. Record the approval date and the next review date in the document.
3. Show the remaining budget where the team looks before releasing.
4. Read the budget once a week and write down what you decided.
5. When an incident uses more than 20% of the four-week budget, hold a postmortem with at least one top-priority action, as the example does.

The Home Depot described reviews of objectives with a budget that stops features named as its next step. **Our reading:** if agreement to stop releases is not there yet, measure and review first.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Policy](error-budget-policy.md#file-policymd): the page people sign.
- [Budget sheet](error-budget-policy.md#file-budget-sheetmd): the arithmetic and the weekly record.

## Signs it is working, signs it is not

**Our reading:** look after the budget has run low once.

| Working | Not working |
|---|---|
| A release was held, or shipped under a written exemption | The policy is waived each time it applies |
| Developers look at the budget before releasing | Only one person knows the number |
| Disputes went to the named person | Each outage restarts the argument |
| The target changed at a review, for a stated reason | The target changes on the day it is missed |

## What to add next

The book says that slowing or rolling back releases as the budget nears zero is more subtle and effective than a simple on/off rule. **Our reading:** add that step after the plain rule has been applied once. The [Site Reliability Engineering kit](site-reliability-engineering.md) adds the measure of operations time.

## Hand it to your agent

Save the two templates into `docs/error-budget/`, then paste this to your coding agent.

```text
Draft an error budget policy for this repository. Work only on files; do not push, do not change deployment or branch settings and do not call any running system.

1. Read the README, the service code, the release and CI configuration and any monitoring files.
2. Write a new file, docs/error-budget/draft-policy.md, from policy.md in that folder, and leave the blank policy unchanged. Fill in the service name. Propose one indicator and name the file that shows what a request or job is. Leave the target, names and dates as TODO.
3. If policy.md is missing, write these sections: Service and target, When the budget is exceeded, Exemptions, Large incidents, Disputes, Approval.
4. In docs/error-budget/gaps.md, say whether the repository records successes and failures today, and what would have to be added. Do not add it.
5. Do not invent numbers or people. Do not ask me questions. End with what the stakeholders have to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: budget-sheet.md

```markdown
# Budget sheet

## Arithmetic

- All events in the window: A
- Failed events in the window: F
- Target: T (for example 0.999)
- Allowed failures: A × (1 − T)
- Budget used: F / allowed failures
- Budget remaining: 1 − budget used

Example: A = 1,000,000 and T = 0.999 allow 1,000 failures. With F = 400, 60% remains.

## Weekly record

| Week ending | A (4 weeks) | F (4 weeks) | Remaining | Decision | Who |
|---|---|---|---|---|---|

## Incidents that used more than 20%

| Date | Share of budget | Postmortem | Top-priority action |
|---|---|---|---|
```

### File: policy.md

```markdown
# Error budget policy: <service>

## Service and target

Indicator: TODO (good events / all events)
Target: TODO %
Window: the last 4 weeks
Budget: (100% minus the target) of all events in the window.

## While the budget remains

Releases follow the normal process.

## When the budget is exceeded

We stop changes and releases until the service is back within its target. The exceptions are fixes for the most urgent issues and security fixes. The team works on reliability.

## Exemptions

We may continue feature work when the budget was spent by:

- a company-wide network problem;
- a failure in another team's service, where that team has already frozen its releases.

Any other exemption is recorded with its reason and the name of who granted it.

## Large incidents

An incident that uses more than 20% of the four-week budget gets a postmortem with at least one top-priority action.

## Disputes

Disagreements about the budget or the required actions go to: TODO (name and role)

## This policy is not a punishment

Its purpose is to let us choose reliability when the data says it is needed.

## Approval

| Role | Name | Date |
|---|---|---|
| Author | | |
| Reviewer | | |
| Product owner | | |
| Developers | | |
| Operations | | |

Next review:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
