# Code review (modern code review)

`code-review` · practice · Building it right · also called Peer code review

Someone other than the author examines a code change, with a tool and without a scheduled meeting, and the author answers the comments.

* This page as Markdown: https://process-bible.koeda.me/processes/code-review.md
* Origin: Software practitioners, 2013
* Starter kit: [Start code review](../kits/code-review.md)
* With AI (re-evaluated): A 2026 DORA article says AI shifts work onto reviewers and asks teams to question whether asynchronous review is still optimal.[^dora-2026]

## Words used here

| Word | What it means here |
|---|---|
| Change | The unit under review: an edit to the code that its author sends to a reviewer before it is committed.[^sadowski-2018] **Our reading:** it is not a change request in the sense of change management. |
| Code health | Google's term for the overall condition of a codebase, which review is meant to improve over time.[^google-standard] |
| Nit | A label in front of a comment for a point of polish that the author may choose to ignore.[^google-standard] |
| Modern Code Review | Bacchelli and Bird's name for review that is informal, tool-based and done regularly in practice.[^bacchelli-2013] **Our reading:** the word "modern" sets it apart from formal inspection. |

## What it solves

- **A codebase that decays change by change.** Google's reviewers should generally favor approving a change once it definitely improves the health of the system, even if it is not perfect. A change that definitely worsens that health is justified only in an emergency.[^google-standard]
- **Code that only its author understands.** In the general case, reviewers at Google are asked to understand all the code assigned to them, and to ask for clarification when it is too hard to read.[^google-looking]
- **Knowledge held by one person.** Microsoft developers and managers name knowledge transfer and team awareness among the benefits. The authors did not expect to find evidence for such social effects in comments, and found 12 comments about knowledge transfer.[^bacchelli-2013]
- **No record of why.** Google developers use the review history to see how a change evolved and how bugs were introduced.[^sadowski-2018]

## What it does not solve

- **Finding the serious defects.** At Microsoft, finding defects was the top motivation. Of 570 classified comments, 165 (29%) were code improvements and 78 (14%) defects, and the authors warn that relying on review to find defects for quality assurance may be fraught.[^bacchelli-2013]
- **Testing.** Google mostly expects developers to test a change well enough that it works by the time it reaches review.[^google-looking]
- **A wrong direction, early.** Google warns that after a huge change, a reviewer may say the overall direction is wrong, and much work is lost.[^google-small]
- **Our reading:** it does not decide whether the product is worth building. A reviewer sees a change, not the plan behind the whole release.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A product that lives for years | fits | Google's standard is aimed at codebases that decay through many small decreases in code health.[^google-standard] |
| Changes must be auditable | fits | A Google study reports that review enables later auditing of changes.[^sadowski-2018] |
| Reviewers do not know the files | strains | Of 873 Microsoft programmers surveyed, 798 (91%) said unfamiliar files take longer to review.[^bacchelli-2013] |
| Agents write most of the code | strains | **Our reading:** review becomes the limit. A DORA article reports that the reviewer is still expected to audit every line.[^dora-2026] |

## Strengths and weaknesses

- **Strength:** it can be light. At Google most changes are small and have one reviewer, and over 80% involve at most one round of resolving comments.[^sadowski-2018]
- **Weakness:** the reviewer has to understand the change first. Many Microsoft interviewees acknowledged this as their main challenge, and surveyed programmers reported that reviewers who know the files give deeper feedback.[^bacchelli-2013]
- **Weakness:** interviews at Google found delays and friction from distance between sites or teams, tone, withheld approvals and mismatched expectations about discussing design.[^sadowski-2018]

All 44 developers who answered a Google survey agreed that code review is valuable.[^sadowski-2018] They were describing a process they use, at one company, so the answer does not compare it with working another way.

## How to adopt it

Steps 1, 2 and 4 are our reading.

1. Require that one person other than the author approves each change before it is committed.
2. Let formatters and static analysis comment on style, so that people can read for design and behavior.
3. Write down what a reviewer checks. Google's list starts with design, functionality, complexity and tests.[^google-intro]
4. Keep changes small and self-contained, with their tests.
5. Agree that a request gets a first answer within one business day.[^google-speed]
6. Mark optional remarks, as Google does with "Nit:".[^google-standard]

## How it goes wrong

- **Only the easy things get comments.** Some Microsoft interviewees complained that reviewers focus on formatting and miss real mistakes.[^bacchelli-2013]
- **Changes too large to read.** Google's guide lists large changes as reviewed less quickly and less thoroughly. It calls 100 lines usually reasonable and 1,000 usually too large.[^google-small]
- **Answers take days.** Google says slow responses slow the whole team, breed complaints about the process and add pressure to accept weaker changes. Its limit for a first response is one business day.[^google-speed]
- **Waiting for perfect.** Google tells reviewers not to hold a change that improves the code for days or weeks because it is not perfect.[^google-standard]
- **The reviewer drops everything.** Google also says not to interrupt focused work for a review, and to answer at a natural break.[^google-speed]

## Problems it addresses

* `code-health-declines`: Google's guide makes improving the health of the codebase over time the primary purpose of review. (a study or report)[^google-standard]
* `knowledge-silos`: In a study at Google, developers describe review as a place to teach and learn about the codebase. (a study or report)[^sadowski-2018]

## Problems it is named as not solving

* `defects-found-late`: In a Microsoft study, 78 of 570 review comments concerned defects, mostly small logical issues. (a study or report)[^bacchelli-2013]
* `design-flaws-found-in-code`: Google warns authors of large changes that a reviewer may reject the overall direction after the work is done. (a study or report)[^google-small]
* `review-queues`: **Our reading:** Each change waits until a second person has time to read it.

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: Google's standard is about a codebase that keeps improving, or decays, through many small changes. (a study or report)[^google-standard]
* Fits `audit=traceability-required`: At Google the review tool keeps the comments and how a change evolved, which lets developers audit changes later. (a study or report)[^sadowski-2018]
* Strains `who-writes-code=mostly-agents`: **Our reading:** Writing gets faster while the reviewer still has every line to check.[^dora-2026]

## Relations

* this alternative-to [Fagan inspection](fagan-inspection.md): A 2018 Google study says code review in its modern form began as a less heavy substitute for code inspections.
* this alternative-to [Pair Programming](pair-programming.md): Google treats code pair-programmed with a qualified reviewer as already reviewed.
* [Design Critique](design-critique.md) confused-with this: Both put work before a second person; in this site's view a code review usually ends in an approval and a critique does not.
* [Design docs](design-docs.md) used-with this: The Software Engineering at Google book says that discussing a design works in some ways like reviewing code that has not been written yet.
* [Email patch review workflow](email-patch-review-workflow.md) used-with this: Each patch is sent inline so that reviewers can quote it and comment on specific parts of the code.
* [Feature-Driven Development](feature-driven-development.md) used-with this: FDD requires a design inspection and a code inspection for its features.
* [Pull request review](pull-request-review.md) implements this: Pull request reviews carry out code review on the proposed changes of a branch or fork.

## Comparisons, combinations and tools

* Combination: [Spec-driven development with Test-Driven Development and code review](../combine/checking-agent-written-code.md)

## Sources

[^google-intro]: Google (n.d.). [Introduction](https://google.github.io/eng-practices/review/). Primary source, accessed 2026-12-27.

[^google-standard]: Google (n.d.). [The Standard of Code Review](https://google.github.io/eng-practices/review/reviewer/standard.html). Field study or report, accessed 2026-12-27.

[^google-looking]: Google (n.d.). [What to look for in a code review](https://google.github.io/eng-practices/review/reviewer/looking-for.html). Primary source, accessed 2026-12-27.

[^google-speed]: Google (n.d.). [Speed of Code Reviews](https://google.github.io/eng-practices/review/reviewer/speed.html). Primary source, accessed 2026-12-27.

[^google-small]: Google (n.d.). [Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html). Field study or report, accessed 2026-12-27.

[^bacchelli-2013]: Alberto Bacchelli, Christian Bird (2013). [Expectations, Outcomes, and Challenges of Modern Code Review](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ICSE202013-codereview.pdf). Field study or report, accessed 2026-12-27.

[^sadowski-2018]: Caitlin Sadowski, Emma Söderberg, Luke Church, Michal Sipko, Alberto Bacchelli (2018). [Modern Code Review: A Case Study at Google](https://sback.it/publications/icse2018seip.pdf). Field study or report, accessed 2026-12-27.

[^dora-2026]: Jessica Baolin, Nathen Harvey (2026). [Balancing AI tensions: Moving from AI adoption to effective SDLC use](https://dora.dev/insights/balancing-ai-tensions/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
