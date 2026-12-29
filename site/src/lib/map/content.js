import { pageUrl } from '../urls.js';
import { MAP_DESCRIPTION, MAP_PATH, MAP_TITLE } from './about.js';
import { describeTies, tiesOf } from './around.js';
import { strategies } from './branching.js';
import { elsewhere, families, FAMILY_TYPES } from './families.js';
import { loops } from './feedback.js';
import { answerGroups } from './history.js';
import { layerTies } from './layers.js';
import { byYear } from './model.js';


export { MAP_DESCRIPTION, MAP_PATH, MAP_TITLE };

const FAMILY_WORDS = { 'derived-from': 'grew out of', 'part-of': 'is part of', implements: 'is a way to do' };

const link = (process) => ({ text: process.title, href: pageUrl('processes', process.id) });
const sourceLinks = (sources) => sources.map((source) => (source.url ? { text: source.title, href: source.url } : source.title));
const svg = (name) => `/map/${name}.svg`;
const image = (spec, alt) => ({ src: svg(spec.name), alt: `${spec.title}. ${alt}`, width: spec.width, height: spec.height });

function layersSection({ model, layers }) {
  const ties = layerTies(model);
  const total = model.processes.length;
  const crossing = ties.reduce((sum, layer) => sum + layer.crossing.length, 0);
  const titles = new Map(model.layers.map((layer) => [layer.number, layer.title]));
  return {
    id: 'layers',
    title: 'Layers',
    look: `Each row with a line reaches from its own layer into another. ${crossing} of ${total} processes do.`,
    figures: [image({ ...layers, name: 'layers' }, `${crossing} of ${total} processes are tied to a layer other than their own.`)],
    tables: [
      {
        summary: 'Every process by layer',
        head: ['Process', 'Layer', 'Also tied to'],
        rows: ties.flatMap((layer) =>
          [...layer.crossing, ...layer.inside.map((process) => ({ process, others: [] }))].map(({ process, others }) => [
            link(process),
            layer.title,
            others.map((number) => titles.get(number)).join(', ') || 'No other layer',
          ]),
        ),
      },
    ],
  };
}

function historySection({ model, history }) {
  const groups = answerGroups(model);
  const answers = groups.flatMap((g) => g.answers.map((a) => [g.target, a.process]));
  const described = groups.map((g) => `${g.target.title} (${g.target.year}) was answered by ${g.answers.map((a) => `${a.process.title} (${a.process.year})`).join(', ')}.`);
  return {
    id: 'timeline',
    title: 'Timeline',
    look: 'The upper part shows when processes appeared. The lower part shows which older way each answer was a reaction to.',
    figures: [image({ ...history, name: 'timeline' }, described.join(' '))],
    tables: [
      { summary: 'What answered what', head: ['Answered', 'Answer'], rows: answers.map(([target, answer]) => [[link(target), ` (${target.year})`], [link(answer), ` (${answer.year})`]]) },
      {
        summary: 'Every process by year',
        head: ['Year', 'Process', 'Layer'],
        rows: [...model.processes].sort(byYear).map((process) => [String(process.year), link(process), model.layers.find((l) => l.key === process.layer).title]),
      },
    ],
  };
}

function familiesSection({ model, families: drawn }) {
  const relations = model.relations.filter((r) => FAMILY_TYPES.includes(r.type));
  return {
    id: 'families',
    title: 'What grew out of what',
    look: 'One drawing per family. Read down from the name at the top: what is indented came out of it or sits inside it.',
    figures: drawn.map((figure) => {
      const ids = new Set(figure.trees.flat().map((row) => row.process.id));
      const inside = relations
        .filter((r) => ids.has(r.from) && ids.has(r.to))
        .map((r) => `${model.byId.get(r.from).title} ${FAMILY_WORDS[r.type]} ${model.byId.get(r.to).title}.`);
      return image(figure, [...inside, ...elsewhere(model, figure.trees).map((value) => `Also: ${value}.`)].join(' '));
    }),
    tables: [
      {
        summary: 'Every tie of descent and parts',
        head: ['Process', 'Tie', 'To'],
        rows: relations.map((r) => [link(model.byId.get(r.from)), FAMILY_WORDS[r.type], link(model.byId.get(r.to))]),
      },
    ],
  };
}

function feedbackSection({ feedback }, data) {
  const rows = loops(data);
  return {
    id: 'feedback',
    title: 'How long until someone judges the work',
    look: `Compare the width of the arcs. The shortest is ${rows[0].page.title} (${rows[0].said}); the longest is ${rows.at(-1).page.title} (${rows.at(-1).said}).`,
    figures: [image({ ...feedback, name: 'feedback' }, rows.map((row) => `${row.page.title}: ${row.said}.`).join(' '))],
    tables: [
      {
        summary: 'The lengths and where they come from',
        head: ['Process', 'What is judged', 'Length', 'Source'],
        rows: rows.map((row) => [link({ id: row.id, title: row.page.title }), row.what, row.said, sourceLinks(row.sources)]),
      },
    ],
  };
}

function branchingSection({ model, branching }, data) {
  const rows = strategies(data);
  const drawn = new Set(rows.map((row) => row.id));
  const others = model.processes.filter((p) => p.layer === 'code-flow' && !drawn.has(p.id));
  const after = (row) => row.released?.said ?? 'Not stated on its page';
  return {
    id: 'branching',
    title: 'Branching on one time axis',
    look: 'The same six days of work under each strategy. Under each one, compare how long the work stays apart from the shared line, then how long merged work waits for users.',
    figures: [image({ ...branching, name: 'branching' }, rows.map((row) => `${row.page.title}: ${row.rule} Work is ${row.apart.said}.`).join(' '))],
    note: others.length ? ['Not drawn here: ', others.flatMap((p, i) => [i ? ', ' : '', link(p)]), '.'] : undefined,
    tables: [
      {
        summary: 'The six strategies side by side',
        head: ['Strategy', 'Rule', 'Apart from the shared line', 'After the merge', 'Source'],
        rows: rows.map((row) => [link({ id: row.id, title: row.page.title }), row.rule, row.apart.said, after(row), sourceLinks(row.sources)]),
      },
    ],
  };
}

export function aroundEntries({ model, around }) {
  return around.map((spec) => {
    const process = model.byId.get(spec.id);
    const groups = tiesOf(model, spec.id);
    return { id: spec.id, process, layer: process.layer, groups: groups.map((g) => ({ label: g.label, others: g.others.map(link) })), image: { src: `/map/around/${spec.id}.svg`, alt: `${spec.title}. ${describeTies(groups)}`, width: spec.width, height: spec.height } };
  });
}

export function mapContent(figures, data) {
  const entries = aroundEntries(figures);
  return {
    before: [layersSection(figures), historySection(figures), familiesSection(figures)],
    around: {
      id: 'one-process',
      title: 'One process and what is tied to it',
      look: 'Choose a process to see what it came from, what it is used with, what can replace it and what came after, placed by year.',
      layers: figures.model.layers
        .map((layer) => ({ title: layer.title, key: layer.key, entries: entries.filter((e) => e.layer === layer.key).sort((a, b) => a.process.title.localeCompare(b.process.title, 'en')) }))
        .filter((layer) => layer.entries.length),
      entries,
    },
    after: [feedbackSection(figures, data), branchingSection(figures, data)],
  };
}
