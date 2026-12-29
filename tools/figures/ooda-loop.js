import { arrowHead, carry, event, handoff, path, text, timeAxis, timebox } from '../lib/draw.js';

const y = 200;
const passes = [[50, 150, 250, 330], [420, 520, 620, 690]];

const direct = (from, to) => [
  path(`M${from} ${y + 10}C${from + 40} ${y + 74} ${to - 40} ${y + 74} ${to - 2} ${y + 12}`, 'work'),
  arrowHead(to, y + 8, -1.15, 'commit'),
];

export default {
  file: 'processes/ooda-loop.svg',
  title: 'OODA loop: two passes along time, where orientation can lead straight to action and feedback reaches the next observation',
  shows: ['time', 'feedback-delay'],
  height: 428,
  body: () => [
    text(20, 24, 'Orientation shapes the other three steps, and action can follow it without a decision.', { cls: 'strong' }),
    text(20, 44, "Schematic. Boyd's sketch, unrolled along time.", { cls: 'note' }),
    text(375, 82, 'feedback from decision and action', { cls: 'on-loop', anchor: 'middle' }),
    passes.map(([observe, orient, decide, act]) => [
      timebox(orient - 40, orient + 40, y - 54, 68),
      handoff(observe + 10, y, orient - 10, y),
      handoff(orient + 10, y, decide - 10, y),
      handoff(decide + 10, y, act - 10, y),
      direct(orient, act),
      [[observe, 'Observe'], [decide, 'Decide'], [act, 'Act']].map(([x, name]) => [event(x, y), text(x, y - 18, name, { cls: 'strong', anchor: 'middle' })]),
      event(orient, y),
      text(orient, y - 34, 'Orient', { cls: 'strong', anchor: 'middle' }),
    ]),
    carry([250, 330], 420, y - 24, 80),
    path(`M140 ${y + 10}C190 ${y + 130} 380 ${y + 130} 418 ${y + 12}`, 'work'),
    arrowHead(420, y + 8, -1.22, 'commit'),
    text(280, y + 126, 'implicit guidance and control', { cls: 'on-work', anchor: 'middle' }),
    text(20, y + 156, 'Orient: genetic heritage, cultural traditions, previous experience, new information,', { cls: 'note' }),
    text(20, y + 174, 'and analyses and synthesis.', { cls: 'note' }),
    timeAxis(20, 704, 398),
  ],
};
