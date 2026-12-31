# Start earned value management

Give each work package a budget and a period, then compare planned value, earned value and actual cost every period.

This page as Markdown: https://process-bible.koeda.me/start/earned-value-management.md

This kit starts [earned value management](../processes/earned-value-management.md) (EVM) on one project with two spreadsheets. It does not make a system that complies with EIA-748. A contract that requires one needs more than this.

## Before you start

Where a condition names no source, it is **Our reading**.

- An authorized scope that can be broken into work and budgeted over time, as NASA's handbook asks of a baseline.
- A way to know the actual cost each period, such as time sheets or invoices.
- Someone who will act on a variance. If nobody will, track something cheaper.

## Smallest version

**Our reading:** keep these, drawn from the steps in NASA's handbook.

- A work breakdown of the whole scope.
- A budget and a schedule for it, which together form the baseline.
- Planned value, earned value and actual cost recorded each period, with the variances studied.

## First day

**Our reading:** this order produces a first baseline in a day for a project of a few months.

1. List the whole authorized scope as a work breakdown structure in the [baseline](earned-value-management/baseline.csv).
2. Cut the work of the next few weeks into work packages. Keep later work in larger planning packages, as NASA's handbook does.
3. Give every package a budget and the period in which it is due.
4. For each work package, write the crediting rule before work starts. The simplest is 0/100: nothing until it is accepted, then the whole budget.
5. Set aside a management reserve for unplanned work inside the scope, outside the package budgets.
6. Have the person who authorizes the work agree the baseline.

## First two weeks

**Our reading:** take one week as the period and run it twice.

1. At the end of the week, mark the packages accepted and enter the actual cost in the [period log](earned-value-management/periods.csv).
2. Compute cost variance as earned value minus actual cost, and schedule variance as earned value minus planned value.
3. For each large variance, open the packages behind it and write one line of cause and one action.
4. Estimate at completion: actual cost to date plus the estimated cost of the remaining work, as NASA's handbook describes.
5. Change the baseline only for an authorized change of scope, and write down each change.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Baseline](earned-value-management/baseline.csv): one row per package, with budget, due period and crediting rule. The rows are examples to replace.
- [Period log](earned-value-management/periods.csv): planned value, earned value and actual cost, cumulative. The numbers are invented.

## Signs it is working, signs it is not

**Our reading:** check these after the fourth period.

| Working | Not working |
|---|---|
| A variance leads to a named action | The indices are reported and nothing follows |
| The crediting rule is applied without argument | Partly done packages are credited by feel |
| The estimate at completion moves when facts do | It equals the original budget every period |
| Baseline changes are listed with a reason | The baseline shifts to match what happened |

## What to add next

**Our reading:** add one when the figures show the need.

- **Lateness hides near the end:** schedule variance returns to zero when a late project completes. Track dates on the schedule too, with the [critical path method](../processes/critical-path-method.md).
- **Later work is too vague to budget:** detail it as it gets near, with [rolling-wave planning](../processes/rolling-wave-planning.md).

## Hand it to your agent

Save the two files into `docs/evm/` in your repository, then paste this to your coding agent.

```text
Set up earned value tracking for this repository. The files are docs/evm/
baseline.csv (columns: wbs,package,type,budget,due_period,rule,accepted_period)
and periods.csv (columns: period,planned_value,earned_value,actual_cost). Their
rows are examples. If a file is missing, create it with those columns.

1. Write docs/evm/evm.py, standard library only. For each period in periods.csv,
   planned_value is the summed budget of packages whose due_period is at or
   before it, and earned_value is the summed budget of packages whose
   accepted_period is filled and at or before it. Keep actual_cost as entered.
   Rewrite periods.csv and print cost variance (EV - AC), schedule variance
   (EV - PV), CPI (EV / AC) and SPI (EV / PV). Print "n/a" for a zero divisor.
   Only the 0/100 crediting rule is supported; stop with a message on another.
2. Replace the example rows with packages only if the repository has a written
   scope with budgets. Otherwise leave the examples and say they are examples.
3. Run the script on the files and show its output. Restore the files if they
   still hold examples.
4. Do not invent costs, dates or acceptance. Do not ask me questions. End with a
   list of what a person has to supply each period.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
