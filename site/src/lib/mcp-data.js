import { createHash } from 'node:crypto';
import { AI_NAMES, appearsIn, asList, KIND_NAMES, membersOf, oneLine, relationsOf } from './catalog.js';
import { rewrite } from './markdown-pages.js';
import { sourcesOf } from './render.js';
import { absolute, markdownUrl, pageUrl, SITE_URL, UNPUBLISHED_GUIDES } from './urls.js';
import { parseTree } from '../../../tools/lib/markdown.js';
import { LAYERS, SOURCES_HEADING, TYPES } from '../../../tools/lib/schema.js';

const LICENSE = { name: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' };

export function contentVersion(data) {
  const hash = createHash('sha256');
  const pages = Object.values(data.sections).flat();
  for (const page of [...pages].sort((a, b) => a.rel.localeCompare(b.rel))) hash.update(`${page.rel}\0${page.text}\0`);
  for (const [rel, text] of [...data.templateText].sort(([a], [b]) => a.localeCompare(b))) hash.update(`${rel}\0${text}\0`);
  const reviewed = pages.map((page) => (page.data['x-pb-reviewed'] ? String(page.data['x-pb-reviewed']).slice(0, 10) : '')).sort().at(-1);
  return `${reviewed}.${hash.digest('hex').slice(0, 8)}`;
}

export function sectionOf(markdown, heading) {
  const nodes = parseTree(markdown).children;
  const title = (node) => (node.children ?? []).map((child) => child.value ?? '').join('');
  const at = nodes.findIndex((node) => node.type === 'heading' && node.depth === 2 && title(node) === heading);
  if (at < 0) return '';
  const next = nodes.findIndex((node, i) => i > at && node.type === 'heading' && node.depth <= 2);
  return markdown.slice(nodes[at].position.end.offset, next < 0 ? undefined : nodes[next].position.start.offset).trim();
}

const absoluteLinks = (markdown) => markdown.replaceAll('](/', `](${SITE_URL}/`);

const source = (s) => ({
  key: s.key,
  title: oneLine(s.title),
  author: asList(s.author),
  year: s.year,
  url: s.url,
  kind: s.kind,
  accessed: String(s.accessed).slice(0, 10),
});

function sharedKitOf(data, id) {
  const value = data.find('processes', id)?.data['x-pb-kit'];
  const kit = typeof value === 'string' ? kitOf(data, value) : { status: 'not-written' };
  return kit.status === 'available' ? { ...kit, via: id } : kit;
}

function kitOf(data, value) {
  if (value?.see) return sharedKitOf(data, value.see);
  if (typeof value === 'object' && value !== null) return { status: 'not-applicable', reason: oneLine(value.none) };
  if (!data.find('start', value)) return { status: 'not-written' };
  const files = [...data.templates].filter((rel) => rel.startsWith(`start/${value}/`)).map((rel) => rel.split('/').at(-1));
  return { status: 'available', id: value, files: files.sort() };
}

function processEntry(data, page) {
  const { data: front, id } = page;
  const era = front['x-pb-ai-era'];
  const markdown = rewrite(page.body, page.dir, data);
  const section = (heading) => absoluteLinks(sectionOf(markdown, heading));
  return {
    id,
    title: page.title,
    description: page.description,
    aliases: asList(front['x-pb-aliases']),
    kind: front['x-pb-kind'],
    kindName: KIND_NAMES[front['x-pb-kind']],
    layer: front['x-pb-layer'],
    layerName: LAYERS[front['x-pb-layer']],
    origin: { by: asList(front['x-pb-origin'].by), year: front['x-pb-origin'].year, source: front['x-pb-origin'].source },
    aiEra: { status: era.status, statusName: AI_NAMES[era.status], summary: oneLine(era.summary), ...(era.source ? { source: era.source } : {}) },
    reviewed: String(front['x-pb-reviewed']).slice(0, 10),
    path: pageUrl('processes', id),
    whatPeopleMean: section('What people mean by it'),
    wordsUsedHere: section('Words used here'),
    whatItSolves: section('What it solves'),
    whatItDoesNotSolve: section('What it does not solve'),
    whenItFits: section('When it fits, when it strains'),
    strengthsAndWeaknesses: section('Strengths and weaknesses'),
    howToAdopt: section('How to adopt it'),
    kit: kitOf(data, front['x-pb-kit']),
    relations: relationsOf(data, id).map(({ type, label, other, note, name, written }) => ({
      type,
      label,
      id: other,
      title: name,
      note,
      ...(written ? { path: pageUrl('processes', other) } : {}),
    })),
    appearsIn: appearsIn(data, id).map(({ section: dir, page: found }) => ({ type: TYPES[dir].type, title: found.title, path: pageUrl(dir, found.id), members: membersOf(found) })),
    sources: sourcesOf(page).map(source),
  };
}

export function mcpCatalog(data) {
  return {
    formatVersion: 1,
    site: SITE_URL,
    version: contentVersion(data),
    license: LICENSE,
    processes: data.sections.processes.map((page) => processEntry(data, page)),
    problems: data.sections.problems.map((page) => ({
      id: page.id,
      title: page.title,
      description: page.description,
      group: page.data['x-pb-group'],
      symptoms: asList(page.data['x-pb-symptoms']),
      path: pageUrl('problems', page.id),
    })),
    kits: data.sections.start.map((page) => ({
      id: page.id,
      title: page.title,
      process: page.data['x-pb-process'],
      path: pageUrl('start', page.id),
    })),
  };
}

const searchText = (data, page) =>
  rewrite(page.body, page.dir, data)
    .split(new RegExp(`^## ${SOURCES_HEADING}$`, 'm'))[0]
    .replace(/!?\[((?:[^[\]]|\[[^\]]*\])*)\]\([^()\s]+\)/g, '$1')
    .replace(/\[\^[^\]\s]+\]/g, '')
    .replace(/^#{1,6} |^\|[-| :]+\|$|\*\*|`/gm, '')
    .replace(/\s+/g, ' ')
    .trim();

export function mcpSearch(data) {
  return Object.entries(TYPES).flatMap(([dir, spec]) =>
    data.sections[dir]
      .filter((page) => !(dir === 'guides' && UNPUBLISHED_GUIDES.has(page.id)))
      .map((page) => {
        const path = pageUrl(dir, page.id);
        return {
          type: spec.type.toLowerCase().replace(' ', '-'),
          id: page.id,
          title: page.title,
          description: page.description,
          aliases: asList(page.data['x-pb-aliases']),
          symptoms: asList(page.data['x-pb-symptoms']),
          url: absolute(path),
          markdownUrl: absolute(markdownUrl(path.split('#')[0])),
          text: searchText(data, page),
        };
      }),
  );
}
