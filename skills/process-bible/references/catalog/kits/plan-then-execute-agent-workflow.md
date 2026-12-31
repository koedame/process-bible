# Starting plan-then-execute

A request, a plan you correct and a short check before the agent may change files.

This page as Markdown: https://process-bible.koeda.me/start/plan-then-execute-agent-workflow.md

This kit adds a planning gate to your next change made with a coding agent. The [plan-then-execute page](../processes/plan-then-execute-agent-workflow.md) cites the tool documentation and the accounts behind it.

## Before you start

- A coding agent that can read the repository. Claude Code documents a plan mode, and GitHub documents research, a plan and iteration for its Copilot cloud agent.
- A change you want to see before it happens.

**Our reading:** commit or set aside other work first, and skip the gate for an edit you could describe in one sentence.

## Smallest version

Ask for a plan, correct it until it matches your intent, then let the agent make the change and review the diff. **Our reading:** without the correction, the plan is only a longer prompt.

## First day

**Our reading:** use one change of an hour or two.

1. Write the [request](plan-then-execute-agent-workflow.md#file-requestmd).
2. Turn on your tool's plan mode. If it has none, say "Do not change any file until I approve the plan".
3. Ask about the part of the code you will change, and check one answer in the file yourself.
4. Ask for a plan in the shape of [plan.md](plan-then-execute-agent-workflow.md#file-planmd).
5. Go through the [plan check](plan-then-execute-agent-workflow.md#file-plan-checkmd) and ask for changes until it passes.
6. Approve, let the agent implement, run the tests after each step and read the diff.

## First two weeks

**Our reading:** build the habit before adjusting the templates.

1. Use the gate on every change that touches more than one file.
2. Note what you corrected in each plan. When a correction repeats, put it in the agent's instruction file.
3. For a large task, cut the plan into steps that can each be tested.
4. When the work leaves the plan, stop, and revise the plan before going on.
5. Drop template headings that never changed a decision.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Request](plan-then-execute-agent-workflow.md#file-requestmd): what you want and the limits.
- [Plan](plan-then-execute-agent-workflow.md#file-planmd): the shape to ask for.
- [Plan check](plan-then-execute-agent-workflow.md#file-plan-checkmd): what to verify before approving.

## Signs it is working, signs it is not

**Our reading:** check after five changes.

| Working | Not working |
|---|---|
| You changed something in most plans | Every plan is approved as written |
| The diff holds what the plan listed | Surprise files appear |
| Wrong assumptions surface before edits | They surface in review |
| Plans fit on one screen | You stop reading halfway |

Harper Reed reports that he still often gets ahead of himself and loses track, even with a plan.

## What to add next

**Our reading:** choose by what went wrong.

- **The plan misread the code:** write research down first, as in [Research-Plan-Implement](../processes/research-plan-implement.md).
- **The intent keeps getting lost between changes:** try [spec-driven development](../processes/spec-driven-development.md) on one feature.
- **Several people need the plan:** put it in the pull request. Reed writes that his flow is not easy to use as a team.

## Hand it to your agent

Copy the three templates into `docs/agent/`. Write your change in the last line, then paste this.

```text
Plan one change. Do not implement it. The templates are in docs/agent/:
request.md, plan.md and plan-check.md. If one is missing, say so and stop.

1. Read the code that the change in my last line touches, and its tests.
2. Write docs/agent/current-plan.md in the shape of plan.md. Name real files and
   the command that checks each step. Mark anything you did not verify as
   "assumed".
3. Check your plan against plan-check.md and fix what fails. Do not tick the boxes
   for me.
4. Create or change no other file.
5. Do not ask me questions in chat; put them under open questions in the plan.

The change:
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: plan-check.md

```markdown
# Before approving

- [ ] It solves what I asked, not a neighboring problem.
- [ ] I opened one file it names, and the description is right.
- [ ] Every step has a check.
- [ ] It changes nothing I said must not change.
- [ ] Open questions are answered.
- [ ] I could tell during the work that it had left the plan.
```

### File: plan.md

```markdown
# Plan: <change>

## What I understood

Two or three sentences.

## How it works today

With file names. Mark what was assumed and not read.

## Steps

| Step | Files | Check after the step |
|---|---|---|

## Not doing

## Open questions
```

### File: request.md

```markdown
# Request

- What should be different afterwards:
- Why:
- Must not change:
- How I will check it:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
