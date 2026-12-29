import { line, polygon, release, handoff, text, timeAxis, commit } from '../lib/draw.js';

const box = (x1, x2, y1, y2, cls) => polygon([[x1, y1], [x2, y1], [x2, y2], [x1, y2]], cls);
const label = (x, y, content, cls = '', anchor = 'middle') => text(x, y, content, { cls, anchor });

// Left edge of each squad column; the two tribes hold three squads each.
const squads = [[44, 138, 232], [394, 488, 582]];
const width = 80;
const tribes = [[28, 326], [378, 676]];
// Which squads in a tribe have a member of the chapter: not every squad has every skill.
const chapters = [[0, 1], [0, 2]];
const chapterY = 232;
const guildY = 138;

const lanes = [362, 408, 454];

export default {
  file: 'processes/spotify-model.svg',
  title: 'The 2012 Spotify description: squads in tribes, chapters and guilds cutting across them, and squads releasing on their own until a dependency makes one wait',
  shows: ['time', 'abstraction-level', 'handoff'],
  height: 530,
  body: () => [
    text(20, 22, 'Squads are built to release on their own;', { cls: 'strong' }),
    text(20, 40, 'chapters and guilds tie the same skills back together.', { cls: 'strong' }),
    text(20, 58, 'Schematic of the 2012 description. Real squads, tribes and guilds differ in number and size.', { cls: 'note' }),

    box(20, 700, 120, 302, 'period'),
    text(28, 131, 'Across the whole organization', { cls: 'note' }),
    tribes.map(([a, b], i) => [
      box(a, b, 154, 294, 'envelope'),
      label(a + 12, 284, i === 0 ? 'Tribe: squads in related areas' : 'Another tribe', 'strong', 'start'),
      squads[i].map((x) => [box(x, x + width, 178, 256, 'card'), label(x + width / 2, 196, 'Squad', 'strong')]),
      line(squads[i][chapters[i][0]] + 40, chapterY, squads[i][chapters[i][1]] + 40, chapterY, 'loop'),
      chapters[i].map((s) => commit(squads[i][s] + 40, chapterY)),
    ]),
    label(225, 92, 'Guild: anyone interested may join', 'on-done'),
    line(84, guildY, 622, guildY, 'done'),
    [84, 272, 434, 622].map((x) => [line(x, guildY, x, 178, 'ghost'), commit(x, guildY)]),
    label(500, 92, 'Chapter: one skill in one tribe', 'on-loop'),
    label(500, 108, '(its lead is line manager)', 'note'),

    text(20, 326, 'Over time: each squad releases when ready, unless it depends on another squad', { cls: 'strong' }),
    lanes.map((y, i) => [text(20, y + 4, ['Squad A', 'Squad B', 'Squad C'][i]), line(92, y, 692, y, 'ghost')]),
    [150, 260, 395, 520, 640].map((x) => release(x, lanes[0])),
    [200, 340, 600].map((x) => release(x, lanes[1])),
    line(130, lanes[2], 270, lanes[2], 'work'),
    handoff(270, lanes[2], 340, lanes[1] + 4),
    label(322, lanes[2] + 22, 'needs a change from B', 'note'),
    line(270, lanes[2], 540, lanes[2], 'wait'),
    label(470, lanes[2] - 9, 'C waits', 'on-wait'),
    label(540, lanes[2] + 22, 'B delivers it', 'note'),
    handoff(520, lanes[1] + 4, 540, lanes[2] - 3),
    release(640, lanes[2]),

    timeAxis(92, 700, 496, 'time'),
  ],
};
