import { arrowHead, event, handoff, heldItems, line, span, text, timeAxis } from '../lib/draw.js';

const teams = [116, 160, 204];
const ops = 310;
const [listen, pick, build, again] = [215, 325, 440, 610];
const shared = [470, 500, 530];

export default {
  file: 'processes/designops.svg',
  title: 'DesignOps: one function hears the pains of several design teams, fixes a chosen one once and hands the fix to all of them',
  shows: ['time', 'handoff'],
  height: 448,
  body: () => [
    text(20, 24, 'A problem shared by several design teams is solved once, outside them.', { cls: 'strong' }),
    text(20, 43, 'Schematic. Three teams stand for any number. Only the order of events carries meaning.', { cls: 'note' }),

    teams.map((y, i) => [text(20, y + 5, `Team ${'ABC'[i]}`), line(90, y, 690, y, 'work')]),
    teams.map((y, i) => heldItems(100 + i * 14, y - 9, 2, { width: 26, height: 16 })),
    text(176, 88, 'each team works around the same problems', { cls: 'on-wait' }),

    text(20, ops + 5, 'DesignOps'),
    line(150, ops, 690, ops, 'done'),

    teams.map((y, i) => handoff(listen - 34 + i * 17, y + 8, listen - 34 + i * 17, ops - 10)),
    event(listen - 17, ops),
    text(listen - 17, ops + 26, 'listen', { anchor: 'middle' }),
    text(listen - 17, ops + 43, 'tour, interviews, survey', { cls: 'note', anchor: 'middle' }),

    event(pick, ops),
    text(pick, ops + 26, 'pick', { anchor: 'middle' }),
    text(pick, ops + 43, 'biggest pain', { cls: 'note', anchor: 'middle' }),

    event(build, ops),
    text(build, ops + 26, 'build once', { anchor: 'middle' }),
    text(build, ops + 43, 'template, tool, rule', { cls: 'note', anchor: 'middle' }),

    teams.map((y, i) => [handoff(build + 14, ops - 8, shared[i], y + 7), event(shared[i], y)]),
    text(548, 186, 'all three use it', { cls: 'on-done' }),

    event(again, ops),
    text(again, ops + 26, 'listen again', { anchor: 'middle' }),
    text(again, ops + 43, 'needs shift', { cls: 'note', anchor: 'middle' }),

    span(90, listen + 17, 385),
    text((90 + listen + 17) / 2, 405, 'duplicated effort', { cls: 'note', anchor: 'middle' }),
    span(shared[0], 690, 385),
    text((shared[0] + 690) / 2, 405, 'one shared answer in use', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 420),
  ],
};
