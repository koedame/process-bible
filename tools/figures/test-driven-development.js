import { commit, delayArc, event, heldItems, line, polygon, text, timeAxis } from '../lib/draw.js';

const first = 214;
const last = 366;
const starts = [130, 320, 510];

const fails = (x, y) => polygon([[x, y - 8], [x + 8, y], [x, y + 8], [x - 8, y]], 'urgent-fill');
const passes = (x, y) => polygon([[x - 7, y - 7], [x + 7, y - 7], [x + 7, y + 7], [x - 7, y + 7]], 'done-fill');

export default {
  file: 'processes/test-driven-development.svg',
  title: 'Test-Driven Development: a list of test cases worked off one short red, green, refactor cycle at a time',
  shows: ['time', 'feedback-delay'],
  height: 480,
  body: () => [
    text(20, 24, 'One test at a time: it fails, the code makes it pass, then the code is cleaned.', { cls: 'strong' }),
    text(20, 44, 'Schematic. An arc is the wait until a test confirms the code.', { cls: 'note' }),

    text(20, 80, 'test list', { cls: 'note' }),
    [3, 3, 2].map((count, i) => heldItems(starts[i], 90, count, { width: 34, height: 16 })),
    text(368, 72, 'a case found on the way joins the list', { cls: 'note' }),

    text(20, first + 4, 'test first'),
    line(110, first, 690, first, 'work'),
    starts.map((x) => [
      line(x + 8, 112, x + 8, 140, 'measure'),
      delayArc(x + 8, x + 84, first - 12, 44),
      fails(x + 8, first),
      passes(x + 84, first),
      commit(x + 140, first),
    ]),
    text(138, first + 28, 'red', { cls: 'on-urgent', anchor: 'middle' }),
    text(214, first + 28, 'green', { cls: 'on-done', anchor: 'middle' }),
    text(270, first + 28, 'refactor', { anchor: 'middle' }),

    text(20, 300, 'For comparison: test-last in equally short steps', { cls: 'strong' }),
    text(20, last + 4, 'test last'),
    line(110, last, 690, last, 'work'),
    starts.map((x) => [
      event(x + 8, last),
      delayArc(x + 8, x + 84, last - 12, 24),
      passes(x + 84, last),
      commit(x + 140, last),
    ]),
    text(138, last + 28, 'code', { anchor: 'middle' }),
    text(214, last + 28, 'test', { anchor: 'middle' }),
    text(270, last + 28, 'refactor', { anchor: 'middle' }),
    text(20, last + 50, '39 professionals, short tasks: small, even steps went with better results;', { cls: 'note' }),
    text(20, last + 68, 'order had no important influence.', { cls: 'note' }),

    timeAxis(110, 690, 458),
  ],
};
