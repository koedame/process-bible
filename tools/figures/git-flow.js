import { branchLine, commit, line, merge, release, span, text, timeAxis } from '../lib/draw.js';

const master = 92;
const hotfix = 146;
const releaseBranch = 200;
const develop = 270;
const featureA = 326;
const featureB = 374;

const mergedA = 352;
const released = 564;

export default {
  file: 'processes/git-flow.svg',
  title: 'Git Flow: branches forking and merging on one time axis',
  shows: ['time', 'branch-merge'],
  height: 448,
  body: () => [
    text(20, 24, 'Two branches stay. The others start, merge back and end.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One release, one urgent fix and two features.', { cls: 'note' }),

    text(20, master + 4, 'master'),
    text(20, hotfix + 4, 'hotfix'),
    text(20, releaseBranch + 4, 'release'),
    text(20, develop + 4, 'develop'),
    text(20, featureA + 4, 'feature A'),
    text(20, featureB + 4, 'feature B'),

    line(108, master, 700, master, 'work'),
    line(108, develop, 700, develop, 'work'),

    branchLine(124, master, 224, hotfix, 'urgent'),
    line(224, hotfix, 248, hotfix, 'urgent'),
    branchLine(248, hotfix, 296, master, 'urgent'),
    branchLine(248, hotfix, 320, develop, 'urgent'),

    branchLine(132, develop, 180, featureA),
    line(180, featureA, mergedA - 48, featureA, 'work'),
    branchLine(mergedA - 48, featureA, mergedA, develop),

    branchLine(212, develop, 260, featureB),
    line(260, featureB, 464, featureB, 'work'),
    branchLine(464, featureB, 512, develop),

    branchLine(392, develop, 440, releaseBranch),
    line(440, releaseBranch, 516, releaseBranch, 'work'),
    branchLine(516, releaseBranch, released, master),
    branchLine(516, releaseBranch, 596, develop),

    [132, 212, 392].map((x) => commit(x, develop)),
    [204, 250].map((x) => commit(x, featureA)),
    [300, 360, 420].map((x) => commit(x, featureB)),
    commit(236, hotfix),
    [458, 498].map((x) => commit(x, releaseBranch)),
    commit(124, master),
    [296, released].map((x) => merge(x, master)),
    [320, mergedA, 512, 596].map((x) => merge(x, develop)),

    release(124, master - 6),
    release(296, master - 7),
    release(released, master - 7),
    text(142, master - 18, '1.0', { cls: 'on-done' }),
    text(314, master - 19, '1.0.1', { cls: 'on-done' }),
    text(582, master - 19, '1.1', { cls: 'on-done' }),

    text(320, hotfix - 4, 'urgent fix: from the tag,', { cls: 'on-urgent' }),
    text(320, hotfix + 13, 'back to both', { cls: 'on-urgent' }),
    text(508, releaseBranch - 10, 'bug fixes only', { cls: 'note', anchor: 'end' }),

    span(mergedA, released, 303),
    text(420, 295, 'A waits to be released', { cls: 'note', anchor: 'middle' }),
    text(522, featureB - 6, 'B missed the cut:', { cls: 'note' }),
    text(522, featureB + 11, 'it waits for the next one', { cls: 'note' }),

    timeAxis(108, 704, 408),
  ],
};
