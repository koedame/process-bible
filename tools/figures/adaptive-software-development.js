import { branchLine, carry, delayArc, event, line, merge, release, span, text, timeAxis, timebox } from '../lib/draw.js';

const y = 250;
const cycles = [
  { from: 126, to: 342, name: 'cycle 1' },
  { from: 356, to: 572, name: 'cycle 2' },
];
const planned = (c) => c.from + 16;
const fork = (c) => c.from + 46;
const join = (c) => c.to - 56;
const review = (c) => c.to - 24;
const finalStage = 596;

const cycle = (c) => [
  timebox(c.from, c.to, 70, 280),
  text(c.from + 8, 88, c.name, { cls: 'note' }),
  delayArc(planned(c), review(c), y - 8, 76),
  [-24, 0, 24].map((offset) => [
    branchLine(fork(c), y, fork(c) + 30, y + offset),
    line(fork(c) + 30, y + offset, join(c) - 30, y + offset, 'work'),
    branchLine(join(c) - 30, y + offset, join(c), y),
  ]),
  merge(join(c), y),
  event(planned(c), y),
  event(review(c), y),
  text(c.from + 6, y + 50, 'Speculate', { cls: 'strong' }),
  text((c.from + c.to) / 2, y + 68, 'Collaborate', { cls: 'strong', anchor: 'middle' }),
  text(c.to - 6, y + 50, 'Learn', { cls: 'strong', anchor: 'end' }),
  text(c.from + 6, y + 88, 'plan the cycle', { cls: 'note' }),
  text(c.to - 6, y + 88, 'quality review', { cls: 'note', anchor: 'end' }),
];

export default {
  file: 'processes/adaptive-software-development.svg',
  title: 'Adaptive Software Development: each cycle plans, builds components that may run side by side, reviews them and teaches the next plan',
  shows: ['time', 'feedback-delay', 'branch-merge'],
  height: 440,
  body: () => [
    text(20, 24, 'What a cycle’s review teaches changes the plan of the next one.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Two cycles are drawn; a project has as many as its schedule sets.', { cls: 'note' }),

    line(30, y, 680, y, 'work'),
    cycles.map(cycle),

    event(30, y),
    text(20, y + 50, 'Project', { cls: 'note' }),
    text(20, y + 67, 'initiation:', { cls: 'note' }),
    text(20, y + 84, 'mission,', { cls: 'note' }),
    text(20, y + 101, 'schedule', { cls: 'note' }),

    cycles.map((c) => text((c.from + c.to) / 2, 148, 'wait for review', { cls: 'on-loop', anchor: 'middle' })),
    carry([review(cycles[0])], planned(cycles[1]), y, 132),
    text(349, 108, 'learning', { cls: 'on-loop', anchor: 'middle' }),

    event(finalStage, y),
    release(680, y, 60),
    text(704, y + 50, 'Final QA', { cls: 'note', anchor: 'end' }),
    text(704, y + 67, 'and release', { cls: 'note', anchor: 'end' }),

    text(234, y - 34, 'components', { cls: 'on-work', anchor: 'middle' }),
    text(464, y - 34, 'components', { cls: 'on-work', anchor: 'middle' }),

    span(cycles[0].from, cycles[0].to, 382),
    text(cycles[0].to + 10, 386, 'one time-box, typically 4 to 8 weeks', { cls: 'note' }),

    timeAxis(20, 704, 408),
  ],
};
