import { branchLine, commit, event, line, merge, text, timeAxis, timebox } from '../lib/draw.js';

const oldCode = 122;
const newCode = 166;
const trunk = 242;
const branch = 318;

const added = 176;
const writing = 250;
const switched = 448;
const oldGone = 540;
const removed = 620;

export default {
  file: 'processes/branch-by-abstraction.svg',
  title: 'Branch by abstraction: two implementations swap behind a layer while the trunk stays ready',
  shows: ['time', 'branch-merge'],
  height: 394,
  body: () => [
    text(20, 24, 'The replacement happens on the trunk, behind a layer.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Solid line: code in use. Dashed line: code in the trunk, not in use.', { cls: 'note' }),

    timebox(added, removed, 66, 124),
    text((added + removed) / 2, 84, 'abstraction in place', { cls: 'note', anchor: 'middle' }),

    text(20, oldCode + 4, 'old code'),
    text(20, newCode + 4, 'new code'),
    text(20, trunk + 4, 'trunk'),

    line(108, oldCode, switched, oldCode, 'work'),
    line(switched, oldCode, oldGone, oldCode, 'ghost'),
    text(oldGone + 6, oldCode - 10, 'deleted', { cls: 'note', anchor: 'middle' }),
    line(oldGone, oldCode - 6, oldGone, oldCode + 6, 'measure'),
    line(writing, newCode, switched, newCode, 'ghost'),
    line(switched, newCode, 700, newCode, 'work'),
    text(writing, newCode - 10, 'written, switched off', { cls: 'note' }),

    line(switched, oldCode, switched, trunk, 'measure'),
    event(switched, trunk),
    text(switched + 8, newCode + 40, 'switch on'),

    line(108, trunk, 700, trunk, 'work'),
    [added, 214, writing, 290, 330, 370, 410, 494, oldGone, 580, removed].map((x) => commit(x, trunk)),
    text(added, trunk - 10, 'add layer', { cls: 'note', anchor: 'middle' }),
    text(removed, trunk - 10, 'remove layer', { cls: 'note', anchor: 'middle' }),
    text(404, trunk + 24, 'every commit must leave the trunk able to go live', { cls: 'on-done', anchor: 'middle' }),

    text(20, branch - 24, 'What it replaces', { cls: 'note' }),
    text(20, branch + 4, 'branch'),
    branchLine(128, trunk, added, branch, 'wait'),
    line(added, branch, removed, branch, 'wait'),
    branchLine(removed, branch, removed + 48, trunk, 'wait'),
    merge(removed + 48, trunk),
    text(378, branch - 10, 'apart from everyone else until it is merged back', { cls: 'on-wait', anchor: 'middle' }),

    timeAxis(108, 704, 352),
  ],
};
