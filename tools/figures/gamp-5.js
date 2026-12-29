import { commit, line, reject, text, timeAxis } from '../lib/draw.js';

const rows = [
  { name: 'Category 3', kind: 'off the shelf, stand-alone', make: 'use as sold', urs: 'yes', fs: 'no', ds: 'no', iq: 'yes', oq: 'no', pq: 'yes' },
  { name: 'Category 4', kind: 'configured', make: 'configure', urs: 'yes', fs: 'assess', ds: 'assess', iq: 'yes', oq: 'assess', pq: 'yes' },
  { name: 'Category 5', kind: 'custom', note: ['simple functions may', 'skip FS and DS'], make: 'design and program', urs: 'yes', fs: 'yes', ds: 'yes', iq: 'yes', oq: 'yes', pq: 'yes' },
];

const pairs = [
  { spec: 'urs', check: 'pq', left: 'requirements', right: 'performance (PQ)' },
  { spec: 'fs', check: 'oq', left: 'functional spec', right: 'operation (OQ)' },
  { spec: 'ds', check: 'iq', left: 'design spec', right: 'installation (IQ)' },
];

const leftX = (i) => 260 + 40 * i;
const rightX = (i) => 510 - 40 * i;

const mark = (state, x, y) => (state === 'no' ? reject(x, y, 5) : commit(x, y));
const label = (name, state) => (state === 'assess' ? `${name}: if assessed` : name);

function row(r, n) {
  const top = 132 + 132 * n;
  const ys = pairs.map((_, i) => top + 32 * i);
  const bottom = { x: 385, y: top + 92 };
  const present = (key) => r[key] !== 'no';

  return [
    text(20, top + 5, r.name, { cls: 'strong' }),
    text(20, top + 24, r.kind, { cls: 'note' }),
    r.note ? r.note.map((t, i) => text(20, top + 44 + 17 * i, t, { cls: 'note' })) : [],
    pairs.map((p, i) => [
      line(leftX(i) + 9, ys[i], rightX(i) - 9, ys[i], present(p.spec) && present(p.check) ? (r[p.spec] === 'yes' && r[p.check] === 'yes' ? 'loop' : 'loop optional') : 'ghost'),
      mark(r[p.spec], leftX(i), ys[i]),
      mark(r[p.check], rightX(i), ys[i]),
      text(leftX(i) - 14, ys[i] + 5, label(p.left, r[p.spec]), { cls: present(p.spec) ? '' : 'note', anchor: 'end' }),
      text(rightX(i) + 14, ys[i] + 5, label(p.right, r[p.check]), { cls: present(p.check) ? '' : 'note' }),
    ]),
    line(leftX(2), ys[2] + 7, bottom.x - 8, bottom.y - 4, 'work'),
    line(bottom.x + 8, bottom.y - 4, rightX(2), ys[2] + 7, 'work'),
    text(bottom.x, bottom.y + 14, r.make, { anchor: 'middle' }),
  ];
}

export default {
  file: 'processes/gamp-5.svg',
  title: 'Japan’s 2010 guideline, which keeps GAMP 5 category numbers: the specifications and qualification steps asked of off-the-shelf, configured and custom software',
  shows: ['time', 'abstraction-level'],
  height: 560,
  body: () => [
    text(20, 24, 'The more the software is shaped to you, the more of the V is asked for.', { cls: 'strong' }),
    text(20, 44, 'Schematic, after the category table of Japan’s 2010 guideline; not ISPE’s own figure.', { cls: 'note' }),
    text(20, 62, 'Dot: asked for. Cross: may be left out. “If assessed”: the system assessment decides.', { cls: 'note' }),
    text(20, 80, 'Each horizontal line joins a specification to the step that checks against it.', { cls: 'note' }),
    text(246, 108, 'specify', { cls: 'note', anchor: 'end' }),
    text(524, 108, 'qualify', { cls: 'note' }),
    rows.map(row),
    timeAxis(20, 704, 526),
  ],
};
