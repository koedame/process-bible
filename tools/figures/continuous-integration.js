import { branchLine, line, merge, span, text, timeAxis, zigzag } from '../lib/draw.js';

const above = 80;
const daily = 120;
const below = 160;
const late = 250;
const long = 296;

export default {
  file: 'processes/continuous-integration.svg',
  title: 'Continuous Integration: daily merges compared with one long branch',
  shows: ['time', 'branch-merge'],
  height: 376,
  body: () => [
    text(20, 24, 'Merging daily keeps each piece of integration small.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The same days in both rows.', { cls: 'note' }),

    text(20, above + 4, 'developer A'),
    text(20, daily + 4, 'mainline'),
    text(20, below + 4, 'developer B'),
    line(130, daily, 700, daily, 'work'),
    [140, 280, 420, 560].map((x) => [
      branchLine(x, daily, x + 30, above),
      line(x + 30, above, x + 70, above, 'work'),
      branchLine(x + 70, above, x + 100, daily),
      merge(x + 100, daily),
    ]),
    [200, 340, 480].map((x) => [
      branchLine(x, daily, x + 30, below),
      line(x + 30, below, x + 70, below, 'work'),
      branchLine(x + 70, below, x + 100, daily),
      merge(x + 100, daily),
    ]),
    text(130, 190, 'each merge to mainline is built and tested', { cls: 'note' }),

    text(20, late + 4, 'mainline'),
    text(20, long + 4, 'long branch'),
    line(130, late, 700, late, 'work'),
    branchLine(140, late, 180, long),
    line(180, long, 500, long, 'work'),
    branchLine(500, long, 540, late),
    merge(540, late),
    text(340, long - 10, 'nothing combined yet', { cls: 'note', anchor: 'middle' }),
    zigzag(556, 690, late - 16),
    span(540, 696, late + 22),
    text(618, late + 44, 'integration at the end', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(130, 700, 340),
  ],
};
