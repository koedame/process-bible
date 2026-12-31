# Starting platform engineering

One capability that several teams need often, documented and then self-service, built with a few of those teams.

This page as Markdown: https://process-bible.koeda.me/start/platform-engineering.md

This kit starts [platform engineering](../processes/platform-engineering.md) with one capability and two or three teams. What it takes from the CNCF white paper, the maturity model and DORA is cited on that page.

## Before you start

- Several product teams that need some of the same things. The white paper says benefits accrue in part because a few platform teams serve many product teams.
- Money and people for the platform that last past the first version. The white paper warns that leaders may see it as an infrastructure expense and limit its funding, which leads to poor implementation.

**Our reading:** you also need these two.

- One person who acts as the platform's product manager, even part-time.
- A team that volunteers to try it. With a single product team, skip this kit and fix that team's own delivery.

## Smallest version

The white paper notes that the thinnest viable platform can be a wiki page that links to procedures. **Our reading:** keep these four.

- One capability that several teams need often.
- A documented path for it that a developer can follow without asking.
- Freedom for a team to do it another way.
- A count of who uses it and what they say.

## First day

**Our reading:** one day is enough to choose what to build, and no code is written.

1. Name the product manager.
2. Talk to one developer in each of two or three teams with the [interview sheet](platform-engineering.md#file-developer-interviewmd).
3. List the tasks they named. Pick one that is needed often and does not set the teams' products apart, as the white paper advises. A build pipeline or a database is an example.
4. Start the [platform page](platform-engineering.md#file-platform-pagemd) with that task and with today's way of doing it.
5. Ask the volunteering teams to try the path within two weeks.

## First two weeks

**Our reading:** work in this order.

1. Record today's numbers in the [measures sheet](platform-engineering.md#file-measuresmd), such as how long a request for this task takes.
2. Write the [golden path](platform-engineering.md#file-golden-pathmd): a template with documentation for the task.
3. Watch a developer from a volunteering team follow it. Do not help. Note every place they stop.
4. Fix those places. Automate the step that made them wait for a person.
5. Show what changed to the teams and ask what to do next, or whether to stop.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Developer interview sheet](platform-engineering.md#file-developer-interviewmd): questions about the last time, not about wishes.
- [Platform page](platform-engineering.md#file-platform-pagemd): the thinnest platform, one page that lists what exists and how to get it.
- [Golden path](platform-engineering.md#file-golden-pathmd): one common task from start to checked result.
- [Measures sheet](platform-engineering.md#file-measuresmd): adoption, retention, satisfaction, waiting time and delivery.

## Signs it is working, signs it is not

**Our reading:** check these after the second team has used the path.

| Working | Not working |
|---|---|
| A developer finishes the task without opening a ticket | The platform team does the task for them on request |
| A team that was not told to use it asks for it | Use is required by order, and teams work around it |
| Developers report problems to the platform team | They copy the template and never come back |
| The next capability comes from a user's request | It comes from the platform team's wish list |

DORA says platform work often follows a J-curve: organizations may see early gains, then a dip as complexity grows, before recovery. Its summary of the 2024 report also says a platform can lead to lower change stability and throughput, so keep measuring delivery.

## What to add next

**Our reading:** add a second capability only after the first is used without help.

- **Teams cannot tell what happened to a request:** show the status and the result of each task. In DORA's 2025 data this capability correlated most with a good user experience.
- **Copied templates drift apart:** decide how a central change reaches the copies.
- **You need a view of the whole:** rate yourselves on the maturity model's five aspects: investment, adoption, interfaces, operations and measurement.

## Hand it to your agent

Copy the four templates into `platform/` in a repository that the platform team owns. Put a repository that already does the chosen task next to it, and fill in the two lines at the end of the text. Keep the filled interview notes where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
Draft the first golden path for our internal platform. The templates are in
platform/: developer-interview.md, platform-page.md, golden-path.md and
measures.md. If one is missing, say so and stop.

1. Read the example repository named below: README, build and CI configuration,
   deployment files and scripts. Do not change it.
2. Copy golden-path.md to platform/paths/<task>.md and fill it for the task named
   below. Use only commands and files that exist in the example. Cite the file
   for each step. Write TODO where a step needs a person or a screen that the
   repository does not show.
3. In platform-page.md, add one entry for this task and link the path.
4. In measures.md, fill in how each number could be collected. Leave the values
   empty.
5. Do not create cloud resources, change settings or call remote services. Do not
   invent interview answers, users or numbers. Do not ask me questions. End with
   a list of the steps that still need a person, which are the candidates for
   self-service.

The task:
The example repository:
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: developer-interview.md

```markdown
# Developer interview, 30 minutes

- Team:
- Date:

Ask about what happened, and write their words.

1. What did you last need before you could ship something, beyond your own code?
2. How did you get it? Who did you ask, and how long did you wait?
3. What did you do while you waited?
4. How often does this come up?
5. What have you built yourselves to get around it?
6. Which part of it is special to your product?

## Tasks they named

| Task | How often | How long it takes today | Special to this team? |
|---|---|---|---|
```

### File: golden-path.md

```markdown
# Golden path: <task>

- For:
- Result when you are done:
- Time it should take:
- Owner of this page:

## Before you start

Access, tools and versions you need.

## Steps

Each step gives a command or a screen, and what you should see.

1.

## Check that it worked

One command or screen that proves the result.

## Undo

How to remove what the steps created.

## When you should not use this path

## If you get stuck

Where to ask. The owner adds the answer to this page.
```

### File: measures.md

```markdown
# Measures

| Measure | How we collect it | Start | Now |
|---|---|---|---|
| Teams using the path (adoption) | | | |
| Teams still using it after two months (retention) | | | |
| User satisfaction, asked the same way each time | | | |
| Time from asking to having what was asked for | | | |
| Delivery: how often the teams deploy | | | |
| Delivery: share of changes that cause a failure | | | |
```

### File: platform-page.md

```markdown
# Our platform

What you can get here without asking, and what you still have to ask for. Using it is your team's choice.

Product manager:
Where to report a problem or ask for something:

## Self-service

| You need | Follow | Time it takes | Last checked |
|---|---|---|---|

## Still by request

| You need | Ask | Usual wait |
|---|---|---|

## What we are working on next, and why
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
