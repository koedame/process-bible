import { gate, line, polygon, returnArc, text, timeAxis } from '../lib/draw.js';

const late = 210;
const early = 380;
const flaws = [100, 210, 320];
const review = 450;
const checks = [160, 270, 380];
const [running, monitored] = [550, 620];
const stages = [[100, 'code'], [210, 'build'], [320, 'test'], [450, 'release'], [590, 'run']];

const flaw = (x, y) => polygon([[x, y - 22], [x + 8, y - 14], [x, y - 6], [x - 8, y - 14]], 'urgent-fill');
const back = (from, to, y, rise) => returnArc(from, to, y - 16, rise, { endY: y - 26 });
const labels = (y) => stages.map(([x, name]) => text(x, y + 26, name, { anchor: 'middle' }));

export default {
  file: 'processes/devsecops.svg',
  title: 'DevSecOps: with one late security review findings travel far back, and with a check at each stage and in production they travel a short way',
  shows: ['time', 'gate', 'feedback-delay'],
  height: 466,
  body: () => [
    text(20, 24, 'Check at every stage and a finding has a short way back.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The flaws and where they appear are invented.', { cls: 'note' }),
    flaw(30, 76),
    text(46, 67, 'a flaw appears', { cls: 'note' }),
    gate(178, 53, 18),
    text(188, 67, 'a security check', { cls: 'note' }),

    text(20, 96, 'One security review before release', { cls: 'strong' }),
    line(70, late, 690, late, 'work'),
    flaws.map((x, i) => [flaw(x, late), back(review, x, late, [78, 58, 36][i])]),
    gate(review, late - 14, 28),
    flaw(running, late),
    text(running + 40, late - 34, 'no check while running', { cls: 'note', anchor: 'middle' }),
    labels(late),

    text(20, 282, 'DevSecOps', { cls: 'strong' }),
    line(70, early, 690, early, 'work'),
    flaws.map((x, i) => [flaw(x, early), back(checks[i], x, early, 34), gate(checks[i], early - 14, 28)]),
    gate(review, early - 14, 28),
    flaw(running, early),
    back(monitored, running, early, 34),
    gate(monitored, early - 14, 28),
    text(monitored + 10, early - 46, 'monitoring', { cls: 'note' }),
    labels(early),

    timeAxis(20, 704, 444),
  ],
};
