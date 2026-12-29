import { branchLine, event, gate, handoff, line, merge, release, returnArc, text, timeAxis } from '../lib/draw.js';

const [askedDesign, askedPeople] = [130, 186];
const [design, people] = [300, 370];
const meet = (design + people) / 2;
const [start, first, second, decide, shipped, end] = [200, 260, 380, 462, 564, 700];

const together = (x) => [
  branchLine(x - 56, design, x, meet),
  branchLine(x - 56, people, x, meet),
  branchLine(x, meet, x + 50, design),
  branchLine(x, meet, x + 50, people),
];

export default {
  file: 'processes/participatory-design.svg',
  title: 'Participatory design: the people affected keep meeting the designers and share the decision, compared with being asked once',
  shows: ['time', 'branch-merge', 'gate', 'handoff'],
  height: 516,
  body: () => [
    text(20, 24, 'Look for where the two lines meet, and who is on the line at a decision.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The top row is consultation, drawn for contrast. Real projects meet at their own pace.', { cls: 'note' }),

    text(20, 78, 'Asked once', { cls: 'strong' }),
    text(20, askedDesign + 5, 'designers'),
    text(20, askedPeople + 5, 'people affected'),
    line(start - 40, askedDesign, shipped, askedDesign, 'work'),
    line(start - 40, askedPeople, 232, askedPeople, 'work'),
    line(232, askedPeople, end, askedPeople, 'ghost'),
    event(232, askedPeople),
    handoff(238, askedPeople - 6, 292, askedDesign + 6),
    text(232, askedPeople + 26, 'asked once', { anchor: 'middle' }),
    gate(380, askedDesign - 18, 36),
    gate(462, askedDesign - 18, 36),
    text(421, askedDesign - 28, 'designers decide alone', { anchor: 'middle' }),
    release(shipped, askedDesign),
    text(470, askedPeople + 26, 'no further say', { cls: 'note', anchor: 'middle' }),

    text(20, 250, 'Participatory design', { cls: 'strong' }),
    text(20, design + 5, 'designers'),
    text(20, people + 5, 'people affected'),
    line(start - 40, design, first - 56, design, 'work'),
    line(start - 40, people, first - 56, people, 'work'),
    together(first),
    together(second),
    line(first + 50, design, second - 56, design, 'work'),
    line(first + 50, people, second - 56, people, 'work'),
    line(second + 50, design, shipped, design, 'work'),
    line(second + 50, people, end, people, 'work'),
    merge(first, meet),
    merge(second, meet),
    gate(decide, design - 18, people - design + 36),
    release(shipped, design),

    text(first - 14, people + 28, 'learn each other’s work', { anchor: 'middle' }),
    text(second + 8, people + 28, 'try mock-ups', { anchor: 'middle' }),
    text(decide, design - 28, 'both decide', { anchor: 'middle' }),
    text(shipped + 22, design - 6, 'project ends', { cls: 'note' }),
    text(636, people + 28, 'use goes on', { anchor: 'middle' }),

    returnArc(decide, first + 40, people + 46, -30, { optional: true }),
    text((decide + first + 40) / 2, people + 104, 'again, as understanding changes', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(20, 704, 494),
  ],
};
