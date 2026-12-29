import { carry, delayArc, event, text, timeAxis, timebox } from '../lib/draw.js';

const y = 210;
const cycles = [[40, 130, 220, 310], [380, 470, 560, 650]];
const names = ['Plan', 'Do', 'Study', 'Act'];
const more = ['predict', 'small test', 'compare', 'adopt, drop, rerun'];

export default {
  file: 'processes/pdca-pdsa-cycle.svg',
  title: 'PDCA / PDSA: two cycles along time, each judging its plan against a prediction, with what was learned carried into the next plan',
  shows: ['time', 'feedback-delay'],
  height: 334,
  body: () => [
    text(20, 22, 'A plan states a prediction; the study step judges it,', { cls: 'strong' }),
    text(20, 40, 'and the lesson goes into the next plan.', { cls: 'strong' }),
    text(20, 58, 'Schematic. The lengths of the steps are not to scale.', { cls: 'note' }),
    text(130, 80, 'prediction judged', { cls: 'on-loop', anchor: 'middle' }),
    text(345, 80, 'learning', { cls: 'on-loop', anchor: 'middle' }),
    cycles.map(([a, , , d], i) => [
      timebox(a - 14, d + 14, y - 14, 28),
      delayArc(a, cycles[i][2], y - 10, 66),
      cycles[i].map((x, j) => [
        event(x, y),
        text(x, y + 36, names[j], { cls: 'strong', anchor: 'middle' }),
        text(x, y + (j === 3 ? 72 : 54), more[j], { cls: 'note', anchor: 'middle' }),
      ]),
    ]),
    carry([310], 380, y, 116),
    timeAxis(20, 704, 302),
  ],
};
