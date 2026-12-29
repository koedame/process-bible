# Situations

Which processes the catalog records as fitting or straining in each situation. The reason and its source are in the card `processes/<id>.md`. A process that is not listed under a value has nothing recorded for it, which is not the same as fitting.

## requirements

### requirements=fixed-upfront

- Fits: `cleanroom-software-engineering`, `eval-driven-development`, `spec-driven-development`, `v-model`, `v-modell-xt`, `w-model`, `waterfall-model`
- Strains: `collective-code-construction-contract`, `dynamic-systems-development-method`, `evolutionary-delivery`, `product-backlog-refinement`

### requirements=evolving

- Fits: `noestimates`, `architecture-decision-records`, `behaviour-driven-development`, `beyond-budgeting`, `collective-code-construction-contract`, `daily-scrum`, `design-critique`, `dual-track-agile`, `dynamic-systems-development-method`, `evolutionary-delivery`, `example-mapping`, `extreme-programming`, `gamp-5`, `holacracy`, `impact-mapping`, `iterative-and-incremental-development`, `kanban-method`, `lean-software-development`, `manifesto-for-agile-software-development`, `mil-std-498-software-development-and-documentation`, `planning-game`, `premortem`, `product-backlog-refinement`, `rapid-application-development`, `rational-unified-process`, `rolling-wave-planning`, `scrum`, `scrumban`, `set-based-concurrent-engineering`, `sociocracy`, `sprint`, `sprint-planning`, `sprint-review`, `synchronize-and-stabilize`, `threat-modeling`, `timeboxing`, `user-stories`, `user-story-mapping`
- Strains: `automotive-spice`, `critical-chain-project-management`, `iso-iec-ieee-29119-software-testing`, `nasa-program-project-life-cycle`, `prince2`, `w-model`, `waterfall-model`

### requirements=unknown

- Fits: `adaptive-software-development`, `contextual-design`, `continuous-discovery`, `customer-development`, `design-docs`, `design-thinking`, `double-diamond`, `dual-track-agile`, `eventstorming`, `evolutionary-prototyping`, `experience-based-co-design`, `exploratory-testing`, `goal-directed-design`, `gov-uk-agile-delivery-phases`, `human-centred-design-for-interactive-systems`, `iterative-and-incremental-development`, `lean-startup`, `lean-ux`, `ooda-loop`, `product-discovery`, `service-design`, `spiral-model`, `v-modell-xt`
- Strains: `a3-problem-solving`, `acceptance-test-driven-development`, `cleanroom-software-engineering`, `critical-path-method`, `definition-of-ready`, `design-sprint`, `dmaic`, `earned-value-management`, `ecss-m-st-10c-space-project-planning-and-implementation`, `eval-driven-development`, `example-mapping`, `feature-driven-development`, `iso-26262-6-product-development-at-the-software-level`, `lean`, `pdca-pdsa-cycle`, `planning-poker`, `rite-method`, `spec-driven-development`, `spike`, `team-software-process`, `test-driven-development`, `theory-of-constraints`, `toyota-production-system`, `v-model`, `working-backwards`

## cost-of-late-change

### cost-of-late-change=low

- Fits: none recorded
- Strains: none recorded

### cost-of-late-change=high

- Fits: `blue-green-deployment`, `cleanroom-software-engineering`, `design-critique`, `design-sprint`, `fagan-inspection`, `mob-programming`, `nasa-program-project-life-cycle`, `pair-programming`, `participatory-design`, `premortem`, `rfc-process`, `spike`, `spiral-model`, `stage-gate`, `threat-modeling`, `w-model`
- Strains: `adaptive-software-development`, `ai-pair-programming`, `code-and-fix-model`, `evolutionary-delivery`, `extreme-programming`, `lean-startup`, `manifesto-for-agile-software-development`, `multi-agent-orchestration-for-coding`, `production-readiness-review`, `rapid-application-development`

## release-cadence

### release-cadence=continuous

- Fits: `blue-green-deployment`, `branch-by-abstraction`, `canary-release`, `chaos-engineering`, `consumer-driven-contract-testing`, `continuous-deployment`, `definition-of-done`, `deployment-pipeline`, `devsecops`, `error-budget-policy`, `feature-toggles`, `github-flow`, `gitops`, `immutable-infrastructure`, `impact-mapping`, `lean-software-development`, `merge-queue`, `pair-programming`, `progressive-delivery`, `rolling-deployment`, `scrumban`, `ship-show-ask`, `site-reliability-engineering`, `spotify-model`, `sprint`, `sprint-review`, `team-topologies`, `test-driven-development`, `trunk-based-development`
- Strains: `definition-of-ready`, `dmaic`, `do-178c-software-considerations-in-airborne-systems-and-equipment-certification`, `ecss-m-st-10c-space-project-planning-and-implementation`, `exploratory-testing`, `fagan-inspection`, `feature-branch-workflow`, `gamp-5`, `git-flow`, `gitlab-flow`, `goal-directed-design`, `iec-62304-medical-device-software-life-cycle-processes`, `iso-26262-6-product-development-at-the-software-level`, `mil-std-498-software-development-and-documentation`, `nasa-program-project-life-cycle`, `quality-function-deployment`, `release-branching`, `release-flow`, `release-planning`, `release-train`, `set-based-concurrent-engineering`, `stage-gate`, `synchronize-and-stabilize`, `v-model`, `w-model`, `waterfall-model`

### release-cadence=periodic

- Fits: `continuous-delivery`, `feature-branch-workflow`, `git-flow`, `gitlab-flow`, `release-branching`, `release-flow`, `release-planning`, `release-train`, `timeboxing`, `trunk-based-development`
- Strains: `continuous-deployment`, `github-flow`

### release-cadence=single-delivery

- Fits: `after-action-review`
- Strains: `canary-release`, `error-budget-policy`, `feature-toggles`, `infrastructure-as-code`, `kaizen`, `pdca-pdsa-cycle`, `progressive-delivery`, `rolling-deployment`, `strangler-fig`

## team-count

### team-count=one

- Fits: `centralized-workflow`, `crystal`, `iso-iec-29110-life-cycle-profiles-for-very-small-entities`, `sociocracy`, `sprint-retrospective`
- Strains: `automotive-spice`, `beyond-budgeting`, `capability-maturity-model-integration`, `design-system-contribution-model`, `designops`, `disciplined-agile`, `ecss-m-st-10c-space-project-planning-and-implementation`, `email-patch-review-workflow`, `forking-workflow`, `holacracy`, `hoshin-kanri`, `iec-62304-medical-device-software-life-cycle-processes`, `incident-command-system-for-software-incidents`, `innersource`, `iso-iec-ieee-12207-software-life-cycle-processes`, `iso-iec-ieee-15288-system-life-cycle-processes`, `iso-iec-ieee-29119-software-testing`, `itil`, `large-scale-scrum`, `microsoft-security-development-lifecycle`, `mlops`, `nexus`, `on-call-rotation`, `platform-engineering`, `prince2`, `production-readiness-review`, `rational-unified-process`, `researchops`, `rfc-process`, `scaled-agile-framework`, `scrum-of-scrums`, `scrum-at-scale`, `secure-software-development-framework`, `site-reliability-engineering`, `spotify-model`, `team-topologies`, `v-modell-xt`

### team-count=several

- Fits: `adaptive-software-development`, `automotive-spice`, `common-frame-2013`, `consumer-driven-contract-testing`, `design-critique`, `designops`, `eventstorming`, `holacracy`, `incident-command-system-for-software-incidents`, `large-scale-scrum`, `merge-queue`, `nexus`, `production-readiness-review`, `quality-function-deployment`, `readme-driven-development`, `scrum-of-scrums`, `sociocracy`, `synchronize-and-stabilize`, `team-software-process`, `team-topologies`
- Strains: `code-and-fix-model`, `definition-of-done`, `devops`, `iso-iec-29110-life-cycle-profiles-for-very-small-entities`, `plan-then-execute-agent-workflow`, `rolling-wave-planning`

### team-count=many

- Fits: `capability-maturity-model-integration`, `design-system-contribution-model`, `designops`, `disciplined-agile`, `ecss-m-st-10c-space-project-planning-and-implementation`, `email-patch-review-workflow`, `forking-workflow`, `hoshin-kanri`, `innersource`, `iso-iec-ieee-15288-system-life-cycle-processes`, `itil`, `large-scale-scrum`, `okr`, `pert`, `platform-engineering`, `release-flow`, `researchops`, `rfc-process`, `scaled-agile-framework`, `scrum-at-scale`, `spotify-model`, `trunk-based-development`, `value-stream-mapping`, `wardley-mapping`
- Strains: `continuous-discovery`, `coordinated-vulnerability-disclosure`, `crystal`, `daily-scrum`, `evolutionary-prototyping`, `extreme-programming`, `github-flow`, `iso-26262-6-product-development-at-the-software-level`, `iterative-and-incremental-development`, `lean-ux`, `mob-programming`, `nexus`, `ooda-loop`, `release-planning`, `scrum`, `scrum-of-scrums`, `service-design`, `sprint-retrospective`

## work-type

### work-type=new-product

- Fits: `ai-pair-programming`, `bmad-method`, `contextual-design`, `continuous-delivery`, `customer-development`, `cynefin-framework`, `design-sprint`, `design-thinking`, `exploratory-testing`, `goal-directed-design`, `gov-uk-agile-delivery-phases`, `jobs-to-be-done`, `lean-startup`, `participatory-design`, `plan-then-execute-agent-workflow`, `planning-poker`, `product-discovery`, `quality-function-deployment`, `ralph-loop`, `readme-driven-development`, `set-based-concurrent-engineering`, `shape-up`, `spec-driven-development`, `stage-gate`, `test-driven-development`, `user-story-mapping`, `vibe-coding`, `working-backwards`
- Strains: `noestimates`, `chaos-engineering`, `dark-launching`, `disaster-recovery-testing-and-game-days`, `error-budget-policy`, `research-plan-implement`, `specification-by-example`, `toyota-production-system`, `value-stream-mapping`, `waterfall-model`

### work-type=ongoing-product

- Fits: `agentic-engineering`, `architecture-decision-records`, `blameless-postmortem`, `branch-by-abstraction`, `chaos-engineering`, `code-review`, `consumer-driven-contract-testing`, `context-engineering`, `continuous-integration`, `dark-launching`, `devops`, `error-budget-policy`, `evolutionary-delivery`, `experience-based-co-design`, `incident-command-system-for-software-incidents`, `lean`, `mlops`, `on-call-rotation`, `plan-then-execute-agent-workflow`, `research-plan-implement`, `shape-up`, `site-reliability-engineering`, `specification-by-example`, `spiral-model`, `spotify-model`, `strangler-fig`, `theory-of-constraints`, `value-stream-mapping`
- Strains: `ai-pair-programming`, `eventstorming`, `harness-engineering`, `ralph-loop`, `vibe-coding`

### work-type=maintenance-operations

- Fits: `noestimates`, `a3-problem-solving`, `chatops`, `continuous-integration`, `coordinated-vulnerability-disclosure`, `disaster-recovery-testing-and-game-days`, `dmaic`, `itil`, `kaizen`, `kanban-method`, `pdca-pdsa-cycle`, `scrumban`, `spike`, `toyota-production-system`
- Strains: `adaptive-software-development`, `behaviour-driven-development`, `consumer-driven-contract-testing`, `design-docs`, `design-sprint`, `docs-as-code`, `dual-track-agile`, `example-mapping`, `immutable-infrastructure`, `jobs-to-be-done`, `mob-programming`, `okr`, `pert`, `product-backlog-refinement`, `product-discovery`, `readme-driven-development`, `scrum`, `shape-up`, `spec-driven-development`, `spiral-model`, `sprint`, `sprint-planning`, `stage-gate`, `timeboxing`, `user-story-mapping`, `wardley-mapping`, `working-backwards`

### work-type=fixed-scope-contract

- Fits: `acceptance-test-driven-development`, `common-frame-2013`, `critical-chain-project-management`, `critical-path-method`, `earned-value-management`, `ecss-m-st-10c-space-project-planning-and-implementation`, `feature-driven-development`, `iso-iec-29110-life-cycle-profiles-for-very-small-entities`, `iso-iec-ieee-12207-software-life-cycle-processes`, `iso-iec-ieee-15288-system-life-cycle-processes`, `iso-iec-ieee-29119-software-testing`, `iterative-and-incremental-development`, `mil-std-498-software-development-and-documentation`, `rational-unified-process`, `v-modell-xt`
- Strains: `noestimates`, `blameless-postmortem`, `contextual-design`, `continuous-discovery`, `customer-development`, `double-diamond`, `dual-track-agile`, `dynamic-systems-development-method`, `evolutionary-prototyping`, `experience-based-co-design`, `gitops`, `gov-uk-agile-delivery-phases`, `human-centred-design-for-interactive-systems`, `impact-mapping`, `kanban-method`, `lean-software-development`, `lean-startup`, `lean-ux`, `mlops`, `on-call-rotation`, `participatory-design`, `planning-game`, `product-discovery`, `rapid-application-development`, `site-reliability-engineering`, `spiral-model`, `sprint-review`, `synchronize-and-stabilize`, `team-topologies`

## audit

### audit=none

- Fits: none recorded
- Strains: `gamp-5`

### audit=traceability-required

- Fits: `after-action-review`, `ai-driven-development-lifecycle`, `automotive-spice`, `blameless-postmortem`, `capability-maturity-model-integration`, `chatops`, `code-review`, `definition-of-done`, `deployment-pipeline`, `devsecops`, `disaster-recovery-testing-and-game-days`, `disciplined-agile`, `do-178c-software-considerations-in-airborne-systems-and-equipment-certification`, `ecss-m-st-10c-space-project-planning-and-implementation`, `fagan-inspection`, `feature-branch-workflow`, `gamp-5`, `iec-62304-medical-device-software-life-cycle-processes`, `infrastructure-as-code`, `iso-26262-6-product-development-at-the-software-level`, `iso-iec-ieee-12207-software-life-cycle-processes`, `iso-iec-ieee-15288-system-life-cycle-processes`, `iso-iec-ieee-29119-software-testing`, `microsoft-security-development-lifecycle`, `mil-std-498-software-development-and-documentation`, `nasa-program-project-life-cycle`, `prince2`, `pull-request-review`, `quality-function-deployment`, `rational-unified-process`, `scaled-agile-framework`, `secure-software-development-framework`, `session-based-test-management`, `specification-by-example`, `team-software-process`, `v-model`, `v-modell-xt`, `w-model`, `waterfall-model`
- Strains: `code-and-fix-model`, `cynefin-framework`, `exploratory-testing`, `holacracy`, `kanban-method`, `ooda-loop`, `scrumban`, `shape-up`, `ship-show-ask`, `user-stories`, `vibe-coding`

## who-writes-code

### who-writes-code=people

- Fits: `stacked-changes`
- Strains: `agentic-engineering`, `context-engineering`

### who-writes-code=people-with-ai-assistants

- Fits: `ai-pair-programming`, `docs-as-code`, `platform-engineering`
- Strains: `working-backwards`

### who-writes-code=mostly-agents

- Fits: `agentic-engineering`, `ai-driven-development-lifecycle`, `consumer-driven-contract-testing`, `context-engineering`, `harness-engineering`, `multi-agent-orchestration-for-coding`, `ralph-loop`, `rite-method`, `stacked-changes`, `test-driven-development`
- Strains: `ai-pair-programming`, `centralized-workflow`, `code-review`, `daily-scrum`, `do-178c-software-considerations-in-airborne-systems-and-equipment-certification`, `email-patch-review-workflow`, `fagan-inspection`, `forking-workflow`, `pair-programming`, `planning-poker`, `pull-request-review`, `ship-show-ask`, `sprint`, `team-software-process`, `trunk-based-development`

## customer-access

### customer-access=continuous

- Fits: `acceptance-test-driven-development`, `behaviour-driven-development`, `manifesto-for-agile-software-development`, `mob-programming`, `rapid-application-development`, `session-based-test-management`
- Strains: none recorded

### customer-access=milestones-only

- Fits: `definition-of-ready`
- Strains: `acceptance-test-driven-development`, `adaptive-software-development`, `behaviour-driven-development`, `contextual-design`, `continuous-discovery`, `crystal`, `customer-development`, `design-critique`, `design-sprint`, `design-thinking`, `dual-track-agile`, `dynamic-systems-development-method`, `eventstorming`, `evolutionary-delivery`, `evolutionary-prototyping`, `example-mapping`, `experience-based-co-design`, `extreme-programming`, `feature-driven-development`, `goal-directed-design`, `gov-uk-agile-delivery-phases`, `human-centred-design-for-interactive-systems`, `impact-mapping`, `iterative-and-incremental-development`, `jobs-to-be-done`, `kaizen`, `lean`, `lean-software-development`, `lean-startup`, `lean-ux`, `manifesto-for-agile-software-development`, `participatory-design`, `planning-game`, `premortem`, `product-discovery`, `quality-function-deployment`, `rapid-application-development`, `research-plan-implement`, `rite-method`, `scrum`, `service-design`, `sociocracy`, `specification-by-example`, `sprint-planning`, `sprint-review`, `user-stories`, `user-story-mapping`

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
