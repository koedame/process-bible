# Session-Based Test Management

`session-based-test-management` · framework · Building it right · also called SBTM, session-based testing

Exploratory testing is split into chartered blocks of time, each ending in a written session sheet and a debriefing.

* This page as Markdown: https://process-bible.koeda.me/processes/session-based-test-management.md
* Origin: Jonathan Bach, James Bach, 2000
* Starter kit: [Start Session-Based Test Management](../kits/session-based-test-management.md)
* With AI (no-change-reported): Our reading is that the sheet and the debriefing assume a tester who can answer for the work. James Bach, in a post with comments from 2023, argues that a bot cannot accept that responsibility.[^bach-2023]

## Words used here

| Word | What it means here |
|---|---|
| Charter | The mission of one session: what to test or look for.[^bach-2000] **Our reading:** it is far smaller than a project charter or team charter. |
| Bug | On the session sheet, a concern about the quality of the product.[^bach-2000] |
| Issue | On the session sheet, a question or problem about the test process or the project at large.[^bach-2000] **Our reading:** issue trackers often use the word for bugs too. |
| Debriefing | A short talk between tester and test manager to make clear what happened in a session.[^bach-2000] |
| Opportunity testing | Testing that does not fit the charter of the session.[^bach-2000] |

## What it solves

- **Status that depends on each tester's telling.** Sheets in a tagged text format are scanned by a tool that sums them into tables and metrics.[^bach-2000]
- **No unit to plan with.** By learning in debriefings how much fits in a session, and counting the sessions done over time, the team estimates the work in a test cycle without planning it in detail.[^bach-2000]
- **Testing time that disappears.** In the article's example of two months of work, testers spent only about a third of their time testing, which the article says suggests a standing obstacle.[^bach-2000]
- **Exploration judged as uncontrolled.** Bach and Bolton say it was meant to defend exploratory work against people who were used to modeling testing in terms of test cases.[^bach-bolton-2015]

## What it does not solve

- **The skill of the testing.** The article warns that some testers may be far more productive than others, which may distort the numbers.[^bach-2000]
- **Dishonest or confused reporting.** A confused or biased test manager could easily distort the process and its metrics, and a silver-tongued tester could mislead the manager in the debriefing.[^bach-2000]
- **Our reading:** it does not say how to find bugs. It organizes and records the testing that a tester already knows how to do.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Management must see what exploratory testers did | fits | The article offers it for situations in which accountability is especially important.[^bach-2000] |
| Testers are interrupted all day | strains | A session excludes meetings, email and calls; Jonathan Bach's team allows a session to be suspended and resumed.[^bach-2000] |
| The test lead has no time to debrief | strains | To the extent that debriefings do not happen, the article says, the manager is out of touch with the test process.[^bach-2000] |
| A new test manager | strains | The article says the method may be difficult for new test managers, just after describing the burden of interpreting its many tables.[^bach-2000] |
| Testers who do not know the product | strains | A 2011 thesis says they may be slow to start, since no script gives expected results.[^pang-latif-2011] |

## Strengths and weaknesses

A 2011 master's thesis collected 22 questionnaire answers from people in 18 organizations, with one to eight years of experience of the method. In their opinion it needed less effort than testing from test cases and brought more benefit, above all in test design and execution. The thesis says the responses were too few to claim which approach is more cost-beneficial.[^pang-latif-2011]

**Our reading:** this shows that practitioners elsewhere used it and liked it. It does not measure defects or cost, and the authors found respondents through the literature, their contacts and referrals.

In a 2010 thesis, three of eight interviewed practitioners had used it. One of them also said there were not enough tools to control and track exploratory testing.[^bhatti-ghazi-2010]

- **Weakness:** Jonathan Bach writes that this kind of management "weighs especially heavily on the test manager", who must debrief and summarize.[^bach-2000]
- **Weakness:** it imposes a structure that good testing does not strictly need, and splitting interwoven tasks into sessions is not always easy or natural.[^bach-2000]
- **Weakness:** some respondents to the 2011 survey said the regular debriefings may take more meeting time, while also describing their benefits.[^pang-latif-2011]

## How to adopt it

Steps 2 to 4 follow Jonathan Bach's article. **Our reading:** steps 1 and 5 open and close the loop around them.

1. Write a handful of charters, each a mission with the areas to test.
2. Agree on a session length. Jonathan Bach's team used about ninety minutes, without timing strictly.[^bach-2000]
3. Give each session one sheet: charter, tester, start, time split, notes, bugs and issues.[^bach-2000]
4. Debrief each new tester as soon as possible after a session; the article says that with experienced testers one meeting may cover several. Its agenda is past, results, obstacles, outlook and feelings.[^bach-2000]
5. Turn what was not reached into new charters.

**Our reading:** the article's scanning tool is not needed to start. A folder of text files and a spreadsheet will show whether the debriefings are worth keeping.

## How it goes wrong

- **Debriefings dropped.** The Bachs tried it, and got poor session sheets and meaningless metrics.[^bach-2000]
- **Our reading:** watch for charters filled in without thought about how much to fix in advance. A 2017 study interviewed nine practitioners and listed 30 factors that influence the design of a charter and 35 things a charter may contain. It says evidence on how to design good charters is scarce, and that each item added narrows the room to explore.[^ghazi-2017]
- **Our reading:** counts get read as quality. A target for sessions per day rewards closing sheets. Read the notes and bugs beside the numbers.
- **Our reading:** watch for a charter followed past an important lead. Jonathan Bach's team tells testers it is fine to leave the charter for such a problem, and asks how much time went to opportunity testing.[^bach-2000]

## Problems it addresses

* `progress-invisible`: Session sheets are scanned into counts of sessions and time by task, which the team reports without calling a status meeting. (the proposer's own material)[^bach-2000]
* `test-coverage-unknown`: Each session is tagged with the product areas it covered, so the sheets can be summed by area and tester. (the proposer's own material)[^bach-2000]

## Problems it is named as not solving

* `regressions`: **Our reading:** A charter can ask for a regression pass, but it does not fix the steps that the tester repeats.[^bach-2000]
* `requirements-misread`: **Our reading:** A sheet can record a question about intended behavior as an issue, and someone outside the session still has to answer it.[^bach-2000]

## The rows the chooser weighs

* Fits `audit=traceability-required`: **Our reading:** Every session leaves a sheet that a third party can examine.[^bach-2000]
* Fits `customer-access=continuous`: **Our reading:** In Jonathan Bach's project, clients had instant online access to the session sheets, tables and metrics.[^bach-2000]

## Relations

* this implements [Exploratory testing](exploratory-testing.md): Jonathan Bach describes it as one way to bring more accountability to exploratory testing.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^bach-2000]: Jonathan Bach (2000). [Session-Based Test Management](https://www.satisfice.com/download/session-based-test-management?wpdmdl=1131&ind=0). Primary source, accessed 2026-12-27.

[^bach-bolton-2015]: James Bach, Michael Bolton (2015). [Exploratory Testing 3.0](https://www.satisfice.com/blog/archives/1509). Primary source, accessed 2026-12-27.

[^bhatti-ghazi-2010]: Khurram Bhatti, Ahmad Nauman Ghazi (2010). [Effectiveness of Exploratory Testing: An empirical scrutiny of the challenges and factors affecting the defect detection efficiency](https://www.diva-portal.org/smash/get/diva2:832837/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^pang-latif-2011]: Huan Pang, Noman Latif (2011). [Cost-Benefit Analysis of Exploratory Testing in Comparison with Scripted Testing](https://www.diva-portal.org/smash/get/diva2:830982/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^ghazi-2017]: Ahmad Nauman Ghazi, Ratna Pranathi Garigapati, Kai Petersen (2017). [Checklists to Support Test Charter Design in Exploratory Testing](https://arxiv.org/abs/1704.00988). Field study or report, accessed 2026-12-27.

[^bach-2023]: James Bach (2023). [Thinking Critically About AI](https://www.satisfice.com/blog/archives/487536). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
