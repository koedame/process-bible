import { event, line, text, tick } from '../../../../tools/lib/draw.js';
import { byYear } from './model.js';
import { decadeLabels, decadeLines, heading, tie, wrap, YEAR_X, yearScale } from './layout.js';

export function answerGroups(model) {
  const groups = new Map();
  for (const relation of model.relations.filter((r) => r.type === 'reaction-to')) {
    if (!groups.has(relation.to)) groups.set(relation.to, []);
    groups.get(relation.to).push({ process: model.byId.get(relation.from) });
  }
  return [...groups]
    .map(([id, answers]) => ({ target: model.byId.get(id), answers: answers.sort((a, b) => byYear(a.process, b.process)) }))
    .sort((a, b) => a.answers[0].process.year - b.answers[0].process.year || byYear(a.target, b.target));
}

export function historyFigure(model) {
  const scale = yearScale(model.processes);
  const top = heading('When each process appeared, and which ones answered an older one', ['One mark is one process, in the row of the part of the work it covers.']);
  const body = [...top.body];
  let y = top.bottom + 28;
  body.push(decadeLabels(scale, y));
  const lanesTop = y + 8;
  y = lanesTop;
  const lanes = [];
  for (const layer of model.layers.filter((l) => l.processes.length)) {
    const stacks = new Map();
    const marks = layer.processes.map((process) => {
      const level = stacks.get(process.year) ?? 0;
      stacks.set(process.year, level + 1);
      return { year: process.year, level };
    });
    const height = Math.max(30, Math.max(...stacks.values()) * 8 + 14);
    const base = y + height - 7;
    lanes.push(text(20, base, layer.title), text(YEAR_X, base, String(layer.processes.length), { cls: 'note', anchor: 'end' }));
    lanes.push(marks.map(({ year, level }) => tick(scale.x(year), base - level * 8)));
    lanes.push(line(20, y + height, 700, y + height, 'axis'));
    y += height;
  }
  body.push(decadeLines(scale, lanesTop, y), lanes, decadeLabels(scale, y + 18));
  y += 58;

  const groups = answerGroups(model);
  if (groups.length) {
    body.push(text(20, y, 'What was answered, and by what', { cls: 'strong' }));
    body.push(text(20, y + 19, 'The zigzag runs from the year of the older one to the year of the answer: its length is the wait.', { cls: 'note' }));
    y += 46;
    body.push(decadeLabels(scale, y));
    const rowsTop = y + 8;
    y = rowsTop;
    const rows = [];
    for (const { target, answers } of groups) {
      const from = scale.x(target.year);
      let first;
      let last;
      const later = answers.some((a) => a.process.year < target.year);
      for (const [index, process] of [target, ...answers.map((a) => a.process)].entries()) {
        const names = wrap(process.title, index ? 26 : 29);
        const mid = y + 14;
        rows.push(names.map((value, i) => text(index ? 46 : 20, mid + 5 + i * 17, value, { cls: index ? '' : 'strong' })));
        rows.push(text(YEAR_X, mid + 5, String(process.year), { cls: 'note', anchor: 'end' }));
        const early = index && process.year < target.year;
        if (index && !early) rows.push(tie('reaction-to', from, scale.x(process.year), mid, { arrow: scale.x(process.year) - from > 14 }));
        if (!index && later) names.push('dated after its answer');
        if (!index && later) rows.push(text(20, mid + 5 + (names.length - 1) * 17, names.at(-1), { cls: 'note' }));
        rows.push(event(scale.x(process.year), mid));
        first ??= mid;
        if (index && !early) last = mid;
        y += 27 + (names.length - 1) * 17;
      }
      if (last) rows.push(line(from, first, from, last, 'loop'));
      rows.push(line(20, y + 2, 700, y + 2, 'axis'));
      y += 8;
    }
    body.push(decadeLines(scale, rowsTop, y - 6), rows, decadeLabels(scale, y + 14));
    y += 14;
  }
  return { title: 'When each process appeared, and which ones answered an older one', shows: ['time', 'relation'], height: y + 16, body };
}
