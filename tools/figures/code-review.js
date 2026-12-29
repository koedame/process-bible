import { commit, event, gate, handoff, line, merge, returnArc, span, text, timeAxis } from '../lib/draw.js';

const author = 120;
const reviewer = 204;
const hour = (h) => 220 + h * 80;

export default {
  file: 'processes/code-review.svg',
  title: 'Code review: a change goes to a second person, comes back with comments and is approved before it is committed (flow and median waits at Google, 2018)',
  shows: ['time', 'handoff', 'gate'],
  height: 442,
  body: () => [
    text(20, 24, 'A second person reads the change before it is committed.', { cls: 'strong' }),
    text(20, 44, 'Schematic of the flow at Google. One round of comments.', { cls: 'note' }),

    text(20, author + 4, 'author'),
    text(20, reviewer + 4, 'reviewer'),
    line(100, author, 640, author, 'work'),
    line(100, reviewer, 640, reviewer, 'ghost'),

    commit(130, author),
    text(130, author - 16, 'change', { cls: 'note', anchor: 'middle' }),
    event(212, author),
    text(212, author - 16, 'analyzers run', { cls: 'note', anchor: 'middle' }),

    handoff(236, author + 6, 272, reviewer - 8),
    event(282, reviewer),
    text(282, reviewer + 24, 'comments', { anchor: 'middle' }),
    handoff(292, reviewer - 8, 328, author + 8),

    commit(346, author),
    commit(392, author),
    returnArc(392, 346, author - 8, 20),
    text(369, author - 38, 'addresses them', { cls: 'on-loop', anchor: 'middle' }),

    handoff(404, author + 6, 440, reviewer - 8),
    event(450, reviewer),
    text(450, reviewer + 24, 'approves (LGTM)', { anchor: 'middle' }),
    handoff(460, reviewer - 8, 496, author + 8),

    gate(522, author - 18, 36),
    text(522, author - 26, 'approval', { cls: 'note', anchor: 'middle' }),
    merge(622, author),
    text(622, author - 16, 'committed', { cls: 'on-done', anchor: 'middle' }),

    text(20, 274, 'Median times at Google, from review logs', { cls: 'strong' }),
    text(20, 308, 'first comments, small change', { cls: 'note' }),
    span(hour(0), hour(1), 304),
    text(hour(1) + 10, 308, 'under 1 hour', { cls: 'note' }),
    text(20, 342, 'first comments, very large', { cls: 'note' }),
    span(hour(0), hour(5), 338),
    text(hour(5) + 10, 342, 'about 5 h', { cls: 'note' }),
    text(20, 376, 'whole review, all sizes', { cls: 'note' }),
    span(hour(0), hour(4), 372),
    text(hour(4) + 10, 376, 'under 4 hours', { cls: 'note' }),

    timeAxis(hour(0), 704, 400, 'hours'),
    [0, 1, 2, 3, 4, 5].map((h) => text(hour(h), 418, String(h), { cls: 'note', anchor: 'middle' })),
  ],
};
