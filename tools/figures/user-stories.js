import { line, text, timeAxis, timebox, event, gate } from '../lib/draw.js';

const card = [40, 214];
const first = [190, 300];
const second = [390, 500];
const tests = 640;
const middle = 232;

const spread = (count, gap) => Array.from({ length: count }, (_, i) => middle + (i - (count - 1) / 2) * gap);
const atRelease = spread(3, 22);
const atIteration = spread(9, 17);

export default {
  file: 'processes/user-stories.svg',
  title: 'User stories: a short card gains detail in two main conversations and ends in acceptance tests',
  shows: ['time', 'abstraction-level'],
  height: 420,
  body: () => [
    text(20, 24, 'The card stays short. The detail is added by talking, late, and ends as tests.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Each line is one detail of the story that has been settled.', { cls: 'note' }),

    timebox(first[0], first[1], 74, 290),
    timebox(second[0], second[1], 74, 290),
    text((first[0] + first[1]) / 2, 94, 'release planning', { cls: 'note', anchor: 'middle' }),
    text((first[0] + first[1]) / 2, 111, 'talk, estimate', { cls: 'note', anchor: 'middle' }),
    text((second[0] + second[1]) / 2, 94, 'iteration planning', { cls: 'note', anchor: 'middle' }),
    text((second[0] + second[1]) / 2, 111, 'talk, define tests', { cls: 'note', anchor: 'middle' }),

    `<rect class="card" x="${card[0]}" y="${card[1]}" width="90" height="36" rx="4"/>`,
    text(card[0] + 45, card[1] + 23, 'card', { cls: 'on-wait', anchor: 'middle' }),

    atRelease.map((y) => line(card[0] + 90, middle, first[0] + 30, y, 'work')),
    atRelease.map((y) => line(first[0] + 30, y, second[0], y, 'work')),
    atIteration.map((y, i) => line(second[0], atRelease[Math.floor(i / 3)], second[0] + 40, y, 'work')),
    atIteration.map((y) => line(second[0] + 40, y, tests - 50, y, 'work')),
    atIteration.map((y) => line(tests - 50, y, tests, middle, 'work')),

    gate(tests, 196, 72),
    event(tests, middle),
    text(tests, 180, 'tests run', { cls: 'on-done', anchor: 'middle' }),
    text(tests + 8, 344, 'end of iteration', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 386),
  ],
};
