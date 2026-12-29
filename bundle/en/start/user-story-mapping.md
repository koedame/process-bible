---
type: Starter Kit
title: User Story Mapping starter kit
description: A first mapping session for one user goal, ending in an end-to-end first release with a measure.
x-pb-id: user-story-mapping
x-pb-process: user-story-mapping
x-pb-reviewed: 2026-12-27
---
This kit produces a first story map for one user and one goal. See the [User Story Mapping page](../processes/user-story-mapping.md) for where a map helps and where it does not.

Steps marked **Our reading** are this catalog's advice. The sources for the others are on the [User Story Mapping page](../processes/user-story-mapping.md).

## Before you start

**Our reading:** check these as well.

- You are planning a product or a feature that has steps a user goes through.
- People who understand the users and at least one developer can give half a day.
- A pile of unrelated fixes does not make a map. Keep a list for those.

## Smallest version

Activities and tasks from left to right, details below with the most necessary highest, and one line that marks a first release working from end to end.

## First day

Follow the [session guide](user-story-mapping/session-guide.md).

1. Write a short brief: what the product or feature is, who uses it and why the organization wants it.
2. Lay out activities and main tasks left to right, broad and shallow, starting with the most important user. Do this before any screen details.
3. Break tasks down and look for variations and failures. Have people who understand the users find holes, and developers point out risky or expensive parts.
4. **Our reading:** keep this first session to one user goal, so the group can finish walking it.

## First two weeks

Steps 1 and 2 follow the Story Map Concepts quick reference, and steps 3 and 4 Jeff Patton. Taking them up in the first two weeks is our reading.

1. Draw lines for releases, and give each a target outcome and a measure.
2. Slice the first release again into three or more delivery phases, beginning with the simplest version that works end to end.
3. Walk the map with users and stakeholders. Patton reports that users often point out missing steps.
4. Build the first slice, and use the map as the planning board with the next stories marked on it.

## Templates

- [Product brief](user-story-mapping/brief.md)
- [Session guide](user-story-mapping/session-guide.md)
- [Story map](user-story-mapping/story-map.md)

## Signs it is working, signs it is not

The "Working" list and the last line under "Not working" are our reading.

Working:

- People point at the map to say what a release will and will not do.
- A walk-through turns up a missing step before anyone builds.

Not working:

- The group starts on screen details before it has written down the activities.
- One person writes the map for everyone, and stakeholders never walk it.
- The map is copied into a tracker as a list and the order is lost.

## What to add next

**Our reading:** add these when the need shows.

- The map checks neither demand nor dates. Test demand with the [Product Discovery kit](product-discovery.md).
- If nobody can say why a release matters, draw an [impact map](impact-mapping.md) above it.
- Add [user stories](../processes/user-stories.md) detail only for the slice you build next.

## Hand it to your agent

Copy the three template files into `docs/story-map/` in your repository. Then paste this to your coding agent.

```text
We are preparing a user story mapping session for the product in this repository.

Read docs/story-map/brief.md, docs/story-map/session-guide.md and docs/story-map/story-map.md, then the README and the code.

Do this without stopping to ask me questions:
1. Fill docs/story-map/brief.md from the repository. Write "not known yet" where it says nothing.
2. In docs/story-map/story-map.md, draft only the backbone: activities and main tasks for the most important user, left to right. Mark every item "draft" and name the file it came from, or "guess".
3. Put failure cases and variations you found in the code under "Questions for the session", not on the map.
4. Do not draw release lines. The people in the session do that.

Delete the invented examples from the files you fill.

End with who should attend.
```

**Our reading:** have the people who will build the product tell the story aloud and move the cards themselves. A drafted backbone is something to argue with.
