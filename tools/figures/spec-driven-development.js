import { commit, gate, line, returnArc, text, timeAxis } from '../lib/draw.js';

const y = 220;
const stages = [
  [130, 'specify', 'what and why'],
  [260, 'plan', 'technical choices'],
  [390, 'tasks', 'small pieces'],
];

export default {
  file: 'processes/spec-driven-development.svg',
  title: 'Spec-driven development: a gate after each written stage, then tasks implemented and checked',
  shows: ['time', 'gate'],
  height: 380,
  body: () => [
    text(20, 24, 'Nothing moves past a bar until a person has checked it.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Lengths are not measured. A dashed arc goes back to fix a stage.', { cls: 'note' }),

    line(70, y, 696, y, 'work'),
    stages.map(([x, name, what]) => [
      commit(x - 60, y),
      text(x - 60, y - 34, name, { cls: 'strong', anchor: 'middle' }),
      text(x - 60, y - 16, what, { cls: 'note', anchor: 'middle' }),
      gate(x, y - 22, 44),
    ]),
    returnArc(130, 74, y + 26, -30, { optional: true }),
    returnArc(260, 204, y + 26, -30, { optional: true }),

    [470, 560, 650].map((x, i) => [commit(x - 30, y), gate(x, y - 22, 44), text(x - 30, y + 26, `task ${i + 1}`, { cls: 'note', anchor: 'middle' })]),
    text(530, y - 58, 'implement and check', { cls: 'strong', anchor: 'middle' }),
    text(530, y - 40, 'each change reviewed', { cls: 'note', anchor: 'middle' }),

    text(20, 320, 'The specification stays beside the code; someone has to keep the two in step.', { cls: 'note' }),
    timeAxis(20, 704, 350, 'time'),
  ],
};
