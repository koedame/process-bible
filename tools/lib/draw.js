export const WIDTH = 720;

const LIGHT = { bg: '#ffffff', ink: '#1f2328', muted: '#59636e', work: '#0969da', done: '#1a7f37', loop: '#8250df', wait: '#9a6700', urgent: '#cf222e' };
const DARK = { bg: '#0d1117', ink: '#e6edf3', muted: '#9198a1', work: '#58a6ff', done: '#3fb950', loop: '#bc8cff', wait: '#e3b341', urgent: '#ff7b72' };

const colors = (c) => [
  `.bg { fill: ${c.bg}; }`,
  `text { fill: ${c.ink}; }`,
  `.note { fill: ${c.muted}; }`,
  `.on-work { fill: ${c.work}; }`,
  `.on-done { fill: ${c.done}; }`,
  `.on-loop { fill: ${c.loop}; }`,
  `.on-wait { fill: ${c.wait}; }`,
  `.on-urgent { fill: ${c.urgent}; }`,
  `.axis, .ghost { stroke: ${c.muted}; }`,
  `.axis-head, .period { fill: ${c.muted}; }`,
  `.work { stroke: ${c.work}; }`,
  `.commit, .envelope { fill: ${c.work}; }`,
  `.merge { stroke: ${c.work}; fill: ${c.bg}; }`,
  `.done { stroke: ${c.done}; }`,
  `.done-fill { fill: ${c.done}; }`,
  `.loop { stroke: ${c.loop}; }`,
  `.loop-head { fill: ${c.loop}; }`,
  `.wait { stroke: ${c.wait}; }`,
  `.wait-fill { fill: ${c.wait}; }`,
  `.card { stroke: ${c.wait}; fill: ${c.bg}; }`,
  `.urgent { stroke: ${c.urgent}; }`,
  `.urgent-fill { fill: ${c.urgent}; }`,
  `.ink-fill { fill: ${c.ink}; }`,
  `.measure, .reject { stroke: ${c.ink}; }`,
];

export const STYLE = `<style>
    ${colors(LIGHT).join('\n    ')}
    .axis, .ghost, .work, .done, .loop, .wait, .urgent, .measure, .reject { fill: none; }
    .axis { stroke-width: 1; }
    .work, .done, .urgent { stroke-width: 3; }
    .loop { stroke-width: 2.5; }
    .ghost, .wait, .measure, .card, .reject { stroke-width: 1.5; }
    .merge { stroke-width: 2.5; }
    .ghost, .optional { stroke-dasharray: 5 4; }
    .period { opacity: 0.1; }
    .envelope { opacity: 0.09; }
    .wait-fill { opacity: 0.24; }
    .note { font-size: 13px; }
    .strong { font-weight: 600; }
    @media (prefers-color-scheme: dark) {
      ${colors(DARK).join('\n      ')}
    }
  </style>`;

export const styleWithin = (selector) =>
  STYLE.replace(/<\/?style>/g, '').replace(/^(\s*)([^\s@{}][^{}]*?) \{/gm, (_, indent, list) => `${indent}${list.split(', ').map((each) => `${selector} ${each}`).join(', ')} {`);

const n = (value) => Math.round(value * 10) / 10;
const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function figure({ title, shows, height, body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${height}" data-pb-shows="${shows.join(' ')}" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="14">
  <title>${escape(title)}</title>
  ${STYLE}
  <rect class="bg" width="${WIDTH}" height="${height}"/>
  ${body.flat(Infinity).join('\n  ')}
</svg>
`;
}

export const text = (x, y, content, { cls = '', anchor = 'start' } = {}) =>
  `<text x="${n(x)}" y="${n(y)}"${cls ? ` class="${cls}"` : ''}${anchor === 'start' ? '' : ` text-anchor="${anchor}"`}>${escape(content)}</text>`;

export const path = (d, cls) => `<path class="${cls}" d="${d}"/>`;
export const line = (x1, y1, x2, y2, cls) => path(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`, cls);
export const polygon = (points, cls) => `<polygon class="${cls}" points="${points.map(([x, y]) => `${n(x)},${n(y)}`).join(' ')}"/>`;
const circle = (x, y, r, cls) => `<circle class="${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;

export function arrowHead(x, y, angle, cls, size = 8) {
  const corner = (spread) => [x - size * Math.cos(angle + spread), y - size * Math.sin(angle + spread)];
  return polygon([[x, y], corner(0.45), corner(-0.45)], cls);
}

export const timeAxis = (x1, x2, y, label = 'time') => [
  line(x1, y, x2 - 6, y, 'axis'),
  arrowHead(x2, y, 0, 'axis-head'),
  text(x2, y + 17, label, { cls: 'note', anchor: 'end' }),
];

export const timebox = (x1, x2, y, height) => `<rect class="period" x="${n(x1)}" y="${n(y)}" width="${n(x2 - x1)}" height="${height}" rx="4"/>`;

export const event = (x, y) => circle(x, y, 6, 'ink-fill');

function arc(from, to, y, rise, { cls, headCls, endY = y }) {
  const lean = (from - to) * 0.2;
  const first = [from - lean, y - rise * 1.33];
  const second = [to + lean, endY - rise * 1.33];
  return [
    path(`M${n(from)} ${n(y)}C${n(first[0])} ${n(first[1])} ${n(second[0])} ${n(second[1])} ${n(to)} ${n(endY)}`, cls),
    arrowHead(to, endY, Math.atan2(endY - second[1], to - second[0]), headCls),
  ];
}

export const delayArc = (plannedAt, judgedAt, y, rise, { endY } = {}) =>
  arc(plannedAt, judgedAt, y, rise, { cls: 'loop', headCls: 'loop-head', endY });

export const returnArc = (from, to, y, rise, { optional = false, endY } = {}) =>
  arc(from, to, y, rise, { cls: optional ? 'loop back optional' : 'loop back', headCls: 'loop-head back', endY });

export function carry(learnedAt, plannedAt, y, height) {
  const top = y - height;
  const stems = learnedAt.map((x) => `M${n(x)} ${n(y - 7)}V${n(top)}`).join('');
  return [
    path(`${stems}M${n(learnedAt[0])} ${n(top)}H${n(plannedAt)}V${n(y - 13)}`, 'loop'),
    arrowHead(plannedAt, y - 7, Math.PI / 2, 'loop-head'),
  ];
}

export const gate = (x, y, height) => `<rect class="ink-fill" x="${n(x - 3)}" y="${n(y)}" width="6" height="${n(height)}"/>`;

export const handoff = (x1, y1, x2, y2) => [line(x1, y1, x2, y2, 'measure'), arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1), 'ink-fill')];

export const release = (x, y, height = 22) => [line(x, y, x, y - height, 'done'), polygon([[x, y - height], [x + 14, y - height + 5], [x, y - height + 10]], 'done-fill')];

export const heldItems = (x, y, count, { width = 30, height = 18 } = {}) =>
  Array.from({ length: count }, (_, i) => `<rect class="card" x="${n(x + i * 3)}" y="${n(y - i * 5)}" width="${width}" height="${height}" rx="3"/>`);

export const span = (x1, x2, y) => path(`M${n(x1)} ${n(y)}H${n(x2)}M${n(x1)} ${n(y - 5)}V${n(y + 5)}M${n(x2)} ${n(y - 5)}V${n(y + 5)}`, 'measure');

export function branchLine(x1, y1, x2, y2, cls = 'work') {
  const middle = (x1 + x2) / 2;
  return path(`M${n(x1)} ${n(y1)}C${n(middle)} ${n(y1)} ${n(middle)} ${n(y2)} ${n(x2)} ${n(y2)}`, cls);
}

export const commit = (x, y) => circle(x, y, 4.5, 'commit');
export const merge = (x, y) => circle(x, y, 6, 'merge');

export const reject = (x, y, r = 4.5) => path(`M${n(x - r)} ${n(y - r)}L${n(x + r)} ${n(y + r)}M${n(x - r)} ${n(y + r)}L${n(x + r)} ${n(y - r)}`, 'reject');

export function zigzag(x1, x2, y, cls = 'loop') {
  const length = x2 - x1;
  const teeth = Math.floor((Math.abs(length) - 8) / 8);
  const step = length < 0 ? -1 : 1;
  const points = Array.from({ length: Math.max(teeth * 2, 0) }, (_, i) => `L${n(x1 + step * (4 + i * 4 + 2))} ${n(y + (i % 2 ? 4 : -4))}`);
  return path(`M${n(x1)} ${n(y)}${points.join('')}L${n(x2)} ${n(y)}`, cls);
}

export const doubled = (x1, x2, y, cls = 'measure') => [line(x1, y - 3, x2, y - 3, cls), line(x1, y + 3, x2, y + 3, cls)];

export function dotted(x1, x2, y, cls = 'measure') {
  const [from, to] = x1 < x2 ? [x1, x2] : [x2, x1];
  const dots = Array.from({ length: Math.ceil((to - from) / 6) }, (_, i) => `M${n(from + i * 6)} ${n(y)}h${n(Math.min(2, to - from - i * 6))}`);
  return path(dots.join(''), cls);
}

export const tick = (x, y) => polygon([[x - 2, y - 6], [x + 2, y - 6], [x + 2, y], [x - 2, y]], 'commit');
