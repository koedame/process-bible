import { event, gate, line, release, text, timeAxis, timebox } from '../lib/draw.js';

const edges = [20, 90, 162, 268, 368, 468, 640, 700];
const phases = [
  ['0', 'needs'],
  ['A', 'feasibility'],
  ['B', 'preliminary'],
  ['C', 'detailed'],
  ['D', 'qualify, build'],
  ['E', 'utilization'],
  ['F', 'disposal'],
];
const middle = (i) => (edges[i] + edges[i + 1]) / 2;

const endReviews = [['MDR', 90], ['PRR', 162], ['PDR', 268], ['CDR', 368], ['AR, ORR', 468], ['ELR', 640], ['MCR', 700]];
const otherReviews = [['SRR', 215], ['QR', 418], ['FRR', 490], ['LRR', 526], ['CRR', 614]];

const rows = [
  { name: 'risk assessment', y: 250, nameAt: 336, dots: [[55, 'preliminary'], [134, 'elaborated'], [215, 'updated'], [318, 'updated']] },
  { name: 'hardware', y: 298, nameAt: 20, dots: [[215, 'long-lead orders'], [318, 'test models'], [418, 'flight units']] },
  { name: 'verification', y: 346, nameAt: 20, dots: [[215, 'early plan'], [318, 'test planning'], [418, 'qualification'], [580, 'in-orbit checks']] },
  { name: 'disposal plan', y: 394, nameAt: 20, dots: [[215, 'prepared'], [580, 'finalized'], [668, 'carried out']] },
];

export default {
  file: 'processes/ecss-m-st-10c-space-project-planning-and-implementation.svg',
  title: 'ECSS-M-ST-10C: seven phases from 0 to F with thirteen reviews, and risk, hardware, verification and disposal work that runs across several phases',
  shows: ['time', 'gate'],
  height: 458,
  body: () => [
    text(20, 24, 'Reviews close the phases. Some work runs across several of them.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The width of a phase says nothing about how long it lasts.', { cls: 'note' }),
    text(20, 62, 'Bar: review at the end of a phase, where the customer decides on moving on. Dot in a box: other review.', { cls: 'note' }),

    phases.map(([letter, name], i) => [
      timebox(edges[i] + 2, edges[i + 1] - 2, 100, 66),
      text(middle(i), 118, letter, { cls: 'strong', anchor: 'middle' }),
      text(middle(i), 184, name, { cls: 'note', anchor: 'middle' }),
    ]),

    endReviews.map(([name, x]) => [
      gate(x, 98, 70),
      text(x === 700 ? 704 : x, 90, name, { anchor: x === 700 ? 'end' : 'middle' }),
    ]),

    otherReviews.map(([name, x]) => [event(x, 138), text(x, 160, name, { anchor: 'middle' })]),

    release(558, 144),
    text(565, 160, 'launch', { cls: 'note', anchor: 'middle' }),

    rows.map((row) => [
      line(row.dots[0][0], row.y, row.dots.at(-1)[0], row.y, 'work'),
      row.dots.map(([x, label]) => [event(x, row.y), text(x, row.y - 12, label, { cls: 'note', anchor: 'middle' })]),
      text(row.nameAt, row.y + 5, row.name, { cls: 'on-work' }),
    ]),

    timeAxis(20, 704, 426),
  ],
};
