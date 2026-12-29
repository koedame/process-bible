import { delayArc, gate, line, returnArc, text, timeAxis } from '../lib/draw.js';

const level = [132, 202, 272, 342];
const gates = [
  [170, level[0], 'contract awarded'],
  [225, level[1], 'overall system designed'],
  [280, level[2], 'system designed'],
  [335, level[3], 'units designed'],
  [385, level[3], 'units built'],
  [440, level[2], 'system integrated'],
  [495, level[1], 'delivery made'],
  [550, level[0], 'acceptance declared'],
];
const pairs = [
  [0, 7, 30, 'acceptance test'],
  [1, 6, 26, 'delivery checks'],
  [2, 5, 22, 'system test'],
  [3, 4, 16, 'unit test'],
];

export default {
  file: 'processes/v-modell-xt.svg',
  title: 'V-Modell XT: decision gates along a V, with each test specified on the way down and judged on the way up',
  shows: ['time', 'feedback-delay', 'gate', 'abstraction-level'],
  height: 494,
  body: () => [
    text(20, 24, 'The higher the arc, the longer a test waits for its verdict.', { cls: 'strong' }),
    text(20, 44, 'Schematic client and contractor project. Each bar is a decision gate: go on, redo, restart or stop.', { cls: 'note' }),

    gates.slice(1).map(([x, y], i) => line(gates[i][0], gates[i][1], x, y, 'work')),
    gates.map(([x, y]) => gate(x, y - 14, 28)),
    gates.map(([x, y, name], i) => text(i < 4 ? x - 11 : x + 11, y + 5, name, { anchor: i < 4 ? 'end' : 'start' })),

    pairs.map(([from, to, rise, name]) => {
      const y = gates[from][1] - 17;
      return [
        delayArc(gates[from][0], gates[to][0], y, rise),
        text((gates[from][0] + gates[to][0]) / 2, y - rise - 6, name, { cls: 'on-loop', anchor: 'middle' }),
      ];
    }),

    line(40, level[0] - 40, gates[0][0], gates[0][1] - 14, 'work'),
    line(gates[7][0], gates[7][1] - 14, 690, level[0] - 40, 'work'),
    gate(40, level[0] - 54, 28),
    gate(690, level[0] - 54, 28),
    text(32, level[0] - 60, 'approved, initialised', { cls: 'note' }),
    text(712, level[0] - 60, 'completed', { cls: 'note', anchor: 'end' }),

    text(20, level[3] - 4, 'lower on the page:', { cls: 'note' }),
    text(20, level[3] + 13, 'finer detail', { cls: 'note' }),

    returnArc(550, 197, 388, -34),
    text(360, 437, 'usually several iterations: down the left side again', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(20, 704, 466),
  ],
};
