import { commit, gate, handoff, heldItems, line, merge, text, timeAxis, branchLine } from '../lib/draw.js';

const lead = 180;
const workers = [110, 180, 250];
// Where each handoff stops: just outside the stack of held results.
const ends = [[460, 172], [453, 180], [449, 198]];

export default {
  file: 'processes/multi-agent-orchestration-for-coding.svg',
  title: 'Multi-agent orchestration for coding: a lead splits work among parallel workers, and the results queue for one-at-a-time review',
  shows: ['time', 'branch-merge', 'wip-limit', 'handoff', 'gate'],
  height: 370,
  body: () => [
    text(20, 24, 'Workers run at once; the review takes one change at a time, as Willison describes.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Lengths are not measured. The thick bar is human review.', { cls: 'note' }),

    text(20, lead + 5, 'lead', { cls: 'strong' }),
    commit(100, lead),
    workers.map((y, i) => [
      branchLine(105, lead, 190, y),
      line(190, y, 370, y, 'work'),
      text(280, y - 10, `worker ${i + 1}`, { anchor: 'middle' }),
      commit(370, y),
      handoff(376, y, ...ends[i]),
    ]),
    text(466, 134, 'results wait', { cls: 'on-wait', anchor: 'middle' }),
    heldItems(455, lead + 4, 3),
    handoff(504, lead, 560, lead),
    gate(570, lead - 30, 60),
    text(570, lead - 42, 'review', { anchor: 'middle' }),
    handoff(580, lead, 640, lead),
    merge(652, lead),
    text(652, lead + 28, 'merged', { anchor: 'middle' }),
    timeAxis(20, 704, 336, 'time'),
  ],
};
