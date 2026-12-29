import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadCatalog } from '../../src/lib/catalog.js';
import { chooseIndex } from '../../src/lib/choose-index.js';
import { recommend } from '../../src/lib/recommend.js';

const index = chooseIndex(loadCatalog());
const written = new Set(index.processes.map((p) => p.id));
const idsOf = (list) => list.map((p) => p.id);

const SITUATIONS = [
  {
    name: 'software for a medical device is audited and a late change is dangerous',
    answers: { audit: 'traceability-required', 'cost-of-late-change': 'high' },
    listed: ['v-model', 'w-model', 'cleanroom-software-engineering', 'spiral-model'],
    kept: ['code-and-fix-model', 'ship-show-ask', 'kanban-method', 'user-stories', 'extreme-programming', 'vibe-coding'],
  },
  {
    name: 'one team releases continuously and learns what is wanted as it goes',
    answers: { 'release-cadence': 'continuous', requirements: 'evolving', 'team-count': 'one' },
    listed: ['trunk-based-development', 'github-flow', 'feature-toggles', 'scrum'],
    kept: ['git-flow', 'v-model', 'waterfall-model', 'hoshin-kanri'],
  },
  {
    name: 'many teams work on one product',
    answers: { 'team-count': 'many' },
    listed: ['release-flow', 'hoshin-kanri', 'forking-workflow'],
    kept: ['scrum', 'daily-scrum', 'extreme-programming'],
  },
  {
    name: 'one team works alone',
    answers: { 'team-count': 'one' },
    listed: ['centralized-workflow', 'sprint-retrospective'],
    kept: ['forking-workflow', 'hoshin-kanri', 'beyond-budgeting'],
  },
  {
    name: 'the work is maintenance and operations',
    answers: { 'work-type': 'maintenance-operations' },
    listed: ['kanban-method', 'scrumban', 'noestimates'],
    kept: ['scrum', 'sprint-planning', 'shape-up', 'design-sprint'],
  },
  {
    name: 'the scope is fixed by contract',
    answers: { 'work-type': 'fixed-scope-contract' },
    listed: ['critical-path-method', 'earned-value-management', 'v-modell-xt'],
    kept: ['lean-startup', 'kanban-method', 'planning-game', 'double-diamond'],
  },
  {
    name: 'customers can be reached only at milestones and the requirements are unknown',
    answers: { 'customer-access': 'milestones-only', requirements: 'unknown' },
    listed: ['spiral-model', 'double-diamond'],
    kept: ['design-sprint', 'lean-startup', 'continuous-discovery'],
  },
  {
    name: 'the requirements are agreed up front and must be traced',
    answers: { requirements: 'fixed-upfront', audit: 'traceability-required' },
    listed: ['v-model', 'waterfall-model', 'w-model'],
    kept: ['dynamic-systems-development-method', 'evolutionary-delivery', 'product-backlog-refinement'],
  },
  {
    name: 'AI agents write most of the code',
    answers: { 'who-writes-code': 'mostly-agents' },
    listed: ['stacked-changes'],
    kept: ['pull-request-review', 'trunk-based-development', 'ship-show-ask', 'planning-poker'],
  },
  {
    name: 'the team learns at integration that it went wrong and releases continuously',
    answers: { 'release-cadence': 'continuous' },
    problems: ['late-integration'],
    listed: ['trunk-based-development', 'feature-toggles', 'branch-by-abstraction'],
    kept: ['release-flow', 'v-model', 'kanban-method'],
  },
  {
    name: 'the team builds things nobody wants for a new product it can put in front of customers',
    answers: { 'work-type': 'new-product', requirements: 'unknown' },
    problems: ['building-unwanted-things'],
    listed: ['lean-startup', 'design-thinking', 'product-discovery'],
    kept: ['kanban-method', 'scrum', 'working-backwards'],
  },
  {
    name: 'several released versions are maintained and released on a schedule',
    answers: { 'release-cadence': 'periodic' },
    problems: ['multiple-versions'],
    listed: ['git-flow', 'gitlab-flow', 'release-branching', 'release-flow'],
    kept: ['github-flow', 'trunk-based-development'],
  },
  {
    name: 'estimates do not hold in maintenance work',
    answers: { 'work-type': 'maintenance-operations' },
    problems: ['estimates-unreliable'],
    listed: ['noestimates', 'spike'],
    kept: ['shape-up', 'scrum'],
  },
  {
    name: 'releases are rare and the team ships on a schedule',
    answers: { 'release-cadence': 'periodic' },
    problems: ['releases-rare'],
    listed: ['extreme-programming', 'crystal'],
    kept: ['github-flow', 'trunk-based-development'],
  },
];

for (const { name, answers, problems = [], listed, kept } of SITUATIONS) {
  test(`when ${name}, ${listed.join(', ')} are listed and ${kept.join(', ')} are not`, () => {
    const found = idsOf(recommend(index, { answers, problems }).candidates);
    assert.deepEqual(listed.filter((id) => !found.includes(id)), [], 'missing from the candidates');
    assert.deepEqual(kept.filter((id) => found.includes(id)), [], 'must not be a candidate');
    const vacuous = [...listed, ...kept].filter((id) => !written.has(id) && id !== 'vibe-coding');
    assert.deepEqual(vacuous, [], 'named by the test but has no page');
  });
}

const source = { title: 'A guide', author: ['A. Writer'], year: 2020, url: 'https://example.org/', kind: 'primary' };
const fits = (when, effect = 'fits') => ({ when, effect, text: `${effect} ${JSON.stringify(when)}`, evidence: 'origin', source });
const solves = (problem) => ({ problem, text: `solves ${problem}`, evidence: 'origin', source });
const process = (id, { solves: solved = [], doesNotSolve = [], fit = [] } = {}) => ({ id, title: id, description: id, path: `/processes/${id}/`, solves: solved, doesNotSolve, fit });
const small = (...processes) => ({ problems: ['late', 'slow', 'unsolved'].map((id) => ({ id, title: id })), processes });

test('when nothing is chosen, nothing is listed', () => {
  const result = recommend(small(process('a', { solves: [solves('late')], fit: [fits({ audit: 'none' })] })), {});
  assert.deepEqual([result.candidates, result.near], [[], []]);
});

test('when an answer or a problem does not exist, it is reported and has no effect', () => {
  const result = recommend(small(process('a', { solves: [solves('late')] })), { answers: { audit: 'sometimes', colour: 'red', requirements: '' }, problems: ['late', 'nothing', 'late'] });
  assert.deepEqual(result.ignored, [{ name: 'audit', value: 'sometimes' }, { name: 'colour', value: 'red' }, { name: 'problem', value: 'nothing' }]);
  assert.deepEqual(result.answers, {});
  assert.deepEqual(result.problems, ['late']);
  assert.deepEqual(idsOf(result.candidates), ['a']);
});

test('when a page says a process strains under an answer, it is set aside with that statement', () => {
  const index = small(process('a', { solves: [solves('late')], fit: [fits({ audit: 'traceability-required' }, 'strains')] }), process('b', { solves: [solves('late')] }));
  const result = recommend(index, { answers: { audit: 'traceability-required' }, problems: ['late'] });
  assert.deepEqual(idsOf(result.candidates), ['b']);
  assert.deepEqual(idsOf(result.near), ['a']);
  assert.equal(result.near[0].against[0].text, 'strains {"audit":"traceability-required"}');
  assert.equal(result.near[0].against[0].source.url, 'https://example.org/');
});

test('when a condition names two answers, it applies only when both are given', () => {
  const index = small(process('a', { fit: [fits({ audit: 'traceability-required', 'team-count': 'many' })] }));
  assert.deepEqual(idsOf(recommend(index, { answers: { audit: 'traceability-required' } }).candidates), []);
  assert.deepEqual(idsOf(recommend(index, { answers: { audit: 'traceability-required', 'team-count': 'one' } }).candidates), []);
  assert.deepEqual(idsOf(recommend(index, { answers: { audit: 'traceability-required', 'team-count': 'many' } }).candidates), ['a']);
});

test('when no page is listed for the chosen problem, processes that fit the answers are offered as near, naming the problem they miss', () => {
  const index = small(process('a', { fit: [fits({ audit: 'none' })] }), process('b', { doesNotSolve: [solves('unsolved')], fit: [fits({ audit: 'none' })] }));
  const result = recommend(index, { answers: { audit: 'none' }, problems: ['unsolved'] });
  assert.deepEqual(result.candidates, []);
  assert.deepEqual(result.near.map((p) => [p.id, p.unlisted, p.unsolved.map((r) => r.problem)]), [['a', ['unsolved'], []], ['b', [], ['unsolved']]]);
});

test('when a page says nothing about a chosen problem or answer, the candidate says which', () => {
  const index = small(process('a', { solves: [solves('late')] }), process('b', { fit: [fits({ audit: 'none' })] }));
  const result = recommend(index, { answers: { audit: 'none', 'team-count': 'one' }, problems: ['late', 'slow'] });
  assert.deepEqual(result.candidates.map((p) => [p.id, p.unlisted, p.silent]), [['a', ['slow'], ['audit', 'team-count']]]);
  assert.deepEqual(result.unmatched, ['team-count']);
});

test('when several processes are listed, more of the chosen problems comes first, then more of the answers, then the name, and none carries a score', () => {
  const index = small(
    process('d', { solves: [solves('late')] }),
    process('c', { solves: [solves('late')] }),
    process('b', { solves: [solves('late')], fit: [fits({ audit: 'none' })] }),
    process('a', { solves: [solves('late'), solves('slow')] }),
  );
  const result = recommend(index, { answers: { audit: 'none' }, problems: ['slow', 'late'] });
  assert.deepEqual(idsOf(result.candidates), ['a', 'b', 'c', 'd']);
  assert.deepEqual(result.candidates[0].reasons.map((r) => r.problem), ['slow', 'late']);
  assert.doesNotMatch(JSON.stringify(result), /score|weight|rank/i);
});

test('when the result is produced, it can be sent as JSON unchanged', () => {
  const result = recommend(index, { answers: { requirements: 'evolving' }, problems: ['plan-cannot-change'] });
  assert.deepEqual(JSON.parse(JSON.stringify(result)), result);
});

test('when a reason comes from a page, it carries the sentence of that page and its source, or says it is our reading', () => {
  const result = recommend(index, { answers: { requirements: 'evolving' }, problems: ['plan-cannot-change'] });
  const scrum = result.candidates.find((p) => p.id === 'scrum');
  assert.ok(scrum.reasons.some((r) => r.type === 'solves' && r.problem === 'plan-cannot-change' && r.source?.url.startsWith('https://')));
  for (const reason of result.candidates.flatMap((p) => p.reasons)) {
    assert.ok(reason.text && !reason.text.includes('**'), reason.text);
    assert.ok(reason.source || reason.evidence === 'reading', reason.text);
  }
});
