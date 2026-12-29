import { delayArc, event, handoff, line, text, timeAxis } from '../lib/draw.js';

const left = 20;
const column = 97;
const at = (i) => left + column * i + column / 2;
const dev = 128;
const test = 218;

const development = [['Require-', 'ments'], ['System', 'design'], ['Component', 'spec'], ['Program-', 'ming'], ['Debug and', 'change'], ['Debug and', 'change'], ['Debug and', 'change']];
const testing = [['Prepare', 'system test'], ['Prepare integ-', 'ration test'], ['Prepare com-', 'ponent test'], [], ['Run com-', 'ponent test'], ['Run integ-', 'ration test'], ['Run', 'system test']];

const label = (words, i, y) => words.map((word, row) => text(at(i), y + row * 17, word, { anchor: 'middle' }));

export default {
  file: 'processes/w-model.svg',
  title: "W-model in Spillner's 2002 form: development and testing run side by side, and each test is prepared early and run after programming",
  shows: ['time', 'feedback-delay', 'handoff'],
  height: 440,
  body: () => [
    text(20, 24, 'Each test is designed early and waits until after coding to run.', { cls: 'strong' }),
    text(20, 44, 'Schematic, after Spillner (2002). An arc is a designed test waiting to run. Widths are not durations.', { cls: 'note' }),

    text(20, 72, 'Development', { cls: 'on-work strong' }),
    line(left, dev, 699, dev, 'work'),
    development.map((words, i) => [event(at(i), dev), label(words, i, 94)]),

    text(at(0) + 12, test - 12, 'Testing', { cls: 'on-work strong' }),
    line(left, test, 699, test, 'work'),
    testing.map((words, i) => (words.length ? [event(at(i), test), label(words, i, 240)] : [])),

    [0, 1, 2].map((i) => handoff(at(i), dev + 9, at(i), test - 9)),
    text(at(2) + 10, 170, 'reviewed', { cls: 'note' }),
    text(at(2) + 10, 187, 'documents', { cls: 'note' }),

    [4, 5, 6].map((i) => handoff(at(i), test - 9, at(i), dev + 9)),
    text(at(4) - 10, 170, 'failures', { cls: 'note', anchor: 'end' }),
    text(at(4) - 10, 187, 'found', { cls: 'note', anchor: 'end' }),

    delayArc(at(2), at(4), 264, -20),
    delayArc(at(1), at(5), 264, -72),
    delayArc(at(0), at(6), 264, -128),
    text(at(3), 276, 'component', { cls: 'on-loop', anchor: 'middle' }),
    text(at(3), 325, 'integration', { cls: 'on-loop', anchor: 'middle' }),
    text(at(3), 373, 'system test: the longest wait', { cls: 'on-loop strong', anchor: 'middle' }),

    timeAxis(20, 700, 408),
  ],
};
