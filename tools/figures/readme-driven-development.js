import { branchLine, commit, event, line, span, text, timeAxis } from '../lib/draw.js';

const y = 168;

export default {
  file: 'processes/readme-driven-development.svg',
  title: 'The README is written and discussed first, and code follows it; other people can start on the parts that will connect to it',
  shows: ['time', 'branch-merge'],
  height: 372,
  body: () => [
    text(20, 24, 'Write the introduction for users first, and change your mind while it is only text.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The number of revisions is invented.', { cls: 'note' }),

    line(30, y, 340, y, 'wait'),
    [60, 130, 200, 270].map((x) => event(x, y)),
    text(40, y - 40, 'README', { cls: 'strong' }),
    text(40, y - 20, 'rewritten as often as needed', { cls: 'note' }),

    line(340, y, 690, y, 'work'),
    [400, 460, 520, 580, 640].map((x) => commit(x, y)),
    text(520, y - 40, 'code and tests', { cls: 'strong', anchor: 'middle' }),
    text(520, y - 20, 'follow what the README says', { cls: 'note', anchor: 'middle' }),

    branchLine(340, y, 440, 244),
    line(440, 244, 690, 244, 'work'),
    [480, 550, 620].map((x) => commit(x, 244)),
    text(565, 268, 'teammates build what connects to it', { cls: 'note', anchor: 'middle' }),

    span(30, 336, 298),
    text(183, 318, 'no code yet', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 340, 'time'),
  ],
};
