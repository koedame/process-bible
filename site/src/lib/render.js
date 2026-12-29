import { join } from 'node:path';
import { toHtml } from 'hast-util-to-html';
import { defaultHandlers, toHast } from 'mdast-util-to-hast';
import { parseTree } from '../../../tools/lib/markdown.js';
import { OUR_READING, SOURCES_HEADING } from '../../../tools/lib/schema.js';
import { asList, oneLine, SOURCE_KIND_NAMES } from './catalog.js';
import { inlineFigure } from './figure.js';
import { resolveLink } from './urls.js';

const element = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const textNode = (value) => ({ type: 'text', value });
const WRITE = { closeEmptyElements: true };

export const escapeHtml = (value) => String(value).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export const slug = (value) =>
  value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');

export const textOf = (node) => (node.value !== undefined && node.type !== 'html' ? node.value : (node.children ?? []).map(textOf).join(''));

export const sourcesOf = (page) => asList(page.data?.['x-pb-sources']).filter((s) => s && typeof s === 'object');

export function citations(page, prefix = '') {
  const sources = sourcesOf(page);
  const byKey = new Map(sources.map((s) => [String(s.key).toLowerCase(), s]));
  const numbers = new Map();
  const uses = new Map();
  const number = (key) => {
    const id = String(key).toLowerCase();
    if (!byKey.has(id)) return null;
    if (!numbers.has(id)) numbers.set(id, numbers.size + 1);
    return numbers.get(id);
  };
  const cite = (key) => {
    const n = number(key);
    if (n === null) return null;
    const source = byKey.get(String(key).toLowerCase());
    const use = (uses.get(source.key) ?? 0) + 1;
    uses.set(source.key, use);
    const kind = SOURCE_KIND_NAMES[source.kind] ?? source.kind;
    return element('sup', { className: ['cite', `cite-${source.kind}`] }, [
      element('a', { href: `#source-${prefix}${source.key}`, id: `cite-${prefix}${source.key}-${use}`, ariaLabel: `${n}, ${oneLine(source.title)}, ${kind.toLowerCase()}` }, [textNode(String(n))]),
    ]);
  };
  const ordered = () => {
    for (const source of sources) number(source.key);
    return [...numbers].map(([id, n]) => ({ n, source: byKey.get(id), cited: uses.has(byKey.get(id).key) }));
  };
  return { cite, number, ordered, prefix };
}

export const citeHtml = (cites, key) => {
  const node = cites?.cite(key);
  return node ? toHtml(node) : '';
};

function prepare(tree, page, catalog, prefix = '') {
  const definitions = new Map();
  const collect = (node) => {
    if (node.type === 'definition') definitions.set(node.identifier, node.url);
    node.children?.forEach(collect);
  };
  collect(tree);
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.flatMap((child) => {
      if (child.type === 'html' || child.type === 'definition' || child.type === 'footnoteDefinition') return [];
      let next = child;
      if (next.type === 'linkReference') next = { type: 'link', url: definitions.get(next.identifier), children: next.children, position: next.position };
      if (next.type === 'imageReference') next = { type: 'image', url: definitions.get(next.identifier), alt: next.alt, position: next.position };
      walk(next);
      if (next.type === 'link' || next.type === 'image') {
        const local = prefix && next.url?.startsWith('#') ? `#${prefix}-${next.url.slice(1)}` : next.url;
        const url = resolveLink(local, page.dir, catalog);
        if (!url) return next.type === 'link' ? next.children : [];
        next = { ...next, url };
      }
      return [next];
    });
  };
  walk(tree);
  return tree;
}

function handlers(page, catalog, cites, context) {
  return {
    footnoteReference: (state, node) => cites?.cite(node.identifier) ?? textNode(''),
    strong: (state, node) => {
      const result = defaultHandlers.strong(state, node);
      if (textOf(node) === OUR_READING.replaceAll('*', '')) result.properties.className = ['our-reading'];
      return result;
    },
    heading: (state, node) => {
      const result = defaultHandlers.heading(state, node);
      result.properties.id = context.id(textOf(node));
      return result;
    },
    paragraph: (state, node) => {
      const [only] = node.children;
      if (node.children.length !== 1 || only.type !== 'image') return defaultHandlers.paragraph(state, node);
      return element('figure', { className: ['diagram'] }, [
        inlineFigure(join(catalog.root, only.url.slice(1)), only.alt ?? ''),
        element('figcaption', {}, [element('a', { href: only.url }, [textNode('Open the figure by itself')])]),
      ]);
    },
    table: (state, node) => {
      const table = defaultHandlers.table(state, node);
      const name = context.section ?? page.title;
      context.tables ??= new Map();
      const nth = (context.tables.get(name) ?? 0) + 1;
      context.tables.set(name, nth);
      const label = nth > 1 ? `Table ${nth}: ${name}` : `Table: ${name}`;
      const mark = (child) => {
        if (child.tagName === 'th') {
          if (textOf(child).trim()) child.properties.scope = 'col';
          else child.tagName = 'td';
        }
        child.children?.forEach(mark);
      };
      mark(table);
      table.children.unshift(element('caption', { className: ['visually-hidden'] }, [textNode(label)]));
      return element('div', { className: ['table-wrap'], role: 'region', tabIndex: 0, ariaLabel: label }, [table]);
    },
  };
}

function idMaker() {
  const used = new Map();
  return (title) => {
    const base = slug(title) || 'section';
    const seen = used.get(base) ?? 0;
    used.set(base, seen + 1);
    return seen ? `${base}-${seen + 1}` : base;
  };
}

export function renderPage(page, catalog, cites = citations(page)) {
  const tree = parseTree(page.body);
  const groups = [{ title: null, nodes: [] }];
  for (const node of tree.children) {
    if (node.type === 'heading' && node.depth <= 2) {
      if (node.depth === 2) groups.push({ title: textOf(node), nodes: [] });
      continue;
    }
    groups.at(-1).nodes.push(node);
  }
  const context = { id: idMaker(), section: null };
  const render = (nodes) => {
    const root = prepare({ type: 'root', children: [...nodes, ...tree.children.filter((n) => n.type === 'definition')] }, page, catalog);
    const hast = toHast(root, { handlers: handlers(page, catalog, cites, context), footnoteLabel: '' });
    return hast ? toHtml(hast, WRITE) : '';
  };
  const [intro, ...rest] = groups;
  return {
    intro: render(intro.nodes),
    sections: rest
      .filter((group) => group.title !== SOURCES_HEADING)
      .map((group) => {
        context.section = group.title;
        return { title: group.title, id: context.id(group.title), html: render(group.nodes) };
      }),
    cites,
  };
}

export function renderInline(text, page, catalog) {
  const tree = prepare(parseTree(oneLine(text).replace(/\s*\[\^[^\]\s]+\]/g, '')), page, catalog);
  const [first] = tree.children;
  if (!first) return '';
  const hast = toHast({ type: 'root', children: first.children ?? [] }, { handlers: handlers(page, catalog, null, { id: idMaker() }) });
  return hast ? toHtml(hast) : '';
}

const withoutSources = (nodes) => {
  let inside = false;
  return nodes.filter((node) => {
    if (node.type === 'heading' && node.depth <= 2) inside = node.depth === 2 && textOf(node) === SOURCES_HEADING;
    return !inside;
  });
};

export function renderBody(page, catalog, { shift = 0, prefix = '' } = {}) {
  const tree = parseTree(page.body);
  const nodes = withoutSources(tree.children).filter((node) => !(node.type === 'heading' && node.depth === 1));
  for (const node of nodes) if (node.type === 'heading') node.depth = Math.min(6, node.depth + shift);
  const make = idMaker();
  const cites = citations(page, prefix ? `${prefix}-` : '');
  const context = { id: (title) => make(prefix ? `${prefix}-${title}` : title), section: null };
  const root = prepare({ type: 'root', children: nodes.concat(tree.children.filter((n) => n.type === 'definition')) }, page, catalog, prefix);
  const hast = toHast(root, { handlers: handlers(page, catalog, cites, context), footnoteLabel: '' });
  return { html: hast ? toHtml(hast, WRITE) : '', cites };
}
