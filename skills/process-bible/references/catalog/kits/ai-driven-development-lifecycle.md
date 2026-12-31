# Start the AI-Driven Development Lifecycle

One piece of work run through the proposer's workflow, with a written check at each gate and a baseline to compare against.

This page as Markdown: https://process-bible.koeda.me/start/ai-driven-development-lifecycle.md

This kit tries the [AI-Driven Development Lifecycle](../processes/ai-driven-development-lifecycle.md) (AI-DLC) on one piece of work. The sources for what it says about the method are cited on that page. The record there comes almost entirely from the proposer.

## Before you start

**Our reading:** do not start until these hold.

- Your coding tool is one that the [AWS repository](https://github.com/awslabs/aidlc-workflows) supports.
- A person has time to read each document before approving it.
- You may run third-party workflow files in this repository. Read them first.
- There is a piece of work with a clear end, small enough to finish in days.

## Smallest version

**Our reading:** the proposer's workflow with a light profile, one piece of work, a person who reads and approves at each gate, and the decision log kept with the code.

## First day

**Our reading:** this order starts the first piece of work.

1. Write how you work today into the [baseline](ai-driven-development-lifecycle.md#file-baselinemd): lead time and defects for a few recent changes of similar size.
2. Read the repository's current instructions and install the workflow as they say. Commit the files on their own, so that you can remove them.
3. Choose a workflow profile. The proposer offers 11; take a light one for small work.
4. Name who approves at each gate.
5. Start the work and stop at the first gate. Record it in the [gate review](ai-driven-development-lifecycle.md#file-gate-reviewmd).

## First two weeks

**Our reading:** finish one piece of work before starting a second.

1. At each gate, read the plan and the artifact in full. The v1 README asks you to review them carefully.
2. Reject at least once if something is missing or guessed, and write what was wrong.
3. In Construction, run the software yourself at the first working slice, which the workflow calls a Bolt.
4. Keep routine checkpoints stopping until you have seen what they would let through.
5. After release, add the lead time and the defects to the baseline sheet, and decide whether to continue.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Gate review](ai-driven-development-lifecycle.md#file-gate-reviewmd): what the approver checks and writes down.
- [Baseline](ai-driven-development-lifecycle.md#file-baselinemd): before and after figures.

## Signs it is working, signs it is not

**Our reading:** check these after the first piece of work.

| Working | Not working |
|---|---|
| Approvals sometimes end in changes | Every gate is approved within a minute |
| The documents still match the code after release | They describe an earlier design |
| The agent asks before it decides something that was never said | It fills the gap with a guess |
| The profile fits the size of the work | A small fix goes through the full path |

## What to add next

**Our reading:** add one once the first piece of work has shipped.

- A second person as approver for risky stages.
- A heavier profile for work that needs a trail of decisions, after checking that your auditors accept it.
- Written requirements as the source for tests, as in [Spec-driven development](../processes/spec-driven-development.md).

## Hand it to your agent

Save the two templates into `docs/ai-dlc/` in your repository, then paste this to your coding agent. It prepares the trial and does not install the workflow.

```text
Prepare a trial of the AI-Driven Development Lifecycle (AI-DLC) in this
repository. The templates are in docs/ai-dlc/: gate-review.md and baseline.md.
If one is missing, create it: a checklist for the person who approves a stage,
with verdict and reason; a table of changes with lead time and defects, before
and during the trial.

1. Read the README, the build, test and CI configuration and any agent
   instruction files.
2. Do not install, download or copy any workflow files. A person does that after
   reading them.
3. In baseline.md list up to five recent changes of similar size from the git
   history, with first and last commit dates. Label the column as commit dates,
   not lead time, and leave defects as TODO. If there is no history, leave TODO.
4. In docs/ai-dlc/candidates.md list up to three small pieces of work with a
   clear end, found in the files, each with its source. Do not choose for me.
5. In gate-review.md add the commands that build and test this repository, or
   TODO.
6. Do not change application code. Do not ask me questions. End with a list of
   what a person has to decide: the work, the profile and the approver.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: baseline.md

```markdown
# Baseline

Count a defect if it was found after the change was released, within an agreed period: TODO days.

| Change | Before or trial | Started | Released | Lead time in days | Defects | Hours spent reviewing |
|---|---|---|---|---|---|---|
| TODO | before | | | | | |
```

### File: gate-review.md

```markdown
# Gate review

Stage: TODO
Approver: TODO
Date: TODO

- [ ] I read the whole plan and artifact.
- [ ] Each requirement comes from a person or a file I can point to.
- [ ] Choices the agent made on its own are listed, and I accept them.
- [ ] Nothing that was asked for is missing.
- [ ] From Construction on: I ran it myself, and the build and tests passed. Commands: TODO

Verdict: approve / change / stop

What was wrong or guessed: TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
