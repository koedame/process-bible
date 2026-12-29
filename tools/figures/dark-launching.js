import { event, line, reject, release, span, text, timeAxis } from '../lib/draw.js';

const user = 100;
const oldPath = 170;
const newPath = 250;
const reveal = 500;

export default {
  file: 'processes/dark-launching.svg',
  title: 'Dark launching: requests also call the new code and its result is dropped until the feature is revealed',
  shows: ['time'],
  height: 372,
  body: () => [
    text(20, 24, 'Real requests exercise the new code before anyone can see it.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One new back-end behavior behind a flag.', { cls: 'note' }),
    text(20, user + 4, 'requests'),
    text(20, oldPath + 4, 'old path'),
    text(20, newPath + 4, 'new code'),
    line(130, oldPath, 680, oldPath, 'work'),
    line(130, newPath, reveal, newPath, 'ghost'),
    line(reveal, newPath, 680, newPath, 'done'),
    [170, 260, 350, 440, 560, 640].map((x) => [event(x, user), line(x, user + 8, x, oldPath - 4, 'measure')]),
    [170, 260, 350, 440].map((x) => [line(x + 8, user + 8, x + 30, newPath - 14, 'ghost'), reject(x + 32, newPath - 8, 6)]),
    [560, 640].map((x) => line(x + 8, user + 8, x + 30, newPath - 4, 'measure')),
    release(reveal, newPath - 4),
    text(reveal + 18, newPath - 16, 'revealed', { cls: 'on-done' }),
    span(130, reveal - 4, 294),
    text((130 + reveal) / 2, 316, 'result dropped: load is measured', { cls: 'note', anchor: 'middle' }),
    span(reveal + 4, 680, 294),
    text((reveal + 680) / 2, 316, 'users see it', { cls: 'note', anchor: 'middle' }),
    timeAxis(130, 690, 350),
  ],
};
