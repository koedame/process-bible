import { arrowHead, delayArc, event, line, path, reject, text, timeAxis, timebox } from '../lib/draw.js';

const [start, end] = [132, 692];
const at = (day) => start + ((end - start) / 28) * day;
const [discoveryY, sprintY] = [192, 372];

const loop = (from, to) => delayArc(at(from), at(to), discoveryY - 8, 16 + (to - from) * 5);
const dropped = ([from, to]) => [loop(from, to), reject(at(to), discoveryY - 6)];
const tested = ([from, to]) => [loop(from, to), event(at(to), discoveryY)];
const waits = (ready, planned) => [
  path(`M${at(ready)} ${discoveryY + 8}V${discoveryY + 40}H${at(planned)}V${sprintY - 16}`, 'wait'),
  arrowHead(at(planned), sprintY - 8, Math.PI / 2, 'ink-fill'),
];

export default {
  file: 'combine/scrum-with-dual-track-agile.svg',
  title: 'Scrum with dual-track agile: discovery loops of a few days run beside two-week Sprints, and a tested idea waits for the next Sprint Planning',
  shows: ['time', 'feedback-delay', 'handoff'],
  height: 500,
  body: () => [
    text(20, 24, 'Discovery learns in days. Sprints take new work at set points, so a finding waits.', { cls: 'strong' }),
    text(20, 44, 'Schematic with example days: one team, two-week Sprints, four weeks.', { cls: 'note' }),

    text(20, discoveryY - 4, 'Discovery', { cls: 'strong' }),
    text(20, discoveryY + 14, 'no fixed length', { cls: 'note' }),
    line(start, discoveryY, end, discoveryY, 'axis'),
    [[0, 3], [8, 10], [19, 22]].map(dropped),
    [[3, 8], [10, 13], [13, 19], [22, 26]].map(tested),
    text(at(4), 100, 'each arc: one idea tested, a cross: dropped', { cls: 'on-loop' }),

    waits(8, 14),
    ['ready on day 8,', 'starts on', 'day 14'].map((words, i) => text(at(8) + 6, discoveryY + 62 + 17 * i, words, { cls: 'on-wait' })),
    waits(19, 28),
    ['ready on day 19,', 'starts on', 'day 28'].map((words, i) => text(at(19) + 6, discoveryY + 62 + 17 * i, words, { cls: 'on-wait' })),

    text(20, sprintY - 4, 'Scrum', { cls: 'strong' }),
    text(20, sprintY + 14, 'two-week Sprints', { cls: 'note' }),
    [0, 14].map((day) => timebox(at(day) + 1, at(day + 14) - 1, sprintY - 24, 48)),
    line(start, sprintY, end, sprintY, 'work'),
    [0, 14, 28].map((day) => event(at(day), sprintY)),
    [0, 14].map((day) => delayArc(at(day) + 4, at(day + 14) - 4, sprintY + 8, -54)),
    text(at(7), sprintY + 78, 'Planning to Review: 2 weeks', { cls: 'on-loop', anchor: 'middle' }),
    text(at(21), sprintY + 78, 'Planning to Review: 2 weeks', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(start, 704, 466, ''),
    [0, 7, 14, 21, 28].map((day) => text(at(day), 483, `day ${day}`, { cls: 'note', anchor: day === 28 ? 'end' : 'middle' })),
  ],
};
