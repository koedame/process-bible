import { delayArc, event, gate, release, span, text, timeAxis, timebox } from '../lib/draw.js';

const [team, train] = [250, 360];
const start = 150;
const sprint = 100;
const end = start + sprint * 5;
const sprints = [0, 1, 2, 3, 4].map((i) => start + sprint * i);

export default {
  file: 'processes/scaled-agile-framework.svg',
  title: 'Scaled Agile Framework: a team is judged every two weeks, the whole train at the end of an increment',
  shows: ['time', 'feedback-delay'],
  height: 460,
  body: () => [
    text(20, 24, 'The system as a whole waits longest for a judgement.', { cls: 'strong' }),
    text(20, 44, 'Schematic of one increment. An arc runs from a plan to where it is judged.', { cls: 'note' }),

    sprints.map((x, i) => [timebox(x + 2, x + sprint - 2, 166, 112), text(x + sprint / 2, 272, i < 4 ? `iteration ${i + 1}` : 'hardening', { cls: 'note', anchor: 'middle' })]),

    text(20, team + 5, 'one team'),
    sprints.map((x) => delayArc(x, x + sprint, team - 6, 30)),
    sprints.concat(end).map((x) => event(x, team)),

    text(20, train + 5, 'the whole train'),
    delayArc(start, end, train - 8, 36),
    event(start, train),
    gate(end, train - 12, 24),
    text(start, train + 26, 'increment planning', { cls: 'note', anchor: 'middle' }),
    text(end, train + 26, 'Inspect and Adapt', { cls: 'note', anchor: 'middle' }),
    text(start + 250, train - 56, 'judged after about ten weeks', { cls: 'on-loop strong', anchor: 'middle' }),

    [start + sprint * 1.5, start + sprint * 3.6].map((x) => release(x, team, 66)),
    text(start + sprint * 1.5 + 18, 196, 'release if criteria allow', { cls: 'on-done' }),

    span(start, start + sprint, 412),
    text(start + sprint + 10, 416, '2 weeks', { cls: 'note' }),
    timeAxis(20, 704, 430),
  ],
};
