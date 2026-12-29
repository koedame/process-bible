const question = (label, ...options) => ({
  label,
  values: Object.fromEntries(options.map(([value, text]) => [value, text])),
  clauses: Object.fromEntries(options.map(([value, , clause]) => [value, clause])),
});

export const QUESTIONS = {
  requirements: question(
    'Requirements',
    ['fixed-upfront', 'Agreed before work starts', 'requirements are agreed before work starts'],
    ['evolving', 'Change as we learn', 'requirements change as you learn'],
    ['unknown', 'Not known yet', 'requirements are not known yet'],
  ),
  'cost-of-late-change': question(
    'A late change is',
    ['low', 'Cheap', 'a late change is cheap'],
    ['high', 'Costly or dangerous (safety, regulation, hardware)', 'a late change is costly or dangerous'],
  ),
  'release-cadence': question(
    'We release',
    ['continuous', 'Continuously', 'you release continuously'],
    ['periodic', 'On a schedule', 'you release on a schedule'],
    ['single-delivery', 'Once, as a single delivery', 'there is a single delivery'],
  ),
  'team-count': question(
    'Teams on the work',
    ['one', 'One', 'there is one team'],
    ['several', 'Several', 'there are several teams'],
    ['many', 'Many', 'there are many teams'],
  ),
  'work-type': question(
    'Kind of work',
    ['new-product', 'A new product', 'the product is new'],
    ['ongoing-product', 'A product already in use', 'the product is already in use'],
    ['maintenance-operations', 'Maintenance and operations', 'the work is maintenance and operations'],
    ['fixed-scope-contract', 'A contract with a fixed scope', 'a contract fixes the scope'],
  ),
  audit: question(
    'Audit',
    ['none', 'No traceability asked for', 'nobody asks for traceability'],
    ['traceability-required', 'Traceability is required', 'traceability is required'],
  ),
  'who-writes-code': question(
    'Code is written by',
    ['people', 'People', 'people write the code'],
    ['people-with-ai-assistants', 'People with AI assistants', 'people write the code with AI assistants'],
    ['mostly-agents', 'Mostly AI agents', 'AI agents write most of the code'],
  ),
  'customer-access': question(
    'We can reach users',
    ['continuous', 'At any time', 'you can reach users at any time'],
    ['milestones-only', 'Only at milestones', 'you can reach users only at milestones'],
  ),
};

export const EVIDENCE_NAMES = { origin: 'From the originator', field: 'From a study or report', reading: 'Our reading' };

export const clauseOf = (when) =>
  `when ${Object.entries(when)
    .map(([axis, value]) => QUESTIONS[axis].clauses[value])
    .join(' and ')}`;
