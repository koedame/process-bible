import { line, path, polygon, span, text } from '../lib/draw.js';

const panel = (dx, { title, started, held, gaps, leadTime, labels }) => {
  const at = (x) => x + dx;
  const shift = (points) => points.map(([x, y]) => [at(x), y]);
  return [
    text(at(40), 28, title, { cls: 'strong' }),
    polygon(shift(held), 'wait-fill'),
    path(`M${at(40)} 44V270H${at(330)}`, 'axis'),
    path(`M${shift(started).map((p) => p.join(' ')).join('L')}`, 'work'),
    line(at(100), 270, at(310), 165, 'done'),
    gaps.map(([x, top, bottom]) => path(`M${at(x)} ${top}V${bottom}M${at(x - 5)} ${top}H${at(x + 5)}M${at(x - 5)} ${bottom}H${at(x + 5)}`, 'measure')),
    span(at(leadTime[0]), at(269), 185),
    text(at(136), 232, 'WIP'),
    text(at(256), labels.wip, 'WIP'),
    text(at(leadTime[1]), leadTime[2], 'lead time', { anchor: 'middle' }),
    text(at(266), labels.started, 'started', { cls: 'on-work' }),
    text(at(262), 214, 'finished', { cls: 'on-done' }),
  ];
};

export default {
  file: 'processes/kanban-method.svg',
  title: 'Cumulative flow without and with a limit on work in progress (schematic)',
  shows: ['time', 'wip-limit'],
  height: 340,
  body: () => [
    panel(0, {
      title: 'No limit on work in progress',
      started: [[40, 270], [310, 52]],
      held: [[40, 270], [310, 52], [310, 165], [100, 270]],
      gaps: [[130, 198, 254], [290, 69, 174]],
      leadTime: [146, 208, 179],
      labels: { wip: 112, started: 50 },
    }),
    panel(370, {
      title: 'With a limit',
      started: [[40, 270], [70, 240], [310, 120]],
      held: [[40, 270], [70, 240], [310, 120], [310, 165], [100, 270]],
      gaps: [[130, 211, 254], [290, 131, 174]],
      leadTime: [181, 207, 201],
      labels: { wip: 164, started: 112 },
    }),
    text(40, 296, 'Across: time. Up: items so far. Shaded: work started and not finished.'),
    text(40, 320, 'Schematic, not measured data. Both panels finish work at the same rate.'),
  ],
};
