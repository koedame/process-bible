# Board

| Options | Ready (5) | Doing (3) | Waiting for review (2) | Reviewing (2) | Done |
|---|---|---|---|---|---|
| not promised yet | **commitment point** →  promised from here | | | | ← **delivery point**: the requester has it |

The number in brackets is the most items the column may hold.

## Rules for moving an item

- Into Ready: the requester and the team agree it should be done next, and it has an owner to ask.
- Into Doing: someone has room. They take the top item of Ready.
- Into Waiting for review: the change builds, its tests pass and the description says how to check it.
- Into Reviewing: a reviewer takes the oldest waiting item first.
- Into Done: merged and in the hands of the person who asked.

## When a limit is full

Pull nothing into that column. Help finish an item in it, or in a column after it.

## Blocked items

Mark the item, write what it waits for and the date. It still counts against the limit.
