import { branchLine, event, gate, handoff, line, merge, span, text, timeAxis, timebox } from '../lib/draw.js';

const model = 112;
const teamA = 214;
const teamB = 282;
const build = 346;
const meetings = 388;
const week = 80;
const start = 240;

// [start, design inspection, code inspection, promoted]
const packagesA = [[start, 312, 400, 440], [470, 528, 612, 652]];
const packagesB = [[start, 306, 356, 388], [448, 506, 580, 618]];

const featurePackage = ([from, design, code, promoted], y) => [
  event(from, y),
  line(from, y, code, y, 'work'),
  gate(design, y - 12, 24),
  gate(code, y - 12, 24),
  branchLine(code, y, promoted, build),
  merge(promoted, build),
];

export default {
  file: 'processes/feature-driven-development.svg',
  title: 'Feature-Driven Development: three processes first, then feature teams design and build small sets of features past two inspections',
  shows: ['time', 'gate', 'branch-merge'],
  height: 484,
  body: () => [
    text(20, 24, 'Model, list and plan first; then each set of features passes two inspections.', { cls: 'strong' }),
    text(20, 44, 'Schematic: durations are illustrative. Two feature teams are shown.', { cls: 'note' }),

    timebox(20, 90, 132, 268),
    timebox(92, 158, 132, 268),
    timebox(160, 224, 132, 268),
    [['1', 'overall', 'model'], ['2', 'features', 'list'], ['3', 'plan by', 'feature']].map((words, i) =>
      words.map((word, row) => text([55, 125, 192][i], 152 + row * 17, word, { cls: 'note', anchor: 'middle' }))),
    text(20, 422, 'at the start of the project', { cls: 'note' }),

    text(232, 82, 'object model: designs keep adding content', { cls: 'on-work' }),
    line(55, model, 700, model, 'work'),
    event(55, model),
    packagesA.map(([, design]) => handoff(design, teamA - 14, design, model + 7)),

    text(326, 142, 'design by feature,', { cls: 'note' }),
    text(326, 159, 'then build by feature', { cls: 'note' }),
    text(322, 184, 'design inspection', { cls: 'note' }),
    text(402, 236, 'code inspection', { cls: 'note', anchor: 'end' }),
    text(246, teamA - 10, 'team A', { cls: 'note' }),
    text(246, teamB - 10, 'team B', { cls: 'note' }),

    packagesA.map((p) => featurePackage(p, teamA)),
    packagesB.map((p) => featurePackage(p, teamB)),

    line(start, build, 700, build, 'done'),
    text(700, build + 20, 'main build', { cls: 'on-done', anchor: 'end' }),

    Array.from({ length: 6 }, (_, i) => event(start + 30 + week * i, meetings)),
    text(700, meetings + 24, 'weekly release meeting', { cls: 'note', anchor: 'end' }),

    span(start, start + week * 2, 424),
    text(start + week * 2 + 10, 428, 'a feature takes 2 weeks at most', { cls: 'note' }),

    timeAxis(20, 704, 454),
  ],
};
