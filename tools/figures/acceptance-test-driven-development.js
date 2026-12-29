import { delayArc, gate, handoff, heldItems, line, release, returnArc, text, timeAxis } from '../lib/draw.js';

const main = 180;
const roles = [['customer', 112], ['development', main], ['testing', 248]];

export default {
  file: 'processes/acceptance-test-driven-development.svg',
  title: 'Acceptance Test-Driven Development: three roles agree the tests first, and the same tests later form the gate the story must pass',
  shows: ['gate', 'time', 'feedback-delay'],
  height: 322,
  body: () => [
    text(20, 24, 'The tests are agreed before the work, then used as the gate the story has to pass.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The arc runs from agreeing the tests to judging the story by them.', { cls: 'note' }),

    roles.map(([name, y]) => [text(20, y + 4, name), handoff(112, y, 200, main + (y - main) * 0.15)]),
    heldItems(206, main - 8, 3, { width: 30, height: 22 }),
    text(224, main + 46, 'acceptance tests', { anchor: 'middle' }),

    delayArc(230, 538, 134, 62),
    text(384, 66, 'the same tests', { anchor: 'middle' }),

    line(250, main, 537, main, 'work'),
    text(348, main - 10, 'the story is built', { anchor: 'middle' }),
    gate(540, 140, 80),
    text(540, 240, 'all pass?', { anchor: 'middle' }),

    returnArc(532, 380, main + 8, -38),
    text(412, main + 70, 'a test fails: keep working', { cls: 'note', anchor: 'middle' }),

    line(544, main, 640, main, 'done'),
    release(646, main + 1, 30),
    text(652, main + 24, 'complete', { cls: 'on-done', anchor: 'middle' }),

    timeAxis(112, 690, 296),
  ],
};
