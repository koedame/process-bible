# Start with the README

Write the introduction and a usage example first, show it to one likely user, then write the code to match.

This page as Markdown: https://process-bible.koeda.me/start/readme-driven-development.md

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

1. Copy the [README template](readme-driven-development.md#file-readmemd) into the new project.
2. Write the first paragraph and the example of use. Type the commands or calls as you wish they worked, with the output a user would see.
3. Mark at the top that nothing is built yet.
4. Ask a likely user to read it, using the [reading questions](readme-driven-development.md#file-reader-questionsmd).
5. Rewrite what they misread, then commit the README on its own.

## First two weeks

Step 1 is Preston-Werner's point. Steps 3 and 4 are our reading, and so is the early test in step 2.

1. Let others start on the parts that will connect to the interface.
2. Write code and tests toward the examples, and turn the main example into a test early.
3. When the design changes, change the README in the same pull request, before the code.
4. Before the first release, run every example as written and remove the "not built yet" line.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [README](readme-driven-development.md#file-readmemd)
- [Reading questions](readme-driven-development.md#file-reader-questionsmd)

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

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: README.md

````markdown
# <name>

> Not built yet. This page describes what we intend to build.

<One paragraph: what it does, for whom, and when they would reach for it.>

## Install

```sh
<the one command a user would type>
```

## Use

```sh
<the most common task, as a command or a few lines of code>
```

```text
<what the user sees>
```

## Options

| Option | What it does | Default |
|---|---|---|
| | | |

## When it fails

<The two or three errors a user is likely to meet, the message shown and what to do.>

## What it does not do

<Things a reader might expect and will not get.>
````

### File: reader-questions.md

```markdown
# Ask a first reader

Let them read alone, then ask:

1. What is this for, in your own words?
2. What would you type first?
3. What do you expect to see?
4. What did you want to do that the page does not show?
5. Which word or option did you have to guess at?

Write down their answers as they say them. Where an answer differs from what you meant,
change the page, not their mind.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
