import { commit, gate, heldItems, line, reject, release, text, timeAxis } from '../lib/draw.js';

const delivery = 130;
const deployment = 260;
const changes = [170, 300, 430, 560];
const failed = 430;
const chosen = [300, 560];

const tested = (x, y) => [
  commit(x, y),
  line(x, y, x + 30, y, 'work'),
  gate(x + 32, y - 13, 26),
];

export default {
  file: 'processes/continuous-deployment.svg',
  title: 'Continuous delivery and continuous deployment given the same four changes',
  shows: ['time', 'gate'],
  height: 336,
  body: () => [
    text(20, 24, 'Same changes, same tests. Only the last step differs.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The upright bar is the automated tests; the third change fails.', { cls: 'note' }),

    text(20, delivery - 4, 'continuous'),
    text(20, delivery + 14, 'delivery'),
    text(20, deployment - 4, 'continuous'),
    text(20, deployment + 14, 'deployment'),

    changes.map((x) => [tested(x, delivery), tested(x, deployment)]),
    reject(failed + 48, delivery, 6),
    reject(failed + 48, deployment, 6),

    changes.filter((x) => x !== failed).map((x) => [
      line(x + 35, deployment, x + 70, deployment, 'done'),
      release(x + 70, deployment),
    ]),
    chosen.map((x) => [
      line(x + 35, delivery, x + 90, delivery, 'done'),
      release(x + 90, delivery),
    ]),
    line(205, delivery, 222, delivery, 'done'),
    heldItems(224, delivery - 9, 1),
    text(190, delivery + 34, 'ready, not released', { cls: 'note' }),
    text(360, delivery - 38, 'released when people choose', { cls: 'on-done' }),
    text(190, deployment - 38, 'released as soon as it passes', { cls: 'on-done' }),

    timeAxis(150, 700, 302),
  ],
};
