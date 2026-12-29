import { line, text, timeAxis, timebox } from '../lib/draw.js';

const low = 330;
const scale = { 1: 0, 2: 1, 3: 2, 5: 3, 7: 4, 10: 5 };
const y = (value) => low - scale[value] * 42;

const card = (x, value) => [
  `<rect class="card" x="${x - 16}" y="${y(value) - 13}" width="32" height="26" rx="4"/>`,
  text(x, y(value) + 5, String(value), { anchor: 'middle' }),
];

const firstRound = [[140, 2], [178, 3], [216, 10], [254, 3], [292, 5]];
const secondRound = [[500, 3], [538, 3], [576, 3], [614, 3], [652, 3]];

export default {
  file: 'processes/planning-poker.svg',
  title: 'Planning Poker: estimates shown together spread widely, the extremes explain, and a second round may come out closer',
  shows: ['time', 'divergence-convergence'],
  height: 430,
  body: () => [
    text(20, 24, 'Cards are shown together, so the spread is visible, and it may close after talk.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One square is one person’s card; higher means a larger estimate.', { cls: 'note' }),

    text(40, 80, 'estimate', { cls: 'note' }),
    line(52, low + 20, 52, 98, 'axis'),

    text(216, 80, 'first round', { cls: 'note', anchor: 'middle' }),
    firstRound.map(([x, value]) => card(x, value)),

    timebox(340, 460, 96, 260),
    text(400, 180, 'highest and', { anchor: 'middle' }),
    text(400, 198, 'lowest explain', { anchor: 'middle' }),
    text(240, y(10) + 5, 'highest', { cls: 'on-urgent' }),
    text(140, y(2) + 32, 'lowest', { cls: 'on-urgent', anchor: 'middle' }),

    text(576, 80, 'second round', { cls: 'note', anchor: 'middle' }),
    secondRound.map(([x, value]) => card(x, value)),
    text(576, y(3) + 42, 'agreed: record it', { cls: 'on-done', anchor: 'middle' }),

    timeAxis(64, 704, 388),
  ],
};
