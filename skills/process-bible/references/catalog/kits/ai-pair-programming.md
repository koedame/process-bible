# Start AI pair programming

Small rounds with an assistant, each one discussed, read, tested and committed or thrown away.

This page as Markdown: https://process-bible.koeda.me/start/ai-pair-programming.md

This kit sets up [AI pair programming](../processes/ai-pair-programming.md) for one developer in one repository. The process page gives the sources.

## Before you start

**Our reading:** start with all three.

- A repository under version control with a clean working tree.
- Tests that already run.
- An assistant that you are allowed to use on this code.

## Smallest version

**Our reading:** say what you want, let the assistant propose one small change, understand it, check it, then keep or discard it. GitHub's guidance asks you to understand, review and test a suggestion before you use it.

## First day

**Our reading:** this fits in an afternoon.

1. Copy [session.md](ai-pair-programming.md#file-sessionmd) and write the goal and the first small step.
2. Talk about the approach before any file changes. Aider has an ask mode for this.
3. Give the assistant only the files that matter, as Aider's tips advise.
4. After each change, go through [before-commit.md](ai-pair-programming.md#file-before-commitmd).
5. Commit what you keep, discard the rest.
6. At the end, note what helped and what cost time.

## First two weeks

**Our reading** applies to each sentence in these steps that does not rest on a named source.

1. Try test-first: write a descriptive test, see it fail correctly, then let the assistant help make it pass. A Thoughtworks team reports this with Copilot.
2. The same team found the assistant limited in refactoring beyond a single method or function. Do that part yourself.
3. When it gets stuck, Aider's tips suggest starting fresh, or writing the next step yourself.
4. Keep human code review, and keep pairing with people where knowledge has to spread.
5. Measure some tasks with and without it. In a 2025 trial, experienced developers in codebases they knew took 19% longer with AI allowed, while believing they were faster.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [session.md](ai-pair-programming.md#file-sessionmd): goal, small steps and notes for one session.
- [before-commit.md](ai-pair-programming.md#file-before-commitmd): what to check before keeping a change.

## Signs it is working, signs it is not

**Our reading:** check weekly.

| Working | Not working |
|---|---|
| You can explain every committed change | You commit what you have not read |
| Changes are small enough to revert alone | One request rewrites many files |
| You reject some proposals | You accept whatever passes |
| Causes get fixed | Symptoms get patched, such as raising a limit |

## What to add next

**Our reading:** add linters, type checks and security scanning to what runs on each change, since an assistant can produce insecure code that looks fine. For a repeated mistake, see [harness engineering](../processes/harness-engineering.md).

## Hand it to your agent

Paste this at the start of a session, with the goal in the last line.

```text
Pair with me on the goal in my last line.

1. First create docs/pairing/session.md with the headings Goal, Steps and Notes, and
   docs/pairing/before-commit.md with a checklist: I can explain the change, tests pass,
   no unrelated files changed, no secrets or unchecked input added, the cause is fixed.
2. Read the repository and write three to six small steps under Steps. Each step must be
   small enough to review in a few minutes and must name how to check it.
3. Do not change any source file yet. Stop and show me the steps.
4. After I agree, do one step at a time, run the check, show the diff and wait. Do not
   commit unless I say so.

The goal:
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: before-commit.md

```markdown
# Before keeping a change

- [ ] I can explain what every changed line does.
- [ ] The tests and lint checks pass, and I saw the output.
- [ ] No file changed that the step did not need.
- [ ] No secret, unchecked input or weakened permission was added.
- [ ] It fixes the cause, not only the message.
- [ ] No test was deleted or loosened to get a pass.
```

### File: session.md

```markdown
# Pairing session

## Goal

(one sentence)

## Steps

Each step is small enough to read in a few minutes.

- [ ] (step) — check: (command or action)

## Notes

What helped, what cost time, what the assistant got wrong.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
