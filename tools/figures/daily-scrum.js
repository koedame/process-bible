import { delayArc, event, line, span, text, timeAxis, timebox } from '../lib/draw.js';

const day = 76;
const start = 40;
const meetings = Array.from({ length: 8 }, (_, i) => start + day * i);
const end = start + day * 8;
const y = 230;

export default {
  file: 'processes/daily-scrum.svg',
  title: 'Daily Scrum: the Sprint Goal stays while the plan for reaching it is inspected every working day and adapted as needed',
  shows: ['time', 'feedback-delay'],
  height: 392,
  body: () => [
    text(20, 24, 'The goal stays put; the plan is checked every working day and adapted as needed.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Part of one Sprint, one dot for each 15-minute Daily Scrum.', { cls: 'note' }),

    timebox(start - 16, 704, 62, 236),
    line(start, 104, end + 40, 104, 'done'),
    text(start, 90, 'Sprint Goal: the same all Sprint', { cls: 'on-done' }),

    meetings.map((x) => delayArc(x, x + day, y - 9, 40)),
    meetings.map((x) => line(x + 8, y, x + day - 8, y, 'work')),
    [...meetings, end].map((x) => event(x, y)),

    text(start, 152, 'progress is inspected one day after it was planned', { cls: 'on-loop' }),
    meetings.map((x, i) => text(x + day / 2, y + 24, `plan ${i + 1}`, { cls: 'note', anchor: 'middle' })),
    text(start, y + 48, 'each piece: the Sprint Backlog, adapted if needed; the team may also replan in between', { cls: 'note' }),

    span(meetings[1], meetings[2], 322),
    text(meetings[2] + 10, 326, '1 working day', { cls: 'note' }),

    timeAxis(20, 704, 362),
  ],
};
