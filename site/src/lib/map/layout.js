import { arrowHead, doubled, dotted, line, merge, text, zigzag } from '../../../../tools/lib/draw.js';

export const YEAR_X = 286;
export const TIME_X = 308;
export const END_X = 690;

export function wrap(value, chars) {
  const lines = [];
  for (const word of String(value).split(/\s+/)) {
    const last = lines.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= chars) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

export function yearScale(processes) {
  const years = processes.map((p) => p.year);
  const start = Math.floor(Math.min(...years) / 10) * 10;
  const end = Math.ceil((Math.max(...years) + 1) / 10) * 10;
  const x = (year) => TIME_X + ((year - start) * (END_X - TIME_X)) / (end - start);
  return { start, end, x, decades: Array.from({ length: (end - start) / 10 + 1 }, (_, i) => start + i * 10) };
}

export const decadeLabels = (scale, y) => scale.decades.map((year) => text(scale.x(year), y, String(year), { cls: 'note', anchor: 'middle' }));

export const decadeLines = (scale, top, bottom) => scale.decades.map((year) => line(scale.x(year), top, scale.x(year), bottom, 'axis'));

export function heading(strong, notes) {
  const lines = wrap(strong, 80);
  const body = lines.map((value, i) => text(20, 24 + i * 19, value, { cls: 'strong' }));
  let y = 24 + (lines.length - 1) * 19;
  for (const note of notes) {
    y += 19;
    body.push(text(20, y, note, { cls: 'note' }));
  }
  return { body, bottom: y };
}

export function tie(type, x1, x2, y, { arrow = true } = {}) {
  const forward = arrow && x2 > x1;
  const end = forward ? x2 - 7 : x2;
  const head = (cls) => (forward ? arrowHead(x2, y, 0, cls, 9) : []);
  if (type === 'derived-from') return [line(x1, y, end, y, 'work'), head('commit')];
  if (type === 'reaction-to') return [zigzag(x1, end, y), head('loop-head')];
  if (type === 'part-of') return doubled(x1, x2, y);
  if (type === 'implements') return [line(x1, y, x2, y, 'measure'), merge((x1 + x2) / 2, y)];
  if (type === 'alternative-to') return [line(x1, y, x2, y, 'ghost')];
  if (type === 'confused-with') return [dotted(x1, x2, y)];
  return [line(x1, y, x2, y, 'axis')];
}
