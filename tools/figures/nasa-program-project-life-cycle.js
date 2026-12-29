import { event, gate, line, release, span, text, timeAxis, timebox } from '../lib/draw.js';

const phases = [
  { x: 20, end: 110, name: 'Pre-A', what: 'concepts' },
  { x: 110, end: 200, name: 'A', what: 'technology' },
  { x: 200, end: 300, name: 'B', what: 'first design' },
  { x: 300, end: 420, name: 'C', what: 'design, build' },
  { x: 420, end: 540, name: 'D', what: 'test, launch', mid: 466 },
  { x: 540, end: 640, name: 'E', what: 'operate' },
  { x: 640, end: 700, name: 'F', what: 'close' },
];
const [boxY, boxHeight, base] = [262, 50, 200];
const kdps = [['A', 110], ['B', 200], ['D', 420], ['F', 640]];
const reviews = [
  ['MCR', 92, 0], ['SRR', 138, 0], ['SDR', 174, 1], ['PDR', 278, 0], ['CDR', 362, 0],
  ['SIR', 398, 1], ['ORR', 452, 0], ['FRR', 484, 1], ['DR', 602, 0], ['DRR', 668, 0],
];

export default {
  file: 'processes/nasa-program-project-life-cycle.svg',
  title: 'NASA space flight project life cycle: phases Pre-A to F between Key Decision Points, with the cost and schedule commitment made at KDP C after preliminary design',
  shows: ['time', 'gate'],
  height: 450,
  body: () => [
    text(20, 24, 'NASA commits to a cost and date after preliminary design, at KDP C.', { cls: 'strong' }),
    text(20, 44, 'Schematic: widths are not durations. Bars are Key Decision Points (KDPs), dots are reviews.', { cls: 'note' }),
    text(20, 62, 'Cost marks: projects with a life-cycle cost over $250 million. Review names: human space flight.', { cls: 'note' }),

    span(300, 540, 232),
    text(420, 225, 'development cost, C and D', { cls: 'note', anchor: 'middle' }),

    line(200, 150, 200, 214, 'wait'),
    line(193, 150, 207, 150, 'wait'),
    line(193, 214, 207, 214, 'wait'),
    text(186, 178, 'KDP B: a range', { cls: 'on-wait', anchor: 'end' }),
    text(186, 196, 'of estimates', { cls: 'on-wait', anchor: 'end' }),

    line(300, base, 540, base, 'done'),
    event(300, base),
    text(312, 193, 'committed baseline', { cls: 'on-done' }),
    line(300, 164, 540, 164, 'ghost'),
    text(548, 169, '+15%: tell Congress', { cls: 'on-urgent' }),
    line(300, 132, 540, 132, 'urgent'),
    text(548, 113, '+30%: breach,', { cls: 'on-urgent' }),
    text(548, 131, 'may need new', { cls: 'on-urgent' }),
    text(548, 149, 'authorization', { cls: 'on-urgent' }),

    text(205, 94, 'Formulation', { cls: 'note', anchor: 'end' }),
    text(395, 94, 'Implementation', { cls: 'note' }),

    phases.map((p) => [
      timebox(p.x + 4, p.end - 4, boxY, boxHeight),
      text(p.mid ?? (p.x + p.end) / 2, boxY + 21, p.name, { cls: 'strong', anchor: 'middle' }),
      text(p.mid ?? (p.x + p.end) / 2, boxY + 40, p.what, { cls: 'note', anchor: 'middle' }),
    ]),

    gate(300, 80, boxY + boxHeight + 8 - 80),
    text(300, 340, 'KDP C', { cls: 'strong', anchor: 'middle' }),
    kdps.map(([name, x]) => [gate(x, boxY - 12, boxHeight + 20), text(x, 340, `KDP ${name}`, { anchor: 'middle' })]),
    gate(518, boxY - 12, boxHeight + 20),
    text(518, 340, 'KDP E', { anchor: 'middle' }),

    release(530, boxY, 20),
    text(548, boxY - 12, 'launch', { cls: 'on-done' }),

    reviews.map(([name, x, row]) => [event(x, 364), text(x, 388 + row * 18, name, { cls: 'note', anchor: 'middle' })]),

    timeAxis(20, 704, 422),
  ],
};
