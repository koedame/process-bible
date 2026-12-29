import { delayArc, event, line, text, timeAxis } from '../lib/draw.js';

const levels = [
  { y: 150, down: 'user needs', up: 'user validation', plan: 'validation plan', rise: 40 },
  { y: 220, down: 'system spec', up: 'system verification', plan: 'system verification plan', rise: 26 },
  { y: 290, down: 'item design', up: 'item verification', plan: 'item verification plan', rise: 26 },
  { y: 360, down: 'build-to detail', up: 'inspection', plan: 'inspection plan', rise: 26 },
].map((level, i) => ({ ...level, left: 150 + 55 * i, right: 570 - 55 * i }));

const build = { x: 360, y: 420 };
const corners = [...levels.map((l) => [l.left, l.y]), [build.x, build.y], ...levels.map((l) => [l.right, l.y]).reverse()];

export default {
  file: 'processes/v-model.svg',
  title: 'V-model: each level is defined on the way down and verified or validated on the way up, so the higher the level, the longer its check waits',
  shows: ['time', 'abstraction-level', 'feedback-delay'],
  height: 500,
  body: () => [
    text(20, 24, 'The higher the level, the longer its check waits.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Height: whole system at the top, smallest parts at the bottom.', { cls: 'note' }),
    text(20, 62, 'Each arc: a plan for a check, written on the left and carried out on the right.', { cls: 'note' }),

    corners.slice(1).map(([x, y], i) => line(corners[i][0], corners[i][1], x, y, 'work')),

    levels.map((l) => [
      delayArc(l.left + 8, l.right - 8, l.y, l.rise),
      text(360, l.y - l.rise - 7, l.plan, { cls: 'on-loop', anchor: 'middle' }),
      event(l.left, l.y),
      event(l.right, l.y),
      text(l.left - 14, l.y + 5, l.down, { anchor: 'end' }),
      text(l.right + 14, l.y + 5, l.up),
    ]),

    event(build.x, build.y),
    text(build.x, build.y + 24, 'fabricate, assemble, code', { anchor: 'middle' }),

    text(20, 424, 'define and break down', { cls: 'note' }),
    text(700, 424, 'integrate and verify', { cls: 'note', anchor: 'end' }),

    timeAxis(20, 704, 468),
  ],
};
