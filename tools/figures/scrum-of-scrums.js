import { delayArc, event, gate, line, text, timeAxis } from '../lib/draw.js';

const names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Mon'];
const day = (i) => 180 + i * 96;
const [daily, weekly] = [190, 310];
const noticed = day(1) + 60;

export default {
  file: 'processes/scrum-of-scrums.svg',
  title: 'Scrum of Scrums: how long a dependency waits under a daily and a weekly meeting',
  shows: ['time', 'feedback-delay'],
  height: 420,
  body: () => [
    text(20, 24, 'The meeting frequency sets how long another team stays unaware.', { cls: 'strong' }),
    text(20, 44, 'Schematic. An arc runs from noticing a dependency to the meeting that takes it up.', { cls: 'note' }),

    names.map((d, i) => text(day(i), 86, d, { cls: 'note', anchor: 'middle' })),

    text(20, daily + 5, 'meets daily'),
    line(150, daily, 690, daily, 'work'),
    names.map((_, i) => gate(day(i), daily - 10, 20)),
    event(noticed - 40, daily),
    delayArc(noticed - 40, day(2), daily - 14, 36),
    text(day(2) + 10, daily - 36, 'taken up next morning', { cls: 'on-loop' }),

    text(20, weekly + 5, 'meets weekly'),
    line(150, weekly, 690, weekly, 'work'),
    [day(0), day(5)].map((x) => gate(x, weekly - 10, 20)),
    event(noticed - 40, weekly),
    delayArc(noticed - 40, day(5), weekly - 14, 44),
    text(390, weekly - 70, 'waits until next Monday', { cls: 'on-loop strong', anchor: 'middle' }),
    text(noticed - 40, weekly + 30, 'dependency noticed', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 380),
  ],
};
