import { clauseOf, EVIDENCE_NAMES, QUESTIONS } from '../lib/choose-labels.js';
import { recommend } from '../lib/recommend.js';

const root = document.querySelector('[data-choose]');
const form = root.querySelector('[data-choose-form]');
const results = root.querySelector('[data-results]');
const status = root.querySelector('[data-status]');
const jump = root.querySelector('[data-jump]');
const clear = root.querySelector('[data-clear]');
const boxes = [...form.querySelectorAll('input[name="problem"]')];
const groups = [...form.querySelectorAll('[data-group]')];
const axes = Object.keys(QUESTIONS);
let index;

const element = (tag, attributes = {}, ...children) => {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  node.append(...children.filter(Boolean));
  return node;
};

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const chosen = () => ({
  answers: Object.fromEntries(axes.map((axis) => [axis, form.elements[axis].value]).filter(([, value]) => value)),
  problems: boxes.filter((box) => box.checked).map((box) => box.value),
});

function restore() {
  const params = new URLSearchParams(location.search);
  for (const axis of axes) {
    const select = form.elements[axis];
    const value = params.get(axis);
    select.value = [...select.options].some((option) => option.value === value) ? value : '';
  }
  const problems = params.getAll('problem');
  for (const box of boxes) box.checked = problems.includes(box.value);
  for (const group of groups) group.open = Boolean(group.querySelector('input:checked'));
}

function remember({ answers, problems }) {
  const params = new URLSearchParams(answers);
  for (const id of problems) params.append('problem', id);
  const query = params.toString();
  history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}`);
}

const problemTitle = (id) => index.problems.find((problem) => problem.id === id).title;

function sourceLine(reason) {
  const line = element('span', { class: 'evidence' });
  const name = EVIDENCE_NAMES[reason.evidence];
  line.append(reason.evidence === 'reading' ? element('strong', { class: 'our-reading' }, name) : `${name}: `);
  if (reason.source) {
    const { url, title, year } = reason.source;
    line.append(reason.evidence === 'reading' ? ' drawing on ' : '', element('a', { href: url }, title), ` (${year})`);
  }
  return line;
}

const LEADS = {
  solves: (reason) => `Answers “${problemTitle(reason.problem)}”`,
  'does-not-solve': (reason) => `Does not solve “${problemTitle(reason.problem)}”`,
  fits: (reason) => `Fits ${clauseOf(reason.when)}`,
  strains: (reason) => `Strains ${clauseOf(reason.when)}`,
};

const reasonItem = (reason) =>
  element(
    'li',
    { class: `reason reason-${reason.type}` },
    element('span', { class: 'lead' }, LEADS[reason.type](reason)),
    element('span', {}, reason.text),
    sourceLine(reason),
  );

function silence(candidate, answers) {
  const about = [...candidate.unlisted.map((id) => `“${problemTitle(id)}”`), ...candidate.silent.map((axis) => clauseOf({ [axis]: answers[axis] }))];
  return about.length ? element('p', { class: 'meta' }, `Not covered on its page: ${about.join('; ')}.`) : null;
}

const item = (answers) => (candidate) =>
  element(
    'li',
    { class: 'candidate', 'data-id': candidate.id },
    element('h3', {}, element('a', { href: candidate.path }, candidate.title)),
    element('p', { class: 'meta' }, `${candidate.layerName}. ${candidate.kindName}.`),
    element('ul', {}, ...[...candidate.against, ...candidate.unsolved, ...candidate.reasons].map(reasonItem)),
    silence(candidate, answers),
  );

const listOf = (candidates, answers) => element('ul', { class: 'candidates' }, ...candidates.map(item(answers)));

function nearBlock(result) {
  if (!result.near.length) return null;
  const strained = result.near.some((c) => c.against.length);
  const n = result.near.length;
  if (result.candidates.length) {
    return element(
      'details',
      { class: 'near' },
      element('summary', {}, `${plural(n, 'more process answers', 'more processes answer')} your choices but ${n === 1 ? 'strains' : 'strain'} under them`),
      listOf(result.near, result.answers),
    );
  }
  const why = strained
    ? 'No process matches everything you chose. The closest ones are below, each with the condition it strains under.'
    : 'No page lists a process for the problems you chose. These fit your answers.';
  return element('div', { class: 'near' }, element('p', { class: 'none' }, why), listOf(result.near, result.answers));
}

function view(result) {
  const { answers, problems, candidates, near, unmatched } = result;
  if (!problems.length && !Object.keys(answers).length) {
    status.textContent = '';
    return [element('p', {}, 'Tick what is going wrong, or answer a question about your work. The processes whose pages speak to it appear here, with the reason and the source.')];
  }
  const found = candidates.length;
  status.textContent = found || !near.length ? `${found} listed` : `0 listed, ${near.length} close`;
  const parts = [];
  if (found) {
    parts.push(element('p', { class: 'meta' }, 'Ordered by how many of your problems, then of your answers, each page supports, then by name. Not a score.'));
  } else if (!near.length) {
    parts.push(element('p', { class: 'none' }, 'No page in the catalog describes a process as fitting these choices. Try another answer, or start from a problem.'));
  }
  if (unmatched.length) {
    parts.push(element('p', { class: 'meta' }, `No page says anything yet about ${unmatched.map((axis) => clauseOf({ [axis]: answers[axis] })).join(' or ')}.`));
  }
  if (found) parts.push(listOf(candidates, answers));
  parts.push(nearBlock(result));
  return parts.filter(Boolean);
}

function update() {
  const query = chosen();
  const any = query.problems.length > 0 || Object.keys(query.answers).length > 0;
  for (const group of groups) {
    const n = group.querySelectorAll('input:checked').length;
    group.querySelector('[data-chosen]').textContent = n ? `${n} chosen` : '';
  }
  clear.hidden = !any;
  jump.hidden = !any;
  remember(query);
  if (index) results.replaceChildren(...view(recommend(index, query)));
}

async function load() {
  try {
    const response = await fetch('/choose-index.json');
    if (!response.ok) throw new Error(`choose-index.json answered ${response.status}`);
    index = await response.json();
  } catch (error) {
    results.replaceChildren(element('p', {}, 'The list did not load. Reload the page, or ', element('a', { href: '/problems/' }, 'start from a problem'), '.'));
    throw error;
  }
  update();
}

restore();
form.addEventListener('change', update);
form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('reset', () =>
  setTimeout(() => {
    for (const group of groups) group.open = false;
    update();
  }),
);
load();
