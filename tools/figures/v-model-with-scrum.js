import { delayArc, event, line, text, timeAxis, timebox } from '../lib/draw.js';

const base = 300;
const sprints = [140, 260, 380, 500];
const length = 120;

const held = (from, to, y) => [event(from, y), line(from, y, to, y, 'wait'), line(to, y - 7, to, y + 7, 'wait')];

export default {
  file: 'combine/v-model-with-scrum.svg',
  title: 'V-model with Scrum: checks planned for the whole release run over four Sprints, and a change waits for the next Sprint or the next release',
  shows: ['time', 'feedback-delay'],
  height: 484,
  body: () => [
    text(20, 24, 'The V holds the checks of the whole release. Scrum works at its base.', { cls: 'strong' }),
    text(20, 44, 'Schematic: one release, drawn as four Sprints. An arc runs from planning a check to its result.', { cls: 'note' }),

    delayArc(40, 680, base, 180),
    text(360, 110, 'user needs: validation planned first, run last', { cls: 'on-loop', anchor: 'middle' }),
    delayArc(90, 640, base, 105),
    text(365, 185, 'system specification: system verification', { cls: 'on-loop', anchor: 'middle' }),

    sprints.map((x, i) => [
      timebox(x + 2, x + length - 2, base - 40, 64),
      delayArc(x + 8, x + length - 8, base, 28),
      text(x + length / 2, base + 17, `Sprint ${i + 1}`, { cls: 'note', anchor: 'middle' }),
    ]),
    text(380, base + 45, 'in each: item design, code, tests, trace links, Review', { cls: 'note', anchor: 'middle' }),

    text(20, 376, 'a change to an item', { cls: 'on-wait' }),
    held(300, 380, 372),
    text(392, 376, 'next Sprint', { cls: 'on-wait' }),
    text(20, 414, 'a change to a user need', { cls: 'on-wait' }),
    held(320, 690, 410),
    text(690, 432, 'held for the next release', { cls: 'on-wait', anchor: 'end' }),

    timeAxis(20, 704, 452, 'time'),
  ],
};
