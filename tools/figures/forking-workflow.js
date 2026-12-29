import { branchLine, commit, gate, handoff, heldItems, line, merge, reject, span, text, timeAxis } from '../lib/draw.js';

const upstream = 104;
const first = 238;
const second = 334;

export default {
  file: 'processes/forking-workflow.svg',
  title: 'Forking workflow: work leaves for a fork and returns only through a maintainer',
  shows: ['time', 'branch-merge', 'gate'],
  height: 420,
  body: () => [
    text(20, 24, 'Contributors write to their fork. Only a maintainer brings work back.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Two pull requests: one is merged, one gets no review.', { cls: 'note' }),

    text(20, upstream + 4, 'upstream'),
    text(20, upstream + 22, 'maintainers write', { cls: 'note' }),
    text(20, first + 4, 'fork, branch A'),
    text(20, second + 4, 'fork, branch B'),

    line(140, upstream, 700, upstream, 'work'),
    [160, 300, 372, 470].map((x) => commit(x, upstream)),

    branchLine(160, upstream, 214, first),
    line(214, first, 500, first, 'work'),
    [230, 264, 450].map((x) => commit(x, first)),

    text(323, first - 34, 'pull request opens', { cls: 'note', anchor: 'middle' }),
    line(323, first - 28, 323, first - 12, 'axis'),
    heldItems(308, first - 9, 1),

    handoff(372, upstream + 8, 410, first - 6),
    text(406, upstream + 62, 'sync', { cls: 'note' }),
    text(406, upstream + 79, 'with upstream', { cls: 'note' }),

    branchLine(500, first, 600, upstream),
    gate(550, 148, 44),
    text(564, 182, 'maintainer review'),
    merge(600, upstream),
    text(600, upstream - 14, 'merged', { anchor: 'middle' }),

    span(323, 550, 268),
    text(436, 288, 'open: comments, fixes, waiting', { cls: 'note', anchor: 'middle' }),

    branchLine(160, upstream, 186, second),
    line(186, second, 318, second, 'work'),
    [220, 266].map((x) => commit(x, second)),
    heldItems(318, second - 9, 1),
    text(333, second + 28, 'open pull request', { cls: 'note', anchor: 'middle' }),
    line(356, second, 560, second, 'ghost'),
    reject(566, second),
    text(458, second - 10, 'no review arrives', { cls: 'note', anchor: 'middle' }),
    text(580, second + 5, 'left behind', { cls: 'note' }),

    timeAxis(140, 704, 382),
  ],
};
