import { commit, event, line, polygon, returnArc, text, timeAxis } from '../lib/draw.js';

const late = 190;
const early = 372;
const design = 90;
const found = 610;
const firstModel = 180;
const changes = [[330, 400], [500, 570]];

const flaw = (x, y) => polygon([[x, y - 9], [x + 9, y], [x, y + 9], [x - 9, y]], 'urgent-fill');
const built = (from, to, y) => Array.from({ length: Math.floor((to - from) / 40) + 1 }, (_, i) => commit(from + i * 40, y));

export default {
  file: 'processes/threat-modeling.svg',
  title: 'Threat modeling: a design flaw asked about before building sends back little work, and the questions return with each design change',
  shows: ['time', 'feedback-delay'],
  height: 500,
  body: () => [
    text(20, 24, 'Ask what can go wrong while little is built on the answer.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The flaw, the amount of work and the changes are invented.', { cls: 'note' }),
    flaw(30, 62),
    text(46, 67, 'a flaw in the design', { cls: 'note' }),
    commit(196, 62),
    text(208, 67, 'work built on the design', { cls: 'note' }),

    text(20, 94, 'Without a threat model', { cls: 'strong' }),
    line(design, late, 690, late, 'work'),
    built(design + 50, found - 40, late),
    returnArc(found, design, late - 14, 82, { endY: late - 30 }),
    text(350, 146, 'the fix goes back under everything built', { cls: 'on-loop', anchor: 'middle' }),
    flaw(design, late - 18),
    event(design, late),
    event(found, late),
    text(design, late + 24, 'design', { anchor: 'middle' }),
    text(found, late + 24, 'flaw found in the system', { anchor: 'middle' }),

    text(20, 266, 'Threat modeling', { cls: 'strong' }),
    line(design, early, 690, early, 'work'),
    built(firstModel + 40, 300, early),
    built(changes[0][1] + 40, 480, early),
    built(changes[1][1] + 40, 660, early),
    returnArc(firstModel, design, early - 14, 46, { endY: early - 30 }),
    changes.map(([from, to]) => returnArc(to, from, early - 14, 34, { optional: true })),
    text(465, 296, 'at each design change, the same four questions', { cls: 'on-loop', anchor: 'middle' }),
    text(465, 314, 'back to the design only if they find something', { cls: 'note', anchor: 'middle' }),
    flaw(design, early - 18),
    [design, firstModel, ...changes.flat()].map((x) => event(x, early)),
    text(design, early + 24, 'design', { anchor: 'middle' }),
    text(firstModel, early + 24, 'model', { anchor: 'middle' }),
    changes.map(([from, to]) => [
      text(from, early + 24, 'change', { anchor: 'middle' }),
      text(to, early + 24, 'model', { anchor: 'middle' }),
    ]),
    text(design, early + 50, 'To model: draw the part being designed, then ask what can go wrong with it.', { cls: 'note' }),

    timeAxis(20, 704, 462),
  ],
};
