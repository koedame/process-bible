import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { loadBundle, membersOf, parsePage, readText } from '../../../tools/lib/load.js';
import { LAYERS, PROBLEM_GROUPS, RELATION_TYPES, SYMMETRIC_RELATIONS, TYPES, withTemplateLicense } from '../../../tools/lib/schema.js';

export { membersOf };

export const KIND_NAMES = {
  'lifecycle-model': 'Lifecycle model',
  framework: 'Framework',
  practice: 'Practice',
  workflow: 'Workflow',
  'value-set': 'Set of values',
  'tool-method': 'Tool or method',
  'management-cycle': 'Management cycle',
  standard: 'Standard',
};

export const AI_NAMES = {
  new: 'New with AI',
  're-evaluated': 'Re-evaluated',
  changed: 'Changed by AI',
  'no-change-reported': 'No change reported',
};

export const SOURCE_KIND_NAMES = { primary: 'Primary source', field: 'Field study or report', commentary: 'Commentary' };

const RELATION_NAMES = {
  'part-of': ['Part of', 'Contains'],
  'derived-from': ['Derived from', 'Led to'],
  'reaction-to': ['A reaction to', 'Drew a reaction from'],
  implements: ['A way to do', 'Ways to do it'],
  'used-with': ['Used with'],
  'alternative-to': ['Alternative to'],
  'confused-with': ['Often confused with'],
};

export const asList = (value) => (Array.isArray(value) ? value : value ? [value] : []);
export const oneLine = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();

const byTitle = (a, b) => a.title.localeCompare(b.title, 'en') || a.id.localeCompare(b.id);

function withNotes(page) {
  const { note, license } = TYPES[page.dir];
  if (!note && !license) return page;
  const withNote = (text) => (note ? text.replace(/^## Hand it to your agent\n\n/m, (heading) => `${heading}${note}\n\n`) : text);
  const add = (text) => (license ? withTemplateLicense(withNote(text)) : withNote(text));
  return { ...page, text: add(page.text), body: add(page.body) };
}

function templatesIn(root) {
  const found = new Map();
  const start = join(root, 'start');
  if (!existsSync(start)) return found;
  for (const kit of readdirSync(start, { withFileTypes: true })) {
    if (!kit.isDirectory()) continue;
    for (const file of readdirSync(join(start, kit.name), { withFileTypes: true })) {
      if (file.isFile()) found.set(`start/${kit.name}/${file.name}`, readText(join(start, kit.name, file.name)));
    }
  }
  return found;
}

export function loadCatalog(repoDir = resolve('..')) {
  const bundle = loadBundle(join(repoDir, 'bundle'));
  const { processes: listed, folded = [], unwritten = [] } = JSON.parse(readFileSync(join(repoDir, 'tools', 'catalog.json'), 'utf8'));
  const names = new Map(listed.map((p) => [p.id, p.name]));
  const sections = Object.fromEntries(Object.keys(TYPES).map((dir) => [dir, []]));
  for (const page of bundle.pages) {
    if (!page.data) throw new Error(`bundle/en/${page.rel} has no frontmatter. Run tools/check-bundle.`);
    sections[page.dir].push({ ...withNotes(page), title: oneLine(page.data.title), description: oneLine(page.data.description) });
  }
  for (const pages of Object.values(sections)) pages.sort(byTitle);
  const templates = templatesIn(bundle.root);
  return {
    root: bundle.root,
    description: oneLine(parsePage(readText(join(bundle.root, 'index.md'))).data.description),
    names,
    folded,
    unwritten,
    sections,
    figures: new Set(bundle.figures),
    templates: new Set(templates.keys()),
    templateText: templates,
    find: (dir, id) => sections[dir].find((page) => page.id === id),
  };
}

let cached;
export const catalog = () => (cached ??= loadCatalog());

export function relationsOf(data, id) {
  const found = [];
  const add = (type, incoming, other, note) => {
    const symmetric = SYMMETRIC_RELATIONS.includes(type);
    const label = RELATION_NAMES[type][incoming && !symmetric ? 1 : 0];
    if (found.some((r) => r.label === label && r.other === other)) return;
    found.push({ type, label, other, note: oneLine(note), name: data.find('processes', other)?.title ?? data.names.get(other) ?? other, written: Boolean(data.find('processes', other)) });
  };
  for (const relation of asList(data.find('processes', id)?.data['x-pb-relations'])) add(relation.type, false, relation.to, relation.note);
  for (const page of data.sections.processes) {
    if (page.id === id) continue;
    for (const relation of asList(page.data['x-pb-relations'])) {
      if (relation.to === id) add(relation.type, true, page.id, relation.note);
    }
  }
  const order = (r) => RELATION_TYPES.indexOf(r.type);
  return found.sort((a, b) => order(a) - order(b) || a.label.localeCompare(b.label) || a.name.localeCompare(b.name));
}

export function relationGroups(data, id) {
  const groups = new Map();
  for (const relation of relationsOf(data, id)) {
    if (!groups.has(relation.label)) groups.set(relation.label, []);
    groups.get(relation.label).push(relation);
  }
  return [...groups];
}

export const layerGroups = (data) =>
  Object.entries(LAYERS).map(([key, title]) => ({ key, title, pages: data.sections.processes.filter((p) => p.data['x-pb-layer'] === key) }));

export const problemGroups = (data) =>
  Object.entries(PROBLEM_GROUPS).map(([key, title]) => ({ key, title, pages: data.sections.problems.filter((p) => p.data['x-pb-group'] === key) }));

const naming = (data, key, problem) => data.sections.processes.filter((p) => asList(p.data[key]).some((named) => named?.problem === problem));

export const helpersOf = (data, problem) => naming(data, 'x-pb-solves', problem);

export const problemsNamed = (data, process, key) =>
  [...new Set(asList(process.data[key]).map((named) => named?.problem))].map((id) => data.find('problems', id)).filter(Boolean);

export const coveredBy = (data, kit) =>
  data.sections.processes.filter((p) => data.find('processes', p.data['x-pb-kit']?.see)?.data['x-pb-kit'] === kit);

export const appearsIn = (data, id) =>
  ['compare', 'combine', 'tools'].flatMap((section) =>
    data.sections[section].filter((page) => membersOf(page).includes(id)).map((page) => ({ section, page })),
  );
