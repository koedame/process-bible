import { branchLine, commit, event, gate, line, merge, release, text, timeAxis } from '../lib/draw.js';

const main = 160;
const forkA = 252;
const forkB = 332;

const patch = (fromX, forkY, gateX, label) => [
  branchLine(fromX, main, fromX + 40, forkY),
  line(fromX + 40, forkY, gateX - 60, forkY, 'work'),
  commit(fromX + 70, forkY),
  branchLine(gateX - 60, forkY, gateX + 24, main),
  gate(gateX - 18, (forkY + main) / 2 - 16, 32),
  text(gateX - 8, (forkY + main) / 2 + 16, 'check', { cls: 'note' }),
  merge(gateX + 24, main),
  text(fromX + 40, forkY + 24, label, { cls: 'note' }),
];

export default {
  file: 'processes/collective-code-construction-contract.svg',
  title: 'C4: correct patches are merged, and disagreement arrives as another patch through the same check',
  shows: ['time', 'branch-merge', 'gate', 'handoff'],
  height: 424,
  body: () => [
    text(20, 24, 'Every patch goes through the same check. Disagreement is another patch.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One problem, one fix, then a patch that disagrees with it.', { cls: 'note' }),

    text(20, main + 4, 'main'),
    text(20, forkA + 4, 'fork A'),
    text(20, forkB + 4, 'fork B'),

    line(108, main, 700, main, 'work'),

    event(130, 100),
    text(146, 104, 'a user logs a problem', { cls: 'note' }),

    patch(148, forkA, 344, 'fix for the problem'),
    patch(440, forkB, 620, 'a patch that disagrees'),

    text(406, main - 26, 'maintainer checks the rules, not the merit', { cls: 'note', anchor: 'end' }),

    release(420, main - 4),
    text(438, main - 12, 'tag', { cls: 'on-done' }),

    timeAxis(108, 704, 396),
  ],
};
