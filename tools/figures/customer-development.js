import { gate, path, polygon, returnArc, text, timeAxis, timebox } from '../lib/draw.js';

const top = 140;
const base = 370;
const gateX = 364;

const step = (x1, x2, name, job) => [
  timebox(x1, x2, top, 62),
  text((x1 + x2) / 2, top + 26, name, { cls: 'strong', anchor: 'middle' }),
  text((x1 + x2) / 2, top + 47, job, { cls: 'note', anchor: 'middle' }),
];

export default {
  file: 'processes/customer-development.svg',
  title: 'Customer Development: spending stays low through Discovery and Validation, which can loop back, and rises after proof of sales',
  shows: ['time', 'gate'],
  height: 426,
  body: () => [
    text(20, 24, 'Spending stays low until there is proof that customers buy.', { cls: 'strong' }),
    text(20, 42, 'Schematic, not to scale. All four steps are expected to take several passes.', { cls: 'note' }),

    step(40, 196, 'Discovery', 'test the guesses'),
    step(200, 356, 'Validation', 'make sales repeatable'),
    step(372, 528, 'Creation', 'drive demand'),
    step(532, 688, 'Company Building', 'organize to execute'),

    returnArc(278, 118, top - 4, 46, { optional: true }),
    text(198, 76, 'too few paying customers: go back', { cls: 'on-loop', anchor: 'middle' }),

    polygon([[40, base], [40, 342], [gateX, 342], [528, 296], [688, 258], [688, base]], 'envelope'),
    path(`M40 342H${gateX}L528 296L688 258`, 'work'),
    text(52, 328, 'height: spending rate', { cls: 'note' }),
    text(52, 361, 'founders test with customers'),
    text(676, 340, 'sales and marketing', { anchor: 'end' }),
    text(676, 358, 'teams are built', { anchor: 'end' }),

    gate(gateX, 126, base - 126),
    timeAxis(20, 704, base),
    text(gateX, 395, 'the proof: a tested sales road map', { cls: 'strong', anchor: 'middle' }),
    text(gateX, 413, 'and valid purchase orders', { cls: 'strong', anchor: 'middle' }),
  ],
};
