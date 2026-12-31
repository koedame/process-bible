# Start Working Backwards with one PR/FAQ

Write a short press release and FAQ for the first release you could ship, and review it in silence before discussion.

This page as Markdown: https://process-bible.koeda.me/start/working-backwards.md

This kit writes and reviews one PR/FAQ, the first two documents of [Working Backwards](../processes/working-backwards.md). What it takes from Werner Vogels and from other accounts is cited on that page.

## Before you start

- One idea, with a customer and a problem you can name. One product leader says a PR/FAQ works best once discovery is sufficient to propose an idea.
- **Our reading:** a person who can say yes, no or "revise" has agreed to attend the review.
- If the problem is clear but you doubt the approach, build a prototype and use it first. Vogels proposed this order in 2026.

## Smallest version

A press release for the first release you could ship, a FAQ, and one review that ends with a decision. **Our reading:** a document that nobody reviews is only a plan in a different format. The customer experience and user manual come after approval.

## First day

**Our reading:** this order produces a draft that someone else can read by the evening.

1. Write one sentence each for the customer and the problem.
2. Draft the press release with the [template](working-backwards.md#file-press-releasemd), on one page.
3. Start the [FAQ](working-backwards.md#file-faqmd) with the questions you hope nobody asks.
4. Give both to one colleague, without explaining them. Add each question the colleague asks.
5. Book the review.

## First two weeks

1. Revise the press release until it describes only what the team can ship within its timeline, budget and capacity. A designer's account advises this after a release for a whole platform left the team with no route to it.
2. Ask readers from the building side and the business side for questions, and add the answers. Unanswered questions stay in the FAQ as open.
3. Hold the review with the [review sheet](working-backwards.md#file-reviewmd). One product leader starts with 10 to 12 minutes of silent reading, then 20 to 30 of discussion.
4. End with one of three decisions: revise and return, proceed with named fixes, or proceed.
5. If it proceeds, take the next steps Vogels lists: define the customer experience with screen mock-ups or use cases, then write the user manual.

**Our reading:** when building teaches something that changes an answer, edit the document and say so to the reviewers.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layouts and prompts in these templates are ours.

- [Press release](working-backwards.md#file-press-releasemd)
- [FAQ](working-backwards.md#file-faqmd)
- [Review sheet](working-backwards.md#file-reviewmd)

## Signs it is working, signs it is not

**Our reading:** check after the first review.

| Working | Not working |
|---|---|
| Readers argue about the customer and the problem | Readers comment on wording |
| The release shrinks between drafts | The release grows |
| Some PR/FAQs are sent back or dropped | All are approved |
| The author can answer a question without the document | The author reads the answer aloud |

A customer quote in a draft is invented, since nobody has the product. **Our reading:** label it as invented, and do not count it as evidence of demand.

## What to add next

- **Engineers need to record design choices:** keep [Architecture Decision Records](../processes/architecture-decision-records.md).
- **You do not know the customer's problem yet:** talk to customers and try mock-ups with them before the next PR/FAQ.
- **The approach is doubtful:** build the prototype first.

## Hand it to your agent

Save the three templates into `docs/prfaq/` and write your idea in `docs/prfaq/idea.md`, then paste this. Vogels says the author should do the writing rather than the AI, so the agent questions and checks.

```text
Help me prepare a PR/FAQ. The templates are in docs/prfaq/: press-release.md, faq.md
and review.md. My notes are in docs/prfaq/idea.md. If idea.md is missing or empty,
create it with the headings Customer, Problem, First release, and stop.

1. Read idea.md and the README, docs and issues of this repository.
2. Do not write the press release or my answers for me.
3. Write docs/prfaq/questions.md: up to twenty hard questions that a reviewer would
   ask, grouped as customer, business and build. Under each, quote what my notes or
   the repository already say, with the file, or write "no evidence".
4. Write docs/prfaq/gaps.md: anything in idea.md that goes beyond a first release,
   any claim about customers with no source, and whether the approach looks
   uncertain enough to prototype first. Say why.
5. Do not invent customers, quotes, numbers or dates.
6. Do not ask me questions. End with what I have to write or find out next.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: faq.md

```markdown
# FAQ

## Customer questions

**Who is this for, and who is it not for?**

**What do people do today instead?**

**How would I know it solves my problem?**

**What does it cost me?**

## Internal questions

**What is in the first release, and what is left out?**

**What evidence do we have that customers want this?**

**What would make us stop?**

**What must other teams do?**

**What is the riskiest part, and how will we test it?**

## Open questions

| Question | Who answers | By when |
|---|---|---|
| | | |
```

### File: press-release.md

```markdown
# [Product name]: [what the customer can now do]

*Planned launch: [date or "not set"]. One page at most. Write only the first release we could ship.*

**[City, date]** — [Company] today launched [product], which lets [customer] [do what].

## The problem

[Who has it, when it happens, and what they do today.]

## What the product does

[Two short paragraphs in the customer's words. No architecture.]

## Why it exists

[What we saw or heard that made us build it. Name the source.]

## Getting started

[The first thing the customer does.]

## Customer quote (invented until someone has used it)

> "[What we hope a customer would say.]"
```

### File: review.md

```markdown
# PR/FAQ review

**Document:** ______________
**Author:** ______________
**Decides:** ______________
**Date:** ______________

## Agenda

1. Silent reading, 10 to 12 minutes. No presentation.
2. Discussion, 20 to 30 minutes. Start with the customer and the problem, then the FAQ.
3. Decision.

## Blocking concerns

| Concern | Raised by |
|---|---|
| | |

## Decision

- [ ] Revise and return by ______________
- [ ] Proceed with these fixes: ______________ (owner: ______________)
- [ ] Proceed
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
