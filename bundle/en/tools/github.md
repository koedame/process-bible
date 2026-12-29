---
type: Tool
title: Planning and tracking with GitHub Issues and Projects
description: Issues hold the work and Projects shows it as tables, boards and roadmaps, with no methodology enforced.
x-pb-id: github
x-pb-implements: []
x-pb-sources:
  - key: about-projects
    title: "About Projects"
    author: [GitHub]
    year: 2026
    url: https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects
    kind: primary
    accessed: 2026-12-27
  - key: about-issues
    title: "About issues"
    author: [GitHub]
    year: 2026
    url: https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues
    kind: primary
    accessed: 2026-12-27
  - key: planning
    title: "Planning and tracking work for your team or project"
    author: [GitHub]
    year: 2026
    url: https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/planning-and-tracking-work-for-your-team-or-project
    kind: primary
    accessed: 2026-12-27
  - key: best-practices
    title: "Best practices for Projects"
    author: [GitHub]
    year: 2026
    url: https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/best-practices-for-projects
    kind: primary
    accessed: 2026-12-27
  - key: quickstart
    title: "Quickstart for Projects"
    author: [GitHub]
    year: 2026
    url: https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/quickstart-for-projects
    kind: primary
    accessed: 2026-12-27
  - key: iterations
    title: "About iteration fields"
    author: [GitHub]
    year: 2026
    url: https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-iteration-fields
    kind: primary
    accessed: 2026-12-27
  - key: sub-issues
    title: "Adding sub-issues"
    author: [GitHub]
    year: 2026
    url: https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues
    kind: primary
    accessed: 2026-12-27
  - key: automations
    title: "Using the built-in automations"
    author: [GitHub]
    year: 2026
    url: https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-built-in-automations
    kind: primary
    accessed: 2026-12-27
  - key: board
    title: "Customizing the board layout"
    author: [GitHub]
    year: 2026
    url: https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout
    kind: primary
    accessed: 2026-12-27
  - key: insights
    title: "About insights for Projects"
    author: [GitHub]
    year: 2026
    url: https://docs.github.com/en/issues/planning-and-tracking-with-projects/viewing-insights-from-your-project/about-insights-for-projects
    kind: primary
    accessed: 2026-12-27
  - key: milestones
    title: "About milestones"
    author: [GitHub]
    year: 2026
    url: https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones
    kind: primary
    accessed: 2026-12-27
  - key: terms
    title: "GitHub Terms of Service"
    author: [GitHub]
    year: 2026
    url: https://docs.github.com/en/site-policy/github-terms/github-terms-of-service
    kind: primary
    accessed: 2026-12-27
x-pb-reviewed: 2026-12-27
---

GitHub Issues records work as issues in a repository, and GitHub Projects gathers issues and pull requests into tables, boards and roadmaps.[^about-issues][^about-projects] This page covers that planning side only. GitHub's documentation was read on 27 December 2026; the pages showed no revision date. GitHub's Terms of Service speaks of the name and logos as GitHub's trademarks.[^terms]

## What it implements

GitHub says that a project does not enforce a specific methodology and instead offers features that a team adapts to its own process.[^about-projects] For that reason this page lists no process as implemented by default.

- A backlog can be a table view, grouped by a priority field and summed over an estimate field. Both are custom fields that the team adds.[^quickstart]
- A board view takes its columns from the Status field by default, or from another single-select or iteration field.[^quickstart][^board]
- A roadmap view places items on a timeline by date and iteration fields.[^quickstart]
- Work breaks down through sub-issues, up to 100 per parent and eight levels deep.[^sub-issues]
- Issue dependencies record which issues block which.[^about-issues]
- An iteration field holds repeating blocks of time of any length, with optional breaks.[^iterations]
- Milestones group issues and pull requests within one repository and show how many are open and closed.[^milestones]

**Our reading:** these parts are enough to run a [Kanban Method](../processes/kanban-method.md) board or [Scrum](../processes/scrum.md) Sprints, but the team has to supply the rules. None of the pages read here sets up either one without configuration.

## Where it bends the process

- A column limit does not stop anyone, or any automation, from adding cards above it. The column header is highlighted when the count goes over.[^board]
- **Our reading:** a team that limits work in progress has to hold the limit by agreement. Limits belong to one view, so a second board view does not carry them.[^board]
- A new project turns on two workflows: closing an issue or pull request sets its status to Done, and so does merging a pull request.[^automations]
- A pull request that uses a keyword such as `fixes:` closes the linked issue.[^about-issues]
- **Our reading:** with these defaults, Done means closed or merged. A team whose [Definition of Done](../processes/definition-of-done.md) includes release or acceptance checks should change the workflows or add a status before Done.[^automations][^about-issues]
- Unfinished work can be moved in bulk from one iteration to another in a view grouped by iteration.[^iterations]
- **Our reading:** an iteration is a date range on an item. The pages read here describe no Sprint Goal, no events and no accountabilities, so a Scrum team keeps those outside the field.[^iterations]
- **Our reading:** milestones are tied to a repository, so a release that spans repositories needs a project field or one milestone in each.[^milestones]
- Insights does not track items that have been archived or deleted.[^insights]
- **Our reading:** archiving finished items can therefore remove them from the history that a burn-up chart shows. Check this before turning on automatic archiving.[^insights]

## What the vendor recommends

- Break a large issue into smaller ones, which allows parallel work and leads to smaller pull requests.[^best-practices]
- Use the description, README and status updates to share what a project is for and where it stands.[^best-practices]
- Keep one source of truth, for example one field for a target ship date.[^best-practices]
- Automate status changes and the adding and archiving of items.[^best-practices]
- Use issue forms and templates so that contributors give the information the team needs.[^planning]

To set up a project, create it from your organization or profile page as a blank table, board or roadmap, or from a template.[^quickstart] Fields are added from the rightmost header of a table view. Layout, grouping and filtering are under **View**.[^quickstart] For a current-iteration board, filter a board view with `iteration:@current`.[^quickstart]

Workflows are under **Workflows** in the project menu.[^quickstart] Column limits are set from the menu beside a column name.[^board] Iterations and breaks are edited on the project's settings page.[^iterations]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^about-projects]: GitHub (2026). [About Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects). Primary source, accessed 2026-12-27.

[^about-issues]: GitHub (2026). [About issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues). Primary source, accessed 2026-12-27.

[^planning]: GitHub (2026). [Planning and tracking work for your team or project](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/planning-and-tracking-work-for-your-team-or-project). Primary source, accessed 2026-12-27.

[^best-practices]: GitHub (2026). [Best practices for Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/best-practices-for-projects). Primary source, accessed 2026-12-27.

[^quickstart]: GitHub (2026). [Quickstart for Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/quickstart-for-projects). Primary source, accessed 2026-12-27.

[^iterations]: GitHub (2026). [About iteration fields](https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-iteration-fields). Primary source, accessed 2026-12-27.

[^sub-issues]: GitHub (2026). [Adding sub-issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues). Primary source, accessed 2026-12-27.

[^automations]: GitHub (2026). [Using the built-in automations](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-built-in-automations). Primary source, accessed 2026-12-27.

[^board]: GitHub (2026). [Customizing the board layout](https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout). Primary source, accessed 2026-12-27.

[^insights]: GitHub (2026). [About insights for Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/viewing-insights-from-your-project/about-insights-for-projects). Primary source, accessed 2026-12-27.

[^milestones]: GitHub (2026). [About milestones](https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones). Primary source, accessed 2026-12-27.

[^terms]: GitHub (2026). [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service). Primary source, accessed 2026-12-27.
