---
type: Guide
title: Writing a process page
description: How to research, write, draw and check one page, for people and for agents.
x-pb-id: authoring
---
A page answers one question for a reader who has a problem today: is this a way of working worth trying here, and what will it not fix? Three finished pages show the shape: [Scrum](../processes/scrum.md), [Git Flow](../processes/git-flow.md) and [Double Diamond](../processes/double-diamond.md). Copy their structure, not their length.

A page about two or more processes has rules of its own: see [writing a comparison or combination page](authoring-comparisons.md).

To choose the layer of a new page, write down the first decision a team makes differently on the day it adopts the process. Pick the layer in [the nine layers](layers.md) whose question that decision answers. If two still fit, join the processes the page names as alternatives. Set `x-pb-layer` on the page and `layer` in `tools/catalog.json` to the same value.

## Order of work

1. **Open the primary source and read it.** The proposer's paper or book, the official guide, the standard or the official documentation. A search summary is not a source. A link you could not open is not a source. Do not cite a copy that someone else put up, such as a paper in a course folder: cite the publisher, the author's own page or an institutional repository. If their page is gone, a web archive capture of it will do. If their site is still there and turns tools away, do not read a capture instead.
2. **Look for field evidence.** Studies and experience reports, including ones that go against the process.
3. **Fill the frontmatter.** It is what the site and the tools read. The keys and vocabularies are in [`tools/lib/schema.js`](../../../tools/lib/schema.js).
4. **Write the body** in the fixed section order.
5. **Draw the figure** as [the diagram grammar](diagram-grammar.md) describes.
6. **Run the checks.** In `tools/`: `./build-figures`, `./build-index`, `npm test`, `./check-bundle`. `build-index` adds your page to the [problem pages](../problems/index.md) it names, so commit those too. If a rebase conflicts there or in an `index.md`, keep either side and run `./build-index` again.
7. **Reread each cited sentence beside its source.** The checks see that a citation is there, not that it is true.

When you could read only part of a source, such as an abstract, a publisher's summary or a table of contents, cite that part and say so in the sentence.

## What each section holds

| Section | What to write | Leave out |
|---|---|---|
| Opening | two or three sentences: what it is, in the source's own terms | praise, history |
| At a glance | the figure and one paragraph that says what it shows | anything the figure does not show |
| What people mean by it (only when a source shows the name used in more than one way) | each meaning, how to tell which one someone has in mind, what to expect from it, and one question to ask | a verdict that the other use is wrong, and "many teams" without a source |
| Words used here (when the process has words of its own, or uses a common word in its own sense) | a table, Word and What it means here, for the words this page relies on; see [Words of the field](#words-of-the-field) | words used in their everyday sense, and words the page never uses |
| Where it comes from | who, which year, in answer to what; where accounts differ, both | biography |
| What it solves | problems the source or a study says it solves | benefits nobody claims |
| What it does not solve | what a team might expect from it and not get | complaints about its style |
| When it fits, when it strains | conditions the reader can check about their own case | "it depends" |
| Strengths and weaknesses | both, with evidence | a restatement of the two sections above |
| How it goes wrong | failures that have been seen, and the sign of each | every failure of teamwork |
| How to adopt it | the smallest version that is still the thing | a full rollout plan |
| How it relates | why the neighbors in the frontmatter are neighbors | a list the site already shows |
| What changes with AI | what the source says, then what studies say, then our reading | forecasts without a label |

A section with little to say stays short. Say what the thing does not cover in one line and move on.

## Problems

`x-pb-solves` and `x-pb-does-not-solve` name pages in [`problems/`](../problems/index.md), each written as the reader would say it. Read the symptoms before you pick one, and add a page only when none fits. Write `how` as a sentence that reads well on the problem page, after the name of your process. The list there is generated, so never write it by hand.

## Origin and relations

`x-pb-origin.year` is the year the process began. When the practice is older and the year is that of an account of it, such as the book or article that described or named it, add `year-of-account: true`. Processes older than that year can then name it as their origin or as what they reacted to.

Write `used-with`, `alternative-to` and `confused-with` on one of the two pages; the site shows them on both. A process cannot be `derived-from` or a `reaction-to` one that began later.

## Starter kits

`x-pb-kit` says how a reader starts the process. It takes one of four forms.

| Value | When to use it |
|---|---|
| `scrum` | the id of the page in `start/` that is written for this process |
| `planned` | the kit is still to be written |
| `{ see: scrum }` | the process is started only together with another one, such as the Daily Scrum with Scrum |
| `{ none: "why" }` | there is nothing to start |

`see` names another process whose own `x-pb-kit` is a kit id or `planned`, never one that uses `see` or `none`. Once that kit is written, it links to every process that points at it, as `../processes/<id>.md`, beside what that process needs.

## Evidence

Each claim in a judging section cites a source or starts with `**Our reading:**`. There are three kinds of evidence, and the reader must be able to tell them apart: what the proposer says (`origin`), what a study or report found (`field`), and what this catalog concludes (`reading`).

Where common belief and the original text differ, write what the original says first, then what is widely said.

## Mistakes made while writing the samples

Each of these was in a draft or an earlier version of one of the three pages.

**A label in front of the reading.** The check looks for the marker at the start of the item.

```text
Before: - **Weakness:** **Our reading:** five events and three accountabilities are a heavy frame.
After:  - **Our reading:** a second weakness is weight. Five events and three accountabilities are a heavy frame.
```

**Another study's finding taken as this one's.** A paper about Scrum variations described an earlier study of the daily standup in its background section. The draft cited the paper as if it had found this itself. The sentence was removed.

```text
Before: Teams that did not see the point of a daily standup often held it less than daily.[^masood-2020]
After:  (removed)
```

**An order the source does not give.** The page on the design process mentions a study and a date. It does not say which came first.

```text
Before: ...dates the development of the diagram to 2005, after a study of the design process in eleven companies.
After:  ...says the diagram was developed through in-house research in 2005, and describes a study of the design process in eleven companies.
```

**A number without what it is measured against.** Only the abstract of the report had been read, and its cost figure compares two teams.

```text
Before: It reports delivery about twelve months ahead of the original plan at about sixty percent of the cost.
After:  Its abstract reports delivery about twelve months ahead of the original plan, at about sixty percent of the cost of the larger team it replaced.
```

**A relation that sounds right and has no source.**

```text
Before: Design thinking is the wider approach to design it is drawn from.
After:  Design thinking is a wider body of practice; the Double Diamond is one named model with four phases.
```

**A quotation on a page taken as the publisher's statement.** The sentence was said by a person the page quotes.

```text
Before: The Design Council says the model is not an instruction manual.[^council]
After:  "It's not an instruction manual on how to design, it's an invitation to get involved," says Tim Browne of IDEO, quoted on the Design Council's page.[^council]
```

**Words from an old page cited to the current one.** Open the page you cite and find the words there.

```text
Before: The Design Council states that the process is not linear.[^council]
After:  The Design Council's 2019 page states that this is not a linear process.[^framework-2019]
```

**A heading that claims more than the finding.** The Product Owner is a member of the Scrum Team.

```text
Before: **Someone outside the team sets how much it takes on.** The same study reports Product Owners...
After:  **Someone other than the Developers sets the load.** The same study reports Product Owners...
```

**Cases counted as studies.** One paper had 13 case studies.

```text
Before: Among thirteen field studies, some teams never invited stakeholders.
After:  A paper built on 13 case studies reports that in three of them there were teams that never invited stakeholders.
```

**Evidence about a wider group given to the process.** Say what the study grouped together.

```text
Before: developers in a 2025 study valued branch-based workflows for isolating work
After:  developers in a 2025 study valued branch-based workflows, a group that includes Git Flow and GitHub Flow, for isolating work
```

**A study of teams that use a process listed as its strength.** A study with no comparison group cannot show that the process is better than another.

```text
Before: - **Strength:** a survey of 1,978 Scrum teams supports a model in which responsiveness and management support explain effectiveness.
After:  A survey of 1,978 Scrum teams supports a model of what makes such a team effective. Every team in the survey used Scrum, so it does not show that Scrum does better than another way of working.
```

**A hedge dropped.** Keep the words that limit the source's claim.

```text
Before: The thesis concludes that the problems could have been avoided.
After:  The thesis concludes that they could potentially have been avoided.
```

**"It says nothing about" without searching.** Search the whole source for the subject before you write that it is missing.

```text
Before: **Our reading:** it says nothing about testing, review or deployment.
After:  **Our reading:** it gives no rules for testing or review, and deployment gets a single remark about a Git hook on `master`.
```

## Mistakes found by checking pages against their sources

Pages were checked against their sources a second time. These kinds of error had passed the first check.

**A part of the sample read as the whole.** The study observed 102 meetings and transcribed eight of them.

```text
Before: We observed 102 meetings. Of the three questions, teams spent the most time on what had been done.
After:  In the eight meetings the authors transcribed, what had been done took the most time of the three questions.
```

**A participant's impression written as what happened.** "Could be carried over" is not "carried over".

```text
Before: teams saw Sprints as artificial boxes and carried unfinished work into the next one
After:  teams saw Sprints as artificial boxes, where unfinished work could be carried into the next one
```

**One side of a paper given as its position.** A paper can keep a practice in one table and argue against it in a later section. Read both, and say which part you are citing.

```text
Before: A preprint proposes keeping a time-box.
After:  A table in one preprint keeps a time-box.
```

**The setting of a whole thesis given to the part you cite.** A thesis built on several papers may describe students and companies together. Check the setting of the paper that studied your subject.

```text
Before: the study covers a small number of projects, some run in a university setting
After:  the study's Kanban projects were few and ran in a university software lab with Master's-level student teams
```

**The proposer's opinion of their own work listed as a strength.** That the authors would not change their wording is their view of it. Report it without the strength label and say what it does not show.

**Only a summary was read, and the sentence does not say so.** A note in the source's title is not enough. Say "the summary of" or "the abstract of" in the sentence that cites it.

**A figure that says more than the text.** Read the title, the labels and the alternative text of each figure against the source, with the same care as the body.

```text
Before: the plan to reach it is checked and remade every working day
After:  the plan to reach it is checked every working day and adapted as needed
```

**Two sources behind a field that takes one.** `how` and `why` carry one `source`. Write only what that source says.

**A question the source asks, written as something it observed.** An article that asks "what if" reports no case.

```text
Before: Beck describes customers who write no tests, stories or priorities.
After:  Beck asks what to do with a customer who will not write tests or stories or set priorities.
```

**A sidebar given to the article's author.** A magazine article can carry reports by other people. Name who wrote the part you cite.

```text
Before: One team of ten developers reported that all developers must buy into XP.[^beck-1999]
After:  In a sidebar to Beck's article, Jim Hannula of Acxiom reports that all developers on the team must buy into XP.[^beck-1999]
```

**A guest post given to the site that hosts it.** A foundation's or vendor's blog can republish an outside author. Cite the author the page signs and say it is a guest post.

```text
Before: A 2021 CNCF blog post says ...
After:  A 2021 guest post on the CNCF blog says ...
```

**A changed end to a loop.** Check how the source says a cycle stops, and what happens then.

```text
Before: ...and repeat until delivery is reliably continuous.
After:  ...and repeat indefinitely. Once delivery is reliably continuous, he says, the team has left Scrumban.
```

**A variation reported without harm, listed as a failure.** If the source gives a reason for it and reports no damage, say both and mark the warning as ours.

```text
Before: **Two people refine for everyone.** One study reports that sometimes only the Product Owner and the team lead did.
After:  **Our reading:** when only two people refine, watch for surprises in planning. One study reports... It reports no harm from this.
```

**"No study compares" when one compares something else.** Say what is not isolated.

```text
Before: None of them compares teams with it and teams without it.
After:  None of them isolates the effect of the definition.
```

**A limit the source does not give.** The reverse of a dropped hedge. The review reports few experiences of using the method and does not divide them by who wrote them.

```text
Before: Records of use outside the author's own work are thin.
After:  Records of use are thin.
```

**The paragraph under a figure left without citations.** It retells the figure, and it states facts from a source. Cite them there as in any other section.

```text
Before: In release planning the programmers estimate each story and the customer chooses which stories make up the release.
After:  In release planning the programmers estimate each story and the customer chooses which stories make up the release.[^beck-1999]
```

**A comparative review called a review of the book it cites.**

```text
Before: A 2010 review of the 1997 book reports that DSDM details no practices.
After:  A 2010 comparative review, citing the 1997 book, reports that DSDM details no practices.
```

**A figure dated to one source when part of it comes from another.** Say which part each date or edition belongs to, in the title, the labels and the alternative text.

```text
Before: user viewing
After:  user viewing (2002)
```

**The unfavorable baseline left out of a comparison.** When the same source gives a number that makes the gain look smaller, report it too.

```text
Before: It reports a score 57.3% higher than Claude Code's.
After:  It reports a score 57.3% higher than Claude Code's. A single agent of theirs on the same model also scored above Claude Code.
```

**A setting widened to fit a fixed vocabulary.** A value such as `fixed-scope-contract` is broader than what the source describes. Keep the source's setting in the sentence.

```text
Before: A 2015 essay calls contracting for pre-specified features incompatible with full-stack teams.
After:  A 2015 essay says IT departments that contract with business colleagues for such features are incompatible with full-stack teams.
```

**Another list presented as a newer version of the first.** Check what the later list is a list of.

```text
Before: The wording has moved since. The 2019 essay lists six first principles.
After:  In 2019 she listed six characteristics she had observed in lean organizations.
```

**A pronoun that hands an experience to someone else.** "They" after a sentence about inexperienced teams reads as the teams, when the experience is the author's.

```text
Before: Jeffries reports that inexperienced teams want use cases, and that in their experience such documents have almost never been ideal.
After:  Jeffries reports that teams new to these ideas often want to try use cases. These may help in rare cases, he says, but he has almost never found them ideal.
```

**The summary's claim when the tables are weaker.** When the full text can be read, check a claim in the abstract against the results, and report the models or cases where it does not hold.

```text
Before: The abstract says the language models predicted story points better than deep learning models.
After:  On average, two models scored above the best baseline on both correlation measures. Two scored below it on one and above it on the other.
```

**A page's date given to text added later.** A page can show a publication date and still carry a note written years afterwards. Here the page says 2002, and the author's note speaks of #NoEstimates and links to a 2008 talk. When the passage you cite has no date of its own, write n.d.

```text
Before: James W. Grenning (2002). Planning Poker (author's account)
After:  James W. Grenning (n.d.). Planning Poker (author's account)
```

**A trick the author learned from someone, given as the author's own.** Keep the name the source gives.

```text
Before: Jeffries prefers slicing stories down to a single acceptance test.
After:  A trick Jeffries learned from Neil Killick is to slice until a story needs only one acceptance test.
```

**A problem the proposer never names, marked as the proposer's.** The `evidence` of a link from a problem is `origin` only when the source speaks of that problem. When the link is our inference, mark it `reading`.

```text
Before: evidence: origin
After:  evidence: reading
```

**"The same account" after another source has come in.** Name the account again, or the reader takes it to be the nearest one.

```text
Before: The same account says developers focus on new functions and bugs stay unfixed.
After:  A 2011 account says building only new functions in each timebox may not suit a software vendor: bugs stay unfixed unless escalated.
```

**A narrow word read as a wider one.** Check what the word refers to in its own chapter. The interdependencies Shape Up keeps out of a bet are between the parts of one project.

```text
Before: It keeps tangled dependencies out of a bet by shaping, and gives teams that must depend on each other no routine for doing so.
After:  It bets each project on one team, and we found no routine in the book for coordinating teams that depend on each other.
```

**What the source offers for a gap, left out of our reading.** A reading that names a gap also says what the source itself does about it.

```text
Before: Our reading: it does not remove urgent support work. Someone has to answer during the cycle.
After:  Our reading: it does not remove urgent support work. In the book's account, a real crisis still stops the work. A smaller company has to decide who answers during the cycle.
```

**A gate left out of one row of a figure.** Rows that compare versions of a flow invite the reader to compare their gates. List each row's gates from its source.

```text
Before: CI has passed
After:  CI, review, staging
```

**A study's name for a practice taken as this page's practice.** A thesis called its setup trunk-based. It had no separate branches and reviewed changes after they reached the trunk. Say what the study meant by the name before you report its result.

```text
Before: A thesis followed a company as it moved away from trunk-based development. Code reviews were then completed faster.
After:  Its trunk-based setup had no separate branches, and review came after a change reached the trunk. With merge requests, reviews closed sooner.
```

**A process named as an example, then given the steps that follow.** An article can name a workflow and go on to a general scenario.

```text
Before: A 2019 post names Release Flow and then walks through a hotfix made from the release branch.
After:  A 2019 post mentions Release Flow as a workflow that uses cherry-picks. It then walks through a general scenario.
```

**The reason for a rule written as something that happened.** A source can say what might go wrong without reporting that it did.

```text
Before: Someone forgets to cherry-pick the fix, and the next release has the bug again.
After:  The text warns that you might then forget to cherry-pick the fix.
```

**A heading inside a document given as its title.** Take the title from the top of the file you cite.

```text
Before: title: Introduction to GitLab Flow
After:  title: Introduction to Git workflows
```

**A rewrite drawn as work stacked on the old version.** A branch that leaves the tip of the first version says the second one adds to it. When the second replaces the first, draw no line between them.

**A tutorial's promise without the exceptions its reference page lists.** When both exist, read the reference page too.

```text
Before: git format-patch keeps the commit information.
After:  git format-patch records the author and the author date. A diff pasted into a commit message can break this.
```

**A limit the authors went on to fix, written as the state today.** A paper's introduction often describes what its own work changed. Put it in the past and say what changed.

```text
Before: Uber's engineers report that SubmitQueue processes changes in the order they are submitted.
After:  Uber's engineers report that SubmitQueue processed changes in the order they were submitted, and their 2025 paper describes further changes.
```

**A whole-window average without the change inside the window.** When the source shows that a rate moved a long way during the period, give the period and the later value too.

```text
Before: 34.5% of agent pull requests merged with no human review.
After:  Averaged per repository over the whole period, 34.5% of merged agent pull requests had no human review. By its last month the overall rate was roughly 12%.
```

**Two pages from one provider that disagree.** Report both, and do not pick one silently.

**A reference inside a source that does not support the sentence.** Check what the cited work studied before you repeat the claim.

```text
Before: Earlier work on Linux kernel patch series shows that dependent review predates modern platforms.
After:  A 2026 preprint says so. The reference it gives there is a study of the Apache server.
```

**A finding sentence that its own table does not bear out.** The results text can overstate, as an abstract can. Read the table the sentence points to.

**A measure renamed.** A summary says "time to merge" where the method section measures time until merge or abandonment. Take the definition from the method.

**A bar or a spacing that implies a speed.** In a schematic with a time axis, a shorter review bar reads as a faster review. Draw equal work equally long unless a source says otherwise.

**The date of a revision taken as the date of writing.** The date at the top of an article can be that of its last change. Look for the revision history before you give a year.

```text
Before: Pete Hodgson's longer article of 2017
After:  Pete Hodgson's longer article, published in early 2016
```

**A guide to an older revision cited as a guide to the current one.** A book or a tutorial can explain a specification that has since been replaced. Check which revision it links to.

```text
Before: The guide describes some rules differently from the specification.
After:  The guide explains the earlier RFC 22, so some of its rules differ from revision 2.
```

**One chapter read, and the whole book said to be silent.** Say which part you read.

```text
Before: Neither the specification nor the guide mentions AI agents.
After:  Neither the specification nor chapter 6 of the guide mentions AI agents.
```

**A practice missing from the material read as a practice not done.** A review of published material counts what people wrote about.

```text
Before: The practices for removing toggles were the least used group.
After:  Those practices were the least reported group. Material that omits a practice does not show that a company skips it.
```

**A ranking without the counts.** "Most often" among 50 people can mean six of them.

```text
Before: Respondents most often named code organization.
After:  In a survey of 50 developers, code organization had the most mentions, six.
```

**A step of one tool written as a step of the process.** Keep the tool the source names.

```text
Before: tag the released commit and delete the branch
After:  delete the branch. In Git, tag the released commit first.
```

**The source's own sentence without quotation marks.** Retelling a source sentence by sentence can leave its words in place. Put them in quotation marks or write them again.

```text
Before: It says they can hit the race to push at a team size where nobody would have thought about branching models before.
After:  That can happen in a team too small to have thought about branching models before.
```

**Advice about a variant given to the process itself.** Authors may recommend their own form of a process. Say whose form the advice is about.

```text
Before: Authors who combine it with requirements engineering advise running it first.
After:  Authors who combine its double-diamond form with requirements engineering advise running it first.
```

**A trial of an addition listed as the method's strength.** When the control group had the same tools, the trial tests what was added. Do not label the result as a strength of the whole method.

```text
Before: - **Strength:** four randomized trials tested a more scientific way of using the canvas and A/B testing.
After:  Four randomized trials tested a more scientific way of using the canvas and A/B testing.
```

**A voice from an earlier run turned into a complaint about this one.** A study that compares two years or two versions quotes people from both. Check which one each voice comes from.

**Your translation read as the original.** When you quote words you translated, say so in the sentence.

```text
Before: Its figures change "test solutions against user requirements" to "evaluate solutions".
After:  Its figures change, in our translation from German, "test solutions against user requirements" to "evaluate solutions".
```

**The year of a repository copy given as the year of the paper.** A copy on arXiv can be posted years after the paper appeared. Look for the journal reference.

**"Gives no number" without reading the replies.** An author may answer in the comments under their own post. Read them before you write that the source leaves something open.

**A mistake inside a figure that a source reproduces.** A report can redraw a standard's diagram and mislabel a box. Look at the page as an image, and compare it with a second account.

**Words changed inside quotation marks.** A second source can quote a sentence with a word left out, and memory can shorten a question. Copy from the original, letter for letter.

```text
Before: turns "is this good?" into "which of these looks most promising?"
After:  turns "Is this idea good or not?" into "Which of these ideas looks most promising?"
```

**A condition from the interviewer's question put into the answer.** In a transcript, check who said each limit.

```text
Before: interview people who recently switched
After:  interview people who switched
```

**Advice written as frequency.** A source that suggests how to write something has not counted how often it is written that way.

```text
Before: the impact wanted on them, often a change in behavior
After:  the impact wanted on them, which Adzic suggests describing as a change in behavior
```

**A reason taken from a nearby passage.** Check that the cause and the effect are joined in the source itself.

```text
Before: working a few designs at a time let product changes reach the current release
After:  spreading field research through the whole development process let product improvements go into the current release
```

**A title cut at the colon.** Copy the whole title, subtitle included, from the top of the source.

**"n.d." when the author has dated the work elsewhere.** A file can carry no date while the author's own announcement of it does. Look on their site before you write n.d.

**A group name the source does not use.** "The founders" turns four authors of one paper into the people who started a field. Name the authors or the project.

```text
Before: The founders' own advice is that the right participants, tools and place matter.
After:  The Utopia authors advise finding the right participants, tools, techniques and physical space.
```

**An abstract read as the whole study.** "No comparison" or "no effect" needs the full text when it is open.

```text
Before: The abstract reports one ward and names no comparison.
After:  Two neighboring wards also saw some reduction, for shorter runs.
```

**Numbered stages drawn side by side.** When the source numbers its stages, a figure that runs two of them at once says they overlap. Draw the order given, or cite what says they overlap.

**A number that belongs to another result.** A study can report one figure for failures and another for customer focus. Take the one for the claim you are qualifying.

```text
Before: benchmarking hindered customer focus. ...the model explained only 12% of the variance in reported failures.
After:  benchmarking hindered customer focus. ...the model explained only 5% of the variance in customer focus.
```

**Two counts of different things set side by side.** Before you compare what two studies found, check what each one counted.

```text
Before: A 2020 study reports 29 issues, of which the team addressed eight.
After:  The 2002 test recorded failures and errors, while the 29 also include complaints and feature requests.
```

**A source's fact kept and its citation dropped.** A field marked `reading` can still name a source, and needs one when its sentence reports what that source says. The check catches "Name says" for the authors on the page. It does not catch other wordings.

```text
Before: why: Mazur says large classical matrices are not useful until completed.
        evidence: reading
After:  why: Mazur says large classical matrices are not useful until completed.
        evidence: reading
        source: mazur-2012
```

**A color name that changes with the theme.** A legend that says "black dot" points at a white one in dark mode. The check rejects "black" and "white" before a mark, so name it by shape or size.

**Two merged documents each given a use the source does not give.** A foreword can say that two standards were merged, with their titles, and not say which systems each one served. Take the scope of each from its title, and the scope of the result from the source.

```text
Before: The standard merges DOD-STD-2167A, used for weapon systems, and DOD-STD-7935A, used for automated information systems
After:  The standard merges DOD-STD-2167A, on defense system software development, and DOD-STD-7935A, on documentation for automated information systems
```

**"Such as" dropped, so an example becomes the definition.** A source can name one technique for what a method does. Without the words that mark it as one, the page says the method requires it.

```text
Before: Developers synchronize their work with daily or weekly builds and tests
After:  Developers synchronize their work with techniques such as daily or weekly builds and tests
```

**The oldest box in a source's timeline called the first edition.** A slide can show versions back to one year without saying that nothing came before. Name the version and its year.

```text
Before: IPA's slides show a first edition in 1998
After:  IPA's slides show Common Frame 98, from 1998
```

**One part's scope given to the whole series.** A statement in the scope of two guides speaks for those two. Name them, with their year.

```text
Before: The guides exclude it.
After:  The 2025 Entry and Basic guides are for VSEs that do not develop it.
```

**An author's guess written as what the study showed.** A discussion section can end with "perhaps" or "it may be". The study did not find that. Say that the authors suggest it, and keep their doubt.

```text
Before: A case study of one small start-up suggests that smaller companies might feel they lack the resources
After:  The authors of a case study of one small start-up suggest it may be that smaller companies feel they lack the resources
```

**An update date written as the day a practice started.** An "updated on" line says when the page changed. Unless the source says the practice began then, say that the update states it.

```text
Before: Since 7 September 2026 a service assessment panel includes an AI expert
After:  A 7 September 2026 update to the assessment guidance adds an AI expert to panels
```

**A set of processes described without counting its list.** A recommended selection can hold one management process and several support processes. Count each group in the list before you say what a team has to staff.

```text
Before: The recommended scope includes independent quality assurance and several management processes
After:  The recommended scope includes independent quality assurance, three other support processes and project management
```

**A neighboring practice filed as a version of this one.** A source can keep its own practice apart from the one your page is about. Search it for your page's name before you call it a version.

```text
Before: Shore and Warden call their version "customer tests"
After:  Our reading: their "customer tests" are close to ATDD, although their text keeps them apart from acceptance testing.
```

**The day a site was built taken as the year of its page.** When every page of a site shows the same modification date, it tells you when the site was generated. Look for another date, or write n.d.

**A link on a paper's page that opens a different paper.** Read the title on the first page of a PDF before you count the paper as read. If it differs, cite what you did read, such as the abstract.

**A best-of-several score without its condition.** A benchmark can count a task as solved when any of several runs succeeds. Say so, and give the single-run score. The check rejects the short form of this measure in a sentence.

```text
Before: scored an F1 of 48.90% (reported as Pass@3)
After:  scored an F1 of 48.90% when a success in any of three runs counted. Averaged over single runs, it scored 32.18%.
```

**Two studies on one test object read as confirming each other.** Studies can share the software, the data or an author. Say what they share where you set them side by side.

**The authors' own "too few to claim" left behind.** A thesis or paper can report what respondents thought in one place and limit it in another. Search it for "too few", "cannot generalize" and "not claim".

**One body's duty given to another.** Check who the source says performs a step.

```text
Before: NASA projects that must use earned value review their baseline.
After:  For projects that require it, the Mission Directorate holds the review of the baseline.
```

**A date of issue taken as the date a rule took effect.** A guideline can apply months after it is published, and systems built in between are then older than the rule in force.

```text
Before: systems older than its 2010 guideline
After:  systems already in development or use when its 2010 guideline took effect
```

**A line in a figure that runs past a review which expects that work to be finished.** Read each review's entry criteria before you place the lines under it.

```text
Before: development still running at the third review
After:  development ends before the third review, which expects the development data to be complete
```

**A gap in other methods listed as this page's gap.** A study can find that two methods used under a standard lack something. That is not a finding about the standard.

```text
Before: Scaling agile methods. A study found that two Scrum variants give no guidance on it.
After:  Our reading: it does not show how to scale agile work. A study of two Scrum variants, not of the standard, found no guidance.
```

**A study's account of a standard read as its finding.** A background or methods section may explain what a standard says. The study did not observe it.

```text
Before: The radiotherapy authors also report a large difference in cost between class A and class B.
After:  The radiotherapy authors, whose tool was class B, also say class A and class B differ greatly in cost.
```

**A colour named in a figure that the reader's theme changes.** A note that says "black bar" is wrong in dark mode, where the bar is drawn light. Name the shape, and render the figure in both themes.

**A gender the source does not give.** A case can speak of "a participant" or "one leader" and never use a pronoun. Do not supply one when you retell it.

```text
Before: Before the fifth he agreed to ask the other two for their view first
After:  Before the fifth, that participant agreed to ask the other two for their view first
```

**An old announcement written in the present tense.** A press release says who owned or managed something on its day. Give the year and use the past.

```text
Before: PRINCE2 belongs to the portfolio. The Cabinet Office managed it until 2013.
After:  In 2013 the Cabinet Office, which then managed the portfolio, announced a joint venture.
```

## What not to write

A reader who works in the field notices these as written without attention.

| Pattern | Seen in a sample page | Instead |
|---|---|---|
| A closing turn that sets two things against each other | "The branches show where code is, not whether it works." | State the one thing that matters, with what would happen |
| A stock phrase for a failure | "Solving a problem nobody has." | Name the mistake: "Assuming what the problem is." |
| A sentence about the page's own rhetoric | "argue about that openly" | Give the sentence someone on the team would say |
| Advice true of any tool | "generating options becomes cheap" | A number or a step: how many mock-ups, decided when |
| A second half that adds no fact | "that leaves a team little official room to say which part it dropped" | Cut it |
| How the page was researched | "One web search for studies of C4 found none." | Say what the cited sources report |
| Exactly three bullets with a bold lead in every section | the same outline on three pages | Write as many as the source supports, and use a paragraph for a caveat |

The checks reject the second, the "shows X, not how" form of the first, and a report of the writer's own web search. The rest need a reader.

## Words of the field

This catalog has no shared glossary, on purpose. A sprint, a release or a gate is not the same thing in every method and every industry, and one meaning for the whole site would make some page wrong about its own subject.

- **Use the words of the source and of the people who work this way.** Do not replace them with a word from another page to make the two match.
- **Define them on the page that uses them,** under "Words used here", from this page's own sources. Two pages may define one word differently. Do not copy a definition from another page.
- **Say so when a neighbor differs.** If a reader who comes from a related process would take the word another way, or knows the same thing by another name, add that to the row.
- **Define what the page uses.** Two to six rows are usual. A page whose words are all everyday ones, or are explained where they first appear and not used again, has no such section.
- **The problem pages and the layer names stay in everyday words.** They are how a reader finds a page before knowing its field.

Another language follows the same rule. Its pages are written in the words that people in that field use in that language, which may be a translated term, a borrowed one or the original, and may differ from page to page. Define each word on the page in that language, and add the original word when a reader would meet it in the sources. Do not build one table of translations for the site.

## Plain English

Write plain English in sentences of 50 words or fewer, in the active voice. Give the year, the version, the name and the number instead of an adjective. The rejected words and patterns are in [`tools/style.yaml`](../../../tools/style.yaml); when you notice a stock phrase the list misses, add it there.

Take a position where you have one, marked as our reading. A page where everything depends helps nobody choose.

## Quotations and figures

Write in your own words. Quote at most a sentence, with quotation marks and a citation. Do not copy diagrams, even redrawn line by line.

**A venue or a note added to a source's title.** `x-pb-sources` takes the title as the source prints it, and the author the source signs. A publisher's abbreviation or the interviewer's name in brackets is not part of the title.

```text
Before: title: "Personas and Goal-Directed Design: An Interview with Kim Goodwin (UIE)"
After:  title: "Personas and Goal-Directed Design: An Interview with Kim Goodwin"
```

**A difference in ratings reported as how often.** A study that compares average scores does not say how often anyone told two things apart. Report the measure it used.

```text
Before: Its 54 lay participants could often tell them apart.
After:  On average, its 54 lay participants rated the human ones as more likely human-written and the generated ones as more likely AI-generated.
```

**The thinness of the record cut together with the account of the search.** Removing "which we could open" can remove the statement that records are few, and At a glance has to keep that statement. Keep it, and drop only what the sources do not show. Here they did not say whether two of the authors worked outside the company.

```text
Before: Records of use outside Amazon that we could open are few: one case study and two personal accounts.
After:  **Our reading:** records of how it fares in use are few. This page draws on a case study of one energy group and two personal accounts.
```

**A figure judged from a text copy.** A text extraction loses the labels and positions drawn in a figure. Before you remove a claim that rests on a figure, or call a choice your own, open the page as an image.

```text
Before: The paper asks for customer reviews. Where this page places them in the drawing is our choice.
After:  Its figure places them after preliminary design, before coding and after testing.
```

**One of two ranges given for the same thing.** An abstract and a conclusion can give different numbers. Give both, or say which one you took.

```text
Before: The author puts the testing effort often met in practice at 30 to 50%.
After:  His conclusion puts the effort often met in practice at 30 to 50%, while his abstract says testing relates to 30 to 40% of software activities.
```

**"None" read from the main table.** Before you write that no prompt, tool or group did something, read the appendix and the table of all runs. Then name the comparison the sentence holds for.

```text
Before: None of the prompts raised the share of checkpoints solved outright.
After:  In that comparison, on three GPT models, neither prompt raised the share of checkpoints solved outright.
```

**A result given to the wrong cause.** A source can use one step to learn something and another to get the gain. Say which step did which.

```text
Before: A prototype showed that four seconds would satisfy users, and cut development costs to $30 million.
After:  A prototype showed that four seconds would satisfy users. Another architecture could meet that, cutting development costs to $30 million.
```

**An option of one project type given to the whole method.** A tailorable method can offer a strategy only to some kinds of project, and say so in another chapter. Open the list of options for each project type before you use one as a reason for fit.

```text
Before: Its prototypical strategy is used above all where building the system carries risk.
After:  In a joint or in-house project, its prototypical strategy is used above all where building the system carries risk.
```

**A test server read as users.** Say where the releases in a study went. A team can deliver every week to a place that only stakeholders look at.

```text
Before: The company reports levels for the release built with weekly delivery.
After:  Its weekly steps went to a test server, where stakeholders gave feedback.
```

**A record of departures read as a list of what you use.** Check what an empty one means. A RUP development case lists what a project changes in the full process, so an empty one keeps everything.

```text
Before: Start from an empty development case and add only artifacts that someone will read.
After:  Start with no artifacts, add only those that someone will read, and record the result in the development case.
```

**A third group left out of a split.** A review can sort its cases into two kinds and a rest it could not sort.

```text
Before: The counts cover both kinds of prototyping.
After:  The counts cover all 39 cases: throwaway, evolutionary and those that do not say which.
```

**The authors' answer to a difficulty filed as their warning.** Where the authors say the method still applies, "strains" is our reading and not the proposer's.

```text
Before: effect: strains ... evidence: origin
After:  effect: strains ... evidence: reading
```

**A value that only a chart shows.** Open the charts of a source as images, since the text may report only the trend. Say what the baseline of the chart is.

```text
Before: Development error rates were all below the baseline.
After:  Development error rates were all below the baseline. A chart of errors in operation, drawn against a later baseline, puts the first project above it.
```

