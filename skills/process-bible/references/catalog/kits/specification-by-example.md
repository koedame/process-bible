# Start Specification by Example

Take one goal, work out a few key examples together, write the specification and keep it checked.

This page as Markdown: https://process-bible.koeda.me/start/specification-by-example.md

This kit starts [Specification by Example](../processes/specification-by-example.md) on one business goal. The method is Gojko Adzic's; the page it links to says which of his pages and interviews it draws on, and that it does not draw on the book.

## Before you start

- A goal that a customer or business user has set for a product you will keep changing.
- Business people who can work through examples with the delivery team.
- **Our reading:** the outcome can be described before it is built. Adzic wrote that for outcomes hard to describe up front, approval testing is much better.

## Smallest version

**Our reading:** a few key examples agreed together, written as what should happen, kept in one place and checked again at each change. Checking may be by hand at first.

## First day

**Our reading:** this order turns one goal into one living specification.

1. Write the goal in one sentence, and agree the scope that serves it.
2. For one item of scope, illustrate it with examples in a conversation between the delivery team and the business.
3. Cut them down to the key examples, in small groups. Adzic warns that long lists of scenarios can give an illusion of precision.
4. Write them in [the specification](specification-by-example.md#file-specificationmd), as what the system should do, without how it is tested.
5. Ask someone who was not there to read it and say what the rule is.

## First two weeks

**Our reading:** the order of these steps is ours. Where a step names a source, the point is theirs.

1. Specify each new item the same way, just before building it.
2. Check the examples often, as Adzic's process does, and after each change to the behavior.
3. Organize the files by what the system does, not by story or sprint.
4. Hold these conversations for a few months before buying or building automation. Adzic advises getting the process right before automating.
5. When you do automate, leave the meaning of the specification as it is, as Adzic's process does.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Specification](specification-by-example.md#file-specificationmd): goal, scope, rules, key examples and the last check.

## Signs it is working, signs it is not

**Our reading:** check these after a month.

| Working | Not working |
|---|---|
| People open the specification to answer a question | They read the code or ask the author |
| Each rule has a few examples | Tables of data and combinations grow |
| A business person agrees the wording | It is full of technical steps |
| Examples are updated with the behavior | The documents and the product disagree |

## What to add next

Add one when you see the need.

- **Checking by hand takes too long:** automate with a tool that reads your examples; [Behaviour-Driven Development](behaviour-driven-development.md) shows one way.
- **Defects appear outside the examples:** add [exploratory testing](exploratory-testing.md). Adzic advises against aiming to replace testing fully with examples.

## Hand it to your agent

Save the template as `docs/spec/_template.md`, then paste this.

```text
Start a living specification in this repository. The template is docs/spec/_template.md. If it
is missing, create it with: Goal, Scope, then per rule a statement and a small table of key
examples, Open questions, and "Last checked" (date, commit, by whom).

1. Read the README, the tests and any issue or TODO files. Pick one behavior that has tests or
   a clear description. If there is none, stop after creating docs/spec/README.md and say so.
2. Write docs/spec/<behavior>.md from the template. Take examples only from the tests, code or
   documents, say where each comes from, and keep the three or so that show the rule. Mark the
   file "proposed".
3. Leave Goal as TODO unless the repository states it. Put contradictions and gaps under Open
   questions; do not resolve them.
4. Create or update docs/spec/README.md: files are named by behavior, and a change in behavior
   updates its file in the same change.
5. Do not automate anything and do not ask me questions. End with what a person has to confirm.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: specification.md

```markdown
# Free delivery

## Goal

Raise the value of an average order.

## Scope

Delivery charges at checkout. Returns are not covered.

## Rule: orders of 50 euros or more are delivered free

| Order value | Delivery charge | Why this example |
|---|---|---|
| 49 euros | 5 euros | just under the limit |
| 50 euros | free | the limit counts |
| 60 euros, then an item removed, leaving 40 euros | 5 euros | the basket after changes decides |

## Open questions

- Does a discount code count before or after the limit?

## Last checked

Date: TODO   Version: TODO   By: TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
