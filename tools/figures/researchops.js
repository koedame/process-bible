import { arrowHead, event, handoff, heldItems, line, path, text, timeAxis, timebox } from '../lib/draw.js';

const study = 130;
const ops = 300;
const studies = [[100, 320], [430, 650]];

const oneStudy = ([from, to], name) => [
  timebox(from, to, study - 46, 72),
  text(from + 8, study - 28, name, { cls: 'note' }),
  line(from + 14, study, to - 14, study, 'work'),
  [['plan', from + 26], ['sessions', from + 102], ['findings', to - 36]].map(([label, x]) => [event(x, study), text(x, study + 21, label, { cls: 'note', anchor: 'middle' })]),
];

export default {
  file: 'processes/researchops.svg',
  title: 'ResearchOps: studies start and end, while participants, rules and past findings stay and pass from one study to the next',
  shows: ['time', 'handoff'],
  height: 428,
  body: () => [
    text(20, 24, 'Studies start and end. What ResearchOps keeps is there for the next one.', { cls: 'strong' }),
    text(20, 43, 'Schematic. Two studies stand for many; widths are not durations.', { cls: 'note' }),

    text(20, study + 5, 'Research'),
    oneStudy(studies[0], 'study 1'),
    oneStudy(studies[1], 'study 2'),

    text(20, ops + 5, 'ResearchOps'),
    line(120, ops - 22, 690, ops - 22, 'done'),
    text(402, ops + 2, 'panel, consent, tools', { cls: 'on-done' }),
    line(120, ops + 34, 690, ops + 34, 'done'),
    text(690, ops + 56, 'research library, with a named owner', { cls: 'on-done', anchor: 'end' }),

    [studies[0][0] + 102, studies[1][0] + 102].map((x) => handoff(x, ops - 26, x, study + 32)),
    text(192, 214, 'people, consent form', { cls: 'note', anchor: 'end' }),
    text(522, 214, 'the same again', { cls: 'note', anchor: 'end' }),

    handoff(studies[0][1] - 36, study + 32, studies[0][1] - 36, ops + 28),
    heldItems(294, ops + 30, 2, { width: 20, height: 14 }),
    handoff(studies[1][1] - 36, study + 32, studies[1][1] - 36, ops + 28),

    handoff(330, ops + 28, studies[1][0] + 22, study + 32),
    text(340, 184, 'what study 1', { cls: 'note' }),
    text(340, 200, 'found', { cls: 'note' }),

    timeAxis(20, 704, 400),
  ],
};
