import { branchLine, commit, line, merge, release, text, timeAxis } from '../lib/draw.js';

const build = 184;
const above = 116;
const below = 252;
const milestones = [104, 304, 504];

const stint = (from, to, lane) => [
  branchLine(from, build, from + 16, lane),
  line(from + 16, lane, to - 16, lane, 'work'),
  branchLine(to - 16, lane, to, build),
  commit((from + to) / 2, lane),
];

export default {
  file: 'processes/synchronize-and-stabilize.svg',
  title: "Synchronize-and-stabilize: developers' work joins a shared build often, and each milestone ends with debugging",
  shows: ['time', 'branch-merge'],
  height: 360,
  body: () => [
    text(20, 24, 'Work is brought together often, and debugged at the end of each milestone.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Counts of milestones, builds and developers, and all lengths, are not from the sources.', { cls: 'note' }),

    text(20, above + 4, 'developer'),
    text(20, build - 2, 'shared'),
    text(20, build + 15, 'build'),
    text(20, below + 4, 'developer'),
    line(96, build, 700, build, 'work'),

    milestones.map((start, i) => [
      text(start + 99, 72, `milestone ${i + 1}`, { cls: 'note', anchor: 'middle' }),
      line(start + 140, 122, start + 140, 282, 'axis'),
      line(start + 198, 122, start + 198, 282, 'axis'),
      text(start + 169, 300, 'stabilize', { anchor: 'middle' }),
      stint(start, start + 62, above),
      stint(start + 62, start + 140, above),
      stint(start, start + 100, below),
      stint(start + 100, start + 140, below),
      [62, 100, 140].map((at) => merge(start + at, build)),
    ]),

    milestones.slice(0, 2).map((start) => release(start + 180, build, 66)),
    text(milestones[1] + 2, 108, 'early beta, sometimes', { cls: 'on-done' }),

    timeAxis(20, 704, 336),
  ],
};
