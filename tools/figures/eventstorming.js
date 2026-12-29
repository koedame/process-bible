import { arrowHead, branchLine, commit, line, merge, polygon, span, text, timeAxis } from '../lib/draw.js';

const y = 222;
const [start, scattered, sorted, told, end] = [28, 232, 354, 500, 704];

// Each expert's partial account: its height and the dots it holds before the accounts are merged.
const accounts = [
  [126, [60, 84, 108]],
  [164, [130, 154]],
  [202, [46, 70, 94, 118]],
  [242, [150, 174, 198]],
  [280, [72, 96]],
  [318, [120, 144, 168]],
];
const events = [372, 396, 420, 444, 468, 492, 516, 540, 564, 588, 612, 636, 660];
const hotSpots = [396, 492, 612];
const chosen = 612;

const hotSpot = (x) => polygon([[x, y - 30], [x + 10, y - 20], [x, y - 10], [x - 10, y - 20]], 'urgent-fill');
const vote = (x, fromX, fromY) => [line(fromX, fromY, x, y + 12, 'measure'), arrowHead(x, y + 12, Math.atan2(y + 12 - fromY, x - fromX), 'ink-fill')];
const step = (x, name, more) => [text(x, 72, name, { cls: 'strong', anchor: 'middle' }), text(x, 90, more, { cls: 'note', anchor: 'middle' })];

export default {
  file: 'processes/eventstorming.svg',
  title: 'Big Picture EventStorming: separate accounts merge into one timeline, then an optional vote converges on one hot spot',
  shows: ['time', 'divergence-convergence', 'branch-merge'],
  height: 436,
  body: () => [
    text(20, 24, 'Many partial accounts become one story, and a vote can show the main trouble spot.', { cls: 'strong' }),
    text(20, 42, 'Schematic of the Big Picture format. A dot is a domain event; the counts are not targets.', { cls: 'note' }),

    step((start + scattered) / 2, 'Chaotic exploration', 'everyone writes at once'),
    step((scattered + sorted) / 2, 'Timeline', 'put in order'),
    step((sorted + told) / 2 + 12, 'Walkthrough', 'one tells, others check'),
    step((told + end) / 2 + 12, 'Arrow voting', 'an optional step'),

    accounts.map(([height, dots]) => [
      line(dots[0] - 12, height, scattered, height, 'work'),
      branchLine(scattered, height, sorted, y),
      dots.map((x) => commit(x, height)),
    ]),

    line(sorted, y, end - 4, y, 'work'),
    merge(sorted, y),
    events.map((x) => commit(x, y)),
    hotSpots.map(hotSpot),

    vote(chosen, chosen - 66, y + 52),
    vote(chosen, chosen - 46, y + 60),
    vote(chosen, chosen - 24, y + 64),
    vote(chosen, chosen, y + 64),
    vote(492, 470, y + 58),

    text(696, 168, 'hot spots: doubts and conflicts', { cls: 'on-urgent', anchor: 'end' }),
    text(chosen, y + 86, 'likely the main blocker', { anchor: 'middle' }),

    span(46, scattered, 350),
    text((46 + scattered) / 2, 370, 'separate and incomplete', { cls: 'note', anchor: 'middle' }),
    span(sorted, end - 4, 350),
    text((sorted + end) / 2, 370, 'one timeline everyone can correct', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 402, 'time in the workshop'),
  ],
};
