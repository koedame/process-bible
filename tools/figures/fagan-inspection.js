import { commit, delayArc, event, gate, handoff, heldItems, line, returnArc, text, timeAxis, timebox } from '../lib/draw.js';

const author = 130;
const moderator = 210;
const inspectors = 290;

export default {
  file: 'processes/fagan-inspection.svg',
  title: 'Formal inspection as set out in NASA-STD-8739.9: six numbered stages passed between author, moderator and inspectors',
  shows: ['time', 'handoff', 'gate', 'feedback-delay'],
  height: 470,
  body: () => [
    text(20, 24, 'The author hands the work over, and it returns as a list of defects to fix.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Stages and roles as written in NASA-STD-8739.9 (2013).', { cls: 'note' }),

    timebox(410, 480, 104, 204),
    text(445, 254, 'about 2 h', { cls: 'note', anchor: 'middle' }),

    text(12, author + 4, 'author'),
    text(12, moderator + 4, 'moderator'),
    text(12, inspectors + 4, 'inspectors'),
    line(96, author, 704, author, 'ghost'),
    line(96, moderator, 704, moderator, 'ghost'),
    line(96, inspectors, 704, inspectors, 'ghost'),

    delayArc(108, 444, author - 8, 40),
    text(468, 76, 'wait for the verdict', { cls: 'on-loop' }),

    event(108, author),
    handoff(112, author + 8, 154, moderator - 8),
    gate(132, 154, 32),
    text(122, 175, 'entry check', { cls: 'note', anchor: 'end' }),

    event(160, moderator),
    handoff(168, moderator + 6, 214, inspectors - 8),

    [author, moderator, inspectors].map((y) => event(230, y)),

    heldItems(296, inspectors - 24, 3),
    handoff(344, inspectors - 14, 388, moderator + 8),
    text(354, moderator + 24, 'defects, a', { cls: 'note', anchor: 'end' }),
    text(354, moderator + 40, 'day ahead', { cls: 'note', anchor: 'end' }),

    [author, moderator, inspectors].map((y) => event(445, y)),

    handoff(456, moderator - 8, 506, author + 8),
    line(514, author, 582, author, 'work'),
    [524, 548, 572].map((x) => commit(x, author)),
    handoff(588, author + 8, 626, moderator - 8),
    event(632, moderator),
    gate(656, moderator - 18, 36),
    text(668, moderator + 34, 'exit', { cls: 'note', anchor: 'middle' }),

    text(160, 322, '1 planning', { anchor: 'middle' }),
    text(232, 340, '2 overview (optional)', { anchor: 'middle' }),
    text(318, 322, '3 preparation', { anchor: 'middle' }),
    text(445, 340, '4 meeting', { anchor: 'middle' }),
    text(548, 322, '5 rework', { anchor: 'middle' }),
    text(640, 340, '6 follow-up', { anchor: 'middle' }),

    returnArc(640, 160, 352, -36, { optional: true }),
    text(400, 412, 're-inspection, if the moderator decides', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(96, 704, 440),
  ],
};
