import { event, line, text } from '../../../../tools/lib/draw.js';
import { byYear } from './model.js';
import { decadeLabels, decadeLines, heading, tie, wrap, YEAR_X, yearScale } from './layout.js';

export const TIES = [
  { type: 'derived-from', outgoing: true, label: 'Grew out of' },
  { type: 'reaction-to', outgoing: true, label: 'Answers' },
  { type: 'part-of', outgoing: true, label: 'Part of' },
  { type: 'implements', outgoing: true, label: 'A way to do' },
  { type: 'part-of', outgoing: false, label: 'Contains' },
  { type: 'implements', outgoing: false, label: 'Ways to do it' },
  { type: 'derived-from', outgoing: false, label: 'Led to' },
  { type: 'reaction-to', outgoing: false, label: 'Drew an answer from' },
  { type: 'used-with', label: 'Used with' },
  { type: 'alternative-to', label: 'Can be used instead' },
  { type: 'confused-with', label: 'Often mistaken for' },
];

export function tiesOf(model, id) {
  return TIES.map((kind) => {
    const others = model.relations
      .filter((r) => r.type === kind.type)
      .flatMap((r) => {
        if (kind.outgoing === undefined) return r.from === id ? [r.to] : r.to === id ? [r.from] : [];
        if (kind.outgoing) return r.from === id ? [r.to] : [];
        return r.to === id ? [r.from] : [];
      });
    return { ...kind, others: [...new Set(others)].map((other) => model.byId.get(other)).sort(byYear) };
  }).filter((group) => group.others.length);
}

export const describeTies = (groups) => groups.map((g) => `${g.label}: ${g.others.map((p) => `${p.title} (${p.year})`).join(', ')}.`).join(' ');

export function aroundFigure(model, id) {
  const scale = yearScale(model.processes);
  const centre = model.byId.get(id);
  const groups = tiesOf(model, id);
  const top = heading(`${centre.title}: what it came from, what it sits with and what it led to`, ['The upright line is the year it appeared. Dots to its left are older, to its right newer.']);
  let y = top.bottom + 28;
  const body = [...top.body, decadeLabels(scale, y)];
  const rowsTop = y + 8;
  const at = scale.x(centre.year);
  y = rowsTop + 4;
  const marks = [];
  const names = wrap(centre.title, 24);
  marks.push(names.map((value, i) => text(20, y + 18 + i * 17, value, { cls: 'strong' })));
  marks.push(text(YEAR_X, y + 18, String(centre.year), { cls: 'note', anchor: 'end' }));
  const centreRow = y + 13;
  y += 28 + (names.length - 1) * 17;
  for (const group of groups) {
    y += 8;
    marks.push(line(20, y, 700, y, 'axis'));
    marks.push(text(20, y + 21, group.label, { cls: 'strong' }), tie(group.type, 196, 244, y + 16, { arrow: true }));
    y += 30;
    for (const other of group.others) {
      const lines = wrap(other.title, 25);
      const mid = y + 12;
      const to = scale.x(other.year);
      const directed = group.outgoing !== undefined && ['derived-from', 'reaction-to'].includes(group.type);
      const [from, end] = directed && group.outgoing ? [to, at] : [at, to];
      const late = directed && (group.outgoing ? other.year > centre.year : other.year < centre.year);
      marks.push(lines.map((value, i) => text(34, mid + 5 + i * 17, value)));
      if (late) lines.push(group.outgoing ? 'dated after this one' : 'dated before this one');
      if (late) marks.push(text(34, mid + 5 + (lines.length - 1) * 17, lines.at(-1), { cls: 'note' }));
      marks.push(text(YEAR_X, mid + 5, String(other.year), { cls: 'note', anchor: 'end' }));
      if (Math.abs(end - from) > 1) marks.push(tie(group.type, from, end, mid, { arrow: directed && end - from > 14 }));
      marks.push(event(to, mid));
      y += 24 + (lines.length - 1) * 17;
    }
  }
  body.push(decadeLines(scale, rowsTop, y + 4), line(at, centreRow, at, y, 'measure'), marks, event(at, centreRow), decadeLabels(scale, y + 22));
  return { name: `around-${id}`, title: `${centre.title} and the processes tied to it, on one time axis`, shows: ['time', 'relation'], height: y + 38, body };
}

export const aroundIds = (model) =>
  model.processes
    .map((p) => ({ process: p, count: tiesOf(model, p.id).reduce((sum, g) => sum + g.others.length, 0) }))
    .filter((p) => p.count)
    .sort((a, b) => b.count - a.count || byYear(a.process, b.process))
    .map((p) => p.process.id);
