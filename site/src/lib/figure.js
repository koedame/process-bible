import { readFileSync } from 'node:fs';
import { figureProblems, TAGS } from '../../../tools/lib/figures.js';

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const LEFT_OUT = ['title', 'style'];

const decode = (value) =>
  value.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (_, hex, decimal, name) => (name ? NAMED[name] : String.fromCodePoint(hex ? parseInt(hex, 16) : Number(decimal))));

const propertiesOf = (attributes) =>
  Object.fromEntries([...attributes.matchAll(/([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(([, name, double, single]) => [name, decode(double ?? single)]));

function treeOf(svg) {
  const top = { children: [] };
  const open = [top];
  let end = 0;
  const addText = (value) => {
    if (value.trim()) open.at(-1).children.push({ type: 'text', value: decode(value) });
  };
  for (const { 0: tag, 1: closing, 2: tagName, 3: attributes, 4: selfClosing, index } of svg.matchAll(TAGS)) {
    addText(svg.slice(end, index));
    end = index + tag.length;
    if (closing) {
      open.pop();
      continue;
    }
    const node = { type: 'element', tagName, properties: propertiesOf(attributes), children: [] };
    open.at(-1).children.push(node);
    if (!selfClosing) open.push(node);
  }
  return top.children.find((node) => node.tagName === 'svg');
}

export function inlineFigure(file, alt) {
  const svg = readFileSync(file, 'utf8');
  const problems = figureProblems(svg);
  if (problems.length) throw new Error(`${file} cannot go into a page: ${problems.join(' ')}`);
  const root = treeOf(svg);
  const { xmlns, ...properties } = root.properties;
  return { ...root, properties: { role: 'img', ariaLabel: alt, ...properties }, children: root.children.filter((node) => !LEFT_OUT.includes(node.tagName)) };
}
