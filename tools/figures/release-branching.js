import { branchLine, commit, handoff, line, reject, release, span, text, timeAxis } from '../lib/draw.js';

const main = 110;
const first = 220;
const second = 320;

const copy = (x, branch) => [commit(x, main), handoff(x + 2, main + 8, x + 14, branch - 8), commit(x + 16, branch)];

export default {
  file: 'processes/release-branching.svg',
  title: 'Release branching: each release gets its own line that takes fixes and is later retired',
  shows: ['time', 'branch-merge'],
  height: 424,
  body: () => [
    text(20, 24, 'New work stays on main. Each release branch takes only fixes.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Two releases, both in use for a while.', { cls: 'note' }),

    text(20, main + 4, 'main'),
    text(20, first + 4, 'release 1'),
    text(20, second + 4, 'release 2'),

    line(108, main, 700, main, 'work'),
    [130, 160, 190, 232, 262, 392, 452, 588, 632, 676].map((x) => commit(x, main)),

    branchLine(148, main, 190, first),
    line(190, first, 548, first, 'work'),
    reject(556, first, 7),
    release(216, first - 4),
    text(234, first - 14, '1.0', { cls: 'on-done' }),

    copy(300, first),
    release(346, first - 4),
    text(364, first - 14, '1.1', { cls: 'on-done' }),

    branchLine(384, main, 426, second),
    line(426, second, 700, second, 'work'),
    release(450, second - 4),
    text(468, second - 14, '2.0', { cls: 'on-done' }),

    copy(492, first),
    handoff(500, main + 8, 548, second - 8),
    commit(550, second),

    text(316, main - 14, 'fix made on main', { cls: 'note', anchor: 'middle' }),
    text(512, main - 14, 'one fix, two branches', { cls: 'note', anchor: 'middle' }),
    text(568, first + 4, 'retired', { cls: 'note' }),

    span(450, 556, second + 30),
    text(503, second + 52, 'both versions in use', { cls: 'note', anchor: 'middle' }),

    timeAxis(108, 704, 396),
  ],
};
