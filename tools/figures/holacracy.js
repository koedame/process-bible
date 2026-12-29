import { branchLine, event, gate, handoff, line, polygon, reject, text, timeAxis } from '../lib/draw.js';

const [first, second] = [240, 500];
const work = 320;
const tension = (x) => polygon([[x, work - 30], [x + 10, work - 20], [x, work - 10], [x - 10, work - 20]], 'urgent-fill');

export default {
  file: 'processes/holacracy.svg',
  title: 'Holacracy: tensions from the work change the roles of a circle through governance meetings',
  shows: ['time', 'gate', 'branch-merge'],
  height: 420,
  body: () => [
    text(20, 24, 'Tensions from the work change the roles themselves, one meeting at a time.', { cls: 'strong' }),
    text(20, 42, 'Schematic of one circle. A blue line is a role; the roles and counts are examples.', { cls: 'note' }),

    text(first, 74, 'governance meeting', { anchor: 'middle' }),
    text(second, 74, 'governance meeting', { anchor: 'middle' }),

    text(20, 100, 'role'),
    line(20, 110, 540, 110, 'work'),
    reject(548, 110),
    text(562, 115, 'role removed', { cls: 'note' }),

    text(20, 150, 'role'),
    line(20, 160, 700, 160, 'work'),
    branchLine(first + 8, 160, 310, 200),
    line(310, 200, 700, 200, 'work'),
    text(320, 190, 'a new role, split off', { cls: 'note' }),

    gate(first, 86, 130),
    gate(second, 86, 130),

    line(20, work, 700, work, 'work'),
    tension(140),
    tension(400),
    handoff(150, work - 34, first - 6, 222),
    handoff(410, work - 34, second - 6, 222),
    text(208, 268, 'proposal'),
    text(468, 268, 'proposal'),

    tension(590),
    event(630, work),
    text(20, work + 26, 'the work of the circle', { cls: 'strong' }),
    text(300, work + 26, 'red diamond: a tension', { cls: 'on-urgent', anchor: 'middle' }),
    text(700, work + 26, 'some only need a next action', { anchor: 'end' }),

    timeAxis(20, 704, 385, 'time'),
  ],
};
