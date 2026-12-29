import { branchLine, event, gate, line, merge, text, timeAxis, timebox } from '../lib/draw.js';

const y = 180;
const step = (x, ...rows) => [event(x, y), rows.map((row, i) => text(x, y + 28 + i * 18, row, { cls: i ? 'note' : '', anchor: 'middle' }))];

export default {
  file: 'processes/rfc-process.svg',
  title: 'A proposal is opened to comment, revised, given a last call, and then accepted, closed or postponed',
  shows: ['time', 'gate', 'branch-merge'],
  height: 384,
  body: () => [
    text(20, 24, 'The proposal is written and argued over before anyone commits to it.', { cls: 'strong' }),
    text(20, 42, 'Schematic of the Rust RFC process; other bodies name and order the steps differently.', { cls: 'note' }),

    line(50, y, 536, y, 'work'),
    step(60, 'early talk', 'optional ideas'),
    step(160, 'pull request', 'from a template'),
    step(264, 'discussion', 'and revision'),
    step(372, 'motion', 'and sign-off'),

    timebox(420, 532, 118, 80),
    text(476, 138, 'final comment', { anchor: 'middle' }),
    text(476, 156, 'ten days', { cls: 'note', anchor: 'middle' }),

    gate(536, 156, 48),
    branchLine(540, y, 610, 100),
    branchLine(540, y, 610, 260),
    line(540, y, 610, y, 'work'),
    merge(610, 100),
    event(610, y),
    event(610, 260),
    text(624, 98, 'accepted', { cls: 'strong' }),
    text(624, 116, 'and merged', { cls: 'note' }),
    text(624, 184, 'closed'),
    text(624, 264, 'postponed'),
    text(610, 290, 'may return later', { cls: 'note', anchor: 'middle' }),

    text(20, 300, 'Accepted does not promise that anyone will build it, or when.', { cls: 'note' }),
    timeAxis(20, 704, 346, 'time'),
  ],
};
