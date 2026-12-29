import { carry, delayArc, event, gate, heldItems, line, reject, release, text, timeAxis, timebox } from '../lib/draw.js';

const [build, test, drop] = [132, 244, 356];
const sort = 176;
const weeks = [206, 334, 462];
const width = 128;
const planned = (start) => start + 12;
const tried = (start) => start + 100;

export default {
  file: 'processes/lean-ux.svg',
  title: 'Lean UX: hypotheses are sorted by risk and value, and the risky, valuable ones go through short test cycles',
  shows: ['time', 'feedback-delay', 'gate'],
  height: 424,
  body: () => [
    text(20, 24, 'Only a risky, valuable idea goes to a test, and each wait for an answer is short.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Sorting: 2021 canvas post. Weekly testing, the ideal in the 2011 article.', { cls: 'note' }),

    weeks.map((start, i) => [timebox(start, start + width - 6, 178, 100), text(start + width / 2 - 3, 316, `week ${i + 1}`, { cls: 'note', anchor: 'middle' })]),

    heldItems(36, test - 6, 4, { width: 62, height: 22 }),
    text(20, test + 36, 'hypotheses', { cls: 'on-wait' }),
    line(112, test, sort, test, 'work'),

    gate(sort, build - 30, drop - build + 52),
    text(sort, 72, 'sort by', { anchor: 'middle' }),
    text(sort, 89, 'risk and value', { anchor: 'middle' }),

    line(sort, build, 400, build, 'work'),
    release(400, build, 34),
    text(200, build - 10, 'high value, low risk'),
    text(424, build - 10, 'build, ship and measure'),

    line(sort, test, tried(weeks[2]), test, 'work'),
    text(214, test + 23, 'high risk, high value'),
    weeks.map((start) => [event(planned(start), test), delayArc(planned(start), tried(start), test - 7, 36, { endY: test - 7 }), event(tried(start), test)]),
    [0, 1].map((i) => carry([tried(weeks[i])], planned(weeks[i + 1]), test, 56)),
    text(planned(weeks[0]) - 4, test + 50, 'prototype', { cls: 'note' }),
    text(tried(weeks[0]) - 20, test + 50, 'customers try it', { cls: 'note' }),
    text(360, 174, 'what was learned shapes the next one', { cls: 'on-loop' }),

    text(700, test - 30, 'holds: next risk', { anchor: 'end' }),
    text(700, test + 36, 'fails: pivot or kill', { anchor: 'end' }),

    line(sort, drop, 300, drop, 'ghost'),
    reject(306, drop),
    text(200, drop - 10, 'low value'),
    text(322, drop + 5, 'not tested', { cls: 'note' }),

    timeAxis(20, 704, 392),
  ],
};
