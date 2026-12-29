import { branchLine, commit, gate, line, merge, release, text, timeAxis } from '../lib/draw.js';

const production = 100;
const ready = 190;
const committed = 280;

export default {
  file: 'processes/continuous-delivery.svg',
  title: 'Continuous Delivery: every passing change is ready and people choose which to release',
  shows: ['time', 'gate'],
  height: 350,
  body: () => [
    text(20, 24, 'Every passing change could be released. People choose which.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Height shows how close a version is to users.', { cls: 'note' }),

    text(20, production + 4, 'production'),
    text(20, ready - 4, 'ready, in a'),
    text(20, ready + 14, 'test environment'),
    text(20, committed + 4, 'commit'),

    [150, 270, 390, 510].map((x) => [
      commit(x, committed),
      branchLine(x, committed, x + 70, ready),
      merge(x + 70, ready),
    ]),
    [220, 460].map((x) => [
      branchLine(x, ready, x + 80, production),
      gate(x + 40, 133, 24),
      release(x + 80, production),
    ]),
    [340, 580].map((x) => [
      line(x + 6, ready, x + 46, ready, 'ghost'),
      text(x + 10, ready - 10, 'waits', { cls: 'note' }),
    ]),
    text(276, 141, 'a person decides', { cls: 'note' }),
    text(150, committed - 40, 'built and tested', { cls: 'note', anchor: 'end' }),

    timeAxis(140, 700, 316),
  ],
};
