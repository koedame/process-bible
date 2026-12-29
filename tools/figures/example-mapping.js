import { branchLine, commit, event, gate, heldItems, line, returnArc, text, timeAxis, timebox } from '../lib/draw.js';

const y = 262;
const [start, spread, joined, vote, end] = [44, 150, 410, 520, 680];
const lanes = [206, 262, 318];

const rule = (at, label, examples) => [
  branchLine(start, y, spread, at),
  line(spread, at, joined, at, 'work'),
  branchLine(joined, at, vote - 16, y),
  text(spread + 6, at - 11, label),
  examples.map((x) => commit(x, at)),
];

export default {
  file: 'processes/example-mapping.svg',
  title: 'Example Mapping: one story spreads into rules, examples and parked questions, then meets a vote',
  shows: ['time', 'divergence-convergence', 'gate'],
  height: 516,
  body: () => [
    text(20, 24, 'One story opens into rules; questions nobody can answer are set aside.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One dot is one example. The number of cards shown is only an illustration.', { cls: 'note' }),

    timebox(start, vote, 60, 304),
    text(start + 10, 80, 'about 25 minutes for a well-understood, well-sized story', { cls: 'note' }),

    text(start - 8, y - 16, 'story'),
    event(start, y),

    rule(lanes[0], 'rule', [262, 312]),
    rule(lanes[1], 'rule', [240, 290, 340]),
    rule(lanes[2], 'rule that needs no example', []),

    branchLine(start, y, spread, 134, 'ghost'),
    line(spread, 134, 262, 134, 'ghost'),
    text(272, 139, 'sliced off: a later story', { cls: 'note' }),

    heldItems(430, 170, 2),
    line(446, 188, 414, lanes[0], 'wait'),
    text(420, 175, 'open questions, parked', { cls: 'on-wait', anchor: 'end' }),

    line(vote - 16, y, vote, y, 'work'),
    gate(vote, y - 46, 92),
    text(vote + 12, y - 36, 'thumb vote (Cucumber):'),
    text(vote + 12, y - 19, 'ready to build?'),
    line(vote, y, end, y, 'work'),
    event(end, y),
    text(end + 16, y + 26, 'development', { anchor: 'end' }),

    returnArc(vote, start, y + 52, -116, { optional: true, endY: y + 12 }),
    text(360, 454, 'too big or uncertain: slice it, or the product person does homework, then map again', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(20, 704, 488),
  ],
};
