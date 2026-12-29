import { commit, handoff, line, merge, reject, text, timeAxis } from '../lib/draw.js';

const first = 100;
const shared = 210;
const second = 320;

export default {
  file: 'processes/centralized-workflow.svg',
  title: 'Centralized workflow: the second push is refused until it includes the first',
  shows: ['time', 'handoff', 'branch-merge'],
  height: 420,
  body: () => [
    text(20, 24, 'The second push is refused until it includes the first.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Two developers start from the same version.', { cls: 'note' }),

    text(20, first + 4, 'developer A'),
    text(20, shared + 4, 'shared repo'),
    text(20, second + 4, 'developer B'),

    line(128, shared, 700, shared, 'work'),
    line(168, first, 300, first, 'work'),
    line(168, second, 620, second, 'work'),

    handoff(140, shared - 10, 164, first + 10),
    handoff(140, shared + 10, 164, second - 10),

    commit(224, first),
    commit(248, second),

    handoff(300, first + 6, 330, shared - 8),
    commit(332, shared),
    text(324, first + 4, 'A pushes', { cls: 'note' }),

    line(380, second - 8, 404, shared + 36, 'ghost'),
    reject(408, shared + 30, 7),
    text(392, second + 26, 'B pushes: refused', { cls: 'note', anchor: 'middle' }),

    handoff(452, shared + 8, 486, second - 8),
    merge(496, second),
    text(496, second + 26, 'B merges', { cls: 'note', anchor: 'middle' }),

    handoff(590, second - 8, 620, shared + 8),
    commit(622, shared),
    text(622, shared - 16, 'B pushes', { cls: 'note', anchor: 'middle' }),

    timeAxis(128, 704, 392),
  ],
};
