import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isMap, isScalar, isSeq, LineCounter, parseDocument } from 'yaml';
import { TYPES } from './schema.js';

export const readText = (path) => readFileSync(path, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');

export function parsePage(text) {
  const match = /^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m.exec(text);
  if (!match || match.index !== 0) return { data: null, error: null, body: text, bodyLine: 1, lineOf: () => 1 };
  const lineCounter = new LineCounter();
  const doc = parseDocument(match[1], { lineCounter });
  const body = text.slice(match[0].length);
  const bodyLine = match[0].split('\n').length;
  const fileLine = (offset) => lineCounter.linePos(offset).line + 1;
  const lineOf = (path) => {
    let node = doc.contents;
    let line = 1;
    for (const step of path) {
      if (isMap(node)) {
        const pair = node.items.find((p) => isScalar(p.key) && p.key.value === step);
        if (!pair) break;
        line = fileLine(pair.key.range[0]);
        node = pair.value;
      } else if (isSeq(node)) {
        node = node.items[step];
        if (!node) break;
        line = fileLine(node.range[0]);
      } else break;
    }
    return line;
  };
  if (doc.errors.length) return { data: null, error: doc.errors[0].message.split('\n')[0], body, bodyLine, lineOf };
  let data;
  try {
    data = JSON.parse(JSON.stringify(doc.toJS()));
  } catch (error) {
    return { data: null, error: error.message.split('\n')[0], body, bodyLine, lineOf };
  }
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    return { data: null, error: 'frontmatter must be a YAML mapping', body, bodyLine, lineOf };
  }
  return { data, error: null, body, bodyLine, lineOf };
}

export function loadBundle(bundleDir) {
  const root = join(bundleDir, 'en');
  const pages = [];
  const figures = [];
  const strays = [];
  if (!existsSync(root)) return { root, pages, figures, strays };
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!(entry.name in TYPES)) strays.push(`${entry.name}/`);
    } else if (entry.name !== 'index.md') strays.push(entry.name);
  }
  for (const dir of Object.keys(TYPES)) {
    const path = join(root, dir);
    if (!existsSync(path)) continue;
    for (const entry of readdirSync(path, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const rel = `${dir}/${entry.name}`;
      if (entry.isDirectory()) {
        if (dir !== 'start') strays.push(`${rel}/`);
      } else if (entry.name.endsWith('.svg')) figures.push(rel);
      else if (entry.name.endsWith('.md')) {
        if (entry.name === 'index.md') continue;
        const text = readText(join(root, rel));
        pages.push({ rel, dir, id: entry.name.slice(0, -3), text, ...parsePage(text) });
      } else if (entry.name !== '.gitkeep') strays.push(rel);
    }
  }
  return { root, pages, figures, strays };
}

export const membersOf = (page) =>
  ['x-pb-items', 'x-pb-process', 'x-pb-implements']
    .flatMap((key) => page.data[key] ?? [])
    .map((member) => (typeof member === 'string' ? member : member?.process));
