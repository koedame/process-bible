import { delayArc, event, gate, heldItems, line, polygon, span, text, timeAxis } from '../lib/draw.js';

const work = 320;
const end = 608;
const tdd = 168;
const bdd = 308;
const atdd = 448;

const fails = (x, y) => polygon([[x, y - 8], [x + 8, y], [x, y + 8], [x - 8, y]], 'urgent-fill');
const passes = (x, y) => polygon([[x - 7, y - 7], [x + 7, y - 7], [x + 7, y + 7], [x - 7, y + 7]], 'done-fill');
const cycle = (from, to, y, rise) => [delayArc(from, to, y - 11, rise), fails(from, y), passes(to, y)];
const name = (y, label) => text(16, y + 5, label, { cls: 'strong' });

export default {
  file: 'compare/test-first-approaches.svg',
  title: 'TDD, BDD and ATDD on the same story: who writes a test, and how long the code goes on before it answers',
  shows: ['time', 'feedback-delay', 'gate'],
  height: 540,
  body: () => [
    text(20, 24, 'A wider arc means the code runs longer before that test answers.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One story, coded in equal time. Diamond: test fails. Square: test passes.', { cls: 'note' }),

    span(80, work - 8, 84),
    text(200, 74, 'before coding', { cls: 'note', anchor: 'middle' }),
    span(work, end, 84),
    text((work + end) / 2, 74, 'coding the story', { cls: 'note', anchor: 'middle' }),

    name(tdd, 'TDD'),
    line(work, tdd, end, tdd, 'work'),
    [0, 1, 2, 3, 4, 5].map((i) => cycle(work + 8 + i * 48, work + 40 + i * 48, tdd, 22)),
    text(work, tdd + 34, 'the programmer writes each test in code', { cls: 'note' }),

    name(bdd, 'BDD'),
    line(work, bdd, end, bdd, 'work'),
    event(150, bdd),
    text(150, bdd - 18, 'talk', { anchor: 'middle' }),
    cycle(work + 8, work + 136, bdd, 46),
    cycle(work + 152, end - 8, bdd, 46),
    text(work + 72, bdd - 60, 'example 1', { cls: 'on-loop', anchor: 'middle' }),
    text(work + 216, bdd - 60, 'example 2', { cls: 'on-loop', anchor: 'middle' }),
    text(90, bdd + 34, 'product owner, developer, tester', { cls: 'note' }),
    text(work, bdd + 34, 'one Given-When-Then example at a time', { cls: 'note' }),

    name(atdd, 'ATDD'),
    heldItems(180, atdd - 10, 3, { width: 30, height: 20 }),
    delayArc(226, 630, atdd - 14, 56),
    text(428, atdd - 80, 'the same tests, agreed first and judged last', { cls: 'on-loop', anchor: 'middle' }),
    line(work, atdd, end, atdd, 'work'),
    gate(632, atdd - 18, 36),
    text(632, atdd + 34, 'all pass: done', { cls: 'note', anchor: 'middle' }),
    text(90, atdd + 34, 'customer, development, testing', { cls: 'note' }),

    timeAxis(20, 704, 512, 'one story'),
  ],
};
