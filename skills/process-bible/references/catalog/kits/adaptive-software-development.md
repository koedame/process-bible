# Start Adaptive Software Development

A short mission, time-boxed cycles with objectives and a customer review that ends each one with a new plan.

This page as Markdown: https://process-bible.koeda.me/start/adaptive-software-development.md

This kit runs one project with [Adaptive Software Development](../processes/adaptive-software-development.md). The sources for what it says about the method are cited on that page. A 2002 review says the method offers little basis for adoption on its own, so the steps below are a small version that you fill out with other practices.

## Before you start

**Our reading:** do not start until these hold.

- The project has a purpose and an end, and much about it is still uncertain.
- Customers or users can attend a review at the end of each cycle.
- The people who pay accept that the plan will change after a review.
- The team has, or will take from elsewhere, its daily engineering practices.

## Smallest version

**Our reading:** a written mission, a fixed end date, cycles with their own objectives, a review with customers at the end of each, and a replan that may change the mission.

## First day

**Our reading:** this order ends with the first cycle planned.

1. Write the [mission](adaptive-software-development.md#file-missionmd): what the product is for and what must be true at the end.
2. Fix the end date. Then choose the number of cycles and their length. Start with four weeks, the short end of the range a 2002 review gives as typical.
3. Give each cycle one objective and assign components to it, the riskiest early, in the [cycle plan](adaptive-software-development.md#file-cycle-planmd).
4. Invite customers to the review at the end of the first cycle.
5. Choose the practices for daily work, testing for one, from a method such as [Extreme Programming](../processes/extreme-programming.md).

## First two weeks

A cycle of four weeks does not end in this time.

**Our reading:** use the two weeks like this.

1. Build the riskiest components first, side by side where they do not block each other.
2. Keep something a customer can try from the end of the first week.
3. Note what surprised you as it happens, in the [cycle review](adaptive-software-development.md#file-cycle-reviewmd).
4. Halfway through, show the working software to one customer and write down the reaction.

At the end of the cycle, hold the review with customers, then replan the remaining cycles and change the mission if it was wrong.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Mission](adaptive-software-development.md#file-missionmd): the purpose, the end and what is outside it.
- [Cycle plan](adaptive-software-development.md#file-cycle-planmd): the cycles, their objectives and components.
- [Cycle review](adaptive-software-development.md#file-cycle-reviewmd): what was shown, what was learned and what changes.

## Signs it is working, signs it is not

**Our reading:** check these after the second review.

| Working | Not working |
|---|---|
| A review changes the next cycle's objective or components | The review reports distance from the plan and changes nothing |
| A component can be tried well before the cycle ends | Nothing can be shown until the last week |
| Customers try the software | The team judges its own demo |
| Two team members give the same purpose for the project | Their answers differ |

## What to add next

**Our reading:** add one when its problem appears.

- **Releasing is unclear:** write your release steps. A 2002 review says the method does not set out the final quality assurance and release stage.
- **Roles are unclear:** name who sponsors the project and who decides scope. The same review says very few roles are listed.
- **Cycles slip:** shorten them before you add planning.

## Hand it to your agent

Save the three templates into `docs/asd/` in your repository, then paste this to your coding agent. Keep the filled cycle reviews where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
Set up Adaptive Software Development working files for this repository. The
templates are in docs/asd/: mission.md, cycle-plan.md and cycle-review.md. If one
is missing, create it: the purpose, what must be true at the end and what is out
of scope; a table of cycles with dates, objective, components and risk; a review
record with what was shown, what was learned and what changes.

1. Read the README, any plan, roadmap, TODO or issue files.
2. Draft mission.md from what the files state, and mark it "draft, to confirm".
3. In cycle-plan.md propose cycles with one objective each and put the riskiest
   components first. Say for each risk why you think so. Leave dates, the end
   date and owners as TODO.
4. Leave cycle-review.md empty. It is filled in at the review.
5. Do not ask me questions and do not invent dates, people or customers. End with
   a list of what a person has to decide, including who attends the review.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: cycle-plan.md

```markdown
# Cycle plan

This is a speculation. Revise it after every review.

| Cycle | Ends on (review) | Objective, one sentence | Components | Biggest uncertainty |
|---|---|---|---|---|
| 1 | TODO | TODO | TODO | TODO |
| 2 | TODO | TODO | TODO | TODO |
| 3 | TODO | TODO | TODO | TODO |
| Final QA and release | TODO | | | |
```

### File: cycle-review.md

```markdown
# Cycle review

Cycle: TODO
Customers present: TODO

## Before the cycle, we expected each component to

- TODO

## What customers tried, and what they did and said

- TODO

## What we learned

- About the product:
- About how we worked:
- What surprised us:

## What changes

- Next cycle's objective:
- Components added, moved or dropped:
- Does the mission still hold? yes / change it to:
```

### File: mission.md

```markdown
# Mission

The product is for: TODO
At the end it must be true that: TODO
It is not for: TODO
End date: TODO
Sponsor: TODO

Change this page when a review shows it is wrong, and note why below.

| Date | What changed | Why |
|---|---|---|
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
