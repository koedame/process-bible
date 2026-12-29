import { branchLine, commit, handoff, line, merge, release, span, text, timeAxis } from '../lib/draw.js';

const devA = 100;
const trunk = 180;
const devB = 260;
const releaseBranch = 340;

const start = 110;
const day = 58;
const at = (d) => start + day * d;

// [from day, to day] of each short-lived branch
const branchesA = [[0.2, 1.8], [2.3, 3.6], [4.4, 6], [6.6, 7.8], [8.2, 9.6]];
const branchesB = [[0.9, 2.1], [3, 4.8], [5, 6.3], [7.4, 9.2]];

const short = ([from, to], y) => [
  branchLine(at(from), trunk, at(from) + 24, y),
  line(at(from) + 24, y, at(to) - 24, y, 'work'),
  branchLine(at(to) - 24, y, at(to), trunk),
  commit((at(from) + at(to)) / 2, y),
];

const cut = at(6.6);
const fix = at(8);
const picked = fix + 24;
const shipped = at(9.5);

export default {
  file: 'processes/trunk-based-development.svg',
  title: 'Trunk-Based Development: short branches return to one trunk within two days',
  shows: ['time', 'branch-merge'],
  height: 432,
  body: () => [
    text(20, 24, 'Each developer branch is back on the trunk within two days.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Two developers over ten working days, with one late release branch.', { cls: 'note' }),

    text(20, devA + 4, 'developer A'),
    text(20, trunk + 4, 'trunk'),
    text(20, devB + 4, 'developer B'),
    text(20, releaseBranch + 4, 'release'),

    line(start, trunk, 700, trunk, 'work'),
    branchesA.map((b) => short(b, devA)),
    branchesB.map((b) => short(b, devB)),
    [...branchesA, ...branchesB].map(([, to]) => merge(at(to), trunk)),

    span(at(4.4), at(6), devA - 18),
    text((at(4.4) + at(6)) / 2, devA - 28, 'under 2 days', { cls: 'note', anchor: 'middle' }),

    branchLine(cut, trunk, cut + 40, releaseBranch),
    line(cut + 40, releaseBranch, shipped, releaseBranch, 'work'),
    text(cut + 8, releaseBranch + 24, 'cut just before the release', { cls: 'note', anchor: 'end' }),

    commit(fix, trunk),
    handoff(fix + 2, trunk + 8, picked - 2, releaseBranch - 8),
    commit(picked, releaseBranch),
    text(picked + 10, 307, 'cherry-pick', { cls: 'note' }),
    text(picked, releaseBranch + 24, 'bug fixed on trunk first', { cls: 'note', anchor: 'middle' }),

    release(shipped, releaseBranch - 6),

    timeAxis(start, 704, 394),
  ],
};
