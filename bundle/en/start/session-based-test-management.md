---
type: Starter Kit
title: Start Session-Based Test Management
description: Write a handful of charters, run sessions of about ninety minutes, keep one sheet for each and debrief the tester.
x-pb-id: session-based-test-management
x-pb-process: session-based-test-management
x-pb-reviewed: 2026-12-27
---
This kit needs a folder of text files and a spreadsheet. The [Session-Based Test Management page](../processes/session-based-test-management.md) has the reasons and the sources.

## Before you start

- Someone tests by exploring, and you cannot say afterwards what was tested.
- A test lead has time to debrief. Jonathan Bach, who wrote a 2000 article on the method, says that without debriefings the manager loses touch with the testing.
- **Our reading:** a build the tester can use today, and a place to report bugs.

## Smallest version

A charter for each session, an uninterrupted block of testing, a session sheet, and a debriefing. **Our reading:** without the debriefing you have only notes.

## First day

**Our reading:** the order and timing of these steps, and of the first two weeks, are ours. Where a step names a source, the point is theirs.

1. Write five charters in [the charter list](session-based-test-management/charters.md). Each is a mission with the areas to test.
2. Agree a session length. Bach's team used about ninety minutes, without timing strictly.
3. The tester picks a charter, copies [the session sheet](session-based-test-management/session-sheet.md) and runs one session.
4. Debrief with [the agenda](session-based-test-management/debrief.md): past, results, obstacles, outlook and feelings.
5. Turn what was not reached into new charters.

## First two weeks

Steps 1 to 3 follow Jonathan Bach's article. The review after about ten sessions, in step 4, is our reading.

1. Run a few sessions for each tester on the days they test. Bach expected about three on a typical day, since meetings and email take the rest.
2. Debrief a new tester as soon as possible after each session. With experienced testers, Bach's article says one meeting may cover several sessions.
3. When a charter proves much too large, narrow it or split it in the debriefing.
4. After about ten sessions, add up sessions and time by area in a spreadsheet, and read the notes and bugs beside the numbers.

## Templates

- [Charter list](session-based-test-management/charters.md)
- [Session sheet](session-based-test-management/session-sheet.md): charter, tester, start, time split, notes, bugs and issues.
- [Debriefing agenda](session-based-test-management/debrief.md)

## Signs it is working, signs it is not

**Our reading:** check these after two weeks.

| Working | Not working |
|---|---|
| The lead can say which areas were tested and which were not | Sheets pile up unread |
| Debriefings produce new charters | Every sheet looks the same |
| Testers leave the charter for an important problem and record it | Testers aim for a number of sessions a day |
| Issues and questions get an owner | Debriefings are cancelled when the week is busy |

## What to add next

**Our reading:** a small script that reads the sheets and sums time by area, once counting by hand takes too long. The Bachs' team scanned tagged text sheets with a tool.

## Hand it to your agent

Paste this into a coding agent in your repository.

```text
Set up Session-Based Test Management files for this repository. Work only on files.

1. Read the README, the code layout, the tests and any open TODO or issue files.
2. Create testing/charters.md: a table with the columns ID, mission, areas, priority and status. Propose five charters for risky or weakly tested parts you find, each naming the files behind your choice. Mark them "proposed" and leave priority as TODO.
3. Create testing/session-sheet.md with these headings: Charter; Areas; Tester; Start; Duration; Time split in percent (test design and execution, bug investigation and reporting, session setup); Charter versus opportunity in percent; Test notes; Bugs; Issues and questions.
4. Create testing/debrief.md with five prompts under Past, Results, Obstacles, Outlook and Feelings, then a line for new charters.
5. Create testing/sessions/README.md saying that each finished sheet is saved here as YYYY-MM-DD-tester-charterID.md.
6. Do not run a test session and do not fill in a sheet: a person tests. Do not ask me questions. End by listing what I must decide, such as who debriefs and how long a session lasts.
```
