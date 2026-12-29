import { branchLine, event, gate, line, path, reject, returnArc, text, timeAxis } from '../lib/draw.js';

const start = 60;
const end = 660;

const single = 150;

const gates = [290, 450, 590];
const centre = 340;
const designs = [
  { y: 270, dropped: 0 },
  { y: 305, dropped: 1 },
  { y: 340 },
  { y: 375, dropped: 2 },
  { y: 410, dropped: 0 },
];

const design = ({ y, dropped }) => {
  const from = branchLine(start, centre, start + 80, y);
  if (dropped === undefined) return [from, line(start + 80, y, end, y, 'work')];
  const at = gates[dropped];
  return [from, line(start + 80, y, at, y, 'work'), reject(at + 12, y, 6)];
};

export default {
  file: 'processes/set-based-concurrent-engineering.svg',
  title: 'Set-based concurrent engineering: one design chosen early, compared with several kept open and removed at integration events',
  shows: ['time', 'divergence-convergence', 'gate'],
  height: 490,
  body: () => [
    text(20, 24, 'Height shows how many designs are still open.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The numbers of designs and events are invented.', { cls: 'note' }),

    text(20, 74, 'One early choice', { cls: 'strong' }),
    line(start, single, end, single, 'work'),
    path(`M${start} ${single}C100 ${single} 100 ${single - 30} 140 ${single - 30}`, 'ghost'),
    reject(145, single - 30),
    path(`M${start} ${single}C100 ${single} 100 ${single + 30} 140 ${single + 30}`, 'ghost'),
    reject(145, single + 30),
    returnArc(490, 190, single - 8, 40),
    text(340, 84, 'if the choice fails, work starts over (our reading)', { cls: 'on-loop', anchor: 'middle' }),
    event(start, single),
    event(490, single),
    text(490, single + 22, 'problem found', { anchor: 'middle' }),

    text(20, 222, 'Set-based', { cls: 'strong' }),
    designs.map(design),
    gates.map((x) => gate(x, 256, 168)),
    gates.map((x) => text(x, 244, 'integration event', { anchor: 'middle' })),
    event(start, centre),
    text(682, centre - 12, 'one design', { anchor: 'end' }),
    timeAxis(20, 700, 456),
  ],
};
