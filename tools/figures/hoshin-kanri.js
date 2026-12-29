import { arrowHead, delayArc, event, line, path, text, timeAxis } from '../lib/draw.js';

const rows = [
  [102, 'Vision (five years)', 'work'],
  [156, 'Annual plan', 'work'],
  [210, 'Department plans', 'work'],
  [264, 'Individual work', 'done'],
];
const down = (x, from, to) => [line(x, from + 6, x, to - 8, 'measure'), arrowHead(x, to - 6, Math.PI / 2, 'ink-fill')];
const up = (x, from, to) => [line(x, from - 6, x, to + 8, 'measure'), arrowHead(x, to + 6, -Math.PI / 2, 'ink-fill')];
const reviews = [390, 450, 510, 570];

export default {
  file: 'processes/hoshin-kanri.svg',
  title: 'Hoshin Kanri: objectives go down the levels and answers come back up, then monthly and annual reviews that inform the next plan',
  shows: ['time', 'abstraction-level', 'feedback-delay'],
  height: 402,
  body: () => [
    text(20, 22, 'A few objectives travel down the levels', { cls: 'strong' }),
    text(20, 40, 'and the answers travel back before work starts.', { cls: 'strong' }),
    text(20, 58, 'Schematic. Catchball is drawn as arrows both ways; the number of reviews is shortened.', { cls: 'note' }),

    rows.map(([y, name, cls]) => [line(170, y, y === 102 ? 690 : 600, y, cls), text(20, y + 5, name)]),
    [down(200, 102, 156), down(240, 156, 210), down(280, 210, 264)],
    [up(320, 264, 210), up(340, 210, 156)],
    text(250, 296, 'catchball', { cls: 'note', anchor: 'middle' }),

    reviews.map((x) => event(x, 264)),
    reviews.slice(1).map((x, i) => delayArc(reviews[i] + 6, x - 6, 258, 22)),
    text(480, 296, 'monthly review', { cls: 'note', anchor: 'middle' }),

    event(600, 156),
    text(600, 140, 'annual review', { cls: 'note', anchor: 'middle' }),
    path('M600 164V186H646', 'loop'),
    arrowHead(652, 186, 0, 'loop-head'),
    text(652, 208, 'next plan', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 366, 'one year'),
  ],
};
