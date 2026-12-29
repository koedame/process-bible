import { branchLine, commit, line, merge, text, timeAxis } from '../lib/draw.js';

const soloMain = 92;
const soloChange = 134;
const main = 232;
const layer1 = 278;
const layer2 = 324;
const layer3 = 370;

const waiting = (x1, x2, y) => `<rect class="wait-fill" x="${x1}" y="${y - 10}" width="${x2 - x1}" height="20" rx="3"/>`;

export default {
  file: 'processes/stacked-changes.svg',
  title: 'Stacked changes: later layers are written while earlier ones are in review',
  shows: ['time', 'branch-merge', 'feedback-delay'],
  height: 444,
  body: () => [
    text(20, 24, 'A stack writes the next change while the last one waits.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Amber is time in review. Same time scale in both halves.', { cls: 'note' }),

    text(20, 68, 'One change at a time', { cls: 'strong' }),
    text(20, soloMain + 4, 'main'),
    text(20, soloChange + 4, 'change'),
    line(110, soloMain, 700, soloMain, 'work'),
    branchLine(116, soloMain, 148, soloChange),
    line(148, soloChange, 340, soloChange, 'work'),
    waiting(220, 340, soloChange),
    branchLine(340, soloChange, 372, soloMain),
    merge(372, soloMain),
    branchLine(376, soloMain, 408, soloChange),
    line(408, soloChange, 600, soloChange, 'work'),
    waiting(480, 600, soloChange),
    branchLine(600, soloChange, 632, soloMain),
    merge(632, soloMain),
    [176, 204, 436, 464].map((x) => commit(x, soloChange)),
    text(280, soloChange + 26, 'change 1 in review', { cls: 'on-wait', anchor: 'middle' }),
    text(540, soloChange + 26, 'change 2 in review', { cls: 'on-wait', anchor: 'middle' }),

    text(20, 196, 'Stacked', { cls: 'strong' }),
    text(20, main + 4, 'main'),
    text(20, layer1 + 4, 'layer 1'),
    text(20, layer2 + 4, 'layer 2'),
    text(20, layer3 + 4, 'layer 3'),
    line(110, main, 700, main, 'work'),

    branchLine(116, main, 148, layer1),
    line(148, layer1, 372, layer1, 'work'),
    waiting(220, 372, layer1),
    branchLine(206, layer1, 238, layer2),
    line(238, layer2, 440, layer2, 'work'),
    waiting(302, 440, layer2),
    branchLine(290, layer2, 322, layer3),
    line(322, layer3, 500, layer3, 'work'),
    waiting(372, 500, layer3),

    branchLine(372, layer1, 404, main),
    branchLine(440, layer2, 472, main),
    branchLine(500, layer3, 532, main),
    [404, 472, 532].map((x) => merge(x, main)),

    [172, 196].map((x) => commit(x, layer1)),
    [258, 280].map((x) => commit(x, layer2)),
    commit(338, layer3),
    commit(358, layer1),
    text(358, layer1 - 14, 'fix', { cls: 'on-work', anchor: 'middle' }),
    text(358, layer2 - 14, 'rebase', { cls: 'note', anchor: 'middle' }),
    text(358, layer3 - 14, 'rebase', { cls: 'note', anchor: 'middle' }),
    commit(358, layer2),
    commit(358, layer3),

    text(546, main - 12, 'merged bottom-up', { cls: 'note' }),
    text(546, layer1 + 4, 'a fix low down moves', { cls: 'note' }),
    text(546, layer1 + 21, 'every layer above', { cls: 'note' }),

    timeAxis(110, 704, 406),
  ],
};
