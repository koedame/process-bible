# Threat modeling session, 90 minutes

| Minutes | Question | Do |
|---|---|---|
| 0 to 30 | What are we working on? | One person draws the data flows and trust boundaries. Others correct it. |
| 30 to 60 | What can go wrong? | Walk along each arrow that crosses a boundary. Write each threat, without judging it yet. |
| 60 to 80 | What are we going to do about it? | Eliminate, mitigate, transfer or accept. Name an owner. |
| 80 to 90 | Did we do a good enough job? | Check the drawing and the list. Pick the next date. |

Prompts for an arrow that crosses a boundary:

- Who can send this, and how do we know it is them?
- What if it is changed on the way, or sent twice?
- What does the answer reveal to someone who should not see it?
- What if a very large number of these arrive?
- Would we know afterwards who did it?
