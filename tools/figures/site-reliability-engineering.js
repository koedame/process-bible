import { dotted, handoff, path, text, timeAxis } from '../lib/draw.js';

const base = 250;
const cap = 170;
const columns = [90, 210, 330, 530];
const box = (x, top, bottom, cls) => path(`M${x} ${top}H${x + 70}V${bottom}H${x}Z`, cls);

export default {
  file: 'processes/site-reliability-engineering.svg',
  title: 'Site Reliability Engineering: operations work is capped at half of an SRE team\'s time, and the excess goes back to the developers',
  shows: ['time', 'wip-limit', 'handoff'],
  height: 340,
  body: () => [
    text(20, 24, 'Operations work may not rise above half of the team\'s time.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The amounts of work are invented.', { cls: 'note' }),
    columns.map((x) => [
      box(x, 90, base, 'card'),
      box(x, cap, base, 'on-work'),
    ]),
    box(330, 170 - 26, cap, 'urgent-fill'),
    handoff(405, 150, 470, 76),
    text(432, 70, 'excess goes back to product developers', { cls: 'on-loop' }),
    dotted(70, 640, cap, 'measure'),
    text(644, cap + 4, 'half', { cls: 'note' }),
    text(20, base - 30, 'ops', { cls: 'note' }),
    text(20, 110, 'projects', { cls: 'note' }),
    text(125, base + 22, 'period 1', { anchor: 'middle' }),
    text(245, base + 22, 'period 2', { anchor: 'middle' }),
    text(365, base + 22, 'period 3', { anchor: 'middle' }),
    text(565, base + 22, 'period 4', { anchor: 'middle' }),
    timeAxis(20, 700, 308),
  ],
};
