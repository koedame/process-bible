import { arrowHead, line, path, polygon, text, timeAxis, timebox } from '../lib/draw.js';

const talk = 104;
const write = 194;
const build = 284;

const step = (x1, y1, x2, y2) => [line(x1, y1, x2, y2, 'work'), arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1), 'commit')];
const back = (x1, y1, x2, y2) => [line(x1, y1, x2, y2, 'loop optional'), arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1), 'loop-head')];
const card = (x, y) => polygon([[x - 9, y - 7], [x + 9, y - 7], [x + 9, y + 7], [x - 9, y + 7]], 'wait-fill');
const fails = (x, y) => polygon([[x, y - 8], [x + 8, y], [x, y + 8], [x - 8, y]], 'urgent-fill');
const passes = (x, y) => polygon([[x - 7, y - 7], [x + 7, y - 7], [x + 7, y + 7], [x - 7, y + 7]], 'done-fill');

const descent = (x) => [
  card(x, talk),
  step(x + 10, talk + 10, x + 42, write - 10),
  card(x + 50, write),
  step(x + 58, write + 10, x + 86, build - 10),
  fails(x + 92, build),
  line(x + 102, build, x + 122, build, 'work'),
  passes(x + 130, build),
];

export default {
  file: 'processes/behaviour-driven-development.svg',
  title: 'Behaviour-Driven Development: each example steps down from conversation to scenario to code, and goes back up when a question appears',
  shows: ['abstraction-level', 'time'],
  height: 370,
  body: () => [
    text(20, 22, 'One example at a time steps down three levels,', { cls: 'strong' }),
    text(20, 40, 'and back up when a question appears.', { cls: 'strong' }),
    text(20, 56, 'Schematic. Lower levels are closer to running code.', { cls: 'note' }),
    [talk, write, build].map((y) => timebox(170, 700, y - 28, 56)),
    text(20, talk - 4, 'Discovery'),
    text(20, talk + 14, 'talk it through', { cls: 'note' }),
    text(20, write - 4, 'Formulation'),
    text(20, write + 14, 'write a scenario', { cls: 'note' }),
    text(20, build - 4, 'Automation'),
    text(20, build + 14, 'test, then code', { cls: 'note' }),

    text(186, 73, 'example 1', { cls: 'note' }),
    descent(196),
    back(328, build - 12, 390, talk + 12),
    text(370, 73, 'a question: talk again', { cls: 'note' }),
    descent(400),
    text(548, 73, 'next example', { cls: 'note' }),
    path(`M${532} ${build - 12}L${556} ${talk + 12}`, 'ghost'),
    arrowHead(556, talk + 12, Math.atan2(talk - build + 24, 24), 'axis-head'),
    descent(560),

    text(284, build + 44, 'fails', { cls: 'on-urgent', anchor: 'middle' }),
    text(332, build + 44, 'passes', { cls: 'on-done', anchor: 'middle' }),
    timeAxis(170, 700, 346),
  ],
};
