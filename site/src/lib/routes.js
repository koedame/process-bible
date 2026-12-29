import { asList } from './catalog.js';
import { MAP_DESCRIPTION, MAP_PATH, MAP_TITLE } from './map/about.js';
import { GUIDE_ROUTES, OPTIONAL_SECTIONS, pageUrl, UNPUBLISHED_GUIDES } from './urls.js';
import { TYPES } from '../../../tools/lib/schema.js';

const entry = (kind) => (page) => ({
  path: pageUrl(page.dir, page.id),
  title: page.title,
  description: page.description,
  kind,
  modified: page.data['x-pb-reviewed'] ? String(page.data['x-pb-reviewed']).slice(0, 10) : undefined,
  aliases: asList(page.data['x-pb-aliases']),
  symptoms: asList(page.data['x-pb-symptoms']),
});

const fixed = (path, title, description) => ({ path, title, description, kind: 'Page', aliases: [], symptoms: [] });

export const ownGuides = (data) => data.sections.guides.filter((g) => !(g.id in GUIDE_ROUTES) && !UNPUBLISHED_GUIDES.has(g.id));

export const CHOOSE = {
  title: 'Choose a process',
  description: 'Say what is going wrong, what your work is like, or both. Each process comes with its reasons and their sources.',
};

export function namesWithoutPage(data) {
  const without = (title, path, kind, description) => ({ path, title, description, kind, aliases: [], symptoms: [] });
  return [
    ...data.folded.map(({ name, into, reason }) => {
      const [dir, id] = into.split('/');
      return without(name, pageUrl(dir, id), 'Covered on another page', `Counted under ${data.find(dir, id).title}. ${reason}`);
    }),
    ...data.unwritten.map(({ name, reason }) => without(name, pageUrl('guides', 'inclusion'), 'No page yet', reason)),
  ];
}

export function pageList(data) {
  const guide = (id) => data.find('guides', id);
  const fromGuide = (path, id) => fixed(path, guide(id).title, guide(id).description);
  const optional = OPTIONAL_SECTIONS.filter((dir) => data.sections[dir].length);
  return [
    fixed('/', 'Process Bible', data.description),
    fixed('/choose/', CHOOSE.title, CHOOSE.description),
    fixed('/processes/', TYPES.processes.title, TYPES.processes.description),
    ...data.sections.processes.map(entry('Process')),
    fixed('/problems/', TYPES.problems.title, TYPES.problems.description),
    ...data.sections.problems.map(entry('Problem')),
    ...optional.flatMap((dir) => [fixed(`/${dir}/`, TYPES[dir].title, TYPES[dir].description), ...data.sections[dir].map(entry(TYPES[dir].type))]),
    fromGuide('/ai/', 'ai-era'),
    fixed(MAP_PATH, MAP_TITLE, MAP_DESCRIPTION),
    fixed('/about/', 'About', 'What the catalog includes, how to read its evidence, and what has changed.'),
    fromGuide('/for-agents/', 'use-with-agents'),
    fromGuide('/privacy/', 'privacy'),
    ...ownGuides(data).map(entry('Guide')),
  ];
}
