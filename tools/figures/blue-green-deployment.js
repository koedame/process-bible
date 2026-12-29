import { arrowHead, handoff, line, path, text, timeAxis } from '../lib/draw.js';

const blue = 120;
const green = 220;
const cutover = 390;

export default {
  file: 'processes/blue-green-deployment.svg',
  title: 'Blue-green deployment: a router switch moves requests between two environments',
  shows: ['time', 'handoff'],
  height: 316,
  body: () => [
    text(20, 24, 'One environment serves while the other is prepared.', { cls: 'strong' }),
    text(20, 44, 'Schematic. A solid thick line means it is taking requests.', { cls: 'note' }),

    text(20, blue + 4, 'blue'),
    text(20, green + 4, 'green'),

    line(90, blue, cutover, blue, 'work'),
    line(cutover, blue, 700, blue, 'ghost'),
    line(90, green, cutover, green, 'ghost'),
    line(cutover, green, 700, green, 'work'),

    handoff(cutover, blue + 4, cutover, green - 4),
    text(cutover - 10, 174, 'router switches', { anchor: 'end' }),

    path(`M520 ${green - 4}V${blue + 10}`, 'ghost'),
    arrowHead(520, blue + 5, -Math.PI / 2, 'axis-head'),
    text(532, 174, 'switch back if needed', { cls: 'note' }),

    text(120, blue - 14, 'live: old version', { cls: 'on-work' }),
    text(404, blue - 14, 'idle: old version kept', { cls: 'note' }),
    text(700, blue - 36, 'later: next version tested here', { cls: 'note', anchor: 'end' }),
    text(140, green + 26, 'new version deployed and tested', { cls: 'note' }),
    text(420, green + 26, 'live: new version', { cls: 'on-work' }),

    timeAxis(90, 700, 280),
  ],
};
