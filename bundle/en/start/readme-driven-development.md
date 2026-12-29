---
type: Starter Kit
title: Start with the README
description: Write the introduction and a usage example first, show it to one likely user, then write the code to match.
x-pb-id: readme-driven-development
x-pb-process: readme-driven-development
x-pb-reviewed: 2026-12-27
---
This kit applies [Readme Driven Development](../processes/readme-driven-development.md) to one new library, tool or feature. Tom Preston-Werner's 2010 post and one later account are cited on that page.

## Before you start

**Our reading:** use the kit when you have these.

- Something with users who call it: a command, an API or a screen.
- No code yet, or a part new enough that its interface can still change.
- One person who would use it and will read a page.

## Smallest version

Preston-Werner asks for the README before any code or tests, as the introduction a user reads. **Our reading:** what it is, how to install it and one example of use.

## First day

**Our reading:** this order ends the day with a README someone else has read.

1. Copy the [README template](readme-driven-development/README.md) into the new project.
2. Write the first paragraph and the example of use. Type the commands or calls as you wish they worked, with the output a user would see.
3. Mark at the top that nothing is built yet.
4. Ask a likely user to read it, using the [reading questions](readme-driven-development/reader-questions.md).
5. Rewrite what they misread, then commit the README on its own.

## First two weeks

Step 1 is Preston-Werner's point. Steps 3 and 4 are our reading, and so is the early test in step 2.

1. Let others start on the parts that will connect to the interface.
2. Write code and tests toward the examples, and turn the main example into a test early.
3. When the design changes, change the README in the same pull request, before the code.
4. Before the first release, run every example as written and remove the "not built yet" line.

## Templates

- [README](readme-driven-development/README.md)
- [Reading questions](readme-driven-development/reader-questions.md)

## Signs it is working, signs it is not

**Our reading:** check at the first release.

| Working | Not working |
|---|---|
| A reader's question changed an interface before it was coded | The README was written after the code |
| The examples run as written | The examples no longer run |
| Another person built against the README | It grew into a specification nobody finishes |
| A new user gets a result from the page alone | It praises the software and shows no call |

## What to add next

**Our reading:** consider these next.

- A test in CI that runs the examples, so that they cannot drift unnoticed.
- A [design document](../processes/design-docs.md) for what one introductory file cannot hold.
- A way to hear from users whether they want it, which a README does not check.

## Hand it to your agent

Copy the two templates into the new project, replace the text in angle brackets below, then paste it to your coding agent.

```text
I am starting with the README, before any code. The project: <what it does and for whom, in
two or three sentences>. README.md in this folder is a template; reader-questions.md lists
what a first reader should be able to answer. If they are missing, a README needs: what it is,
a "not built yet" line, install, a usage example with output, errors a user will meet.

1. Fill README.md from my description. Write no code and no tests.
2. Show the main use as commands or calls with the output the user would see.
3. Where my description does not settle a name, an option or a behaviour, choose one, and
   list each such choice at the end so that I can change it.
4. Keep the "not built yet" line. Claim no feature, benchmark or license that I did not give.
5. Do not ask me questions. End with the list of choices you made.
```
