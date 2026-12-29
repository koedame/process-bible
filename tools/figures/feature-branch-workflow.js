import { branchLine, commit, line, merge, span, text, timeAxis } from '../lib/draw.js';

const short = 108;
const main = 192;
const long = 286;

const brief = (from, to) => [
  branchLine(from, main, from + 40, short),
  line(from + 40, short, to - 40, short, 'work'),
  commit(from + 60, short),
  branchLine(to - 40, short, to, main),
  merge(to, main),
];

export default {
  file: 'processes/feature-branch-workflow.svg',
  title: 'Feature branches: the longer a branch lives, the later its changes meet everyone else',
  shows: ['time', 'branch-merge'],
  height: 408,
  body: () => [
    text(20, 24, 'The longer a branch lives, the later its work meets the others.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Two short branches and one long one.', { cls: 'note' }),

    text(20, short + 4, 'short'),
    text(20, main + 4, 'main'),
    text(20, long + 4, 'long'),

    line(108, main, 700, main, 'work'),

    brief(168, 292),
    brief(330, 454),

    branchLine(128, main, 168, long),
    line(168, long, 576, long, 'work'),
    [196, 236, 276, 380, 440, 544].map((x) => commit(x, long)),
    branchLine(576, long, 616, main),
    merge(616, main),

    branchLine(308, main, 348, long),
    merge(348, long),
    branchLine(480, main, 520, long),
    merge(520, long),
    text(424, long - 26, 'copies main into itself', { cls: 'note', anchor: 'middle' }),

    text(700, main - 22, 'shared code gets it only now', { cls: 'note', anchor: 'end' }),

    span(168, 576, long + 30),
    text(372, long + 52, 'long branch not yet in the shared code', { cls: 'note', anchor: 'middle' }),

    timeAxis(108, 704, 380),
  ],
};
