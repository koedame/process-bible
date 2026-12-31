# Start a Definition of Done

Write a short list the team can meet today, put it in the pull request, and let a machine check what it can.

This page as Markdown: https://process-bible.koeda.me/start/definition-of-done.md

This kit gives a team its first [Definition of Done](../processes/definition-of-done.md): the quality an item must reach before it counts as done. The sources for what it states are listed on that page.

## Before you start

- A team that can say what it releases, and to whom.
- The Scrum Guide makes an organization's standard the minimum for every [Scrum](scrum.md) Team. If you have one, start from it.
- The guide has teams working on one product define and follow the same list.
- Invite the people who do the work. In one survey, 22% of projects wrote the list without the developers.

## Smallest version

- A written list, every line answerable with yes or no.
- Only lines the team can meet today for every item.
- An item that misses a line is not done.

## First day

Our reading: a first draft of the list, wired into your checks, fits in the first day.

1. In 45 minutes, list what has to be true before you would release any item.
2. Move every line you cannot meet today to a "working toward" list.
3. Reword each line until two people would give the same answer.
4. Start from [the example](definition-of-done.md#file-definition-of-donemd) and delete what does not apply.
5. Put the lines a person checks into [the pull request template](definition-of-done.md#file-pull_request_templatemd). On GitHub it goes in `.github/`.
6. Put the lines a machine checks into `check.sh`, and run it with [the workflow](definition-of-done/done-check.yml).
7. In your host's branch settings, require that check before merging.

## First two weeks

Step 2 applies a Scrum Guide rule: an item that misses the Definition of Done cannot be released or presented at the Sprint Review. The other steps are our reading.

1. Apply the list to every item, including small ones.
2. When an item misses a line, return it to the backlog instead of counting part of it.
3. Write down each line that caused a dispute or was skipped.
4. At the retrospective, fix the wording, and move one "working toward" line up if the team can now meet it.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Definition of Done](definition-of-done.md#file-definition-of-donemd)
- [Pull request template](definition-of-done.md#file-pull_request_templatemd)
- [Check workflow](definition-of-done/done-check.yml) for GitHub Actions; it belongs in `.github/workflows/`.

## Signs it is working, signs it is not

**Our reading:** working:

- "Is it done?" gets a one-word answer.
- Work returns to the backlog now and then, and nobody argues about the rule.

Not working:

- Lines are vague, or people read them differently, two of the frequent problems in a survey of 137 practitioners.
- The list was never updated, as 15 respondents reported for theirs.
- **Our reading:** boxes are ticked without anyone checking.

## What to add next

**Our reading:** add these once the list holds.

- Acceptance criteria per item, because this list says nothing about what one item must do.
- Replace a manual line with an automated check whenever you can.

## Hand it to your agent

Copy the three templates into the root of your repository, then paste the text below. Requiring the check before merging is a setting you make on your host.

```text
This repository holds definition-of-done.md, pull_request_template.md and done-check.yml, a starter
kit for a Definition of Done. Fit them to this repository. Do not ask questions; write down
assumptions instead.

1. Find how this project builds, lints and tests. Write check.sh in the repository root that runs
   what exists and exits non-zero on any failure. Do not add a line that claims a check which does
   not exist. If nothing can be run, make check.sh fail with a message saying what is missing.
2. Move definition-of-done.md to docs/definition-of-done.md, pull_request_template.md to
   .github/pull_request_template.md and done-check.yml to .github/workflows/done-check.yml. Add the
   setup steps the language needs before "sh ./check.sh". If you cannot move a file, write
   the copy, leave the original and tell me.
3. In definition-of-done.md, keep only lines this team can meet today. Move the others under
   "Working toward". Mark each remaining line (machine) or (person). Every (machine) line must be
   run by check.sh.
4. Make the checklist in the pull request template match the (person) lines word for word.
5. Run sh ./check.sh and report the result.
6. Write docs/definition-of-done-setup.md: the settings a person has to make and your assumptions.
Do not change production code.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: definition-of-done.md

```markdown
# Definition of Done

An item is done when every line is true.

- The project builds and all automated tests pass. (machine)
- The change has a test that fails without it, or the pull request says why it cannot. (person)
- Someone other than the author has reviewed it. (person)
- Documentation that users read matches the new behavior. (person)
- It is merged into the main branch. (person)

## Working toward

- Installed and tried in an environment like production.

Last reviewed:
```

### File: pull_request_template.md

```markdown
## What changes and why

## How to check it

## Definition of Done

- [ ] The change has a test that fails without it, or the pull request says why it cannot.
- [ ] Someone other than the author has reviewed it.
- [ ] Documentation that users read matches the new behavior.
- [ ] It is merged into the main branch.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
