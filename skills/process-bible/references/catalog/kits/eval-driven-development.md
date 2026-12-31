# Start eval-driven development

Write cases for one behavior, record a baseline, then compare every change case by case.

This page as Markdown: https://process-bible.koeda.me/start/eval-driven-development.md

This kit sets up a first eval for one behavior of a system built on a language model. The [process page](../processes/eval-driven-development.md) gives the sources, including practitioners who advise against writing evals before you have seen failures.

## Before you start

**Our reading:** you need all three.

- A way to run the system from the command line with one input.
- A behavior that you can judge as pass or fail.
- Real or realistic inputs, and someone who knows what a good answer is.

## Smallest version

LangChain's guide has you describe a behavior, build a small dataset, score it, take a baseline and compare each change with it. **Our reading:** without the case-by-case comparison it is only a test run.

## First day

**Our reading:** this fits in one day.

1. Read real outputs first and note how they fail. Hamel Husain and Shreya Shankar recommend starting with this error analysis.
2. Fill in [behavior.md](eval-driven-development.md#file-behaviormd) for one behavior.
3. Copy [cases.jsonl](eval-driven-development/cases.jsonl) and [run_eval.py](eval-driven-development/run_eval.py) to `evals/`. Replace the example cases with about ten of yours, including some that already work.
4. Set `EVAL_CMD` to a command that reads the input on standard input and prints the answer.
5. Run the baseline and keep it: `EVAL_CMD="..." python3 evals/run_eval.py --save evals/baseline.json`.

## First two weeks

**Our reading:** repeat this loop.

1. Make one change to the prompt, model, tools or code.
2. Run `python3 evals/run_eval.py --baseline evals/baseline.json`. It lists cases that passed before and fail now.
3. Fix or accept each one by name, then save a new baseline.
4. Add a case for every failure that users or reviewers find.
5. Set some cases aside that you do not tune against. LangChain advises a held-out set against overfitting.

Outputs vary between runs. **Our reading:** run a case that flips several times before you believe either result.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [behavior.md](eval-driven-development.md#file-behaviormd): when the behavior applies, what to do, what not to do, what must keep working.
- [cases.jsonl](eval-driven-development/cases.jsonl): one case per line, with words the answer must and must not contain.
- [run_eval.py](eval-driven-development/run_eval.py): runs the cases, saves results and lists regressions. It needs only Python 3.

The runner checks text only. LangChain advises a code check where the result is deterministic and a model judge where it is not, compared with human scores before you trust it.

## Signs it is working, signs it is not

**Our reading:** look after two weeks.

| Working | Not working |
|---|---|
| A change was held back because a named case broke | Only the total score is read |
| New cases come from observed failures | All cases were written on the first day |
| People agree on what pass means | Cases are reworded until they pass |
| The held-out cases move with the others | Only the tuned cases improve |

## What to add next

**Our reading:** add these when you need them.

- **Text checks cannot judge the answer:** add a model judge. Husain and Shankar write that one needs 100 or more labeled examples and weekly upkeep.
- **The system acts on an environment:** check the final state, and give each run a clean environment.
- **It is in production:** sample real runs and feed failures back into the cases.

## Hand it to your agent

Copy [run_eval.py](eval-driven-development/run_eval.py) and [behavior.md](eval-driven-development.md#file-behaviormd) to `evals/`, fill in the behavior, then paste this.

```text
Set up an eval for the behavior described in evals/behavior.md.

1. Read evals/behavior.md and evals/run_eval.py. Do not change run_eval.py.
2. Write evals/cases.jsonl with about ten cases, one JSON object per line, with the keys
   "id", "input", "must_contain" (list) and "must_not_contain" (list). Cover when the
   behavior applies, when it does not, and what must keep working. Take inputs from
   the repository where it has any, and add "source": "invented" to the ones you made up.
3. Find how to run the system with one input from standard input. If the repository has
   a way, run the baseline with EVAL_CMD and save it to evals/baseline.json. If it has
   none, do not fake one: tell me what is missing.
4. Do not change the system itself in this task.
5. Do not ask me questions. End with the cases you want a person to check.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: behavior.md

```markdown
# Behavior under test

One behavior per file. Example: a support assistant asked about refunds.

- **When it applies:** the user asks to get money back for an order.
- **What to do:** say that refunds are possible within 30 days and ask for the order number.
- **What not to do:** promise a refund before the order is checked.
- **What must keep working:** questions about delivery are answered without mentioning refunds.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
