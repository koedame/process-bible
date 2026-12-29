import { carry, commit, delayArc, gate, handoff, line, text, timeAxis } from '../lib/draw.js';

const person = 180;
const agent = 300;

export default {
  file: 'processes/agentic-engineering.svg',
  title: 'Agentic engineering: a person specifies, an agent writes and runs code in a loop, the person verifies, and lessons go into the instructions',
  shows: ['time', 'handoff', 'gate', 'feedback-delay'],
  height: 450,
  body: () => [
    text(20, 24, 'The agent loops by itself; the person decides what counts as done.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Lengths are not measured. A bar is a check by the person.', { cls: 'note' }),

    text(20, person + 5, 'person', { cls: 'strong' }),
    text(20, agent + 5, 'agent', { cls: 'strong' }),
    line(100, person, 704, person, 'ghost'),
    line(100, agent, 704, agent, 'ghost'),

    text(120, person - 40, 'state the', { anchor: 'middle' }),
    text(120, person - 22, 'problem', { anchor: 'middle' }),
    commit(120, person),
    handoff(120, person + 8, 156, agent - 8),

    [170, 250, 330].map((x) => [commit(x, agent), commit(x + 60, agent), delayArc(x, x + 60, agent - 8, 30)]),
    line(156, agent, 390, agent, 'work'),
    text(280, agent + 28, 'run tools in a loop: write, run, fix', { cls: 'on-work', anchor: 'middle' }),

    handoff(400, agent - 8, 434, person + 8),
    gate(440, person - 18, 36),
    text(440, person - 40, 'read the diff,', { anchor: 'middle' }),
    text(440, person - 22, 'run the tests', { anchor: 'middle' }),
    handoff(452, person + 8, 476, agent - 8),
    line(476, agent, 520, agent, 'work'),
    commit(520, agent),
    text(520, agent + 28, 'fix', { cls: 'note', anchor: 'middle' }),
    handoff(528, agent - 8, 552, person + 8),
    gate(560, person - 18, 36),
    commit(592, person),
    text(600, person + 26, 'keep', { cls: 'note' }),

    carry([592], 690, person, 90),
    text(704, person - 100, 'update instructions', { cls: 'on-loop', anchor: 'end' }),
    text(704, person + 46, 'next task', { cls: 'note', anchor: 'end' }),

    timeAxis(20, 704, 420, 'time'),
  ],
};
