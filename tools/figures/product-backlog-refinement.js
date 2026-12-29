import { branchLine, event, gate, heldItems, line, text, timeAxis, timebox } from '../lib/draw.js';

const card = (x, top, height) => heldItems(x, top, 1, { width: 56, height });
const split = (x1, from, x2, to) => to.map((mid) => branchLine(x1, from, x2, mid));
const planning = 596;

export default {
  file: 'processes/product-backlog-refinement.svg',
  title: 'Product Backlog Refinement: the nearest part of a large item is split again and again until it fits a Sprint',
  shows: ['time', 'abstraction-level', 'gate'],
  height: 448,
  body: () => [
    text(20, 24, 'Only the part needed soon is cut small. The rest stays coarse.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The height of a card is the size of an item; higher cards are ordered first.', { cls: 'note' }),

    timebox(20, planning - 2, 80, 290),
    timebox(planning + 2, 704, 80, 290),
    text(28, 98, 'Sprint', { cls: 'note' }),
    text(planning + 22, 98, 'next Sprint', { cls: 'note' }),

    card(36, 120, 180),
    text(36, 320, 'one large,', { cls: 'note' }),
    text(36, 337, 'vague item', { cls: 'note' }),

    split(92, 210, 200, [155, 255]),
    card(200, 120, 70),
    card(200, 210, 90),

    line(256, 255, 512, 255, 'work'),
    split(256, 155, 360, [132, 178]),
    card(360, 120, 24),
    card(360, 152, 52),

    line(416, 132, 512, 132, 'work'),
    split(416, 178, 512, [164, 192]),
    card(512, 120, 24),
    card(512, 152, 24),
    card(512, 180, 24),
    card(512, 210, 90),
    text(512, 320, 'still', { cls: 'note' }),
    text(512, 337, 'coarse', { cls: 'note' }),

    gate(planning, 112, 100),
    [132, 164, 192].map((mid) => line(568, mid, 650, mid, 'work')),
    text(planning + 6, 232, 'small enough to', { cls: 'note' }),
    text(planning + 6, 249, 'finish in a Sprint', { cls: 'note' }),
    text(planning, 320, 'Sprint', { cls: 'note', anchor: 'middle' }),
    text(planning, 337, 'Planning', { cls: 'note', anchor: 'middle' }),

    [146, 308, 464].map((x) => [event(x, 362), text(x, 388, 'refine', { cls: 'note', anchor: 'middle' })]),

    timeAxis(20, 704, 420),
  ],
};
