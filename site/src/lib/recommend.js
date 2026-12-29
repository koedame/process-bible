import { AXES } from '../../../tools/lib/schema.js';

function accept(index, { answers = {}, problems = [] }) {
  const ignored = [];
  const accepted = {};
  for (const [name, value] of Object.entries(answers)) {
    if (value === '' || value === undefined || value === null) continue;
    if (Object.hasOwn(AXES, name) && AXES[name].includes(value)) accepted[name] = value;
    else ignored.push({ name, value });
  }
  const known = new Set(index.problems.map((problem) => problem.id));
  const chosen = [];
  for (const id of new Set(problems)) {
    if (known.has(id)) chosen.push(id);
    else ignored.push({ name: 'problem', value: id });
  }
  return { answers: accepted, problems: chosen, ignored };
}

const applies = (statement, answers) => Object.entries(statement.when).every(([axis, value]) => answers[axis] === value);

const forProblems = (statements, type, problems) =>
  problems.flatMap((id) => statements.filter((s) => s.problem === id).map((s) => ({ type, ...s })));

function weigh(process, answers, problems) {
  const applying = process.fit.filter((statement) => applies(statement, answers));
  const of = (effect) => applying.filter((s) => s.effect === effect).map(({ effect: type, ...s }) => ({ type, ...s }));
  const solved = forProblems(process.solves, 'solves', problems);
  const unsolved = forProblems(process.doesNotSolve, 'does-not-solve', problems);
  const mentioned = new Set([...solved, ...unsolved].map((r) => r.problem));
  const covered = new Set(applying.flatMap((s) => Object.keys(s.when)));
  const { solves, doesNotSolve, fit, ...about } = process;
  return {
    ...about,
    reasons: [...solved, ...of('fits')],
    against: of('strains'),
    unsolved,
    unlisted: problems.filter((id) => !mentioned.has(id)),
    silent: Object.keys(answers).filter((axis) => !covered.has(axis)),
  };
}

const count = (candidate, type) => candidate.reasons.filter((r) => r.type === type).length;

const order = (a, b) =>
  a.against.length - b.against.length ||
  count(b, 'solves') - count(a, 'solves') ||
  count(b, 'fits') - count(a, 'fits') ||
  a.title.localeCompare(b.title, 'en') ||
  a.id.localeCompare(b.id);

export function recommend(index, query = {}) {
  const { answers, problems, ignored } = accept(index, query);
  const weighed = index.processes.map((process) => weigh(process, answers, problems));
  const answersProblem = (c) => problems.length === 0 || count(c, 'solves') > 0;
  const candidates = weighed.filter((c) => c.reasons.length && answersProblem(c) && !c.against.length).sort(order);
  let near = weighed.filter((c) => c.reasons.length && answersProblem(c) && c.against.length);
  if (!candidates.length && !near.length) near = weighed.filter((c) => c.reasons.length && !c.against.length);
  const unmatched = Object.entries(answers)
    .filter(([axis, value]) => !index.processes.some((p) => p.fit.some((s) => s.when[axis] === value)))
    .map(([axis]) => axis);
  return { answers, problems, candidates, near: near.sort(order), unmatched, ignored };
}
