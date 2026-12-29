import { event, line, polygon, text, timeAxis } from '../lib/draw.js';

const start = 134;
const unit = 56.6;
const at = (u) => start + unit * u;

const diamond = (x, y) => polygon([[x, y - 7], [x + 6, y], [x, y + 7], [x - 6, y]], 'urgent-fill');
const hidden = (y, to, label) => [
  line(at(0.4), y, at(to) - 6, y, 'wait'),
  diamond(at(to), y),
  text(at(0.1) + 2, y - 6, label, { cls: 'on-wait' }),
];
const prepared = (y, from, to, label) => [line(at(from), y, at(to), y, 'work'), text(at(from) + 2, y - 7, label, { cls: 'on-work' })];
const runs = (y, units) => units.map((u) => event(at(u), y));

const name = (y, first, second) => [text(16, y, first, { cls: 'strong' }), text(16, y + 17, second, { cls: 'note' })];
const rule = (y) => line(16, y, 704, y, 'axis');

export default {
  file: 'compare/sequential-life-cycles.svg',
  title: 'Waterfall, V-model, W-model and Spiral: when test work starts, and how long two mistakes made in the requirements stay hidden',
  shows: ['time', 'feedback-delay'],
  height: 596,
  body: () => [
    text(20, 24, 'Earlier test work finds vague wording sooner. A wrong need takes users to find.', { cls: 'strong' }),
    text(20, 44, 'Schematic, on one scale. Blue: test work. Dot: a test run. Red diamond: the mistake is found.', { cls: 'note' }),

    [['requirements', 1], ['design', 3], ['programming', 5], ['testing', 7.5], ['users', 9.5]].map(([label, u]) =>
      text(at(u), 70, label, { cls: 'note', anchor: 'middle' })),
    [2, 4, 6, 9].map((u) => [[58, 78], [118, 178], [218, 278], [318, 378], [418, 472]].map(([from, to]) => line(at(u), from, at(u), to, 'ghost'))),

    rule(80),
    name(108, 'Waterfall', 'one pass'),
    prepared(110, 6, 9, 'tests written and run'),
    runs(110, [9]),
    hidden(142, 8.5, 'vague wording'),
    hidden(166, 9.9, 'wrong need'),

    rule(180),
    name(208, 'V-model', 'check plans'),
    prepared(210, 0.1, 4, 'how to check each level is planned'),
    runs(210, [6.7, 7.7, 8.7, 9.6]),
    hidden(242, 1, 'vague'),
    hidden(266, 9.9, 'wrong need'),

    rule(280),
    name(308, 'W-model', 'testers beside'),
    prepared(310, 0.1, 6, 'testers review documents and write test cases'),
    runs(310, [6.7, 7.7, 8.7]),
    hidden(342, 1.8, 'vague'),
    hidden(366, 9.9, 'wrong need'),

    rule(380),
    name(408, 'Spiral', 'risk first'),
    prepared(410, 0.1, 2, 'prototype'),
    text(at(6) + 8, 414, 'risk sets test effort', { cls: 'note' }),
    runs(410, [8.7]),
    hidden(442, 1.7, 'vague'),
    hidden(466, 1.7, 'wrong need'),
    line(at(1.7) + 6, 488, at(9.9) - 6, 488, 'ghost'),
    diamond(at(9.9), 488),
    text(at(9) - 8, 482, 'if nobody names it a risk', { cls: 'note', anchor: 'end' }),
    rule(504),

    text(at(2) + 6, 525, 'V: the user validates last. W: its tests come from the same documents.', { cls: 'note' }),
    timeAxis(start, 704, 546, 'time'),
  ],
};
