import { branchLine, gate, line, merge, reject, text, timeAxis } from '../lib/draw.js';

const topMain = 108;
const topA = 148;
const topB = 188;
const main = 280;
const runA = 336;
const runB = 384;
const runC = 432;

export default {
  file: 'processes/merge-queue.svg',
  title: 'Merge queue: changes are tested with those ahead of them before they reach the main branch',
  shows: ['time', 'branch-merge', 'gate'],
  height: 514,
  body: () => [
    text(20, 24, 'The queue tests the combination before the main branch gets it.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Three approved changes, A, B and C. B does not work with A.', { cls: 'note' }),

    text(20, 72, 'Without a queue', { cls: 'strong' }),
    text(20, topMain + 4, 'main'),
    text(20, topA + 4, 'A alone'),
    text(20, topB + 4, 'B alone'),
    line(120, topMain, 436, topMain, 'work'),
    line(436, topMain, 700, topMain, 'urgent'),
    branchLine(128, topMain, 168, topA),
    line(168, topA, 340, topA, 'work'),
    branchLine(340, topA, 380, topMain),
    branchLine(144, topMain, 184, topB),
    line(184, topB, 396, topB, 'work'),
    branchLine(396, topB, 436, topMain),
    merge(380, topMain),
    merge(436, topMain),
    text(260, topA - 8, 'passes', { cls: 'on-done', anchor: 'middle' }),
    text(260, topB - 8, 'passes', { cls: 'on-done', anchor: 'middle' }),
    text(456, topMain - 10, 'broken: A and B together fail', { cls: 'on-urgent' }),

    text(20, 242, 'With a queue', { cls: 'strong' }),
    text(20, main + 4, 'main'),
    text(20, runA + 4, 'main + A'),
    text(20, runB + 4, 'main + A + B'),
    text(20, runC + 4, 'main + A + C'),
    line(120, main, 700, main, 'work'),

    branchLine(128, main, 168, runA),
    line(168, runA, 360, runA, 'work'),
    branchLine(360, runA, 408, main),
    merge(408, main),
    gate(378, main - 14, 28),
    text(378, main - 24, 'checks pass', { cls: 'note', anchor: 'middle' }),

    line(168, runB, 320, runB, 'urgent'),
    line(168, runA, 168, runB, 'ghost'),
    reject(332, runB, 6),
    text(346, runB + 4, 'fails: B leaves the queue', { cls: 'on-urgent' }),

    line(168, runB, 168, runC, 'ghost'),
    line(168, runC, 320, runC, 'ghost'),
    text(244, runC - 8, 'main + A + B + C', { cls: 'note', anchor: 'middle' }),
    text(244, runC + 20, 'cancelled', { cls: 'note', anchor: 'middle' }),
    line(332, runC, 560, runC, 'work'),
    branchLine(560, runC, 608, main),
    merge(608, main),
    gate(578, main - 14, 28),
    text(446, runC - 10, 'C tested again without B', { cls: 'note', anchor: 'middle' }),

    timeAxis(120, 704, 476),
  ],
};
