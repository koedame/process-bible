import { carry, delayArc, event, heldItems, line, text, timeAxis, timebox } from '../lib/draw.js';

const day = 210;
const starts = [130, 320, 510];
const width = 130;

const session = (x) => [
  timebox(x, x + width, day - 26, 52),
  line(x, day, x + 80, day, 'work'),
  line(x + 84, day, x + 108, day, 'urgent'),
  line(x + 112, day, x + width, day, 'wait'),
  delayArc(x, x + width + 16, day - 30, 34),
  event(x + width + 16, day),
];

export default {
  file: 'processes/session-based-test-management.svg',
  title: 'Session-Based Test Management: chartered sessions of about ninety minutes, each debriefed, feeding the next charters',
  shows: ['time', 'feedback-delay', 'wip-limit'],
  height: 420,
  body: () => [
    text(20, 24, 'A charter goes in; a sheet comes out and is talked through in a debriefing.', { cls: 'strong' }),
    text(20, 44, 'Schematic. A box is a session of about 90 minutes; an arc runs from charter to debriefing.', { cls: 'note' }),

    text(20, 84, 'waiting'),
    text(20, 102, 'charters'),
    heldItems(110, 92, 4, { width: 40, height: 18 }),
    text(196, 90, 'the "hopper": charters on blank session sheets', { cls: 'note' }),
    line(130, 116, 130, day - 30, 'measure'),

    text(20, day + 4, 'tester'),
    starts.map(session),
    text(195, day + 46, 'session 1', { anchor: 'middle' }),
    text(385, day + 46, 'session 2', { anchor: 'middle' }),
    text(575, day + 46, 'session 3', { anchor: 'middle' }),
    text(656, day + 46, 'debriefing', { anchor: 'middle' }),

    carry([276], 340, day, 28),
    text(360, day - 84, 'what a debriefing turns up can change the next charter', { cls: 'on-loop', anchor: 'middle' }),

    line(30, 344, 60, 344, 'work'),
    text(68, 349, 'test design and execution'),
    line(274, 344, 304, 344, 'urgent'),
    text(312, 349, 'bug investigation and reporting'),
    line(550, 344, 580, 344, 'wait'),
    text(588, 349, 'setup'),

    text(30, 370, 'Schematic: the order and length of the three parts inside a box are not from the source.', { cls: 'note' }),

    timeAxis(110, 690, 390, 'one working day'),
  ],
};
