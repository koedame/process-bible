import { event, line, text } from '../../../../tools/lib/draw.js';
import { byYear } from './model.js';
import { decadeLabels, decadeLines, heading, tie, wrap, YEAR_X, yearScale } from './layout.js';

export const FAMILY_TYPES = ['derived-from', 'part-of', 'implements'];

const ALSO = { 'derived-from': 'also grew out of', 'part-of': 'also part of', implements: 'also a way to do' };
const TIED = { 'derived-from': 'grew out of', 'part-of': 'is part of', implements: 'is a way to do' };
const INDENT = 26;
const LARGE = 4;

function forest(model) {
  const parents = new Map();
  for (const relation of model.relations.filter((r) => FAMILY_TYPES.includes(r.type))) {
    if (!parents.has(relation.from)) parents.set(relation.from, []);
    parents.get(relation.from).push(relation);
  }
  const chosen = new Map();
  const leadsTo = (from, goal) => {
    for (let at = from, steps = 0; at && steps <= model.processes.length; at = chosen.get(at)?.to, steps += 1) if (at === goal) return true;
    return false;
  };
  const rank = (r) => [FAMILY_TYPES.indexOf(r.type), model.byId.get(r.to).year];
  for (const [id, list] of [...parents].sort()) {
    const usable = [...list].sort((a, b) => rank(a)[0] - rank(b)[0] || rank(a)[1] - rank(b)[1] || a.to.localeCompare(b.to)).find((r) => !leadsTo(r.to, id));
    if (usable) chosen.set(id, usable);
  }
  const extras = new Map([...parents].map(([id, list]) => [id, list.filter((r) => r !== chosen.get(id))]));
  const children = new Map();
  for (const [id, relation] of chosen) {
    if (!children.has(relation.to)) children.set(relation.to, []);
    children.get(relation.to).push({ process: model.byId.get(id), type: relation.type });
  }
  for (const list of children.values()) list.sort((a, b) => FAMILY_TYPES.indexOf(a.type) - FAMILY_TYPES.indexOf(b.type) || byYear(a.process, b.process));
  return { children, extras, roots: model.processes.filter((p) => children.has(p.id) && !chosen.has(p.id)) };
}

const sentence = (names) => (names.length < 2 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`);

const combined = (model, relations) =>
  FAMILY_TYPES.map((type) => ({ type, names: relations.filter((r) => r.type === type).map((r) => model.byId.get(r.to).title) }))
    .filter((group) => group.names.length)
    .map((group) => `${ALSO[group.type]} ${sentence(group.names)}`);

export function elsewhere(model, trees) {
  const drawn = new Set(trees.flat().map((row) => row.process.id));
  return model.relations
    .filter((r) => FAMILY_TYPES.includes(r.type) && drawn.has(r.to) && !drawn.has(r.from))
    .map((r) => `${model.byId.get(r.from).title} (${TIED[r.type]} ${model.byId.get(r.to).title})`);
}

export function families(model) {
  const { children, extras, roots } = forest(model);
  const rowsOf = (process, depth, type) => [
    { process, depth, type, extras: combined(model, extras.get(process.id) ?? []) },
    ...(children.get(process.id) ?? []).flatMap((child) => rowsOf(child.process, depth + 1, child.type)),
  ];
  const trees = roots.map((root) => rowsOf(root, 0)).sort((a, b) => b.length - a.length || byYear(a[0].process, b[0].process));
  return { large: trees.filter((rows) => rows.length >= LARGE), small: trees.filter((rows) => rows.length < LARGE) };
}

function familyFigure(model, trees, strong) {
  const scale = yearScale(model.processes);
  const top = heading(strong, ['Indented under a name: it grew out of it (arrow), is part of it (double line)', 'or is a way to do it (ring). The dot marks the year each one appeared.']);
  let y = top.bottom + 28;
  const body = [...top.body, decadeLabels(scale, y)];
  const rowsTop = y + 8;
  y = rowsTop;
  const marks = [];
  for (const rows of trees) {
    const open = [];
    for (const { process, depth, type, extras } of rows) {
      const x = 20 + depth * INDENT;
      const chars = Math.floor((250 - x) / 7.7);
      const names = wrap(process.title, chars);
      const notes = extras.flatMap((value) => wrap(value, Math.floor((250 - x) / 6.8)));
      const mid = y + 13;
      if (depth) {
        const stem = x - INDENT + 6;
        marks.push(line(stem, open[depth - 1], stem, mid, 'axis'));
        marks.push(tie(type, stem, x - 4, mid, { arrow: true }));
      }
      open[depth] = mid + 9 + (names.length + notes.length - 1) * 17;
      marks.push(names.map((value, i) => text(x, mid + 5 + i * 17, value, { cls: depth ? '' : 'strong' })));
      marks.push(notes.map((value, i) => text(x, mid + 4 + (names.length + i) * 17, value, { cls: 'note' })));
      marks.push(text(YEAR_X, mid + 5, String(process.year), { cls: 'note', anchor: 'end' }), event(scale.x(process.year), mid));
      y += 26 + (names.length + notes.length - 1) * 17;
    }
    marks.push(line(20, y + 3, 700, y + 3, 'axis'));
    y += 10;
  }
  body.push(decadeLines(scale, rowsTop, y - 7), marks, decadeLabels(scale, y + 14));
  const also = elsewhere(model, trees);
  y += 14;
  if (also.length) {
    const lines = ['Also tied to this, and drawn in another family:', ...also.flatMap((value) => wrap(value, 92))];
    body.push(lines.map((value, i) => text(20, y + 28 + i * 18, value, { cls: 'note' })));
    y += 16 + lines.length * 18;
  }
  return { title: strong, shows: ['time', 'relation'], height: y + 16, body };
}

export function familyFigures(model) {
  const { large, small } = families(model);
  const figures = large.map((rows) => {
    const root = rows[0].process;
    return { name: `family-${root.id}`, trees: [rows], ...familyFigure(model, [rows], `${root.title} (${root.year}) and what came out of it or sits inside it`) };
  });
  if (small.length) figures.push({ name: 'families-small', trees: small, ...familyFigure(model, small, 'Smaller families: two or three processes tied by descent or parts') });
  return figures;
}
