import { handoff, line, returnArc, text, timeAxis, timebox } from '../lib/draw.js';

const [higher, lower] = [130, 300];
const meeting = (x, y) => timebox(x, x + 80, y - 20, 40);

export default {
  file: 'processes/sociocracy.svg',
  title: 'Sociocracy: two circles joined by a double link, with an objection discussed before consent',
  shows: ['time', 'abstraction-level', 'handoff'],
  height: 428,
  body: () => [
    text(20, 24, 'At least two people carry each link: leader down, delegate up.', { cls: 'strong' }),
    text(20, 42, 'Schematic of two levels. Height is the level of the circle; a box is a circle meeting.', { cls: 'note' }),

    text(20, higher - 30, 'higher circle', { cls: 'strong' }),
    meeting(100, higher),
    meeting(430, higher),
    line(20, higher, 700, higher, 'work'),

    text(20, lower + 40, 'circle', { cls: 'strong' }),
    meeting(250, lower),
    meeting(580, lower),
    line(20, lower, 700, lower, 'work'),

    handoff(170, higher + 8, 260, lower - 22),
    text(196, 212, 'leader brings', { anchor: 'end' }),
    text(196, 230, 'the aims down', { anchor: 'end' }),

    handoff(320, lower - 22, 440, higher + 22),
    text(400, 212, 'elected delegate'),
    text(400, 230, 'takes reports up'),

    handoff(500, higher + 8, 590, lower - 22),

    returnArc(650, 600, lower + 22, -30),
    text(700, lower + 72, 'objection: discuss, may amend', { cls: 'on-loop', anchor: 'end' }),
    text(330, lower + 40, 'no objection: consent', { anchor: 'middle' }),

    timeAxis(20, 704, 400, 'time'),
  ],
};
