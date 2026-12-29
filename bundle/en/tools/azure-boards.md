---
type: Tool
title: Azure Boards processes (Basic, Agile, Scrum, CMMI)
description: A work tracking service whose four built-in processes set the work item types and states a project starts with.
x-pb-id: azure-boards
x-pb-implements: [scrum, sprint, capability-maturity-model-integration]
x-pb-sources:
  - key: choose
    title: "Default processes and process templates"
    author: [Microsoft]
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/choose-process
    kind: primary
    accessed: 2026-12-27
  - key: plan
    title: "Plan and track work in Azure Boards"
    author: [Microsoft]
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/devops/boards/get-started/plan-track-work
    kind: primary
    accessed: 2026-12-27
  - key: agile
    title: "Agile process work item types"
    author: [Microsoft]
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/agile-process
    kind: primary
    accessed: 2026-12-27
  - key: scrum
    title: "Manage Scrum process template objects"
    author: [Microsoft]
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/scrum-process
    kind: primary
    accessed: 2026-12-27
  - key: cmmi
    title: "Understand CMMI process template artifacts"
    author: [Microsoft]
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/cmmi-process
    kind: primary
    accessed: 2026-12-27
  - key: wip
    title: "Set Work in Progress limits"
    author: [Microsoft]
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/devops/boards/boards/wip-limits
    kind: primary
    accessed: 2026-12-27
  - key: sprints
    title: "Manage sprint timelines"
    author: [Microsoft]
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/devops/boards/sprints/define-sprints
    kind: primary
    accessed: 2026-12-27
  - key: inherit
    title: "Process customization and inheritance"
    author: [Microsoft]
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/devops/organizations/settings/work/inheritance-process-model
    kind: primary
    accessed: 2026-12-27
  - key: states
    title: "About workflow states in backlogs and boards"
    author: [Microsoft]
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/devops/boards/work-items/workflow-and-state-categories
    kind: primary
    accessed: 2026-12-27
  - key: change
    title: "Change a project process from Basic to Agile"
    author: [Microsoft]
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/devops/organizations/settings/work/change-process-basic-to-agile
    kind: primary
    accessed: 2026-12-27
  - key: practices
    title: "Best practices for Agile product management"
    author: [Microsoft]
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/devops/boards/best-practices-agile-project-management
    kind: primary
    accessed: 2026-12-27
  - key: trademarks
    title: "Microsoft Trademark and Brand Guidelines"
    author: [Microsoft]
    year: 2026
    url: https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks
    kind: primary
    accessed: 2026-12-27
x-pb-reviewed: 2026-12-27
---

Azure Boards is the work tracking part of Azure DevOps. Each project runs on a process (Basic, Agile, Scrum or CMMI) that sets its work item types and states.[^choose] Microsoft's pages were read on 27 December 2026 and showed revision dates from November 2025 to July 2026. Microsoft states that the names of its products and services are its brand assets.[^trademarks]

## What it implements

The four default processes differ mainly in their work item types.[^choose]

| Process | Planning items | States | What Microsoft says it is for |
|---|---|---|---|
| Basic | Epic, Issue, Task[^choose] | To Do, Doing, Done[^choose] | the simplest tracking[^choose] |
| Agile | Epic, Feature, User Story, Task, with Bug tracked separately[^choose] | New, Active, Resolved, Closed, Removed[^choose] | teams using Agile methods, including Scrum[^choose] |
| Scrum | Epic, Feature, Product Backlog Item, Task, Bug, Impediment[^choose] | New, Approved, Committed, Done, Removed[^choose] | teams that practice Scrum[^choose] |
| CMMI | Epic, Feature, Requirement, Task, Change Request, Issue, Risk, Review[^choose] | Proposed, Active, Resolved, Closed[^choose] | formal change management and an auditable record of decisions[^choose] |

- Every process gives each team boards and backlogs, and the board columns follow the states of the chosen process.[^plan]
- For blocking issues, the Agile process has an Issue work item type and the Scrum process has an Impediment type.[^agile][^scrum]
- New projects come with predefined sprints that have no dates until someone sets them.[^sprints]
- Microsoft says the Scrum process supports Scrum as the Scrum organization defines it.[^choose]
- The CMMI process page bases its guidance on CMMI version 1.3 and says the content is not being updated to later versions.[^cmmi]

**Our reading:** the Scrum and CMMI processes supply the record-keeping of those approaches, not the practice. The CMMI process tracks requirements, changes, risks and reviews. Our [CMMI page](../processes/capability-maturity-model-integration.md) covers appraisal and process improvement, which work item types do not perform.[^cmmi]

## Where it bends the process

- The default workflows allow a move from any state to any other state. A team can customize them to restrict transitions.[^choose]
- **Our reading:** out of the box, no state acts as a gate. A team that needs approval before work starts, as in formal change control, has to add rules or restrict transitions.[^choose]
- Work-in-progress limits are soft: a column can exceed its limit, and the board highlights the count.[^wip]
- **Our reading:** a [Kanban Method](../processes/kanban-method.md) team has to treat the limit as its own policy, since the board will accept the extra item.[^wip]
- **Our reading:** Approved and Committed are states of this tool. Microsoft says they map to Scrum events, but our [Scrum](../processes/scrum.md) page, which follows the Scrum Guide, names no such states. Teams should agree what each one means.[^choose]
- The default CMMI workflow has no Removed state, and a dropped item is closed with a reason such as Deferred or Rejected.[^choose]
- The Basic process has no estimate field for requirements, while Agile uses Story Points, Scrum uses Effort and CMMI uses Size.[^practices]

Microsoft's pages disagree about changing a project's process. The process overview says the base process cannot be changed after the project is created.[^choose] The inheritance page and a how-to article say a project can be switched from one process to another, for example from Basic to Agile.[^inherit][^change]

After such a switch, the how-to asks you to update work item types, states and board column mappings by hand.[^change] **Our reading:** treat the choice as costly to change, and try the switch on a copy or a test project before relying on it.[^change][^inherit]

## What the vendor recommends

- Choose Basic for the simplest tracking, Agile for user stories with separate testing work, Scrum for teams that follow Scrum, and CMMI for formal change control.[^choose]
- Define a team for each delivery group, typically of about five to nine people, with its own area path and iterations.[^practices]
- Pick a common cadence, typically one to four weeks, or consider continuous flow with work-in-progress limits.[^practices]
- Use retrospectives, velocity charts and dashboards to find improvements.[^practices]
- Start work-in-progress limits low, at roughly two or three items in each stage for each person on the team.[^wip]
- Treat CMMI as a base for process improvement, not as a checklist to follow word for word.[^cmmi]

**Project settings > Process** shows which process a project uses.[^choose] The four system processes are locked. To customize one, create an inherited process under **Organization settings**, which needs administrator rights.[^inherit][^choose] Sprint dates are set from **Boards > Sprints**, on the **Backlog** tab.[^sprints] Work-in-progress limits are on the **Columns** page of the board settings.[^wip] Custom states change the shared workflow, while board columns change only one team's view.[^states]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^choose]: Microsoft (2026). [Default processes and process templates](https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/choose-process). Primary source, accessed 2026-12-27.

[^plan]: Microsoft (2026). [Plan and track work in Azure Boards](https://learn.microsoft.com/en-us/azure/devops/boards/get-started/plan-track-work). Primary source, accessed 2026-12-27.

[^agile]: Microsoft (2026). [Agile process work item types](https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/agile-process). Primary source, accessed 2026-12-27.

[^scrum]: Microsoft (2026). [Manage Scrum process template objects](https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/scrum-process). Primary source, accessed 2026-12-27.

[^cmmi]: Microsoft (2026). [Understand CMMI process template artifacts](https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/cmmi-process). Primary source, accessed 2026-12-27.

[^wip]: Microsoft (2026). [Set Work in Progress limits](https://learn.microsoft.com/en-us/azure/devops/boards/boards/wip-limits). Primary source, accessed 2026-12-27.

[^sprints]: Microsoft (2026). [Manage sprint timelines](https://learn.microsoft.com/en-us/azure/devops/boards/sprints/define-sprints). Primary source, accessed 2026-12-27.

[^inherit]: Microsoft (2026). [Process customization and inheritance](https://learn.microsoft.com/en-us/azure/devops/organizations/settings/work/inheritance-process-model). Primary source, accessed 2026-12-27.

[^states]: Microsoft (2026). [About workflow states in backlogs and boards](https://learn.microsoft.com/en-us/azure/devops/boards/work-items/workflow-and-state-categories). Primary source, accessed 2026-12-27.

[^change]: Microsoft (2026). [Change a project process from Basic to Agile](https://learn.microsoft.com/en-us/azure/devops/organizations/settings/work/change-process-basic-to-agile). Primary source, accessed 2026-12-27.

[^practices]: Microsoft (2026). [Best practices for Agile product management](https://learn.microsoft.com/en-us/azure/devops/boards/best-practices-agile-project-management). Primary source, accessed 2026-12-27.

[^trademarks]: Microsoft (2026). [Microsoft Trademark and Brand Guidelines](https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks). Primary source, accessed 2026-12-27.
