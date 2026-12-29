---
type: Process
title: Code review (modern code review)
description: Someone other than the author examines a code change, with a tool and without a scheduled meeting, and the author answers the comments.
x-pb-id: code-review
x-pb-aliases: [Peer code review]
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-origin:
  by: [Software practitioners]
  year: 2013
  source: bacchelli-2013
x-pb-relations:
  - to: fagan-inspection
    type: alternative-to
    note: A 2018 Google study says code review in its modern form began as a less heavy substitute for code inspections.
  - to: pair-programming
    type: alternative-to
    note: Google treats code pair-programmed with a qualified reviewer as already reviewed.
x-pb-solves:
  - problem: code-health-declines
    how: Google's guide makes improving the health of the codebase over time the primary purpose of review.
    evidence: field
    source: google-standard
  - problem: knowledge-silos
    how: In a study at Google, developers describe review as a place to teach and learn about the codebase.
    evidence: field
    source: sadowski-2018
x-pb-does-not-solve:
  - problem: defects-found-late
    how: In a Microsoft study, 78 of 570 review comments concerned defects, mostly small logical issues.
    evidence: field
    source: bacchelli-2013
  - problem: design-flaws-found-in-code
    how: Google warns authors of large changes that a reviewer may reject the overall direction after the work is done.
    evidence: field
    source: google-small
  - problem: review-queues
    how: Each change waits until a second person has time to read it.
    evidence: reading
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: Google's standard is about a codebase that keeps improving, or decays, through many small changes.
    evidence: field
    source: google-standard
  - when: { audit: traceability-required }
    effect: fits
    why: At Google the review tool keeps the comments and how a change evolved, which lets developers audit changes later.
    evidence: field
    source: sadowski-2018
  - when: { who-writes-code: mostly-agents }
    effect: strains
    why: Writing gets faster while the reviewer still has every line to check.
    evidence: reading
    source: dora-2026
x-pb-ai-era:
  status: re-evaluated
  summary: A 2026 DORA article says AI shifts work onto reviewers and asks teams to question whether asynchronous review is still optimal.
  source: dora-2026
x-pb-sources:
  - key: google-intro
    title: "Introduction"
    author: Google
    year: n.d.
    url: https://google.github.io/eng-practices/review/
    kind: primary
    accessed: 2026-12-27
  - key: google-standard
    title: The Standard of Code Review
    author: Google
    year: n.d.
    url: https://google.github.io/eng-practices/review/reviewer/standard.html
    kind: field
    accessed: 2026-12-27
  - key: google-looking
    title: What to look for in a code review
    author: Google
    year: n.d.
    url: https://google.github.io/eng-practices/review/reviewer/looking-for.html
    kind: primary
    accessed: 2026-12-27
  - key: google-speed
    title: Speed of Code Reviews
    author: Google
    year: n.d.
    url: https://google.github.io/eng-practices/review/reviewer/speed.html
    kind: primary
    accessed: 2026-12-27
  - key: google-small
    title: Small CLs
    author: Google
    year: n.d.
    url: https://google.github.io/eng-practices/review/developer/small-cls.html
    kind: field
    accessed: 2026-12-27
  - key: bacchelli-2013
    title: Expectations, Outcomes, and Challenges of Modern Code Review
    author: [Alberto Bacchelli, Christian Bird]
    year: 2013
    url: https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ICSE202013-codereview.pdf
    kind: field
    accessed: 2026-12-27
  - key: sadowski-2018
    title: "Modern Code Review: A Case Study at Google"
    author: [Caitlin Sadowski, Emma Söderberg, Luke Church, Michal Sipko, Alberto Bacchelli]
    year: 2018
    url: https://sback.it/publications/icse2018seip.pdf
    kind: field
    accessed: 2026-12-27
  - key: dora-2026
    title: "Balancing AI tensions: Moving from AI adoption to effective SDLC use"
    author: [Jessica Baolin, Nathen Harvey]
    year: 2026
    url: https://dora.dev/insights/balancing-ai-tensions/
    kind: field
    accessed: 2026-12-27
  - key: sun-2025
    title: "Does AI Code Review Lead to Code Changes? A Case Study of GitHub Actions"
    author: [Kexin Sun, Hongyu Kuang, Sebastian Baltes, Xin Zhou, He Zhang, Xiaoxing Ma, Guoping Rong, Dong Shao, Christoph Treude]
    year: 2025
    url: https://arxiv.org/abs/2508.18771
    kind: field
    accessed: 2026-12-27
x-pb-kit: code-review
x-pb-reviewed: 2026-12-27
---
Code review is "a process where someone other than the author(s) of a piece of code examines that code", in the words of Google's guide.[^google-intro] The modern form is informal, supported by a tool and focused on code changes.[^sadowski-2018] It is the practice; [pull request review](pull-request-review.md) is one platform's procedure for carrying it out.

## At a glance

![A change passes from author to reviewer, comes back with comments, is fixed, is approved and is committed; below, median waits for first comments at Google are under one hour for small changes and about five hours for very large ones, and the whole review under four hours](code-review.svg)

The top half runs from left to right. The author sees automated analysis results before sending the change to a reviewer. The reviewer comments, the author addresses the comments, and an approval lets the change be committed.[^sadowski-2018] The bottom half draws medians from Google's review logs, published in 2018, on a scale of hours. First comments on small changes arrived in under an hour and on very large changes in about five. The median for the whole review, across all sizes, was under four hours.[^sadowski-2018]

## Words used here

| Word | What it means here |
|---|---|
| Change | The unit under review: an edit to the code that its author sends to a reviewer before it is committed.[^sadowski-2018] **Our reading:** it is not a change request in the sense of change management. |
| Code health | Google's term for the overall condition of a codebase, which review is meant to improve over time.[^google-standard] |
| Nit | A label in front of a comment for a point of polish that the author may choose to ignore.[^google-standard] |
| Modern Code Review | Bacchelli and Bird's name for review that is informal, tool-based and done regularly in practice.[^bacchelli-2013] **Our reading:** the word "modern" sets it apart from formal inspection. |

## Where it comes from

Michael Fagan formalized code inspection in 1976: a highly structured review, line by line, by a group in extended meetings. Its cost and its need for everyone at once held back its adoption, and many organizations moved to lighter, tool-based review.[^bacchelli-2013] No source cited here names who started this lighter form or when. The year on this page is that of Bacchelli and Bird's study. It defines "Modern Code Review" as review that is informal, tool-based and done regularly in practice, and it studies a practice already in use.[^bacchelli-2013]

Google brought in review early. An early employee told researchers that the main reason was to force developers to write code others could understand. Style and design checks, tests and security oversight soon appeared as further benefits.[^sadowski-2018] Google has since published its rules for reviewers and authors.[^google-intro]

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

## How it goes wrong

- **Only the easy things get comments.** Some Microsoft interviewees complained that reviewers focus on formatting and miss real mistakes.[^bacchelli-2013]
- **Changes too large to read.** Google's guide lists large changes as reviewed less quickly and less thoroughly. It calls 100 lines usually reasonable and 1,000 usually too large.[^google-small]
- **Answers take days.** Google says slow responses slow the whole team, breed complaints about the process and add pressure to accept weaker changes. Its limit for a first response is one business day.[^google-speed]
- **Waiting for perfect.** Google tells reviewers not to hold a change that improves the code for days or weeks because it is not perfect.[^google-standard]
- **The reviewer drops everything.** Google also says not to interrupt focused work for a review, and to answer at a natural break.[^google-speed]

## How to adopt it

Steps 1, 2 and 4 are our reading.

1. Require that one person other than the author approves each change before it is committed.
2. Let formatters and static analysis comment on style, so that people can read for design and behavior.
3. Write down what a reviewer checks. Google's list starts with design, functionality, complexity and tests.[^google-intro]
4. Keep changes small and self-contained, with their tests.
5. Agree that a request gets a first answer within one business day.[^google-speed]
6. Mark optional remarks, as Google does with "Nit:".[^google-standard]

## How it relates

[Pull request review](pull-request-review.md) carries out code review on a branch before a merge; the [email patch review workflow](email-patch-review-workflow.md) does it on a mailing list. [Fagan inspection](fagan-inspection.md) is the heavier, meeting-based form that lighter review moved away from.[^sadowski-2018] With [pair programming](pair-programming.md), Google counts code written with a qualified partner as reviewed.[^google-intro]

## What changes with AI

The pages of Google's guide cited here set out what a human reviewer checks, down to every line of human-written code assigned to them. They allow generated code to be scanned at times.[^google-looking] **Our reading:** that passage lists generated code beside data files and large data structures, and is not about code written by an AI.

- A 2026 DORA article draws on 1,110 open-ended survey answers from Google engineers. It reports that an author's gain in speed often turns into more load for the reviewer.[^dora-2026]
- The same article advises giving AI feedback to the author while writing, using agents to enforce standards before people look, and working in small batches. It asks whether asynchronous review is still optimal and whether test automation would pay off better.[^dora-2026]
- A study of AI review tools run as GitHub Actions used a language model to judge whether comments led to changes. For four of the most used tools, 0.9% to 19.2% of comments were valid and addressed, against 60% of human comments.[^sun-2025]
- **Our reading:** treat a tool's comments as a first pass for the author. Decide who is accountable for reading the change before agents raise the number of changes.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^google-intro]: Google (n.d.). [Introduction](https://google.github.io/eng-practices/review/). Primary source, accessed 2026-12-27.

[^google-standard]: Google (n.d.). [The Standard of Code Review](https://google.github.io/eng-practices/review/reviewer/standard.html). Field study or report, accessed 2026-12-27.

[^google-looking]: Google (n.d.). [What to look for in a code review](https://google.github.io/eng-practices/review/reviewer/looking-for.html). Primary source, accessed 2026-12-27.

[^google-speed]: Google (n.d.). [Speed of Code Reviews](https://google.github.io/eng-practices/review/reviewer/speed.html). Primary source, accessed 2026-12-27.

[^google-small]: Google (n.d.). [Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html). Field study or report, accessed 2026-12-27.

[^bacchelli-2013]: Alberto Bacchelli, Christian Bird (2013). [Expectations, Outcomes, and Challenges of Modern Code Review](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ICSE202013-codereview.pdf). Field study or report, accessed 2026-12-27.

[^sadowski-2018]: Caitlin Sadowski, Emma Söderberg, Luke Church, Michal Sipko, Alberto Bacchelli (2018). [Modern Code Review: A Case Study at Google](https://sback.it/publications/icse2018seip.pdf). Field study or report, accessed 2026-12-27.

[^dora-2026]: Jessica Baolin, Nathen Harvey (2026). [Balancing AI tensions: Moving from AI adoption to effective SDLC use](https://dora.dev/insights/balancing-ai-tensions/). Field study or report, accessed 2026-12-27.

[^sun-2025]: Kexin Sun, Hongyu Kuang, Sebastian Baltes, Xin Zhou, He Zhang, Xiaoxing Ma, Guoping Rong, Dong Shao, Christoph Treude (2025). [Does AI Code Review Lead to Code Changes? A Case Study of GitHub Actions](https://arxiv.org/abs/2508.18771). Field study or report, accessed 2026-12-27.
