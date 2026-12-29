import { commit, line, reject, release, text, timeAxis, timebox } from '../lib/draw.js';

const top = 96;
const first = 130;
const second = 180;
const third = 230;

export default {
  file: 'processes/deployment-pipeline.svg',
  title: 'Deployment pipeline: builds pass through stages toward production',
  shows: ['time', 'gate'],
  height: 330,
  body: () => [
    text(20, 24, 'Fast checks come first. A failed build stops where it failed.', { cls: 'strong' }),
    text(20, 44, 'Schematic. A wider stage takes longer.', { cls: 'note' }),

    timebox(120, 200, top, 160),
    timebox(220, 420, top, 160),
    timebox(440, 560, top, 160),
    timebox(580, 700, top, 160),
    text(160, top - 10, 'commit stage', { anchor: 'middle' }),
    text(320, top - 10, 'automated tests', { anchor: 'middle' }),
    text(500, top - 10, 'manual check', { anchor: 'middle' }),
    text(640, top - 10, 'production', { anchor: 'middle' }),

    text(20, first + 4, 'build 1'),
    text(20, second + 4, 'build 2'),
    text(20, third + 4, 'build 3'),

    commit(90, first),
    line(90, first, 170, first, 'work'),
    reject(178, first, 6),
    commit(90, second),
    line(90, second, 350, second, 'work'),
    reject(358, second, 6),
    commit(90, third),
    line(90, third, 640, third, 'work'),
    release(640, third),

    text(192, first + 4, 'fails', { cls: 'note' }),
    text(372, second + 4, 'fails', { cls: 'note' }),
    text(500, third - 12, 'approved', { cls: 'note', anchor: 'middle' }),

    timeAxis(90, 700, 296),
  ],
};
