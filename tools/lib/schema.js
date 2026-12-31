
export const KINDS = ['lifecycle-model', 'framework', 'practice', 'workflow', 'value-set', 'tool-method', 'management-cycle', 'standard'];

export const LAYERS = {
  'whole-effort': 'The whole effort',
  'team-cadence': 'How a team runs',
  'deciding-what': 'Deciding what to build',
  'building-quality': 'Building it right',
  'code-flow': 'How code flows',
  'delivery-operations': 'Delivery and operations',
  scaling: 'Many teams together',
  'steering-improving': 'Steering and improving',
  'working-with-ai': 'Working with AI agents',
};

export const PROBLEM_GROUPS = {
  'unclear-what-to-build': 'We are not sure what to build',
  'understanding-gaps': 'People do not share the same understanding',
  'feedback-too-late': 'We learn we were wrong too late',
  'too-much-in-progress': 'Work piles up and barely finishes',
  'plans-unreliable': 'Our dates and estimates do not hold',
  'releases-risky': 'Releasing is slow and risky',
  'code-hard-to-change': 'Changing the code is painful',
  'running-it-hurts': 'Running the software wears us down',
  'safety-and-compliance': 'We must prove it is safe and secure',
  'teams-out-of-step': 'Teams block and miss each other',
  'direction-and-improvement': 'We lack direction and do not improve',
  'ai-agents': 'AI agents go wrong or swamp us',
};

export const RELATION_TYPES = ['part-of', 'derived-from', 'reaction-to', 'implements', 'used-with', 'alternative-to', 'confused-with'];
export const SYMMETRIC_RELATIONS = ['used-with', 'alternative-to', 'confused-with'];

export const EVIDENCE = ['origin', 'field', 'reading'];
export const SOURCE_KINDS = ['primary', 'field', 'commentary'];
export const FIT_EFFECTS = ['fits', 'strains'];
export const AI_STATUS = ['new', 're-evaluated', 'changed', 'no-change-reported'];
export const VERDICTS = ['works-together', 'clashes'];

export const AXES = {
  requirements: ['fixed-upfront', 'evolving', 'unknown'],
  'cost-of-late-change': ['low', 'high'],
  'release-cadence': ['continuous', 'periodic', 'single-delivery'],
  'team-count': ['one', 'several', 'many'],
  'work-type': ['new-product', 'ongoing-product', 'maintenance-operations', 'fixed-scope-contract'],
  audit: ['none', 'traceability-required'],
  'who-writes-code': ['people', 'people-with-ai-assistants', 'mostly-agents'],
  'customer-access': ['continuous', 'milestones-only'],
};

export const FIGURE_SHOWS = ['time', 'feedback-delay', 'divergence-convergence', 'branch-merge', 'wip-limit', 'gate', 'handoff', 'abstraction-level', 'relation'];

export const OUR_READING = '**Our reading:**';
export const SOURCES_HEADING = 'Sources';
export const FIGURE_HEADING = 'At a glance';

const COMMON_KEYS = ['type', 'title', 'description'];
const OPTIONAL_KEYS = ['tags', 'timestamp'];

export const TEMPLATE_LICENSE =
  'The template files of the starter kits are released under the ' +
  '[MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is ' +
  'licensed under CC BY 4.0.';

export const withTemplateLicense = (text) => text.replace(/^## Templates\n\n/m, (heading) => `${heading}${TEMPLATE_LICENSE}\n\n`);

export const TYPES = {
  processes: {
    type: 'Process',
    title: 'Processes',
    description: 'Ways of working, one page each, grouped by the part of the work they organize.',
    required: ['x-pb-id', 'x-pb-kind', 'x-pb-layer', 'x-pb-origin', 'x-pb-relations', 'x-pb-solves', 'x-pb-does-not-solve', 'x-pb-fit', 'x-pb-ai-era', 'x-pb-sources', 'x-pb-kit', 'x-pb-reviewed'],
    optional: ['x-pb-aliases'],
    headings: ['At a glance', 'What people mean by it', 'Words used here', 'Where it comes from', 'What it solves', 'What it does not solve', 'When it fits, when it strains', 'Strengths and weaknesses', 'How it goes wrong', 'How to adopt it', 'How it relates', 'What changes with AI', 'Sources'],
    optionalHeadings: ['What people mean by it', 'Words used here'],
    evidence: ['What people mean by it', 'Words used here', 'What it solves', 'What it does not solve', 'When it fits, when it strains', 'Strengths and weaknesses', 'How it goes wrong', 'What changes with AI'],
    figure: true,
    intro: true,
  },
  problems: {
    type: 'Problem',
    title: 'Problems',
    description: 'Situations teams find themselves in, in their own words.',
    required: ['x-pb-id', 'x-pb-group', 'x-pb-symptoms'],
    optional: ['x-pb-sources'],
    intro: true,
  },
  compare: {
    type: 'Comparison',
    title: 'Comparisons',
    description: 'Processes that do the same job, side by side.',
    required: ['x-pb-id', 'x-pb-items', 'x-pb-sources', 'x-pb-reviewed'],
    optional: [],
    headings: ['At a glance', 'Words used here', 'Side by side', 'Which one to pick', 'How they relate', 'What the choice leaves open', 'Sources'],
    optionalHeadings: ['Words used here'],
    evidence: ['At a glance', 'Words used here', 'Side by side', 'Which one to pick', 'How they relate', 'What the choice leaves open'],
    setsProcessesTogether: true,
    figure: true,
    intro: true,
  },
  combine: {
    type: 'Combination',
    title: 'Combinations',
    description: 'Processes that are used together, and pairs that pull against each other.',
    required: ['x-pb-id', 'x-pb-items', 'x-pb-verdict', 'x-pb-sources', 'x-pb-reviewed'],
    optional: [],
    headings: ['At a glance', 'Words used here', 'Who covers what', 'Where they overlap', 'Where they pull apart', 'How to start', 'Sources'],
    optionalHeadings: ['Words used here'],
    evidence: ['At a glance', 'Words used here', 'Who covers what', 'Where they overlap', 'Where they pull apart'],
    setsProcessesTogether: true,
    figure: true,
    intro: true,
  },
  start: {
    type: 'Starter Kit',
    license: TEMPLATE_LICENSE,
    title: 'Starter kits',
    description: 'What you need to start one process: steps and templates.',
    note:
      "Before you write down people's names or what they said, flaws that are not fixed yet or production data, check " +
      'whether the repository is public. If it is, keep the filled files in a private place instead. An agent doing this ' +
      'for someone leaves them out of the repository and tells that person.',
    required: ['x-pb-id', 'x-pb-process', 'x-pb-reviewed'],
    optional: [],
    headings: ['Before you start', 'Smallest version', 'First day', 'First two weeks', 'Templates', 'Signs it is working, signs it is not', 'What to add next', 'Hand it to your agent'],
  },
  tools: {
    type: 'Tool',
    title: 'Tools',
    description: 'How management tools shape the way you work, from their vendors\' documentation. Jira, Trello, GitLab, Asana, Linear and Notion have no page yet.',
    required: ['x-pb-id', 'x-pb-implements', 'x-pb-sources', 'x-pb-reviewed'],
    optional: [],
    headings: ['What it implements', 'Where it bends the process', 'What the vendor recommends', 'Sources'],
    evidence: 'all',
    primaryOnly: true,
    intro: true,
  },
  guides: {
    type: 'Guide',
    title: 'Guides',
    description: 'How to choose, read and use this catalog.',
    required: [],
    optional: ['x-pb-id', 'x-pb-sources'],
  },
};

export const TOOL_SOURCE_HOSTS = {
  'azure-boards': ['learn.microsoft.com', 'www.microsoft.com'],
  basecamp: ['basecamp.com', '5.basecamp-help.com'],
  github: ['docs.github.com'],
};

export const allowedKeys = (spec) => [...COMMON_KEYS, ...OPTIONAL_KEYS, ...spec.required, ...spec.optional];
export const requiredKeys = (spec) => [...COMMON_KEYS, ...spec.required];
export const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
