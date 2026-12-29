import { arrowHead, event, line, path, text, timeAxis } from '../lib/draw.js';

const lanes = [
  ['Clear', 'sense, categorise, respond', 90],
  ['Complicated', 'sense, analyse, respond', 162],
  ['Confusion', 'domain not yet known', 234],
  ['Complex', 'probe, sense, respond', 306],
  ['Chaotic', 'act, sense, respond', 378],
];
const [clear, complicated, confusion, complex, chaotic] = lanes.map(([, , y]) => y);

const move = (x1, y1, x2, y2, cls) => {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  return [line(x1, y1, x2, y2, cls), arrowHead(x2 - 6 * Math.cos(angle), y2 - 6 * Math.sin(angle), angle, 'ink-fill')];
};

const visits = [
  [220, complex],
  [260, complicated],
  [300, complex],
  [340, complicated],
  [380, complex],
  [420, complicated],
  [460, clear],
  [510, clear],
  [516, chaotic],
  [600, confusion],
  [660, complex],
];

export default {
  file: 'processes/cynefin-framework.svg',
  title: 'Cynefin: one situation moving between domains, with a cliff from Clear to Chaotic',
  shows: ['time'],
  height: 446,
  body: () => [
    text(20, 24, 'A situation does not stay in one domain: follow the line.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The lanes are not a scale, and the route is one example.', { cls: 'note' }),
    text(20, 60, 'Dots mark the domain the situation is in; lines are moves.', { cls: 'note' }),
    lanes.map(([name, action, y]) => [
      text(20, y - 2, name, { cls: 'strong' }),
      text(20, y + 15, action, { cls: 'note' }),
      line(208, y, 704, y, 'axis'),
    ]),
    path(`M220 ${complex}L260 ${complicated}L300 ${complex}L340 ${complicated}L380 ${complex}L420 ${complicated}`, 'work'),
    move(420, complicated, 460, clear, 'work'),
    path(`M460 ${clear}H510`, 'work'),
    move(510, clear, 516, chaotic, 'urgent'),
    move(516, chaotic, 600, confusion, 'work'),
    move(600, confusion, 660, complex, 'work'),
    visits.map(([x, y]) => event(x, y)),
    text(530, 118, 'cliff: rigid rules', { cls: 'on-urgent' }),
    text(530, 135, 'collapse', { cls: 'on-urgent' }),
    text(300, 134, 'steady back and forth', { cls: 'note', anchor: 'middle' }),
    text(400, 76, 'settles', { cls: 'note', anchor: 'middle' }),
    timeAxis(208, 704, 420),
  ],
};
