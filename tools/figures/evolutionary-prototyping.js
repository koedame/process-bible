import { arrowHead, delayArc, event, line, reject, release, text, timeAxis, timebox } from '../lib/draw.js';

const base = 250;
const builds = [[40, 130, 34], [180, 270, 58], [320, 410, 82], [460, 550, 106]];
const trials = [156, 296, 436, 576];
const lower = 370;

export default {
  file: 'processes/evolutionary-prototyping.svg',
  title: 'Evolutionary prototyping keeps and grows the prototype; throwaway prototyping drops it and builds again',
  shows: ['time', 'feedback-delay'],
  height: 450,
  body: () => [
    text(20, 24, 'Users judge each version soon, and the next one is built on top of it.', { cls: 'strong' }),
    text(20, 44, 'Schematic. In the upper row, box height is how much of the final system exists.', { cls: 'note' }),

    builds.map(([a, b, h]) => timebox(a, b, base - h, h)),
    line(40, base, 640, base, 'work'),
    builds.map(([a], i) => delayArc(a, trials[i], base - builds[i][2] - 8, 26)),
    builds.map(([a, b], i) => text((a + b) / 2, base - 10, ['first', 'second', 'third', 'fourth'][i], { anchor: 'middle' })),
    trials.map((x) => event(x, base)),
    trials.slice(0, 3).map((x, i) => {
      const next = builds[i + 1][0] + 16;
      return [line(x, base + 8, x, base + 28, 'loop'), line(x, base + 28, next, base + 28, 'loop'), line(next, base + 28, next, base + 10, 'loop'), arrowHead(next, base + 4, -Math.PI / 2, 'loop-head')];
    }),
    text(40, base + 52, 'each trial by users changes the next version', { cls: 'on-loop' }),

    release(640, base, 70),
    text(640, base - 80, 'delivered', { cls: 'on-done', anchor: 'middle' }),

    text(40, lower - 40, 'For contrast, a throwaway prototype', { cls: 'strong' }),
    timebox(40, 130, lower - 24, 24),
    line(40, lower, 156, lower, 'work'),
    text(85, lower - 7, 'prototype', { cls: 'note', anchor: 'middle' }),
    event(156, lower),
    line(162, lower, 196, lower, 'ghost'),
    reject(204, lower),
    text(204, lower + 24, 'code dropped', { cls: 'note', anchor: 'middle' }),
    line(270, lower, 640, lower, 'work'),
    text(280, lower - 10, 'the product is built afresh from what was learned', { cls: 'note' }),
    release(640, lower, 30),

    timeAxis(20, 704, 420),
  ],
};
