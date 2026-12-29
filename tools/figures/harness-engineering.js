import { arrowHead, commit, gate, handoff, line, path, reject, text, timeAxis } from '../lib/draw.js';

const agent = 150;
const harness = 290;

export default {
  file: 'processes/harness-engineering.svg',
  title: 'Harness engineering: a check or a person catches an agent mistake, a person changes the harness, and later tasks run with the change',
  shows: ['time', 'feedback-delay', 'gate', 'handoff'],
  height: 390,
  body: () => [
    text(20, 24, 'Each mistake ends in a change around the agent, not only in a corrected result.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Lengths are not measured. A thick bar is a check: a test, a linter or a person.', { cls: 'note' }),

    text(20, agent + 5, 'agent', { cls: 'strong' }),
    text(20, harness + 5, 'harness', { cls: 'strong' }),
    line(110, agent, 700, agent, 'ghost'),
    line(110, harness, 700, harness, 'ghost'),

    text(170, 96, 'task', { anchor: 'middle' }),
    commit(170, agent),
    gate(250, agent - 16, 32),
    reject(276, agent),
    text(276, 112, 'mistake found', { anchor: 'middle' }),

    handoff(276, agent + 10, 340, harness - 10),
    text(290, 232, 'a person adds', { cls: 'note', anchor: 'end' }),
    text(290, 250, 'a rule or a check', { cls: 'note', anchor: 'end' }),
    commit(346, harness),
    text(346, harness + 26, 'harness changed', { anchor: 'middle' }),

    handoff(354, harness - 8, 450, agent + 10),

    text(470, 96, 'later task', { anchor: 'middle' }),
    commit(470, agent),
    gate(540, agent - 16, 32),
    commit(566, agent),
    text(566, 112, 'passes', { anchor: 'middle' }),

    text(668, 96, 'next task', { anchor: 'middle' }),
    commit(668, agent),

    line(346, harness, 690, harness, 'done'),
    text(520, harness - 12, 'the change stays in place', { cls: 'note', anchor: 'middle' }),
    timeAxis(20, 704, 364, 'time across tasks'),
  ],
};
