import { event, heldItems, line, span, text, timeAxis } from '../lib/draw.js';

const start = 60;
const names = ['analyse', 'build', 'test', 'release'];
const touch = [50, 70, 50, 40];

const stream = (waits, held, y) => {
  let x = start;
  const parts = waits.map((wait, i) => {
    const from = x;
    const work = from + wait;
    x = work + touch[i];
    return [
      `<rect class="wait-fill" x="${from}" y="${y - 12}" width="${wait}" height="24"/>`,
      heldItems(from + wait / 2 - 15, y - 9, held[i], { width: 24, height: 16 }),
      line(work, y, x, y, 'work'),
      text(work + touch[i] / 2, y + 30, names[i], { anchor: 'middle' }),
    ];
  });
  return { parts: [parts, event(start, y), event(x, y), span(start, x, y + 46)], end: x };
};

const current = stream([130, 80, 120, 60], [4, 2, 4, 2], 138);
const future = stream([44, 36, 44, 36], [1, 1, 1, 1], 302);

export default {
  file: 'processes/value-stream-mapping.svg',
  title: 'Value stream mapping: a current state map with long waits between steps, and a future state map with shorter ones',
  shows: ['time'],
  height: 420,
  body: () => [
    text(20, 24, 'Amber is time when work waits. Blue is time when someone works on it.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Steps and durations are invented. Both maps use one scale.', { cls: 'note' }),

    text(20, 78, 'Current state: what happens now', { cls: 'strong' }),
    current.parts,
    text((start + current.end) / 2, 203, 'lead time', { cls: 'note', anchor: 'middle' }),

    text(20, 250, 'Future state: a drawing of what should happen, not a measurement', { cls: 'strong' }),
    future.parts,
    text((start + future.end) / 2, 367, 'lead time aimed for', { cls: 'note', anchor: 'middle' }),
    timeAxis(20, 700, 392),
  ],
};
