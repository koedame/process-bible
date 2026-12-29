# Comparisons, combinations and tools

The pages that set several processes side by side, say which work together, and say how a management tool shapes a process. The ids in brackets are the processes on the page. A set of processes with no page here has no comparison in the catalog.

## Comparisons

* [Continuous Delivery and Continuous Deployment](compare/continuous-delivery-vs-continuous-deployment.md) (`continuous-delivery`, `continuous-deployment`): Delivery keeps every change ready and lets people choose when to release it, while deployment releases each change that passes the tests.
* [Double Diamond, design thinking and the Design Sprint](compare/design-process-models.md) (`double-diamond`, `design-thinking`, `design-sprint`): All three widen and narrow options twice; they differ in when users come in and whether the time is fixed.
* [OKR and Hoshin Kanri](compare/okr-vs-hoshin-kanri.md) (`okr`, `hoshin-kanri`): OKR publishes goals and grades them within a quarter; Hoshin Kanri negotiates a year's plan down and back up, then reviews it monthly.
* [SAFe, LeSS, Nexus and Scrum@Scale](compare/scaling-scrum.md) (`scaled-agile-framework`, `large-scale-scrum`, `nexus`, `scrum-at-scale`): Four ways to run many Scrum-style teams, which differ in what they add above the teams and how often the whole is planned.
* [Scrum and the Kanban Method](compare/scrum-vs-kanban-method.md) (`scrum`, `kanban-method`): Scrum bounds a team's work with a fixed period, and the Kanban Method bounds it with a limit on how much is open at once.
* [Test-Driven, Behaviour-Driven and Acceptance Test-Driven Development](compare/test-first-approaches.md) (`test-driven-development`, `behaviour-driven-development`, `acceptance-test-driven-development`): All three write a test before the code, but they differ in who writes it, how large a piece of work it covers, and what passing it proves.
* [Trunk-Based Development, GitHub Flow, GitLab Flow and Git Flow](compare/branching-models.md) (`trunk-based-development`, `github-flow`, `gitlab-flow`, `git-flow`): The four differ in how many branches live on and how many places a finished change passes before users get it.
* [Vibe coding, spec-driven development and agentic engineering](compare/ai-coding-approaches.md) (`vibe-coding`, `spec-driven-development`, `agentic-engineering`): The three differ in what a person reads before and after an agent writes the code, from nothing, to staged documents, to plans, diffs and tests.
* [Waterfall, V-model, W-model and Spiral](compare/sequential-life-cycles.md) (`waterfall-model`, `v-model`, `w-model`, `spiral-model`): The four differ in when test work starts and in what decides the next step, so a mistake made in the requirements stays hidden for different lengths of time.

## Combinations

* [Handling an incident from page to postmortem](combine/handling-an-incident.md) (`on-call-rotation`, `incident-command-system-for-software-incidents`, `blameless-postmortem`; work together): A rotation gets the page to a person, incident command organizes the response, and a blameless postmortem turns it into changes.
* [Scrum with dual-track agile](combine/scrum-with-dual-track-agile.md) (`scrum`, `dual-track-agile`; work together): Scrum sets when work is selected and inspected, and dual-track agile tests ideas continuously before and while the team builds.
* [Scrum with Extreme Programming](combine/scrum-with-extreme-programming.md) (`scrum`, `extreme-programming`; work together): Scrum sets when a team plans, shows and reflects, and Extreme Programming supplies the engineering practices Scrum leaves to the team.
* [Scrum with the Kanban Method](combine/scrum-with-kanban-method.md) (`scrum`, `kanban-method`; work together): Scrum keeps the goal, the roles and the events, and a Kanban limit decides when each item may start inside the Sprint.
* [Spec-driven development with Test-Driven Development and code review](combine/checking-agent-written-code.md) (`spec-driven-development`, `test-driven-development`, `code-review`; work together): With an agent writing the code, the specification states the intent, tests check behavior as each piece is built, and a reviewer reads what neither of them checks.
* [Trunk-Based Development with Feature toggles and Continuous Delivery](combine/releasing-from-the-trunk.md) (`trunk-based-development`, `feature-toggles`, `continuous-delivery`; work together): Trunk-Based Development keeps one shared line, Continuous Delivery keeps that line releasable, and Feature toggles hide work that is merged but not finished.
* [V-model with Scrum](combine/v-model-with-scrum.md) (`v-model`, `scrum`; work together): In a regulated domain the V-model can hold requirements, baselines and checks for a release while Scrum runs the work at its base.

## Tools

* [Azure Boards processes (Basic, Agile, Scrum, CMMI)](tools/azure-boards.md) (`scrum`, `sprint`, `capability-maturity-model-integration`): A work tracking service whose four built-in processes set the work item types and states a project starts with.
* [Basecamp communication cycle](tools/basecamp.md) (`shape-up`): Project spaces with to-dos, message boards, card tables, hill charts and scheduled questions, shaped by how 37signals works.
* [Planning and tracking with GitHub Issues and Projects](tools/github.md): Issues hold the work and Projects shows it as tables, boards and roadmaps, with no methodology enforced.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
