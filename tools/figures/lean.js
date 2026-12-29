import { event, line, path, reject, span, text, timeAxis } from '../lib/draw.js';

const top = 130;
const bottom = 250;
const waits = [[130, 230], [300, 360], [430, 580]];
const value = [[70, 130], [360, 430], [580, 650]];
const tight = [[70, 130], [136, 206], [212, 282]];

const work = ([a, b], y) => line(a, y, b, y, 'work');
const waiting = ([a, b], y) => `<rect class="wait-fill" x="${a}" y="${y - 12}" width="${b - a}" height="24" rx="3"/>`;

export default {
  file: 'processes/lean.svg',
  title: 'Lean: the same value-adding steps with long waits and a step that adds nothing, then in a tight sequence started by the customer',
  shows: ['time', 'wip-limit'],
  height: 350,
  body: () => [
    text(20, 24, 'Remove what adds no value, and the useful steps can follow one another.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Solid line: a step that adds value. Shaded: waiting.', { cls: 'note' }),
    text(20, 90, 'Before', { cls: 'strong' }),
    value.map((s) => work(s, top)),
    waits.map((w) => waiting(w, top)),
    path(`M230 ${top}H300`, 'ghost'),
    reject(265, top, 7),
    text(265, top + 34, 'adds no value', { cls: 'note', anchor: 'middle' }),
    text(505, top + 34, 'waiting', { cls: 'note', anchor: 'middle' }),

    text(20, 212, 'After', { cls: 'strong' }),
    event(58, bottom),
    text(58, bottom + 30, 'customer asks', { cls: 'note', anchor: 'middle' }),
    tight.map((s) => work(s, bottom)),
    event(290, bottom),
    text(300, bottom + 5, 'value delivered', { cls: 'note' }),
    span(70, 650, 290),
    text(460, 282, 'time the "before" line took', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 320),
  ],
};
