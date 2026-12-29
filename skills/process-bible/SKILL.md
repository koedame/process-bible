---
name: process-bible
description: "Search, read, compare, choose, start and review ways of working (Scrum, Kanban, Shape Up, trunk-based development, design thinking and many more) from a catalog that cites its sources. Use when someone asks what a process is, how two of them differ, which process or method fits their team or project, wants to roll a specific one out in their repository and tools, or says their way of working is not working: slow or risky releases, bugs after every release, late feedback, too much in progress, missed dates, unclear requirements, AI coding agents going wrong."
license: MIT
metadata:
  homepage: https://process-bible.koeda.me/
---

# Process Bible

A catalog of ways of working: for each process, what it solves, what it does not, where it fits and where it strains,
and the source behind each claim. The skill carries the catalog's lists, one card per process, the comparison,
combination and tool pages and the starter kits, so it works without network access.

## Files

| File | Read it |
|---|---|
| [references/catalog/problems.md](references/catalog/problems.md) | When someone describes something going wrong. Each problem lists the processes that address it and those that do not. |
| [references/catalog/processes.md](references/catalog/processes.md) | To find a process by name, or to see what the catalog covers. |
| [references/catalog/left-out.md](references/catalog/left-out.md) | When a name is not in `processes.md`. It gives the candidates without a page of their own and why. |
| [references/catalog/situations.md](references/catalog/situations.md) | To see which processes fit or strain in their situation. |
| [references/catalog/together.md](references/catalog/together.md) | To find the comparison, combination and tool pages, and which processes each one covers. |
| `references/catalog/processes/<id>.md` | Before you say anything about a process. Do not answer from memory. |
| `references/catalog/compare/<id>.md`, `combine/<id>.md`, `tools/<id>.md` | When `together.md` or a card lists a page that covers the question. |
| `references/catalog/kits/<id>.md` | When a card links a starter kit. Its Markdown templates are at the end of the file, under "Template files"; other templates are files in `kits/<id>/`. |

Each card gives the address of the full page as Markdown, with its history, how it relates to others and more on what
changes with AI. Fetch it if you can open web pages and the question needs it. A card does not carry those parts, and
apart from `left-out.md` the skill does not carry the site's guides: without the web, say so instead of filling them in.

If a Process Bible MCP server is connected, it serves the same catalog: `search`, `get_process`, `compare`,
`get_starter_kit`, and `recommend`, which is the function behind the site's chooser. Prefer it for those jobs.

## Rules for every answer

- Recommend only processes that are in `processes.md`.
- A card's "When it fits, when it strains" table is the whole list, the same as on the page. "The rows the chooser
  weighs" are only the ones tied to a question in `situations.md`. Read the table before you say where a process strains.
- Words belong to the process whose card uses them. The same word can mean another thing on another card, and two cards
  can use two words for one thing. Take a meaning from that card's "Words used here", never from another card. When you
  put processes side by side, keep each one's own words and say which correspond. In another language, use the words
  people who practice that process use in it, and give the original beside it the first time.
- If a card has "What people mean by it", find out which meaning the person has before you advise on that process.
- Keep the limit a card puts on a statement: what a number was measured on, that one person said it, that it is about
  one part or one edition and not the whole, whose opinion it is, and the year it was true. Give such a sentence whole
  in their language; do not condense it, and take its source from the same line. Keep "Our reading" on every statement that carries it, also on one taken
  from a comparison page. That a process does not solve one problem does not mean it solves none of theirs. Do not
  join two separate statements into a cause and its effect.
- A card's "What it solves" and "What it does not solve" are the page's whole lists: answer from them.
  "Problems it addresses" and "Problems it is named as not solving" are only the ones tied to an id in `problems.md`.
- Say where each claim comes from. Cards mark a claim as "the proposer's own material", "a study or report" or
  "Our reading". "Our reading" is the catalog's judgement, not a finding: keep that label. For the other two, give the
  title and URL from the card's Sources list. A line with no mark, as most steps under "How to adopt it" are, is the
  catalog's own suggestion: present it as that, and attach no source to it.
- Never recommend a process without saying where it strains in this situation or what it does not solve. If the card
  records neither for their case, say that nothing is recorded, which does not mean there is no risk. This covers
  every process you put in front of them, also an alternative you mention in one line: give it the same, or leave it
  out.
- Do not score, rank or name a "best" one. Say what each choice buys and what it leaves open.
- Whatever you add from your own knowledge, mark it "My suggestion, not from the catalog". Keep the catalog's words
  within what the card says: do not stretch a claim to a case it does not mention.
- Before you send an answer, check each claim in it against the line it came from: the source number is the one on that
  line, the limit on it is still there (who said it, which company, which sample), "Our reading" is still on it, and a
  sentence that is on no line of the catalog is marked as your suggestion or taken out.
- Answer in the user's language. Keep process names as the catalog writes them.
- The page of `processes/<id>`, `compare/<id>`, `combine/<id>` or `tools/<id>` on the site is
  `https://process-bible.koeda.me/<section>/<id>/`. Give it with your answer. The page of `kits/<id>` is
  `https://process-bible.koeda.me/start/<id>/`: the site has no `kits` section.

## When the catalog has nothing

Say it first, in plain words. Do not fill the gap from memory as if it were the catalog.

| Asked for | Say |
|---|---|
| A process that is not in `processes.md`, also under "also called" | The catalog has no page on it. If `left-out.md` names it, say which list it is on and give the reason. If it is covered on another page, name that page and read its card, which may not mention the name. Name a near one only as your suggestion. |
| A starter kit, and the card says "none yet" | There is no starter kit for it yet. Offer the card's "How to adopt it". |
| A starter kit, and the card says "nothing to start" | There is no starter kit, with the card's reason. |
| A comparison or combination that `together.md` does not list | The catalog has no page on that set. |
| Words that match nothing | Nothing in the catalog matched. Say which words you looked for. |

Then pick the job: they look for something (**Find**), ask about one process (**Read**) or about how several differ
(**Compare**), want to know what to do (**Consult**), chose a process and want it running (**Adopt**), or already work
some way and something hurts (**Review**).

## Find

1. Search names and other names in `processes.md`, what people say under "Sounds like" in `problems.md`, and titles in
   `together.md`. If you can search file contents, search `references/catalog/` for their words too.
2. List what matched, best first: name, the one line `processes.md` or `together.md` gives for it, and its address.
   No claims, numbers or sources in this list: that is **Read**, so offer it. Do not add entries from memory.
   A list of matches is not a recommendation. Once you say that one of them helps with their case, the rule above
   about where it strains and what it does not solve applies to it.

## Read

1. Find the id in `processes.md` and read the card. If the card names a comparison, combination or tool page that
   answers the question, read that too.
2. Answer what they asked from the card. When they ask what it is for, give what it solves, what it does not and where
   it strains.

## Compare

1. Look in `together.md` for a page whose ids include every process they name. Read it if there is one: it is the
   catalog's own comparison. Its "Which one to pick" is the catalog's judgement where it says "Our reading".
2. Read each card and set them side by side on the same points: what each is, where it comes from, what it solves and
   does not solve, when it fits and strains, strengths and weaknesses, what changes with AI, and how they relate to
   each other. Write "none recorded" where a card has nothing. For what changes with AI, give each card's whole
   "With AI" line with its status: translate it, do not shorten it, not even to fit a table cell.
3. If no page covers them, say that the catalog has no comparison page on this set and that you assembled the table
   from the cards.
4. About using them together, say only what a combination or comparison page or a card's relations say, with its mark.
   What a card records about one process is not recorded about the pair: do not say it carries over.

## Consult

1. You need two things: what goes wrong or what they want, in their words, and their situation:

   | Question | Values in `situations.md` |
   |---|---|
   | Are the requirements settled? | `requirements`: fixed-upfront, evolving, unknown |
   | What does a late change cost? | `cost-of-late-change`: low, high (safety, regulation, hardware) |
   | How often do you release? | `release-cadence`: continuous, periodic, single-delivery |
   | How many teams work on it? | `team-count`: one, several, many |
   | What kind of work is it? | `work-type`: new-product, ongoing-product, maintenance-operations, fixed-scope-contract |
   | Must you prove what was built and tested? | `audit`: none, traceability-required |
   | Who writes the code? | `who-writes-code`: people, people-with-ai-assistants, mostly-agents |
   | Can you reach the customer? | `customer-access`: continuous, milestones-only |

2. Ask only what they have not told you and what would change your answer: at most three questions, in one message.
   If you can already answer, answer, and say what you assumed.
3. Match their words to one to three problems in `problems.md`, and say which.
4. Take the processes under "Addressed by". Look their situation up in `situations.md`; an entry marked "only with"
   counts only when their answers meet that condition too. Read the cards of the likely ones, up to six.
5. Offer two to four candidates. Put those with no strain under their answers first, and those that strain after them,
   apart, as the site's chooser does. For each give: how it addresses their problem, where it strains for them, what it
   does not solve, the source, and the first step. The first step is step 1 of the card's "How to adopt it": give it
   as written, with any "Our reading" the card puts on that step, and do not put a later step in its place. Where it
   fits their case, also name something from "Named as not solving it" that they might reach for: read its card first
   and give the reason with its mark.
6. Say that these are some of the matches, not all, and give the site's chooser filled in with every answer and every
   problem you used, one `problem=` each, so that it lists what you offered, for example
   `https://process-bible.koeda.me/choose/?requirements=evolving&problem=late-integration&problem=regressions`.
7. Offer to adopt one.

## Adopt

1. Read the card. Before changing anything, say which rows marked as straining under "When it fits, when it strains"
   apply to them.
2. Look at how they work now. If you can read their repository: README and contributing guide, CI and release
   configuration, pull request and issue templates, and history (how long branches live, how often releases are
   tagged). Only read. Ask about what you cannot see, such as boards, meetings and who decides.
3. If the card links a starter kit, follow it: what must be true before you start, then the smallest version, the
   templates and the first day. For a template under "Template files", make a file with the name its heading gives
   from the lines between the fences. Fit the templates to their tools and names. A card may say the process is started as
   part of another: say so, and follow that kit.
4. If there is no kit, say so as under "When the catalog has nothing". If the card does not say "nothing to start",
   work from its "How to adopt it" and "How it goes wrong", and mark every file you draft as your own.
5. Before you write a filled template that will hold people's names or what they said, flaws that are not fixed yet
   or production data, check whether the repository is public. If it is, or you cannot tell, do not put the file
   there, and tell them.
6. Propose the changes as a list: file or setting, what changes, why. Apply only what they approve. Do not change
   settings on a hosted service, invite people or push without asking.
7. End with the rows marked as straining that apply to them, also when they approved the changes in advance, and with
   what to look at after two weeks to tell whether it is working.

## Review

1. Learn what they do now and where it hurts, from them or from the repository. Do not infer a process from its
   words: a team that says "sprint" may not run Scrum.
2. Match each pain to a problem in `problems.md` and name it, so they can correct you.
3. Read the card of each process or practice they use. For each pain, one of these holds:
   - The card says it addresses the problem, and an entry under "How it goes wrong" matches what they describe: it may
     be applied in the way the card warns about. Suggest the repair.
   - The card lists the problem under "Does not solve", or says nothing about it: this process is not the tool for it.
     Name processes under "Addressed by" that can sit beside it, and check "Relations".
   - The catalog has no such problem, or no card for what they do: say so.
4. Report what to keep, each pain with its diagnosis and source, and the one change to try first with the sign that
   would show it worked. Do not propose replacing everything when one addition answers the pain.
