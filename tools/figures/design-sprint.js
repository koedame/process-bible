import { branchLine, delayArc, event, gate, line, reject, span, text, timeAxis } from '../lib/draw.js';

const y = 250;
const day = 128;
const [mon, tue, wed, thu, fri, end] = [0, 1, 2, 3, 4, 5].map((i) => 40 + i * day);
const middle = mon + 64;
const bar = wed + 66;

const header = (from, name, action) => [
  text(from + day / 2, 66, name, { cls: 'strong', anchor: 'middle' }),
  text(from + day / 2, 83, action, { cls: 'note', anchor: 'middle' }),
];

const sketches = [-80, -54, -28, 0, 28, 54, 80].map((offset) => y + offset);

export default {
  file: 'processes/design-sprint.svg',
  title: 'Design Sprint: one week in which options widen and narrow, and questions set on Monday meet customers on Friday',
  shows: ['time', 'divergence-convergence', 'feedback-delay', 'gate'],
  height: 462,
  body: () => [
    text(20, 24, 'Five days from a challenge to customer reactions, before the product is built.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Height is the range of options open.', { cls: 'note' }),

    header(mon, 'Monday', 'map'),
    header(tue, 'Tuesday', 'sketch'),
    header(wed, 'Wednesday', 'decide'),
    header(thu, 'Thursday', 'prototype'),
    header(fri, 'Friday', 'test'),

    [-44, -15, 15, 44].map((offset) => [branchLine(mon, y, middle, y + offset), branchLine(middle, y + offset, tue, y)]),
    event(tue, y),

    sketches.map((to) => branchLine(tue, y, wed, to)),

    sketches.map((from, i) => (i === 2 ? branchLine(wed, from, thu, y) : [branchLine(wed, from, wed + 34, from, 'ghost'), reject(wed + 39, from)])),
    gate(bar, y - 44, 58),

    line(thu, y, end, y, 'work'),
    [0, 1, 2, 3, 4].map((i) => event(fri + 28 + i * 18, y)),
    gate(end, y - 26, 52),

    delayArc(middle, fri + 64, y - 52, 56, { endY: y - 8 }),
    text(360, 116, 'wait for an answer to Monday’s questions: the same week', { cls: 'on-loop', anchor: 'middle' }),

    text(middle, 318, 'one target', { cls: 'note', anchor: 'middle' }),
    text(tue + day / 2 + 8, 350, 'a sketch per person', { cls: 'note', anchor: 'middle' }),
    text(bar + 12, 350, 'the Decider picks', { anchor: 'middle' }),
    text(thu + day / 2, 278, 'a realistic fake', { cls: 'note', anchor: 'middle' }),
    text(fri + 64, 278, 'five customers', { anchor: 'middle' }),
    text(end + 20, 318, 'then the Decider', { anchor: 'end' }),
    text(end + 20, 335, 'sets the next step', { cls: 'note', anchor: 'end' }),

    span(tue + 16, fri - 8, 376),
    text((tue + fri) / 2, 397, 'recruit Friday’s customers', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 430),
  ],
};
