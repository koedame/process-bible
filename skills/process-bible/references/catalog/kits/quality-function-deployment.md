# Start with Blitz QFD

Visit one kind of customer, rank their needs and carry the top few to a target, a part and a test in one table.

This page as Markdown: https://process-bible.koeda.me/start/quality-function-deployment.md

This kit starts [Quality Function Deployment](../processes/quality-function-deployment.md) in its lean form, Blitz QFD, which uses tables and hierarchy diagrams in place of most matrices. The sources for what it says about the method are cited on that page.

## Before you start

**Our reading:** do not start until these hold.

- There is one release or product change with a goal you can state.
- The team can visit customers where they use or need the product.
- People from the departments that will act on the result can take part.

## Smallest version

**Our reading:** the project's goal, one customer segment, needs taken from visits, a ranking, and the top needs carried through to a target, the part that meets it and the test that checks it. A full matrix is not part of the start.

## First day

**Our reading:** this order prepares the visits.

1. State the project's goals in the [visit notes](quality-function-deployment.md#file-visit-notesmd).
2. Choose the customer segment that matters most to those goals.
3. Arrange visits to a few customers where they work with the product.
4. Decide who watches, who asks and who writes.

## First two weeks

The order below follows the outline of Blitz QFD on the method's page.

1. Visit the customers and map what they do.
2. Translate what they said and what you saw into needs. Keep their words beside each need.
3. Have customers group the needs.
4. Rank them with the Analytic Hierarchy Process, which compares needs in pairs on a ratio scale.
5. Carry only the top needs into the [Maximum Value table](quality-function-deployment/maximum-value-table.csv), and follow each to design and delivery.
6. Add a matrix only where one is still needed.

**Our reading:** if customers cannot group or compare within two weeks, write down that the ranking is the team's guess and fix a date to check it with them.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Visit notes](quality-function-deployment.md#file-visit-notesmd): goals, segment, observations and the needs drawn from them.
- [Maximum Value table](quality-function-deployment/maximum-value-table.csv): one row per top need, with its target, part, test and owner. The rows are examples to delete.

## Signs it is working, signs it is not

**Our reading:** check these before the release.

| Working | Not working |
|---|---|
| A shop-floor or code check can be traced back to a need | Nobody can say which need a check serves |
| Needs come with a customer's words or an observed event | The team wrote the needs from memory |
| A design choice changed because of the ranking | Weeks of scoring and no design decision |
| The table is read during the work | The table was filled once and filed |

## What to add next

**Our reading:** add one only for a problem you have.

- **One need clashes with several design targets:** draw a House of Quality for those rows only.
- **Priorities are disputed:** run the pair comparisons with more customers.
- **The next project repeats the work:** keep the needs and targets. The lean form starts fresh each time unless you do.

## Hand it to your agent

Save the two templates into `docs/qfd/` in your repository, then paste this to your coding agent. Keep the filled visit notes where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
Set up Blitz QFD working files for this repository. The templates are in
docs/qfd/: visit-notes.md and maximum-value-table.csv. If one is missing, create
it: goals, customer segment, observations and needs; a CSV with the columns
need_id, need, customer_words, priority, target, carried_by, test, owner, status.

1. Read the README, any plan, feedback, TODO or issue files and the tests.
2. In visit-notes.md write the goals that the files state. Under "Needs heard",
   add only needs that a file attributes to a customer or user, with the file
   name. Put the team's own ideas under "Guesses to check".
3. Replace the example rows of the CSV with those attributed needs. Fill target,
   carried_by and test only where the repository shows them, else TODO. Leave
   priority and owner as TODO: customers rank, people assign.
4. If no file attributes anything to a customer, leave the CSV with the header
   only and say so.
5. Do not ask me questions and do not invent customers, quotes or numbers. End
   with a list of what a person has to do next, starting with the visits.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: visit-notes.md

```markdown
# Visit notes

Project goals: TODO
Customer segment: TODO
Why this segment matters most to the goals: TODO

## Visits

| Date | Customer and place | What they did | What they said (their words) |
|---|---|---|---|
| TODO | | | |

## Needs heard

Say each need without naming a solution, and note which visit it came from.

- TODO

## Guesses to check

- TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
