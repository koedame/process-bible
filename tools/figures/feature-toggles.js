import { commit, event, line, reject, release, span, text, timeAxis } from '../lib/draw.js';

const deploys = 96;
const oldPath = 170;
const newPath = 240;

const off = 130;
const few = 432;
const all = 524;
const gone = 616;

export default {
  file: 'processes/feature-toggles.svg',
  title: 'Feature toggle: code is deployed while switched off and released later by the switch',
  shows: ['time'],
  height: 376,
  body: () => [
    text(20, 24, 'The code is deployed before users get the feature.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One feature behind one toggle.', { cls: 'note' }),

    text(20, deploys + 4, 'deploys'),
    text(20, oldPath + 4, 'old path'),
    text(20, newPath + 4, 'new path'),

    [160, 222, 284, 346, 408, 478, 570, 660].map((x) => event(x, deploys)),

    line(off, oldPath, gone - 8, oldPath, 'work'),
    reject(gone, oldPath, 7),
    text(gone + 14, oldPath + 4, 'deleted', { cls: 'note' }),

    line(off + 20, newPath, 700, newPath, 'work'),
    [180, 240, 300, 360].map((x) => commit(x, newPath)),

    release(few, newPath - 4),
    text(few + 18, newPath - 16, 'released', { cls: 'on-done' }),

    span(off, few - 4, 290),
    text((off + few) / 2, 312, 'switch off: deployed, not used', { cls: 'note', anchor: 'middle' }),
    span(few + 2, all - 2, 290),
    text((few + all) / 2, 312, 'on for a few', { cls: 'note', anchor: 'middle' }),
    span(all + 2, gone - 2, 290),
    text((all + gone) / 2, 312, 'on for all', { cls: 'note', anchor: 'middle' }),
    span(gone + 2, 700, 290),
    text(700, 312, 'switch gone', { cls: 'note', anchor: 'end' }),

    timeAxis(off, 704, 348),
  ],
};
