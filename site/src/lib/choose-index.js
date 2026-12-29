import { AI_NAMES, asList, KIND_NAMES, oneLine } from './catalog.js';
import { sourcesOf } from './render.js';
import { pageUrl } from './urls.js';
import { LAYERS, OUR_READING } from '../../../tools/lib/schema.js';

const plain = (text) =>
  oneLine(text)
    .replace(/\s*\[\^[^\]\s]+\]/g, '')
    .replace(/!?\[([^\]]*)\]\([^()\s]*\)/g, '$1')
    .replace(OUR_READING, '')
    .replace(/\*\*|`/g, '')
    .trim();

function statements(page, key, text) {
  const sources = new Map(sourcesOf(page).map((source) => [source.key, source]));
  return asList(page.data[key]).map((entry) => {
    const source = sources.get(entry.source);
    return {
      ...(entry.problem ? { problem: entry.problem } : { when: entry.when, effect: entry.effect }),
      text: plain(entry[text]),
      evidence: entry.evidence,
      source: source ? { title: oneLine(source.title), author: asList(source.author), year: source.year, url: source.url, kind: source.kind } : null,
    };
  });
}

export const chooseIndex = (data) => ({
  problems: data.sections.problems.map((page) => ({ id: page.id, title: page.title, group: page.data['x-pb-group'], path: pageUrl('problems', page.id) })),
  processes: data.sections.processes.map((page) => ({
    id: page.id,
    title: page.title,
    description: page.description,
    path: pageUrl('processes', page.id),
    layer: page.data['x-pb-layer'],
    layerName: LAYERS[page.data['x-pb-layer']],
    kind: page.data['x-pb-kind'],
    kindName: KIND_NAMES[page.data['x-pb-kind']],
    aiStatus: AI_NAMES[page.data['x-pb-ai-era'].status],
    solves: statements(page, 'x-pb-solves', 'how'),
    doesNotSolve: statements(page, 'x-pb-does-not-solve', 'how'),
    fit: statements(page, 'x-pb-fit', 'why'),
  })),
});
