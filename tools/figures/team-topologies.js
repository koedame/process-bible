import { commit, handoff, line, release, text, timeAxis, timebox } from '../lib/draw.js';

const [upper, lower] = [150, 310];
const commits = [90, 160, 230, 300, 420, 520, 600];
const lane = (y) => [line(20, y, 690, y, 'work'), commits.map((x) => commit(x, y)), release(690, y)];

export default {
  file: 'processes/team-topologies.svg',
  title: 'Team Topologies: team interactions change over time, from collaboration to a platform used as a service',
  shows: ['time', 'handoff'],
  height: 420,
  body: () => [
    text(20, 24, 'Teams that deliver keep their own flow; help comes to them and then steps back.', { cls: 'strong' }),
    text(20, 42, 'Schematic of one period. A dot is a change shipped; the teams and counts are examples.', { cls: 'note' }),

    timebox(290, 450, 68, 44),
    text(370, 87, 'enabling team', { anchor: 'middle' }),
    text(370, 104, 'facilitation, for a while', { cls: 'note', anchor: 'middle' }),
    handoff(370, 112, 370, upper - 6),

    text(20, upper - 14, 'stream-aligned team A', { cls: 'strong' }),
    lane(upper),

    timebox(20, 700, 196, 44),
    text(360, 223, 'platform', { cls: 'strong', anchor: 'middle' }),

    timebox(40, 260, 250, 52),
    text(150, 272, 'collaboration with the platform', { anchor: 'middle' }),
    text(150, 291, 'to discover, for a set period', { cls: 'note', anchor: 'middle' }),

    handoff(470, 196, 470, upper + 8),
    handoff(650, 196, 650, upper + 8),
    text(560, 179, 'used as a service', { anchor: 'middle' }),
    handoff(470, 240, 470, lower - 8),
    handoff(650, 240, 650, lower - 8),
    text(560, 278, 'used as a service', { anchor: 'middle' }),

    lane(lower),
    text(20, lower + 26, 'stream-aligned team B', { cls: 'strong' }),

    timeAxis(20, 704, 372, 'time'),
  ],
};
