import { arrowHead, event, line, text } from '../lib/draw.js';

const [left, right, top, bottom] = [70, 700, 66, 350];
const stages = ['genesis', 'custom built', 'product', 'commodity'];
const width = (right - left) / stages.length;

const need = [330, 96];
const app = [400, 150];
const engine = [190, 232];
const store = [430, 250];
const power = [630, 318];

const link = ([x1, y1], [x2, y2]) => line(x1, y1, x2, y2, 'measure');

export default {
  file: 'processes/wardley-mapping.svg',
  title: 'A Wardley map: a user need and the components under it, placed by visibility and evolution',
  shows: ['abstraction-level'],
  height: 410,
  body: () => [
    text(20, 24, 'Up means closer to the user. Right means more evolved.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The components are invented.', { cls: 'note' }),
    line(left, bottom, left, top, 'axis'),
    arrowHead(left, top, -Math.PI / 2, 'axis-head'),
    line(left, bottom, right, bottom, 'axis'),
    arrowHead(right, bottom, 0, 'axis-head'),
    text(20, 84, 'visible', { cls: 'note' }),
    text(20, 342, 'hidden', { cls: 'note' }),
    stages.map((name, i) => [
      i ? line(left + i * width, top, left + i * width, bottom, 'ghost') : [],
      text(left + (i + 0.5) * width, 370, name, { anchor: 'middle' }),
    ]),
    text((left + right) / 2, 394, 'evolution', { cls: 'note', anchor: 'middle' }),

    [[need, app], [app, engine], [app, store], [engine, power], [store, power]].map(([a, b]) => link(a, b)),
    [need, app, engine, store, power].map(([x, y]) => event(x, y)),
    line(app[0] + 12, app[1], 512, app[1], 'loop'),
    arrowHead(520, app[1], 0, 'loop-head'),

    text(need[0], need[1] - 14, 'user need', { cls: 'strong', anchor: 'middle' }),
    text(app[0] + 10, app[1] - 14, 'app'),
    text(466, 140, 'moving', { cls: 'on-loop', anchor: 'middle' }),
    text(engine[0] - 14, engine[1] - 6, 'own engine', { anchor: 'end' }),
    text(store[0] + 14, store[1] - 4, 'data store'),
    text(power[0] + 8, power[1] - 14, 'power'),
  ],
};
