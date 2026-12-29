import { branchLine, commit, event, line, merge, reject, text, timeAxis } from '../lib/draw.js';

const chat = 108;
const work = 214;
const record = 320;

const session = (from, to) => [
  branchLine(from, record, from + 32, work),
  line(from + 32, work, to - 32, work, 'work'),
  branchLine(to - 32, work, to, record),
  commit(from, record),
  merge(to, record),
];

const activities = [
  ['Clarify', 60],
  ['Plan', 170],
  ['Build and verify', 280],
  ['Learn and adjust', 390],
];

export default {
  file: 'processes/bmad-method.svg',
  title: 'BMad Method: each activity reads from one shared record and writes back to it, so a later session starts from what was decided, and a small fix takes only the build activity',
  shows: ['time', 'branch-merge'],
  height: 420,
  body: () => [
    text(20, 24, 'Decisions outlive the session that made them, because they are written down.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The activities are not a fixed sequence, and each branch is drawn as one session.', { cls: 'note' }),

    text(20, 78, 'Decisions left in a chat', { cls: 'strong' }),
    line(60, chat, 200, chat, 'work'),
    reject(208, chat, 6),
    text(130, chat + 22, 'one session', { cls: 'note', anchor: 'middle' }),
    line(300, chat, 440, chat, 'work'),
    event(300, chat),
    text(300, chat + 22, 'next session starts without them', { cls: 'on-urgent' }),

    text(20, 172, 'BMad Method', { cls: 'strong' }),
    line(40, record, 700, record, 'done'),
    activities.map(([name, x]) => [session(x, x + 110), text(x + 55, work - 10, name, { cls: 'note', anchor: 'middle' })]),
    session(555, 665),
    text(610, work - 28, 'a small fix:', { cls: 'note', anchor: 'middle' }),
    text(610, work - 10, 'build only', { cls: 'note', anchor: 'middle' }),
    text(40, record + 24, 'shared record: the ticket and its planning documents', { cls: 'on-done' }),

    timeAxis(20, 704, 392),
  ],
};
