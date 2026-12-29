import { delayArc, event, line, text, timeAxis } from '../lib/draw.js';

const start = 188;
const week = 51;
const at = (w) => start + week * w;
const asked = 3;

const rows = [
  { y: 196, name: 'SAFe', adds: 'a program level', cycle: 10, next: 10, label: 'one judgement of the whole program' },
  { y: 296, name: 'LeSS', adds: 'no layer on top', cycle: 2, next: 4, label: 'one Review for all teams' },
  { y: 396, name: 'Nexus', adds: 'an Integration Team', cycle: 2, next: 4, daily: true, label: 'one Nexus Sprint Review' },
  { y: 496, name: 'Scrum@Scale', adds: 'leadership cycles', cycle: 2, next: 4, daily: true, label: 'MetaScrum at least every Sprint' },
];

const row = ({ y, name, adds, cycle, next, daily, label }) => {
  const rise = cycle === 10 ? 66 : 26;
  const days = Array.from({ length: 50 }, (_, i) => (i + 0.5) / 5);
  return [
    text(16, y - 6, name, { cls: 'strong' }),
    text(16, y + 12, adds, { cls: 'note' }),
    line(at(0), y, at(10), y, 'axis'),
    Array.from({ length: 10 / cycle }, (_, i) => delayArc(at(i * cycle) + 2, at((i + 1) * cycle) - 2, y - 6, rise)),
    Array.from({ length: 6 }, (_, i) => line(at(i * 2), y - 5, at(i * 2), y + 5, 'axis')),
    daily ? days.map((w) => line(at(w), y + 3, at(w), y + 8, 'measure')) : [],
    text(at(cycle === 10 ? 5 : 7), cycle === 10 ? y - 74 : y - 36, label, { cls: 'on-loop', anchor: 'middle' }),
    event(at(asked), y + 20),
    line(at(asked), y + 20, at(next), y + 20, 'wait'),
    text(at(asked) + 10, y + 37, cycle === 10 ? 'waits 7 weeks for the next increment plan' : 'waits 1 week for the next Sprint', { cls: 'on-wait' }),
  ];
};

export default {
  file: 'compare/scaling-scrum.svg',
  title: 'SAFe, LeSS, Nexus and Scrum@Scale over the same ten weeks: when the whole is judged and how long a new direction waits to be planned',
  shows: ['time', 'feedback-delay'],
  height: 596,
  body: () => [
    text(20, 24, 'SAFe plans the whole every ten weeks or so. The other three plan it every Sprint.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Two-week Sprints, ten weeks for SAFe. Short ticks: a daily cross-team meeting.', { cls: 'note' }),
    text(at(asked) - 10, 76, 'week 3: a new direction arrives (dot)', { cls: 'strong', anchor: 'middle' }),
    rows.map(row),
    timeAxis(start, 704, 556, ''),
    [0, 2, 4, 6, 8, 10].map((w) => text(at(w), 573, `week ${w}`, { cls: 'note', anchor: w === 10 ? 'end' : 'middle' })),
  ],
};
