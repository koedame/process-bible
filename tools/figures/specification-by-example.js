import { arrowHead, event, handoff, heldItems, line, span, text, tick, timeAxis } from '../lib/draw.js';

const main = 164;
const link = (x1, x2) => [line(x1, main, x2 - 6, main, 'measure'), arrowHead(x2, main, 0, 'ink-fill')];
const many = [0, 1, 2, 3].flatMap((column) => [-30, -12, 6, 24].map((row) => heldItems(170 + column * 17, main + row - 5, 1, { width: 12, height: 12 })));
const changes = [454, 546, 638];

export default {
  file: 'processes/specification-by-example.svg',
  title: 'Specification by Example: a goal narrows to a few key examples, which live on as documentation through later changes',
  shows: ['time', 'divergence-convergence'],
  height: 310,
  body: () => [
    text(20, 24, 'Many examples become a few, kept and checked for as long as the software changes.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The thick line is the living documentation.', { cls: 'note' }),

    text(20, 76, 'specifying collaboratively', { cls: 'note' }),
    span(20, 314, 88),
    text(374, 76, 'kept, validated often, evolved', { cls: 'note' }),
    span(374, 690, 88),

    heldItems(20, main - 11, 1, { width: 34, height: 22 }),
    text(37, main + 58, 'goal', { anchor: 'middle' }),
    link(62, 90),
    heldItems(98, main - 7, 2, { width: 30, height: 20 }),
    text(115, main + 58, 'scope', { anchor: 'middle' }),
    link(138, 162),
    many,
    text(202, main + 58, 'examples', { anchor: 'middle' }),
    link(240, 264),
    heldItems(272, main - 5, 3, { width: 34, height: 18 }),
    text(292, main + 58, 'key examples', { anchor: 'middle' }),
    link(318, 368),
    text(343, main - 12, 'automate', { cls: 'note', anchor: 'middle' }),

    line(374, main, 690, main, 'done'),
    Array.from({ length: 13 }, (_, i) => tick(386 + i * 24, main - 3)),
    text(532, main - 22, 'each mark: validated again', { cls: 'note', anchor: 'middle' }),

    changes.map((x) => [event(x, main + 52), handoff(x, main + 44, x, main + 7), text(x, main + 76, 'change', { cls: 'note', anchor: 'middle' })]),

    timeAxis(20, 690, 284),
  ],
};
