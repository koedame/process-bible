import { dotted, gate, line, path, span, text, timeAxis } from '../lib/draw.js';

const zero = 240;

export default {
  file: 'processes/error-budget-policy.svg',
  title: 'Error budget policy: the budget falls with each incident, releases stop when it is spent and resume when the service is back within its target',
  shows: ['time', 'gate'],
  height: 356,
  body: () => [
    text(20, 24, 'When the budget reaches zero, releases wait until the service recovers.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The sizes and dates of the incidents are invented.', { cls: 'note' }),
    text(20, 76, 'budget left', { cls: 'note' }),
    path('M90 90H170V130H250V160H330V210H380V268H500V256H540V200H690', 'work'),
    dotted(20, 700, zero, 'measure'),
    text(20, zero - 6, 'zero', { cls: 'note' }),
    gate(400, 150, 130),
    gate(560, 150, 130),
    text(400, 140, 'releases stop', { cls: 'on-urgent', anchor: 'middle' }),
    text(560, 140, 'releases resume', { cls: 'on-done', anchor: 'middle' }),
    span(400, 560, 292),
    text(480, 314, 'reliability work', { anchor: 'middle' }),
    text(210, 120, 'incident', { cls: 'note', anchor: 'middle' }),
    text(630, 190, 'within target', { cls: 'note', anchor: 'middle' }),
    timeAxis(20, 690, 332),
  ],
};
