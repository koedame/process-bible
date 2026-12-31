# Customer Development starter kit

Written hypotheses, founder interviews with likely buyers, and a record of what each conversation disproved.

This page as Markdown: https://process-bible.koeda.me/start/customer-development.md

This kit starts Customer Discovery, the first of the four steps on the [Customer Development page](../processes/customer-development.md), and prepares the second.

The sources are cited on the [Customer Development page](../processes/customer-development.md).

## Before you start

- Customer needs are unknown, and you are searching for a business model that works.
- The founders will do the interviews and the first sales themselves.
- **Our reading:** you can name ten people or firms who might buy, or someone who can introduce you.
- If the main risk is whether the technology works at all, a 2009 post by Blank calls the method unhelpful. A 2026 draft syllabus of his says the class that keeps it works for all types of startups.

## Smallest version

Hypotheses written down, founders meeting the people who would buy, and a note of what would disprove each guess. **Our reading:** without that last note, interviews drift into collecting praise.

## First day

Steps 1 and 3 follow Blank. The rest of this list is our reading.

1. Write your guesses about customers, problem, channel, price and cost as separate lines in the [hypothesis sheet](customer-development.md#file-hypothesesmd). The founders treat the business model as hypotheses to test.
2. Say what would disprove each one.
3. Name your market type: existing, resegmented or new.
4. Set the bar for going on to selling, such as how many buyers must name the problem unprompted. The method gives no fixed number.
5. Ask for the first five meetings.

## First two weeks

The warning about feature requests in step 2, the point in step 5 and the Validation stage after the list come from Blank. The rest is our reading.

1. Hold the interviews with two people if you can, one asking and one writing. Fill one [interview record](customer-development.md#file-interviewmd) each.
2. Ask about the problem and how they handle it now. Gathering feature requests is not Customer Development.
3. After every few interviews, mark each hypothesis held, rejected or open, with the names behind the mark.
4. Change the hypothesis that was rejected, and go back to people with the new one.
5. Once the problem holds, show the smallest feature set that would solve it and ask what would stop them buying.
6. Two weeks will not finish Discovery for most products. Review the sheet and decide whether to continue.

Then comes Validation: founders sell to early customers until the sale can be repeated. If too few pay, return to Discovery. Sales and marketing hires wait for a tested sales road map and purchase orders.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Hypothesis sheet](customer-development.md#file-hypothesesmd)
- [Interview record](customer-development.md#file-interviewmd)

## Signs it is working, signs it is not

**Our reading:** signs that it is working.

- At least one hypothesis has been rejected and rewritten.
- A buyer offers time, data, a pilot or money without being pushed.

Not working:

- **Our reading:** several rounds pass and nothing is rejected.
- Answers from an AI stand in for customers. Blank saw this in his Spring 2026 class.
- The head of sales reports a forecast that the chief executive has not heard from customers directly.

## What to add next

- The [Lean Startup kit](lean-startup.md), to test beliefs with working versions. Blank describes the Lean Startup as business model design, customer development and agile development together.
- **Our reading:** if buyers agree to buy but you do not understand why they would switch, add the [Jobs to Be Done kit](jobs-to-be-done.md).

## Hand it to your agent

Copy the two template files into `docs/customers/` in your repository. Then paste this to your coding agent. Keep the filled interview records where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
We are starting Customer Discovery for the product in this repository.

Read docs/customers/hypotheses.md and docs/customers/interview.md, then the README and any other documents about the product.

Do this without stopping to ask me questions:
1. Fill docs/customers/hypotheses.md with one row per guess about customers, problem, channel, price and cost. Quote the file a guess came from. Write "not stated" where the repository says nothing. Every row starts as "open".
2. For each row, write what an interview would have to show to reject it.
3. Create docs/customers/interview-questions.md with up to eight questions about what the person did the last time the problem came up. No question may describe our product or ask whether they would buy it.
4. Do not simulate customers, and do not record any interview that did not happen.

Delete the invented example from the sheet.

End with the decisions a person has to make: the market type and the bar for moving on to selling.
```

The agent drafts. A person does every interview.

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: hypotheses.md

```markdown
# Hypothesis sheet

Market type (existing / resegmented / new):
Bar for moving on to selling:
Last reviewed:

| # | Area | We guess that | Rejected if | Status (open / held / rejected) | Who says so |
|---|---|---|---|---|---|
| 1 | Customer | | | open | |
| 2 | Problem | | | open | |
| 3 | Channel | | | open | |
| 4 | Price | | | open | |
| 5 | Cost | | | open | |

## Changes

| Date | Row | Old wording | New wording | What we heard |
|---|---|---|---|---|

---

Example row (invented): Problem. "Clinic receptionists spend over an hour a day rescheduling by phone." Rejected if five of eight receptionists report under 20 minutes.
```

### File: interview.md

```markdown
# Interview record

Date:
Person, role, organization:
Asked by / notes by:
Live conversation: yes (do not file anything else here)

## Questions

1. Tell me about the last time this came up.
2. What did you do first? What happened then?
3. What did it cost you: time, money, something else?
4. What have you tried to make it better? Why did you stop, or keep it?
5. Who else is involved when you decide to buy something like this?
6. Who else should we talk to?

## What they did (facts)

## What they said they would do (opinions, keep apart)

## Hypotheses touched

| Row | Supports / rejects / neither | Their words |
|---|---|---|

## Commitments offered
Time, data, introduction, pilot, order, or none.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
