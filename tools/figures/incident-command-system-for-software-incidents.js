import { event, handoff, line, path, text, timeAxis } from '../lib/draw.js';

const lane = (y, from, to) => line(from, y, to, y, 'work');
const fork = (y) => path(`M220 100C250 100 250 ${y} 280 ${y}`, 'work');

export default {
  file: 'processes/incident-command-system-for-software-incidents.svg',
  title: 'Incident command: one person holds every role, delegates as the incident grows, and hands command over explicitly',
  shows: ['time', 'handoff', 'branch-merge'],
  height: 360,
  body: () => [
    text(20, 24, 'Roles split off from the commander as the response grows.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The number of roles filled depends on the incident.', { cls: 'note' }),

    lane(100, 90, 480),
    event(90, 100),
    text(90, 78, 'declared', { anchor: 'middle' }),
    text(200, 88, 'commander holds all', { anchor: 'middle', cls: 'note' }),
    fork(160),
    fork(210),
    fork(260),
    lane(160, 280, 660),
    lane(210, 280, 660),
    lane(260, 280, 660),
    text(290, 152, 'operations: changes the system'),
    text(290, 202, 'communication: updates, incident document'),
    text(290, 252, 'planning: bugs, handoffs'),
    text(380, 90, 'commander', { anchor: 'middle' }),

    handoff(480, 100, 540, 72),
    line(540, 72, 660, 72, 'work'),
    text(600, 60, 'next commander', { anchor: 'middle' }),
    text(556, 98, 'acknowledged handoff', { cls: 'on-loop' }),

    timeAxis(20, 700, 326),
  ],
};
