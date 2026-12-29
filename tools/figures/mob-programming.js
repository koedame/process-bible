import { handoff, line, text, timeAxis } from '../lib/draw.js';

const people = [1, 2, 3, 4, 5];
const laneY = (i) => 92 + i * 30;
const start = 130;
const turn = 95;
const turns = [0, 1, 2, 3, 4, 5];
const end = start + turn * turns.length;
const bar = (x1, x2, y) => `<rect class="wait-fill" x="${x1}" y="${y}" width="${x2 - x1}" height="14" rx="3"/>`;
const one = 278;
const many = 330;

export default {
  file: 'processes/mob-programming.svg',
  title: 'Mob programming: one keyboard passes round five people and one work item is in progress at a time',
  shows: ['time', 'handoff', 'wip-limit'],
  height: 470,
  body: () => [
    text(20, 24, 'One keyboard and one work item: typing passes round the team on a timer.', { cls: 'strong' }),
    text(20, 44, 'Schematic, five people. Thick line: who types. The rest navigate.', { cls: 'note' }),

    people.map((p, i) => [text(20, laneY(i) + 4, `person ${p}`), line(start, laneY(i), end, laneY(i), 'ghost')]),
    turns.map((t) => line(start + turn * t, laneY(t % 5), start + turn * (t + 1), laneY(t % 5), 'work')),
    turns.slice(1).map((t) => {
      const from = laneY((t - 1) % 5);
      const to = laneY(t % 5);
      const down = to > from;
      return handoff(start + turn * t, from + (down ? 4 : -4), start + turn * t, to + (down ? -4 : 4));
    }),
    text(start + turn / 2, laneY(0) - 12, 'one turn', { cls: 'note', anchor: 'middle' }),

    text(20, 252, 'Started and not finished (height = number of items)', { cls: 'strong' }),
    text(20, one + 11, 'mob'),
    [0, 1, 2].map((i) => [
      bar(start + i * 190 + 2, start + (i + 1) * 190 - 2, one),
      text(start + i * 190 + 95, one + 30, `item ${i + 1}, then done`, { cls: 'on-done', anchor: 'middle' }),
    ]),

    text(20, many + 11, 'if five'),
    text(20, many + 28, 'work apart'),
    people.map((p, i) => bar(start, end, many + i * 17)),
    text((start + end) / 2, many + 100, 'five items open for the whole stretch (our comparison)', { cls: 'note', anchor: 'middle' }),

    timeAxis(start, 704, 446),
  ],
};
