import { arrowHead, event, gate, handoff, line, path, polygon, release, text, timeAxis } from '../lib/draw.js';

const [pager, command, review] = [112, 214, 372];
const mark = (x, y) => polygon([[x, y - 8], [x + 8, y], [x, y + 8], [x - 8, y]], 'urgent-fill');
const numbered = (x, y, n) => [mark(x, y), text(x + 12, y + 5, String(n), { cls: 'on-urgent strong' })];
const flagged = (x, y, n) => [mark(x, y), text(x, y - 13, String(n), { cls: 'on-urgent strong', anchor: 'middle' })];

export default {
  file: 'combine/handling-an-incident.svg',
  title: 'Handling an incident: the on-call engineer, the incident command roles and the postmortem on one timeline, with four hand-offs that can drop',
  shows: ['time', 'handoff', 'gate'],
  height: 536,
  body: () => [
    text(20, 24, 'One incident passes through three practices. Each pass between them can drop.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Time is not to scale: minutes on the left, days on the right.', { cls: 'note' }),

    text(20, pager - 4, 'On call', { cls: 'strong' }),
    text(20, pager + 14, 'one shift', { cls: 'note' }),
    line(128, pager, 250, pager, 'work'),
    event(128, pager),
    text(128, pager - 16, 'page'),
    event(176, pager),
    text(176, pager + 24, 'answers', { cls: 'note', anchor: 'middle' }),
    gate(250, pager - 16, 32),
    text(250, pager - 24, 'declare?', { anchor: 'middle' }),
    flagged(214, pager, 1),
    handoff(250, pager + 18, 250, command - 10),

    text(20, command - 4, 'Command', { cls: 'strong' }),
    text(20, command + 14, 'until resolved', { cls: 'note' }),
    line(250, command, 474, command, 'work'),
    text(262, command - 10, 'commander'),
    [[242, 'operations'], [270, 'communication'], [298, 'planning']].map(([y, name]) => [
      path(`M272 ${command}C290 ${command} 286 ${y} 304 ${y}H474`, 'work'),
      text(308, y - 8, name, { cls: 'note' }),
    ]),
    event(382, command),
    text(362, command - 58, 'command passes,', { anchor: 'middle' }),
    text(362, command - 41, 'new one confirms', { cls: 'note', anchor: 'middle' }),
    flagged(420, command, 2),
    release(474, command, 30),
    text(470, command - 40, 'resolved', { cls: 'on-done', anchor: 'middle' }),
    handoff(490, command + 10, 520, review - 14),
    numbered(506, 295, 3),

    text(20, review - 4, 'Postmortem', { cls: 'strong' }),
    text(20, review + 14, 'days later', { cls: 'note' }),
    line(520, review, 644, review, 'work'),
    event(524, review),
    text(524, review + 24, 'timeline', { cls: 'note', anchor: 'middle' }),
    event(580, review),
    text(580, review - 14, 'discussion', { cls: 'note', anchor: 'middle' }),
    event(644, review),
    text(644, review + 24, 'actions', { cls: 'note', anchor: 'middle' }),
    numbered(668, review, 4),

    path(`M644 ${review - 8}C644 260 690 230 690 ${pager + 10}`, 'loop'),
    arrowHead(690, pager + 4, -Math.PI / 2, 'loop-head'),
    event(690, pager - 8),
    text(704, pager - 24, 'fewer or better pages', { cls: 'on-loop', anchor: 'end' }),

    path('M250 424H580V386', 'measure'),
    arrowHead(580, 380, -Math.PI / 2, 'ink-fill'),
    text(262, 416, 'the incident document carries what happened', { cls: 'note' }),

    timeAxis(128, 704, 446, ''),

    numbered(28, 464, 1),
    text(56, 469, 'nobody declares, and one person keeps debugging', { cls: 'note' }),
    numbered(28, 484, 2),
    text(56, 489, 'the next commander starts without the state', { cls: 'note' }),
    numbered(28, 504, 3),
    text(56, 509, 'no rule says this incident needs a review, or the record is thin', { cls: 'note' }),
    numbered(28, 524, 4),
    text(56, 529, 'actions have no owner, and the same page returns', { cls: 'note' }),
  ],
};
