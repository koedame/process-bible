import { branchLine, line, merge, release, span, text, timeAxis } from '../lib/draw.js';

const branch = 130;
const mainline = 200;
const featureA = 250;
const featureB = 300;

export default {
  file: 'processes/release-train.svg',
  title: 'Release train: departures at equal intervals',
  shows: ['time', 'branch-merge'],
  height: 390,
  body: () => [
    text(20, 24, 'The trains leave on time. Late features take the next one.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Two features and three departures.', { cls: 'note' }),

    text(20, mainline + 4, 'mainline'),
    text(20, featureA + 4, 'feature A'),
    text(20, featureB + 4, 'feature B'),
    line(100, mainline, 700, mainline, 'work'),

    [240, 420, 600].map((x, i) => [
      line(x, 92, x, mainline, 'ghost'),
      text(x, 82, `departure ${i + 1}`, { anchor: 'middle' }),
      branchLine(x, mainline, x + 26, branch),
      line(x + 26, branch, x + 80, branch, 'work'),
      release(x + 80, branch),
      text(x + 32, branch + 24, 'fixes only', { cls: 'note' }),
    ]),

    branchLine(116, mainline, 140, featureA),
    line(140, featureA, 168, featureA, 'work'),
    branchLine(168, featureA, 196, mainline),
    merge(196, mainline),
    span(196, 240, mainline + 16),
    text(218, mainline + 38, 'A waits', { cls: 'on-wait', anchor: 'middle' }),

    branchLine(104, mainline, 160, featureB),
    line(160, featureB, 310, featureB, 'work'),
    branchLine(310, featureB, 358, mainline),
    merge(358, mainline),
    text(170, featureB + 22, 'B misses departure 1 and leaves on 2', { cls: 'note' }),

    timeAxis(100, 704, 354),
  ],
};
