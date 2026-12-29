# Problems

Situations teams find themselves in. The ids under each one are processes; the card `processes/<id>.md` says how it addresses the problem or why it does not, and from which source.

## We are not sure what to build

### `fragmented-service`: Each team fixes its screen, not the service

A customer's task crosses channels and departments, and no one designs the whole of it.

- Sounds like: "Customers repeat the same details to each department." "A web change creates more phone calls."
- Addressed by: `service-design`
- Named as not solving it: `gov-uk-agile-delivery-phases`

### `goals-disconnected-from-features`: Features do not trace back to a goal

The team delivers requested items without knowing which business or user outcome each one serves.

- Sounds like: "Asked why an item is on the roadmap, people name a requester." "Release notes grow while the target metric stays flat."
- Addressed by: `continuous-discovery`, `evolutionary-delivery`, `goal-directed-design`, `hoshin-kanri`, `impact-mapping`, `okr`, `sprint-planning`, `user-story-mapping`
- Named as not solving it: none recorded

### `usability-problems-stay`: Known usability problems never get fixed

Studies or reviews find problems, but the findings sit in a report while the design ships unchanged.

- Sounds like: "The same issue appears in two rounds of testing." "Research reports are opened once."
- Addressed by: `dual-track-agile`, `experience-based-co-design`, `rite-method`
- Named as not solving it: `customer-development`, `designops`, `human-centred-design-for-interactive-systems`, `researchops`, `service-design`

### `discovery-stops-at-delivery`: Research stops once development starts

Ideas are checked once at the start, then the backlog fills with requests while the developers keep building.

- Sounds like: "The last user interview was before the project kickoff." "Developers wait while the next items are being figured out." "Backlog items have no stated outcome they should change."
- Addressed by: `continuous-discovery`, `dual-track-agile`, `lean-ux`
- Named as not solving it: `design-sprint`, `design-thinking`, `experience-based-co-design`, `goal-directed-design`, `participatory-design`, `researchops`

### `flat-backlog-loses-big-picture`: The backlog hides the whole product

A long ranked list of small items no longer shows how they fit into what a user does from start to finish.

- Sounds like: "A release ships half of a user task." "The backlog has hundreds of items that nobody has read this year."
- Addressed by: `user-story-mapping`
- Named as not solving it: `example-mapping`, `product-backlog-refinement`, `user-stories`

### `prototype-too-slow`: Trying an idea takes too much setup

A throwaway tool or prototype costs more process and skill than the question is worth.

- Sounds like: "Ideas are argued about because building one is too slow." "Non-programmers wait on developers for small tools."
- Addressed by: `code-and-fix-model`, `design-sprint`, `design-thinking`, `vibe-coding`
- Named as not solving it: none recorded

### `requirements-unstatable`: Users cannot say what they need up front

The people asking for software can only judge it once they see something working, so early written requirements turn out wrong.

- Sounds like: ""That's not what I meant" at the first demo." "Change requests cluster right after people first try the product." "Sign-off on the specification stalls for weeks."
- Addressed by: `contextual-design`, `dynamic-systems-development-method`, `evolutionary-prototyping`, `human-centred-design-for-interactive-systems`, `iterative-and-incremental-development`, `mil-std-498-software-development-and-documentation`, `participatory-design`, `rapid-application-development`, `spiral-model`
- Named as not solving it: `automotive-spice`, `bmad-method`, `cleanroom-software-engineering`, `definition-of-ready`, `planning-poker`, `waterfall-model`

### `building-unwanted-things`: We build things nobody ends up using

Teams spend months on features or products before anyone checks that people want them.

- Sounds like: "Shipped features show little or no use." "Sales or support first hear about a feature after release." "Nobody can name the customer who asked for it."
- Addressed by: `common-frame-2013`, `contextual-design`, `continuous-discovery`, `customer-development`, `design-sprint`, `design-thinking`, `double-diamond`, `dual-track-agile`, `impact-mapping`, `iso-iec-ieee-15288-system-life-cycle-processes`, `jobs-to-be-done`, `lean`, `lean-software-development`, `lean-startup`, `lean-ux`, `product-discovery`, `working-backwards`
- Named as not solving it: `automotive-spice`, `capability-maturity-model-integration`, `code-and-fix-model`, `continuous-delivery`, `definition-of-done`, `feature-driven-development`, `goal-directed-design`, `mlops`, `platform-engineering`, `readme-driven-development`, `rite-method`, `scrumban`, `shape-up`, `site-reliability-engineering`, `toyota-production-system`

### `wrong-requirements-built-faithfully`: We built what was written, and what was written was wrong

A requirement misses a hazard or asks for the wrong behavior, and every later step implements and checks it faithfully.

- Sounds like: "Every test against the requirements passes and the system still does the wrong thing." "A fault traces back to a requirement that was reviewed, built and tested as written."
- Addressed by: none recorded
- Named as not solving it: `do-178c-software-considerations-in-airborne-systems-and-equipment-certification`

### `user-needs-unknown`: We guess how people actually work

Designers and developers decide how the product behaves from their own assumptions, without having watched people do the task.

- Sounds like: "Users keep a spreadsheet or paper workaround beside the product." "Design debates end with whoever is most senior." "Screens mirror the database tables, not the task."
- Addressed by: `contextual-design`, `continuous-discovery`, `design-thinking`, `experience-based-co-design`, `goal-directed-design`, `gov-uk-agile-delivery-phases`, `human-centred-design-for-interactive-systems`, `jobs-to-be-done`, `participatory-design`, `quality-function-deployment`, `service-design`
- Named as not solving it: `acceptance-test-driven-development`, `behaviour-driven-development`, `dark-launching`, `design-critique`, `design-sprint`, `designops`, `error-budget-policy`, `example-mapping`, `extreme-programming`, `fagan-inspection`, `iec-62304-medical-device-software-life-cycle-processes`, `impact-mapping`, `large-scale-scrum`, `pair-programming`, `planning-game`, `product-backlog-refinement`, `rite-method`, `scaled-agile-framework`, `specification-by-example`, `spike`, `sprint-review`, `team-software-process`, `test-driven-development`, `user-story-mapping`, `wardley-mapping`, `working-backwards`

## People do not share the same understanding

### `docs-out-of-date`: Documentation lags behind the software

Documents live apart from the code and are updated late or not at all.

- Sounds like: "New joiners are told to ignore the wiki." "What the documents describe differs from what the software does."
- Addressed by: `behaviour-driven-development`, `docs-as-code`, `readme-driven-development`, `specification-by-example`
- Named as not solving it: `design-docs`, `spec-driven-development`, `threat-modeling`

### `domain-not-shared`: No one sees how the whole business works

Knowledge of the business process is spread across specialists, so service and team boundaries are drawn in the wrong places.

- Sounds like: "Two teams use one word for different things." "One business change requires edits in many services."
- Addressed by: `eventstorming`, `feature-driven-development`
- Named as not solving it: none recorded

### `decisions-forgotten`: Nobody remembers why we decided that

The reasons behind past choices are gone, so people reopen them or avoid changing them.

- Sounds like: "The same debate recurs each year." "A workaround survives because no one dares remove it."
- Addressed by: `ai-driven-development-lifecycle`, `architecture-decision-records`, `bmad-method`, `design-docs`, `email-patch-review-workflow`
- Named as not solving it: `eventstorming`, `lean-ux`, `set-based-concurrent-engineering`, `sociocracy`, `synchronize-and-stabilize`

### `knowledge-silos`: Only one person understands each part

Work waits for a particular person, and their absence stops it.

- Sounds like: "Holiday plans are built around one developer." "One reviewer is added to every change in a module."
- Addressed by: `blameless-postmortem`, `chatops`, `code-review`, `collective-code-construction-contract`, `design-critique`, `disaster-recovery-testing-and-game-days`, `docs-as-code`, `extreme-programming`, `fagan-inspection`, `innersource`, `mob-programming`, `pair-programming`, `pull-request-review`
- Named as not solving it: `ai-pair-programming`, `feature-driven-development`, `holacracy`, `research-plan-implement`

### `requirements-misread`: We build the wrong reading of a requirement

Product, development and testing each read a requirement differently and find out only after it is built.

- Sounds like: "Stories are reopened because the behavior was "expected otherwise"." "Testers and developers argue about whether something is a bug." "Questions about edge cases come up halfway through the implementation."
- Addressed by: `acceptance-test-driven-development`, `behaviour-driven-development`, `eventstorming`, `example-mapping`, `quality-function-deployment`, `readme-driven-development`, `specification-by-example`, `sprint-planning`, `user-stories`, `user-story-mapping`, `v-model`, `w-model`, `working-backwards`
- Named as not solving it: `definition-of-done`, `exploratory-testing`, `harness-engineering`, `session-based-test-management`, `test-driven-development`

### `work-starts-unready`: Work starts before it is understood

Items enter development with open questions, then stall or grow while people chase answers.

- Sounds like: "Stories carry over because a decision was missing." "Estimates double a few days after work begins."
- Addressed by: `definition-of-ready`, `dual-track-agile`, `example-mapping`, `product-backlog-refinement`, `shape-up`
- Named as not solving it: `noestimates`, `jobs-to-be-done`, `sprint-planning`

## We learn we were wrong too late

### `defects-found-late`: Defects surface long after they were made

Testing and review happen after most of the work is done, when fixes are slow and expensive.

- Sounds like: "Bugs found in the last week before release take longer to fix than the feature took to build." "The test phase is cut to keep the date." "Users find bugs that all test cases passed."
- Addressed by: `cleanroom-software-engineering`, `exploratory-testing`, `fagan-inspection`, `lean-software-development`, `pair-programming`, `synchronize-and-stabilize`, `team-software-process`, `test-driven-development`, `toyota-production-system`, `w-model`
- Named as not solving it: `code-review`, `iso-iec-ieee-29119-software-testing`, `microsoft-security-development-lifecycle`, `prince2`, `product-discovery`, `pull-request-review`, `sprint-review`, `v-model`, `waterfall-model`

### `design-flaws-found-in-code`: Design mistakes show up after coding

A design is committed to before others have examined it or the alternatives, and the objections arrive once code exists.

- Sounds like: "Review comments ask for a different architecture." "A finished branch is thrown away."
- Addressed by: `design-critique`, `design-docs`, `fagan-inspection`, `feature-driven-development`, `microsoft-security-development-lifecycle`, `rfc-process`, `set-based-concurrent-engineering`, `threat-modeling`, `waterfall-model`
- Named as not solving it: `code-review`, `production-readiness-review`, `working-backwards`

### `late-integration`: Integration problems pile up until the end

Parts built separately for weeks do not fit together, and the fixing lands close to the release date.

- Sounds like: "Merging a branch takes days." "Two parts that each worked alone fail together." "Developers spend a day resolving conflicts."
- Addressed by: `branch-by-abstraction`, `centralized-workflow`, `cleanroom-software-engineering`, `continuous-integration`, `extreme-programming`, `feature-toggles`, `iterative-and-incremental-development`, `large-scale-scrum`, `nexus`, `rational-unified-process`, `release-flow`, `shape-up`, `synchronize-and-stabilize`, `trunk-based-development`
- Named as not solving it: `feature-branch-workflow`, `forking-workflow`, `multi-agent-orchestration-for-coding`, `scrum-of-scrums`, `w-model`

### `stakeholder-feedback-late`: People see the result near the end

Those who pay for or depend on the work first try it near the end, when changing course is costly.

- Sounds like: "Large change requests arrive at acceptance testing." "Users first try it a few weeks before the deadline."
- Addressed by: `adaptive-software-development`, `continuous-deployment`, `crystal`, `evolutionary-delivery`, `evolutionary-prototyping`, `iterative-and-incremental-development`, `manifesto-for-agile-software-development`, `rapid-application-development`, `scrum`, `sprint`, `sprint-review`, `synchronize-and-stabilize`
- Named as not solving it: `docs-as-code`, `quality-function-deployment`, `stage-gate`, `v-model`

### `big-risks-ignored`: The biggest risks are tackled last

Easy work goes first and the doubtful technical or product questions wait until there is little room to react.

- Sounds like: "A feasibility problem appears after most of the budget is spent." "A late supplier or a performance limit reopens the base design." "Status stays green until shortly before the deadline."
- Addressed by: `ecss-m-st-10c-space-project-planning-and-implementation`, `gov-uk-agile-delivery-phases`, `nasa-program-project-life-cycle`, `premortem`, `product-discovery`, `rational-unified-process`, `set-based-concurrent-engineering`, `shape-up`, `spike`, `spiral-model`, `stage-gate`
- Named as not solving it: `evolutionary-prototyping`, `pert`, `rolling-wave-planning`

### `plan-cannot-change`: The plan cannot absorb what we learn

Scope and order were fixed early, so new information turns into a change request or a delay, or is ignored.

- Sounds like: "We are building something we already know is wrong." "A change needs more approvals than it takes to make." "We rewrite large parts of the specification before we build them."
- Addressed by: `adaptive-software-development`, `daily-scrum`, `evolutionary-delivery`, `extreme-programming`, `iterative-and-incremental-development`, `manifesto-for-agile-software-development`, `ooda-loop`, `planning-game`, `product-backlog-refinement`, `rational-unified-process`, `release-planning`, `rolling-wave-planning`, `scrum`, `sprint`, `sprint-review`, `user-stories`
- Named as not solving it: `ecss-m-st-10c-space-project-planning-and-implementation`, `iso-26262-6-product-development-at-the-software-level`, `nasa-program-project-life-cycle`, `v-model`, `w-model`, `waterfall-model`

## Work piles up and barely finishes

### `unfinished-counted-done`: "Done" still leaves work to do

People mean different things by done, so untested or undocumented items are counted and come back later.

- Sounds like: "A hardening period appears before every release." "Closed tickets are reopened."
- Addressed by: `acceptance-test-driven-development`, `continuous-delivery`, `definition-of-done`, `nexus`
- Named as not solving it: `evolutionary-delivery`, `spike`, `timeboxing`

### `review-queues`: Changes wait days for review

Finished code idles until a reviewer is free, and authors pile more changes on top of it.

- Sounds like: "Pull requests are older than a day or two." "Authors ping reviewers in chat." "Large pull requests get quick approvals."
- Addressed by: `collective-code-construction-contract`, `mob-programming`, `pair-programming`, `ship-show-ask`, `stacked-changes`
- Named as not solving it: `agentic-engineering`, `ai-pair-programming`, `ai-driven-development-lifecycle`, `code-review`, `design-system-contribution-model`, `email-patch-review-workflow`, `fagan-inspection`, `forking-workflow`, `github-flow`, `innersource`, `merge-queue`, `multi-agent-orchestration-for-coding`, `pull-request-review`, `rfc-process`, `trunk-based-development`

### `too-much-wip`: Too many things are in progress

People start new work whenever they are blocked, so many items are open and few get finished.

- Sounds like: "Each of us has three or more open tasks." "Items sit untouched for days while they are marked as in progress."
- Addressed by: `kanban-method`, `lean-software-development`, `mob-programming`, `scrumban`, `theory-of-constraints`, `toyota-production-system`
- Named as not solving it: none recorded

### `unplanned-work-interrupts`: Urgent requests keep breaking into our plans

Unplanned work arrives at any time and takes people off what they had committed to.

- Sounds like: "Most of a week's plan is untouched at the end of the week." "Whoever answers fastest gets interrupted most." "Every request is called urgent."
- Addressed by: `on-call-rotation`, `scrumban`, `shape-up`
- Named as not solving it: `daily-scrum`, `mob-programming`, `sprint`

### `pace-unsustainable`: We are working at a pace we cannot keep

Long hours and constant pressure have become the usual way the work gets done.

- Sounds like: "Evenings and weekends are part of the plan." "Tests and cleanup are the first things dropped." "People leave or go off sick after each release."
- Addressed by: `extreme-programming`, `on-call-rotation`
- Named as not solving it: `kaizen`

### `work-waits-in-queues`: Work spends most of its time waiting

Items pass between people and stages and sit in queues far longer than anyone works on them.

- Sounds like: "A two-hour change takes three weeks to reach users." "Nobody can say where a given request is." "Finished work waits days for the next person to pick it up."
- Addressed by: `kanban-method`, `lean`, `lean-software-development`, `mob-programming`, `scrumban`, `toyota-production-system`, `value-stream-mapping`
- Named as not solving it: `release-flow`

## Our dates and estimates do not hold

### `estimates-unreliable`: Estimating costs much and predicts little

Teams spend hours producing numbers that are anchored by the loudest voice and treated as promises.

- Sounds like: "Estimation meetings run long." "What the work took is never compared with the estimate."
- Addressed by: `noestimates`, `pert`, `planning-poker`, `shape-up`, `spike`
- Named as not solving it: `critical-chain-project-management`, `critical-path-method`, `definition-of-ready`, `evolutionary-prototyping`, `planning-game`, `premortem`, `spiral-model`, `sprint`, `sprint-planning`

### `dates-slip`: Our dates keep slipping

Forecasts miss again and again, and those depending on the work stop trusting them.

- Sounds like: "The date moves a little every week." "Overtime rises before each milestone." "We pad the estimates and still use up the padding."
- Addressed by: `critical-chain-project-management`, `critical-path-method`, `dynamic-systems-development-method`, `pert`, `rapid-application-development`, `release-train`, `team-software-process`, `timeboxing`
- Named as not solving it: `noestimates`, `customer-development`, `design-thinking`, `double-diamond`, `dual-track-agile`, `earned-value-management`, `ecss-m-st-10c-space-project-planning-and-implementation`, `eventstorming`, `gov-uk-agile-delivery-phases`, `impact-mapping`, `iterative-and-incremental-development`, `lean-ux`, `nasa-program-project-life-cycle`, `pair-programming`, `planning-poker`, `product-discovery`, `quality-function-deployment`, `release-planning`, `set-based-concurrent-engineering`, `user-story-mapping`

### `work-never-ends`: Projects run on with growing scope

Work has no fixed limit, so additions keep extending it and no one decides to stop or cut.

- Sounds like: "A two-week task is in its third month." ""While we're at it" items join mid-way."
- Addressed by: `impact-mapping`, `shape-up`, `timeboxing`
- Named as not solving it: `strangler-fig`

### `scope-priority-fights`: We are asked for more than we can build

Those who want features and those who build them have no agreed way to trade scope against cost and date.

- Sounds like: "Everything is marked top priority." "Scope is added without anything being removed."
- Addressed by: `noestimates`, `dynamic-systems-development-method`, `error-budget-policy`, `planning-game`, `quality-function-deployment`, `release-planning`, `shape-up`
- Named as not solving it: `contextual-design`, `continuous-discovery`, `okr`, `participatory-design`, `timeboxing`

### `progress-invisible`: We cannot tell how far along we are

Status comes as opinions and percentages that nobody can check against finished work.

- Sounds like: "The same item is "90 percent done" for weeks." "A status report takes a day to assemble." "Managers ask each person for an update."
- Addressed by: `cleanroom-software-engineering`, `daily-scrum`, `earned-value-management`, `evolutionary-delivery`, `feature-driven-development`, `session-based-test-management`, `shape-up`, `sprint`, `waterfall-model`
- Named as not solving it: `value-stream-mapping`

## Releasing is slow and risky

### `bad-release-hits-everyone`: A bad release hits every user at once

A defect missed in testing reaches all users the moment it is deployed.

- Sounds like: "The first sign of trouble is a flood of support tickets." "There is no way to show a change to a few users first." "A new backend fails on launch day."
- Addressed by: `canary-release`, `dark-launching`, `feature-toggles`, `gov-uk-agile-delivery-phases`, `production-readiness-review`, `progressive-delivery`
- Named as not solving it: `blue-green-deployment`, `continuous-deployment`, `rolling-deployment`

### `change-approval-slow`: Approval steps delay every change

All changes wait for the same sign-off, whatever their risk.

- Sounds like: "Trivial fixes wait for a weekly board." "Approvers cannot judge what they approve."
- Addressed by: `ship-show-ask`
- Named as not solving it: `itil`

### `rollback-hard`: Deploying and undoing a release are risky

Deploying takes the service down, and returning to the previous version is manual or has never been tried.

- Sounds like: "Maintenance windows announced in advance." "Teams patch forward under pressure."
- Addressed by: `blue-green-deployment`, `canary-release`, `feature-toggles`, `rolling-deployment`
- Named as not solving it: `coordinated-vulnerability-disclosure`

### `slow-pipeline`: Our checks are too slow or flaky to rely on

Checking a change is slow or manual, so people batch changes up or skip the check.

- Sounds like: "A full test run takes hours." "Flaky failures are rerun until green."
- Addressed by: `consumer-driven-contract-testing`, `deployment-pipeline`, `value-stream-mapping`
- Named as not solving it: `gamp-5`, `merge-queue`, `stacked-changes`

### `releases-rare`: Releases are rare, large and stressful

Changes pile up for months and ship together, so each release is a big manual event.

- Sounds like: "We release on weekends." "Releasing follows a written list of manual steps." "Fixes wait for the next release window."
- Addressed by: `continuous-delivery`, `continuous-deployment`, `crystal`, `devops`, `extreme-programming`, `github-flow`
- Named as not solving it: `git-flow`, `gitlab-flow`, `progressive-delivery`, `release-branching`, `release-train`

### `unfinished-blocks-release`: Unfinished work blocks the release

Half-built or unstable changes on the shared line force a freeze or hold the release back.

- Sounds like: "A code freeze stops everyone." "A release waits for one late feature."
- Addressed by: `branch-by-abstraction`, `feature-branch-workflow`, `feature-toggles`, `git-flow`, `github-flow`, `release-branching`, `release-flow`, `release-train`, `trunk-based-development`
- Named as not solving it: none recorded

### `test-coverage-unknown`: We cannot say what has been tested

What gets checked depends on who tests, and nothing records what was left out.

- Sounds like: ""Did anyone try it on the old version?" is asked on release day." "Two people test the same screen and nobody tests another." "A release decision rests on a feeling that enough was done."
- Addressed by: `do-178c-software-considerations-in-airborne-systems-and-equipment-certification`, `exploratory-testing`, `iec-62304-medical-device-software-life-cycle-processes`, `iso-26262-6-product-development-at-the-software-level`, `iso-iec-ieee-29119-software-testing`, `session-based-test-management`, `v-model`, `w-model`
- Named as not solving it: `chaos-engineering`, `continuous-integration`, `deployment-pipeline`, `eval-driven-development`

### `multiple-versions`: We maintain several versions at once

Versions already shipped need fixes while new work continues.

- Sounds like: "A fix is applied to one version and forgotten in another." "Nobody is sure which version runs where."
- Addressed by: `git-flow`, `gitlab-flow`, `release-branching`, `release-flow`
- Named as not solving it: `branch-by-abstraction`, `github-flow`

## Changing the code is painful

### `regressions`: Old behavior breaks when we change code

Nothing tells developers quickly that a change damaged something that used to work.

- Sounds like: "Fixed bugs return." "People avoid touching certain files."
- Addressed by: `acceptance-test-driven-development`, `behaviour-driven-development`, `continuous-integration`, `eval-driven-development`, `extreme-programming`, `specification-by-example`, `test-driven-development`
- Named as not solving it: `canary-release`, `consumer-driven-contract-testing`, `error-budget-policy`, `exploratory-testing`, `feature-toggles`, `production-readiness-review`, `ralph-loop`, `session-based-test-management`, `user-stories`

### `services-break-each-other`: One service's change breaks another

Independently deployed services depend on behavior that the provider does not know about.

- Sounds like: "Integration failures appear only in shared environments." "Teams coordinate deployments by hand."
- Addressed by: `consumer-driven-contract-testing`
- Named as not solving it: none recorded

### `legacy-rewrite-risk`: Replacing old code is all or nothing

A system or component has to be replaced while the business keeps changing it.

- Sounds like: "A rewrite runs for a year with nothing in production." "Old and new need the same features added twice."
- Addressed by: `branch-by-abstraction`, `strangler-fig`
- Named as not solving it: `site-reliability-engineering`

### `code-health-declines`: The code gets harder to work with

Changes go in without a second look at design and readability, and complexity builds up.

- Sounds like: "Similar logic is written in several places." "A small feature needs edits in many files."
- Addressed by: `code-review`, `extreme-programming`, `pair-programming`, `test-driven-development`
- Named as not solving it: `ai-pair-programming`, `architecture-decision-records`, `code-and-fix-model`, `collective-code-construction-contract`, `crystal`, `dual-track-agile`, `dynamic-systems-development-method`, `evolutionary-delivery`, `evolutionary-prototyping`, `feature-branch-workflow`, `iterative-and-incremental-development`, `lean-startup`, `rapid-application-development`, `scrum`, `scrum-at-scale`, `scrumban`, `synchronize-and-stabilize`, `v-modell-xt`, `vibe-coding`

### `main-branch-breaks`: The main branch keeps breaking

Changes pass their checks one at a time and fail once combined.

- Sounds like: ""Don't pull yet" messages." "Failures no single author caused."
- Addressed by: `feature-branch-workflow`, `github-flow`, `gitlab-flow`, `merge-queue`
- Named as not solving it: `centralized-workflow`, `collective-code-construction-contract`, `pull-request-review`, `ralph-loop`, `ship-show-ask`, `trunk-based-development`

## Running the software wears us down

### `dev-ops-wall`: Builders and operators work against each other

Software is handed to people who did not build it, sometimes without monitoring, documentation or an owner.

- Sounds like: "Operations learns of a release the day before." "Incidents bounce between teams." "On-call hears of a service when it first fails."
- Addressed by: `devops`, `gitops`, `production-readiness-review`, `site-reliability-engineering`, `spotify-model`, `team-topologies`
- Named as not solving it: none recorded

### `reliability-vs-features`: Features and reliability compete endlessly

Nothing agreed says when to stop shipping and fix.

- Sounds like: "Stability work is always next sprint." "Every outage restarts the same argument."
- Addressed by: `error-budget-policy`, `site-reliability-engineering`
- Named as not solving it: none recorded

### `incidents-chaotic`: Incident response depends on whoever jumps in

During an outage many people act at once, and nobody has an agreed role.

- Sounds like: "Two people change the same system." "Leaders interrupt responders for status."
- Addressed by: `chatops`, `disaster-recovery-testing-and-game-days`, `incident-command-system-for-software-incidents`, `itil`
- Named as not solving it: `after-action-review`, `blameless-postmortem`

### `manual-chores-crowd-out-work`: Manual chores eat the time for real work

Routine operational tasks are done by hand again and again and grow as the system grows.

- Sounds like: "The same commands are typed every week." "Only some people have the access to do a routine task." "Work to remove a chore is always postponed."
- Addressed by: `chatops`, `infrastructure-as-code`, `researchops`, `site-reliability-engineering`
- Named as not solving it: `on-call-rotation`

### `environments-drift`: Nobody can tell how servers got this way

Changes made by hand from private terminals make environments diverge and impossible to recreate.

- Sounds like: "It works in staging only." "Rebuilding a server takes days of guesswork." "No one knows who restarted the service."
- Addressed by: `deployment-pipeline`, `gitops`, `immutable-infrastructure`, `infrastructure-as-code`
- Named as not solving it: none recorded

### `models-unmanaged`: Our models get worse and nobody notices

Machine learning models reach production rarely, and nobody watches how they behave there.

- Sounds like: "Retraining depends on one person's notebook." "Accuracy loss is reported by users."
- Addressed by: `mlops`
- Named as not solving it: none recorded

### `failures-repeat`: The same failures keep happening

After an incident people look for who erred, and the conditions stay as they were.

- Sounds like: "A second outage has the same cause." "Follow-up actions stay open."
- Addressed by: `after-action-review`, `blameless-postmortem`, `itil`, `site-reliability-engineering`
- Named as not solving it: `disaster-recovery-testing-and-game-days`, `incident-command-system-for-software-incidents`, `on-call-rotation`, `premortem`

### `recovery-untested`: We do not know if recovery works

Backups, failover and response to partial failure have never been tried on purpose.

- Sounds like: "A restore has never been rehearsed." "A dependency outage causes surprising cascades."
- Addressed by: `blue-green-deployment`, `chaos-engineering`, `disaster-recovery-testing-and-game-days`
- Named as not solving it: `gitops`, `immutable-infrastructure`, `incident-command-system-for-software-incidents`

## We must prove it is safe and secure

### `security-late`: Security findings arrive just before release

A separate check near the end finds problems that require redesign.

- Sounds like: "A penetration test delays the launch." "Known findings are accepted as risks to keep the date."
- Addressed by: `devsecops`, `microsoft-security-development-lifecycle`, `platform-engineering`, `secure-software-development-framework`, `threat-modeling`
- Named as not solving it: `iec-62304-medical-device-software-life-cycle-processes`, `infrastructure-as-code`, `iso-26262-6-product-development-at-the-software-level`

### `vulnerability-reports`: Vulnerability reports have no safe path

People who find a flaw have no agreed place to send it, and no agreed way to get a fix out before it is public.

- Sounds like: "A flaw is posted as a public issue." "Reports sit in a general inbox."
- Addressed by: `coordinated-vulnerability-disclosure`
- Named as not solving it: `devsecops`

### `compliance-evidence`: We cannot show auditors what we did

Regulators or customers require traceable evidence that requirements were built and verified, and the records are put together afterwards.

- Sounds like: "Weeks spent reconstructing documents before an audit." "A requirement cannot be linked to any test."
- Addressed by: `automotive-spice`, `do-178c-software-considerations-in-airborne-systems-and-equipment-certification`, `ecss-m-st-10c-space-project-planning-and-implementation`, `gamp-5`, `iec-62304-medical-device-software-life-cycle-processes`, `infrastructure-as-code`, `iso-26262-6-product-development-at-the-software-level`, `iso-iec-29110-life-cycle-profiles-for-very-small-entities`, `iso-iec-ieee-29119-software-testing`, `nasa-program-project-life-cycle`, `pull-request-review`, `secure-software-development-framework`, `v-model`, `v-modell-xt`, `waterfall-model`
- Named as not solving it: `extreme-programming`, `lean-software-development`, `mob-programming`, `pair-programming`, `ship-show-ask`

## Teams block and miss each other

### `shared-practice-lost`: Autonomous teams solve things differently

As groups multiply, specialists lose contact and each team repeats the others' work.

- Sounds like: "There are three versions of the same component." "Specialists have no peers to ask." "Each team recruits research participants from scratch."
- Addressed by: `design-critique`, `design-system-contribution-model`, `designops`, `researchops`, `spotify-model`
- Named as not solving it: none recorded

### `authority-unclear`: Nobody knows who may decide

Decisions are escalated by habit or made twice by different people.

- Sounds like: "Meetings end with "we need to check"." "A settled matter is overruled later."
- Addressed by: `common-frame-2013`, `holacracy`, `incident-command-system-for-software-incidents`, `prince2`, `rfc-process`, `sociocracy`, `v-modell-xt`
- Named as not solving it: `chatops`, `devops`, `spotify-model`, `team-topologies`

### `outside-contributions`: People cannot fix code they do not own

People in another team, or outside the project, have no agreed way to get a change accepted.

- Sounds like: "Contributions sit unanswered." "Maintainers explain the same conventions in every review." "Forks of internal libraries."
- Addressed by: `collective-code-construction-contract`, `design-system-contribution-model`, `email-patch-review-workflow`, `feature-branch-workflow`, `forking-workflow`, `innersource`, `pull-request-review`
- Named as not solving it: `centralized-workflow`

### `cross-team-dependencies`: Teams keep waiting on each other

Work on one product needs several teams, and dependencies surface mid-iteration.

- Sounds like: "A team finishes its part and waits weeks for another." "Integration across teams happens late."
- Addressed by: `critical-chain-project-management`, `critical-path-method`, `innersource`, `large-scale-scrum`, `nexus`, `platform-engineering`, `scaled-agile-framework`, `scrum-of-scrums`, `scrum-at-scale`, `team-topologies`
- Named as not solving it: `beyond-budgeting`, `consumer-driven-contract-testing`, `crystal`, `daily-scrum`, `extreme-programming`, `iso-iec-29110-life-cycle-profiles-for-very-small-entities`, `manifesto-for-agile-software-development`, `mob-programming`, `rapid-application-development`, `release-planning`, `shape-up`, `spotify-model`, `sprint-retrospective`

### `team-overload`: Teams must know too much to ship

Each team carries infrastructure, tooling and several domains on top of its own product.

- Sounds like: "Onboarding takes months." "Every team maintains its own deployment scripts."
- Addressed by: `platform-engineering`, `team-topologies`
- Named as not solving it: `a3-problem-solving`

## We lack direction and do not improve

### `process-inconsistent`: Every project invents its own process

An organization cannot compare, tailor or assess how its projects work.

- Sounds like: "Each new project argues about stages and documents from scratch." "How we work depends on who leads." "A contract dispute turns on what a finished design was supposed to mean." "A customer asks how we work before signing, and the answer differs from team to team."
- Addressed by: `automotive-spice`, `capability-maturity-model-integration`, `common-frame-2013`, `ecss-m-st-10c-space-project-planning-and-implementation`, `iso-iec-29110-life-cycle-profiles-for-very-small-entities`, `iso-iec-ieee-12207-software-life-cycle-processes`, `iso-iec-ieee-15288-system-life-cycle-processes`, `iso-iec-ieee-29119-software-testing`, `mil-std-498-software-development-and-documentation`, `v-modell-xt`, `waterfall-model`
- Named as not solving it: `adaptive-software-development`, `disciplined-agile`, `kanban-method`, `manifesto-for-agile-software-development`, `scrumban`, `secure-software-development-framework`

### `investment-unchecked`: Money keeps flowing to doubtful projects

Leaders cannot match spend against finished work and have no set points to fund, change or stop an effort.

- Sounds like: "No project has been stopped in memory." "Viability is questioned only after major spend." "Budget is mostly spent while key deliverables are unstarted."
- Addressed by: `customer-development`, `earned-value-management`, `ecss-m-st-10c-space-project-planning-and-implementation`, `gov-uk-agile-delivery-phases`, `lean-startup`, `nasa-program-project-life-cycle`, `prince2`, `rational-unified-process`, `spiral-model`, `stage-gate`
- Named as not solving it: none recorded

### `one-size-process`: One method is forced on every problem

Teams apply the same routine to familiar and novel work alike, with too much process or too little.

- Sounds like: "Small fixes go through every meeting and sign-off." "Research work is tracked against fixed milestones." "Meetings and documents take more time than the work."
- Addressed by: `crystal`, `cynefin-framework`, `disciplined-agile`, `do-178c-software-considerations-in-airborne-systems-and-equipment-certification`, `gamp-5`, `iec-62304-medical-device-software-life-cycle-processes`, `spiral-model`, `v-modell-xt`, `wardley-mapping`
- Named as not solving it: `common-frame-2013`, `iso-iec-ieee-12207-software-life-cycle-processes`, `iso-iec-ieee-15288-system-life-cycle-processes`, `iso-iec-ieee-29119-software-testing`, `mil-std-498-software-development-and-documentation`, `rational-unified-process`

### `priorities-unaligned`: Teams pull in different directions

Daily work is not connected to what the organization is trying to achieve.

- Sounds like: "Teams cannot name the top three priorities." "Two teams build competing solutions."
- Addressed by: `hoshin-kanri`, `impact-mapping`, `large-scale-scrum`, `okr`, `scaled-agile-framework`, `scrum-at-scale`, `theory-of-constraints`
- Named as not solving it: `blameless-postmortem`, `cynefin-framework`, `dmaic`, `holacracy`, `innersource`, `nexus`, `pdca-pdsa-cycle`, `scrum-of-scrums`, `team-topologies`

### `no-regular-improvement`: We never stop to improve how we work

The team has no habit of examining how it works and trying a change.

- Sounds like: "The same complaints come up again and again." "Lessons from a project stay with the people who were there." "No one can name the last change the team made to how it works."
- Addressed by: `a3-problem-solving`, `capability-maturity-model-integration`, `crystal`, `dmaic`, `holacracy`, `kaizen`, `manifesto-for-agile-software-development`, `pdca-pdsa-cycle`, `scrum`, `scrum-at-scale`, `scrumban`, `sprint-retrospective`
- Named as not solving it: `hoshin-kanri`, `ooda-loop`, `value-stream-mapping`

### `strategy-blind`: We pick technology without knowing what matters

Leaders choose what to build or buy without seeing what users depend on or what others already do well enough.

- Sounds like: "Custom builds of commodity services." "Strategy documents list goals but no choices."
- Addressed by: `wardley-mapping`
- Named as not solving it: `continuous-discovery`, `lean`, `theory-of-constraints`

### `annual-budget-rigid`: Yearly budgets lock in outdated choices

Money is fixed a year ahead, so teams defend allocations and spend to keep them.

- Sounds like: "A spending rush at year end." "A promising idea waits for the next budget cycle."
- Addressed by: `beyond-budgeting`
- Named as not solving it: `spiral-model`

## AI agents go wrong or swamp us

### `agent-context-overflow`: Agents lose the thread in long work

The context window fills with noise or runs out, and earlier decisions vanish.

- Sounds like: "Quality drops late in a session." "The agent redoes or reverses earlier work."
- Addressed by: `context-engineering`, `multi-agent-orchestration-for-coding`, `ralph-loop`, `research-plan-implement`
- Named as not solving it: none recorded

### `agent-misses-intent`: Agents solve the wrong problem

A short prompt leaves the intent open, and the agent produces a large change before anyone notices.

- Sounds like: "The diff works but does something else." "The same correction is typed in every session."
- Addressed by: `ai-pair-programming`, `ai-driven-development-lifecycle`, `bmad-method`, `harness-engineering`, `plan-then-execute-agent-workflow`, `spec-driven-development`
- Named as not solving it: none recorded

### `ai-code-unchecked`: AI-written code ships without real scrutiny

Code is generated faster than anyone reads it, and no one can explain how it works.

- Sounds like: "Authors cannot answer review questions about their own change." "Security or cost problems turn up in generated code." "Reviewers approve generated changes they have not read through."
- Addressed by: `agentic-engineering`, `ai-pair-programming`, `harness-engineering`, `test-driven-development`
- Named as not solving it: `context-engineering`, `plan-then-execute-agent-workflow`, `vibe-coding`

### `ai-output-by-gut`: We judge AI behavior by gut feel

Changes to a prompt or model are accepted after a few manual tries, although the output varies from run to run.

- Sounds like: "An improvement in one case silently breaks another." "No one can say whether the new model is better."
- Addressed by: `eval-driven-development`, `mlops`
- Named as not solving it: none recorded

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
