import { delayArc, event, heldItems, line, path, span, text, timeAxis, timebox } from '../lib/draw.js';

const [start, end] = [112, 700];
const at = (day) => start + ((end - start) / 20) * day;
const places = [262, 304, 346];

const item = (y, from, to, name, cls = 'work') => [
  line(at(from) + 3, y, at(to) - 3, y, cls),
  line(at(to) - 3, y - 7, at(to) - 3, y + 7, 'done'),
  text(at(from) + 7, y - 8, name, { cls: cls === 'urgent' ? 'on-urgent strong' : '' }),
];

export default {
  file: 'combine/scrum-with-kanban-method.svg',
  title: 'Scrum with the Kanban Method: two ten-day Sprints above three places under a limit, with one urgent request and one item that runs past the Sprint end',
  shows: ['time', 'feedback-delay', 'wip-limit'],
  height: 540,
  body: () => [
    text(20, 22, 'Scrum sets when work is chosen and judged.', { cls: 'strong' }),
    text(20, 40, 'The limit sets when each item may start.', { cls: 'strong' }),
    text(20, 58, 'Schematic with example days: one team, two Sprints of ten working days, a limit of three.', { cls: 'note' }),

    text(20, 96, 'Scrum', { cls: 'strong' }),
    text(20, 114, 'when', { cls: 'note' }),
    [0, 10].map((day) => timebox(at(day) + 1, at(day + 10) - 1, 68, 88)),
    [0, 10].map((day, i) => [
      text(at(day) + 12, 88, `Sprint ${i + 1}: one goal`),
      event(at(day) + 8, 140),
      event(at(day + 10) - 8, 140),
      delayArc(at(day) + 8, at(day + 10) - 8, 133, 34),
      text(at(day) + 8, 172, 'Planning', { cls: 'note' }),
      text(at(day + 10) - 8, 172, 'Review', { cls: 'note', anchor: 'end' }),
    ]),

    text(at(3) + 6, 204, 'day 3: an urgent request arrives', { cls: 'on-urgent' }),
    line(at(3), 192, at(3), 228, 'axis'),
    path(`M${at(3)} 222H${at(4) + 3}V256`, 'wait'),

    text(20, 292, 'Kanban', { cls: 'strong' }),
    text(20, 310, 'Method', { cls: 'strong' }),
    text(20, 328, 'how many', { cls: 'note' }),
    `<rect class="wait-fill" x="${start}" y="236" width="${end - start}" height="128"/>`,
    item(places[0], 0, 4, 'item 1'),
    item(places[0], 4, 7, 'request', 'urgent'),
    item(places[0], 7, 10, 'item 5'),
    item(places[1], 0, 5, 'item 2'),
    item(places[1], 5, 10, 'item 4'),
    item(places[2], 0, 7, 'item 3'),
    item(places[2], 7, 13, 'item 6'),
    item(places[0], 10, 15, 'item 7'),
    item(places[0], 15, 19, 'item 9'),
    item(places[1], 10, 14, 'item 8'),
    item(places[1], 14, 20, 'item 10'),
    item(places[2], 13, 18, 'item 11'),
    line(at(10), 236, at(10), 364, 'axis'),
    text(end, 382, 'shaded band: three places, the limit', { cls: 'on-wait', anchor: 'end' }),

    heldItems(at(10) - 42, 386, 1),
    text(at(10) - 50, 399, 'item 7 was chosen but had no place: replanned', { cls: 'on-wait', anchor: 'end' }),

    text(20, 428, 'item 6', { cls: 'strong' }),
    text(20, 446, 'lead time', { cls: 'note' }),
    span(at(0), at(13), 430),
    text(at(13) + 8, 435, '13 days from Planning'),
    span(at(7), at(13), 462),
    text(at(13) + 8, 467, '6 days from the pull'),

    timeAxis(start, 704, 500, ''),
    [0, 5, 10, 15, 20].map((day) => text(at(day), 517, `day ${day}`, { cls: 'note', anchor: day === 20 ? 'end' : 'middle' })),
  ],
};
