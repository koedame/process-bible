import { commit, gate, handoff, line, reject, text, timeAxis } from '../lib/draw.js';

const person = 130;
const model = 200;
const person2 = 310;
const model2 = 380;

const round = (from, top, bottom) => [handoff(from, top + 8, from + 24, bottom - 8), commit(from + 32, bottom), handoff(from + 40, bottom - 8, from + 64, top + 8)];

export default {
  file: 'processes/vibe-coding.svg',
  title: 'Vibe coding: every answer is run and accepted without reading it, compared with a loop where the change is read first',
  shows: ['time', 'handoff', 'gate'],
  height: 450,
  body: () => [
    text(20, 24, 'Look for the step where someone reads the change.', { cls: 'strong' }),
    text(20, 44, 'Schematic. A dot is a change the model writes. Lengths are not measured.', { cls: 'note' }),

    text(20, 82, 'Vibe coding: describe, accept all, run, paste errors back', { cls: 'strong' }),
    text(20, person + 5, 'person'),
    text(20, model + 5, 'model'),
    line(90, person, 700, person, 'ghost'),
    line(90, model, 700, model, 'ghost'),
    [100, 220, 340, 460, 580].map((x) => round(x, person, model)),
    [164, 284, 404, 524, 644].map((x) => commit(x, person)),
    text(176, person - 14, 'run it', { cls: 'note' }),
    text(296, person - 14, 'error back', { cls: 'note' }),
    text(536, person - 14, 'run it again', { cls: 'note' }),

    text(20, 262, 'For comparison: each change is read and tested first', { cls: 'strong' }),
    text(20, person2 + 5, 'person'),
    text(20, model2 + 5, 'model'),
    line(90, person2, 700, person2, 'ghost'),
    line(90, model2, 700, model2, 'ghost'),
    round(100, person2, model2),
    gate(190, person2 - 16, 32),
    commit(220, person2),
    round(260, person2, model2),
    gate(350, person2 - 16, 32),
    reject(380, person2),
    round(420, person2, model2),
    gate(510, person2 - 16, 32),
    commit(540, person2),
    text(190, person2 - 24, 'read', { cls: 'note', anchor: 'middle' }),
    text(350, person2 - 24, 'read: discard', { cls: 'note', anchor: 'middle' }),
    text(510, person2 - 24, 'read: keep', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 420, 'time in one session'),
  ],
};
