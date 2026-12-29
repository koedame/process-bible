import { branchLine, commit, gate, handoff, heldItems, line, reject, span, text, timeAxis } from '../lib/draw.js';

const tree = 104;
const list = 204;
const v1 = 304;
const v2 = 372;

const series = (x) => heldItems(x, list - 6, 2, { width: 34, height: 18 });

export default {
  file: 'processes/email-patch-review-workflow.svg',
  title: 'Email patch review: each version of a series goes to the list, and the maintainer applies the accepted one',
  shows: ['time', 'branch-merge', 'handoff', 'gate'],
  height: 462,
  body: () => [
    text(20, 24, 'Patches travel as mail. A new version replaces the old one.', { cls: 'strong' }),
    text(20, 44, 'Schematic. A series of two patches, reviewed once and sent again.', { cls: 'note' }),

    text(20, tree + 4, 'maintainer tree'),
    text(20, list + 4, 'mailing list'),
    text(20, v1 + 4, 'author, v1'),
    text(20, v2 + 4, 'author, v2'),

    line(136, tree, 700, tree, 'work'),
    [158, 290, 420].map((x) => commit(x, tree)),

    branchLine(158, tree, 186, v1),
    line(186, v1, 248, v1, 'work'),
    [204, 236].map((x) => commit(x, v1)),
    line(248, v1, 318, v1, 'ghost'),
    reject(324, v1),
    text(344, v1 + 5, 'replaced', { cls: 'note' }),

    handoff(248, v1 - 8, 276, list + 16),
    text(270, v1 - 40, 'send'),
    series(278),

    handoff(316, list + 12, 346, v2 - 8),
    text(352, list + 40, 'review replies'),
    text(326, v2 + 22, 'a full replacement for v1', { cls: 'note' }),

    line(326, v2, 434, v2, 'work'),
    [368, 408].map((x) => commit(x, v2)),
    handoff(434, v2 - 8, 466, list + 16),
    text(462, v2 - 54, 'send v2'),
    series(468),

    handoff(508, list - 18, 570, tree + 10),
    gate(539, 138, 36),
    text(554, 160, 'maintainer accepts'),
    text(554, 178, 'and runs git am', { cls: 'note' }),
    [578, 610].map((x) => commit(x, tree)),
    text(594, tree - 16, 'applied, no merge', { anchor: 'middle' }),

    span(278, 508, 408),
    text(393, 426, 'under review: replies, rewrites, waiting', { cls: 'note', anchor: 'middle' }),

    timeAxis(136, 704, 436),
  ],
};
