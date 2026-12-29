import { event, line, path, polygon, text, timeAxis, timebox } from '../lib/draw.js';

const start = 112;
const day = 29;
const at = (d) => start + day * d;
const item = 5;
const asked = 3;

const lane = (y, names) =>
  names.map((name, i) => {
    const [from, to] = [at(i * item) + 3, at((i + 1) * item) - 3];
    return [
      line(from, y, to, y, name === 'request' ? 'urgent' : 'work'),
      line(to, y - 7, to, y + 7, 'done'),
      text(from + 4, y - 8, name === 'request' ? 'the request' : `item ${name}`, { cls: name === 'request' ? 'on-urgent strong' : '' }),
    ];
  });

const wait = (y, begins, laneY) => path(`M${at(asked)} ${y}H${at(begins) + 3}V${laneY - 3}`, 'wait');
const doneOn = (d, y) => text(at(d) - 10, y + 17, `done on day ${d}`, { cls: 'on-done', anchor: 'end' });

export default {
  file: 'compare/scrum-vs-kanban-method.svg',
  title: 'Scrum and the Kanban Method: the same team, the same eight items and one urgent request over the same twenty days',
  shows: ['time', 'wip-limit'],
  height: 480,
  body: () => [
    text(20, 22, 'Scrum bounds the time and Kanban bounds the count,', { cls: 'strong' }),
    text(20, 40, 'so a late request waits differently.', { cls: 'strong' }),
    text(20, 58, 'Schematic with example numbers. One team, two items at a time, five days an item.', { cls: 'note' }),

    text(at(asked) + 8, 74, 'day 3: an urgent request arrives', { cls: 'on-urgent' }),
    line(at(asked), 62, at(asked), 226, 'axis'),
    line(at(asked), 286, at(asked), 414, 'axis'),

    text(16, 146, 'Scrum', { cls: 'strong' }),
    text(16, 164, 'a box of time', { cls: 'note' }),
    [0, 10].map((d) => timebox(at(d) + 1, at(d + 10) - 1, 88, 138)),
    wait(116, 10, 152),
    text(at(asked) + 8, 108, 'waits 7 days for the next Sprint', { cls: 'on-wait' }),
    lane(152, ['1', '3', 'request', '6']),
    doneOn(15, 152),
    lane(198, ['2', '4', '5', '7']),
    doneOn(10, 198),
    [0, 10].map((d) => event(at(d) + (d ? 9 : 6), 240)),
    [10, 20].map((d) => event(at(d) - 9, 240)),
    text(at(0), 262, 'Sprint Planning', { cls: 'note' }),
    text(at(10), 262, 'Review, then the next Sprint Planning', { cls: 'note', anchor: 'middle' }),
    text(at(20), 262, 'Review', { cls: 'note', anchor: 'end' }),

    text(16, 336, 'Kanban', { cls: 'strong' }),
    text(16, 354, 'Method', { cls: 'strong' }),
    text(16, 372, 'a cap on count', { cls: 'note' }),
    wait(298, 5, 340),
    text(at(5) + 12, 302, 'waits 2 days for a free place', { cls: 'on-wait' }),
    polygon([[at(0), 316], [at(20), 316], [at(20), 410], [at(0), 410]], 'wait-fill'),
    lane(340, ['1', 'request', '5', '6']),
    doneOn(10, 340),
    lane(386, ['2', '3', '4', '7']),
    doneOn(15, 386),
    text(at(20), 428, 'shaded band: the limit, two items open at once', { cls: 'on-wait', anchor: 'end' }),

    timeAxis(start, 704, 446, 'day 20'),
    [0, 5, 10, 15].map((d) => text(at(d), 463, `day ${d}`, { cls: 'note', anchor: d ? 'middle' : 'start' })),
  ],
};
