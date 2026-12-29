import { branchLine, commit, event, gate, handoff, line, merge, returnArc, span, text, timeAxis } from '../lib/draw.js';

const main = 100;
const branch = 182;
const reviewer = 300;

export default {
  file: 'processes/pull-request-review.svg',
  title: 'Pull request review: a change passes between author and reviewer before it merges',
  shows: ['time', 'handoff', 'gate', 'branch-merge'],
  height: 400,
  body: () => [
    text(20, 24, 'The change crosses to a second person and back before it merges.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One round of requested changes, approval required.', { cls: 'note' }),

    text(20, main + 4, 'main'),
    text(20, branch + 4, 'author'),
    text(20, reviewer + 4, 'reviewer'),

    line(92, main, 700, main, 'work'),
    line(92, reviewer, 700, reviewer, 'ghost'),

    branchLine(100, main, 150, branch),
    line(150, branch, 600, branch, 'work'),
    branchLine(600, branch, 660, main),
    [152, 190].map((x) => commit(x, branch)),
    text(214, branch - 12, 'pull request opened', { cls: 'note', anchor: 'middle' }),

    handoff(214, branch + 6, 244, reviewer - 8),
    span(246, 326, reviewer - 18),
    text(286, reviewer - 30, 'waits', { cls: 'on-wait', anchor: 'middle' }),
    event(330, reviewer),
    text(330, reviewer + 24, 'requests changes', { anchor: 'middle' }),

    handoff(340, reviewer - 8, 372, branch + 8),
    [388, 420].map((x) => commit(x, branch)),
    returnArc(420, 388, branch - 8, 20),
    text(404, branch - 40, 'rework', { cls: 'on-loop', anchor: 'middle' }),

    handoff(434, branch + 6, 462, reviewer - 8),
    span(464, 522, reviewer - 18),
    text(493, reviewer - 30, 'waits', { cls: 'on-wait', anchor: 'middle' }),
    event(526, reviewer),
    text(526, reviewer + 24, 'approves', { anchor: 'middle' }),

    handoff(536, reviewer - 8, 570, branch + 8),
    gate(586, branch - 18, 36),
    text(598, branch + 34, 'required approval', { cls: 'note' }),

    commit(360, main),
    text(360, main - 14, 'others merge meanwhile', { cls: 'note', anchor: 'middle' }),
    merge(660, main),
    text(660, main - 14, 'merged', { cls: 'on-done', anchor: 'middle' }),

    timeAxis(92, 704, 362),
  ],
};
