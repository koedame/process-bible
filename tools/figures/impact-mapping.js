import { arrowHead, path, polygon, release, text } from '../lib/draw.js';

// Height is the level of the map. Width grows with the number of options.
const [goalY, actorY, impactY, deliverableY] = [96, 176, 260, 356];
const goal = 390;

const link = (x1, y1, x2, y2, cls) => {
  const middle = (y1 + y2) / 2;
  return path(`M${x1} ${y1}C${x1} ${middle} ${x2} ${middle} ${x2} ${y2}`, cls);
};

const tree = [
  [240, [[195, [170, 195, 220]], [280, [260, 290]]]],
  [390, [[360, [335, 370]], [430, [410, 445]]]],
  [520, [[500, [485, 515]], [570, [552, 596]]]],
];
const chosen = { actor: 520, impact: 570 };

const branches = tree.flatMap(([actor, impacts]) => [
  link(goal, goalY, actor, actorY, actor === chosen.actor ? 'work' : 'ghost'),
  impacts.map(([impact, deliverables]) => [
    link(actor, actorY, impact, impactY, impact === chosen.impact ? 'work' : 'ghost'),
    deliverables.map((x) => link(impact, impactY, x, deliverableY, impact === chosen.impact ? 'work' : 'ghost')),
  ]),
]);

const level = (y, name, question) => [text(20, y, name, { cls: 'strong' }), text(20, y + 17, question, { cls: 'note' })];

export default {
  file: 'processes/impact-mapping.svg',
  title: 'Impact Mapping: one goal widening into actors, behavior changes and deliverables, with one branch built and checked',
  shows: ['abstraction-level', 'divergence-convergence'],
  height: 456,
  body: () => [
    text(20, 24, 'Many ways lead to one goal. Build a few, then check the behavior.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The number of branches is not a target.', { cls: 'note' }),

    polygon([[goal, goalY], [610, deliverableY], [155, deliverableY]], 'envelope'),
    level(goalY - 4, 'Goal', 'value wanted'),
    level(actorY - 4, 'Actors', 'people affected'),
    level(impactY - 4, 'Impacts', 'change wanted'),
    level(deliverableY - 4, 'Deliverables', 'what to build'),
    branches,

    text(goal, goalY - 10, 'one goal, for one milestone', { anchor: 'middle' }),
    release(552, deliverableY),
    release(596, deliverableY),

    path(`M614 ${deliverableY - 14}C642 ${deliverableY - 40} 638 ${impactY + 4} 582 ${impactY}`, 'loop'),
    arrowHead(578, impactY, Math.PI, 'loop-head'),
    text(638, 298, 'did their', { cls: 'on-loop' }),
    text(638, 315, 'behavior', { cls: 'on-loop' }),
    text(638, 332, 'change?', { cls: 'on-loop' }),

    text(360, 396, 'dashed: options not built', { cls: 'note', anchor: 'middle' }),
    text(574, 396, 'built first', { anchor: 'middle' }),
    text(360, 434, 'When the target is met, move to another branch.', { anchor: 'middle' }),
  ],
};
