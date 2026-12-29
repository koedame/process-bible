import { delayArc, event, heldItems, line, release, text, timeAxis, timebox } from '../lib/draw.js';

const y = 232;
const design = 168;
const build = 420;
const boxEnd = 584;
const prototypes = [0, 1, 2, 3].map((i) => design + 12 + 58 * i);

export default {
  file: 'processes/rapid-application-development.svg',
  title: 'Rapid Application Development: four phases, users judging prototypes during design, and, as our reading, construction in a fixed timebox',
  shows: ['time', 'feedback-delay'],
  height: 386,
  body: () => [
    text(20, 24, 'Users judge prototypes while the design is still being drawn.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Phase lengths and the number of prototypes are invented.', { cls: 'note' }),

    timebox(build, boxEnd, 66, 236),
    [design - 2, build - 2, boxEnd + 2].map((x) => line(x, 66, x, 302, 'axis')),
    text(28, 86, 'Requirements', { cls: 'strong' }),
    text(28, 104, 'planning', { cls: 'strong' }),
    text(design + 8, 86, 'User design', { cls: 'strong' }),
    text(build + 8, 86, 'Construction', { cls: 'strong' }),
    text(build + 8, 104, 'timebox (our reading)', { cls: 'note' }),
    text(boxEnd + 14, 86, 'Cutover', { cls: 'strong' }),

    line(36, y, 660, y, 'work'),
    event(36, y),
    text(28, y + 26, 'users and', { cls: 'note' }),
    text(28, y + 43, 'others agree', { cls: 'note' }),
    text(28, y + 60, 'what is needed', { cls: 'note' }),

    prototypes.slice(0, -1).map((x, i) => delayArc(x, prototypes[i + 1], y - 8, 44)),
    delayArc(prototypes[3], build - 8, y - 8, 44),
    prototypes.map((x) => event(x, y)),
    text(design + 8, 148, 'users try each prototype', { cls: 'on-loop' }),
    text(design + 8, y + 26, 'what they say can shape', { cls: 'note' }),
    text(design + 8, y + 43, 'the next prototype', { cls: 'note' }),

    event(build, y),
    text(boxEnd - 10, 144, 'the end is fixed', { cls: 'note', anchor: 'end' }),
    heldItems(boxEnd - 56, y + 24, 3),
    text(boxEnd - 66, y + 34, 'work left over', { cls: 'on-wait', anchor: 'end' }),

    release(660, y, 62),
    text(boxEnd + 14, y + 26, 'the system', { cls: 'on-done' }),
    text(boxEnd + 14, y + 43, 'goes into use', { cls: 'on-done' }),

    timeAxis(20, 704, 344),
  ],
};
