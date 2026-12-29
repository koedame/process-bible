import { line, text, timeAxis, timebox, gate, handoff, heldItems } from '../lib/draw.js';

const from = 170;
const to = 560;
const rows = [
  { y: 176, start: from + 10, end: 290, label: 'first' },
  { y: 214, start: 290, end: 410, label: 'second' },
  { y: 252, start: 410, end: 520, label: 'third' },
];
const cut = { y: 290, start: 520 };

export default {
  file: 'processes/timeboxing.svg',
  title: 'Timeboxing: the box has a fixed end, ranked work finishes inside it and, in our reading, what is left waits on the list for a later box',
  shows: ['time', 'gate'],
  height: 440,
  body: () => [
    text(20, 24, 'The end does not move. What does not fit leaves the box.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Our reading: take work in order of importance, most important first.', { cls: 'note' }),

    timebox(from, to, 130, 190),
    text(from + 10, 150, 'the timebox', { cls: 'note' }),

    heldItems(34, 210, 4, { width: 60, height: 22 }),
    text(68, 254, 'the list', { cls: 'note', anchor: 'middle' }),

    rows.map((r) => [
      line(r.start, r.y + 8, r.end, r.y + 8, 'done'),
      text(r.start + 4, r.y - 2, r.label, { cls: 'on-done' }),
    ]),
    line(cut.start, cut.y, to, cut.y, 'work'),
    line(to, cut.y, 600, cut.y, 'ghost'),
    text(608, cut.y + 4, 'not done', { cls: 'on-urgent' }),

    gate(to, 122, 210),
    text(to, 356, 'fixed end: stop and review', { cls: 'note', anchor: 'middle' }),

    handoff(640, cut.y - 16, 648, 244),
    heldItems(618, 180, 4, { width: 60, height: 22 }),
    text(652, 220, 'the list, for', { cls: 'note', anchor: 'middle' }),
    text(652, 236, 'a later box', { cls: 'note', anchor: 'middle' }),
    text(360, 82, 'our reading: unfinished work waits for a later box', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(20, 704, 400),
  ],
};
