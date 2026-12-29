import { delayArc, event, handoff, line, span, text, timeAxis } from '../lib/draw.js';

const laneA = 112;
const laneB = 178;
const start = 130;
const turn = 135;
const turns = [0, 1, 2, 3];
const end = start + turn * turns.length;
const solo = 342;
const lane = (i) => (i % 2 ? laneB : laneA);

export default {
  file: 'processes/pair-programming.svg',
  title: 'Pair programming: two developers review each line while it is typed, against one review after a solo author has finished',
  shows: ['time', 'feedback-delay', 'handoff'],
  height: 440,
  body: () => [
    text(20, 24, 'In a pair, code is reviewed as it is typed, and the keyboard changes hands.', { cls: 'strong' }),
    text(20, 44, 'Schematic, not to scale. Thick line: who types. Dashed line: who navigates.', { cls: 'note' }),

    text(20, laneA + 4, 'developer A'),
    text(20, laneB + 4, 'developer B'),
    turns.map((i) => {
      const x = start + turn * i;
      const typing = lane(i);
      const watching = lane(i + 1);
      return [
        line(x, typing, x + turn, typing, 'work'),
        line(x, watching, x + turn, watching, 'ghost'),
        [0, 1, 2].map((k) => delayArc(x + 8 + k * 40, x + 40 + k * 40, typing - 5, 13)),
      ];
    }),
    turns.slice(1).map((i) => handoff(start + turn * i, lane(i - 1) + (i % 2 ? 4 : -4), start + turn * i, lane(i) + (i % 2 ? -5 : 5))),
    text(start + turn / 2, laneB + 22, 'navigates', { cls: 'note', anchor: 'middle' }),
    text(start + turn * 1.5, laneB + 22, 'types', { cls: 'note', anchor: 'middle' }),
    text(start + turn, laneA - 34, 'swap', { cls: 'note', anchor: 'middle' }),
    text(start + turn * 2.5, laneA - 34, 'review as you type', { cls: 'on-loop', anchor: 'middle' }),

    text(20, 244, 'Same stretch of work, written alone and reviewed afterward (our comparison)', { cls: 'strong' }),
    text(20, solo + 4, 'author'),
    line(start, solo, end - 80, solo, 'work'),
    span(end - 76, end - 8, solo),
    text(end - 42, solo + 24, 'waits', { cls: 'on-wait', anchor: 'middle' }),
    event(end, solo),
    text(end, solo + 24, 'review', { anchor: 'middle' }),
    delayArc(start, end, solo - 8, 56),
    text((start + end) / 2, solo - 70, 'first comment on the first line', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(start, 704, 402),
  ],
};
