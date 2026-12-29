import { gate, line, returnArc, span, text, timeAxis } from '../lib/draw.js';

const y = 160;

export default {
  file: 'processes/microsoft-security-development-lifecycle.svg',
  title: 'Microsoft SDL as published in 2005: security work in each phase and a review gate before release',
  shows: ['time', 'gate'],
  height: 334,
  body: () => [
    text(20, 24, 'Security work is added to each phase, and a separate team reviews before release.', { cls: 'strong' }),
    text(20, 44, 'Schematic of the 2005 description. Microsoft\u2019s current SDL page lists ten practices instead.', { cls: 'note' }),

    line(20, y, 500, y, 'work'),
    line(503, y, 700, y, 'ghost'),
    [[20, 'Requirements', 'security', 'advisor named'], [128, 'Design', 'threat', 'models'], [224, 'Implementation', 'static', 'analysis'], [344, 'Verification', 'security', 'push']].flatMap(([x, name, a, b]) => [
      line(x, y - 8, x, y + 8, 'measure'),
      text(x + 4, y - 16, name),
      text(x + 4, y + 26, a, { cls: 'note' }),
      text(x + 4, y + 43, b, { cls: 'note' }),
    ]),

    gate(478, y - 40, 56),
    text(478, y - 66, 'Final Security Review', { anchor: 'middle' }),
    text(478, y - 49, 'by an independent team', { cls: 'note', anchor: 'middle' }),
    text(506, y - 16, 'Release'),
    text(600, y - 16, 'Support'),
    text(600, y + 26, 'response to', { cls: 'note' }),
    text(600, y + 43, 'reported flaws', { cls: 'note' }),

    span(478, 556, y + 68),
    text(517, y + 88, '2 to 6 months before completion', { cls: 'note', anchor: 'middle' }),
    line(556, y - 8, 556, y + 8, 'measure'),

    returnArc(468, 150, y + 108, -12),
    text(300, y + 104, 'root causes send work back', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(20, 704, 304),
  ],
};
