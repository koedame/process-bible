import { carry, delayArc, event, heldItems, line, span, text, timeAxis, timebox } from '../lib/draw.js';

const y = 252;
const start = 60;
const retrospective = 364;
const boundary = 382;
const next = 686;
const problems = [
  [84, 100],
  [148, 132],
  [222, 164],
  [290, 196],
];

export default {
  file: 'processes/sprint-retrospective.svg',
  title: 'Sprint Retrospective: problems held for it wait, and the next one can judge its changes',
  shows: ['time', 'feedback-delay'],
  height: 390,
  body: () => [
    text(20, 24, 'A problem held for the Retrospective waits. The next one can judge the fix.', { cls: 'strong' }),
    text(20, 44, 'Schematic. A card is a problem held from that day, and its line is the wait.', { cls: 'note' }),

    timebox(start, boundary - 2, 62, 222),
    timebox(boundary + 2, 704, 62, 222),
    text(start + 8, 80, 'Sprint', { cls: 'note' }),
    text(boundary + 12, 80, 'next Sprint', { cls: 'note' }),

    problems.map(([x, row]) => [heldItems(x, row, 1, { width: 30 }), line(x + 30, row + 9, retrospective, row + 9, 'wait')]),
    line(retrospective, 109, retrospective, y - 6, 'wait'),

    line(start, y, 704, y, 'work'),
    event(retrospective, y),
    event(next, y),
    text(retrospective, y + 22, 'Retrospective', { cls: 'note', anchor: 'middle' }),
    text(704, y + 22, 'next Retrospective', { cls: 'note', anchor: 'end' }),

    carry([retrospective], 428, y, 60),
    text(440, 196, 'one or two chosen', { cls: 'on-loop' }),
    text(440, 213, 'changes are made', { cls: 'on-loop' }),

    delayArc(retrospective, next, y - 8, 96),
    text(534, 134, 'did the change help?', { cls: 'on-loop strong', anchor: 'middle' }),

    span(retrospective, next, 318),
    text((retrospective + next) / 2, 340, 'a full Sprint until the next Retrospective', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 364),
  ],
};
