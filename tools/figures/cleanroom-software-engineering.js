import { arrowHead, event, handoff, line, release, span, text, timeAxis } from '../lib/draw.js';

const develop = 140;
const certify = 250;

const increment = (name, from, to) => [
  line(from, develop, to, develop, 'work'),
  text((from + to) / 2, develop - 10, name, { anchor: 'middle' }),
];
const test = (name, from, to) => [
  line(from, certify, to, certify, 'work'),
  event(from, certify),
  text((from + to) / 2, certify + 22, name, { anchor: 'middle' }),
];
const feedback = (from, to) => {
  const [startY, endY] = [certify - 6, develop + 7];
  return [line(from, startY, to, endY, 'loop'), arrowHead(to, endY, Math.atan2(endY - startY, to - from), 'loop-head')];
};

export default {
  file: 'processes/cleanroom-software-engineering.svg',
  title: 'Cleanroom: a development team verifies increments without running them, and a separate team certifies the accumulating system',
  shows: ['time', 'handoff', 'feedback-delay'],
  height: 382,
  body: () => [
    text(20, 24, 'Code is verified by people, then first run by a separate test team.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Three increments are an example.', { cls: 'note' }),
    text(20, 80, 'Development team: design and verify, no execution', { cls: 'strong' }),

    increment('increment 1', 60, 230),
    increment('increment 2', 230, 400),
    increment('increment 3', 400, 570),
    [230, 400, 570].map((x) => event(x, develop)),

    handoff(230, develop + 8, 230, certify - 9),
    handoff(400, develop + 8, 400, certify - 9),
    handoff(570, develop + 8, 570, certify - 9),

    test('test 1', 230, 350),
    test('test 1+2', 400, 520),
    test('test 1+2+3', 570, 690),
    release(690, certify, 30),
    text(682, 196, 'release, with', { anchor: 'end' }),
    text(682, 213, 'certified MTTF', { anchor: 'end' }),

    feedback(350, 374),
    feedback(520, 544),
    text(20, 186, 'rising arrows: failure', { cls: 'on-loop' }),
    text(20, 203, 'data can change the process', { cls: 'on-loop' }),

    text(20, 296, 'Test team: usage tests that certify mean time to failure (MTTF)', { cls: 'strong' }),
    span(60, 350, 318),
    text(205, 337, 'increment 1: work starts, then its reliability is measured', { cls: 'note', anchor: 'middle' }),
    timeAxis(20, 704, 356),
  ],
};
