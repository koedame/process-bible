# Stage prompts

Start each stage in a new session.

## Research

```text
Research this task and change no code: <task>.
Write thoughts/<task>/research.md in the shape of thoughts/_templates/research.md,
with a file and line for each statement. Then stop.
```

## Plan

```text
Read thoughts/<task>/research.md. Write thoughts/<task>/plan.md in the shape of
thoughts/_templates/plan.md: phases, exact files, and how each phase is verified.
Change no code. Then stop.
```

## Implement

```text
Read thoughts/<task>/plan.md. Do the first phase that is not done, and run its
check. Record the result under Progress in the plan. If the code does not match the
plan, stop and say how. Stop after one phase.
```
