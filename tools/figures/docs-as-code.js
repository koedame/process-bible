import { branchLine, commit, gate, line, merge, release, text, timeAxis } from '../lib/draw.js';

const main = 250;

export default {
  file: 'processes/docs-as-code.svg',
  title: 'A change carries its documentation on the same branch, passes review and tests, merges and is published',
  shows: ['time', 'branch-merge', 'gate'],
  height: 362,
  body: () => [
    text(20, 24, 'Documentation travels with the change, through the same checks.', { cls: 'strong' }),
    text(20, 42, 'Schematic of one change. Blocking the merge and publishing automatically are both choices.', { cls: 'note' }),

    line(30, main, 690, main, 'work'),
    text(30, main + 28, 'main line', { cls: 'on-work' }),
    commit(70, main),

    branchLine(90, main, 190, 130),
    line(190, 130, 420, 130, 'work'),
    text(190, 92, 'one branch for one change', { cls: 'strong' }),
    [220, 320].map((x) => commit(x, 130)),
    text(220, 154, 'code', { anchor: 'middle' }),
    text(320, 154, 'docs, in plain text', { anchor: 'middle' }),

    gate(430, 106, 48),
    text(424, 176, 'review and tests', { anchor: 'end' }),
    text(424, 194, 'can block if docs are missing', { cls: 'note', anchor: 'end' }),
    branchLine(434, 130, 540, main),
    merge(540, main),

    release(640, main, 40),
    text(640, main - 52, 'published', { cls: 'on-done', anchor: 'middle' }),

    timeAxis(20, 704, 326, 'time'),
  ],
};
