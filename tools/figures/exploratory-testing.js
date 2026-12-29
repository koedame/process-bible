import { delayArc, event, line, polygon, text, timeAxis } from '../lib/draw.js';

const scripted = 140;
const explored = 300;
const planned = [120, 138, 156, 174, 192];
const later = [440, 560, 680];
const runs = [130, 210, 290, 366, 402, 438, 474, 566, 646];

const found = (x, y) => polygon([[x, y - 8], [x + 8, y], [x, y + 8], [x - 8, y]], 'urgent-fill');

export default {
  file: 'processes/exploratory-testing.svg',
  title: 'Exploratory testing: each result chooses the next test, compared with tests designed in advance',
  shows: ['time', 'feedback-delay'],
  height: 400,
  body: () => [
    text(20, 24, 'Each result chooses the next test, so runs gather where a problem shows.', { cls: 'strong' }),
    text(20, 44, 'Schematic. An arc is the wait from designing a test to judging its result.', { cls: 'note' }),

    text(20, scripted + 4, 'scripted'),
    line(110, scripted, 690, scripted, 'work'),
    planned.map((x) => event(x, scripted)),
    delayArc(156, later[0], scripted - 12, 48),
    later.map((x) => [line(x, scripted - 9, x, scripted + 9, 'measure')]),
    text(120, scripted + 30, 'all designed first'),
    text(560, scripted + 30, 'the same tests, run again later', { anchor: 'middle' }),

    text(20, explored + 4, 'exploring'),
    line(110, explored, 690, explored, 'work'),
    runs.map((x) => event(x, explored)),
    runs.slice(0, 3).map((x, i) => delayArc(x, runs[i + 1], explored - 12, 26)),
    runs.slice(3, 6).map((x, i) => delayArc(x, runs[i + 4], explored - 12, 16)),
    runs.slice(6, 8).map((x, i) => delayArc(x, runs[i + 7], explored - 12, 26)),
    found(366, explored - 52),
    line(366, explored - 42, 366, explored - 16, 'measure'),
    text(380, explored - 48, 'a sign of a problem', { cls: 'on-urgent' }),
    text(420, explored + 30, 'more runs to find how far it goes', { anchor: 'middle' }),
    text(130, explored + 30, 'design, run, judge'),

    timeAxis(110, 690, 372),
  ],
};
