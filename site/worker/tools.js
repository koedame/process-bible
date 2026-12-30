import { QUESTIONS } from '../src/lib/choose-labels.js';
import { recommend } from '../src/lib/recommend.js';
import { AI_STATUS, AXES, KINDS, LAYERS, PROBLEM_GROUPS } from '../../tools/lib/schema.js';
import { loadCatalog, loadChooseIndex, loadFile, loadSearch } from './assets.js';
import { echo } from './echo.js';
import * as text from './text.js';
import { ToolInputError, validateArguments } from './validate.js';

const SEARCH_TYPES = ['process', 'problem', 'comparison', 'combination', 'starter-kit', 'tool', 'guide'];
const MAX_QUERY_WORDS = 16;

const object = (properties, required = []) => ({ type: 'object', properties, ...(required.length ? { required } : {}), additionalProperties: false });
const printable = (maxLength, description) => ({ type: 'string', minLength: 1, maxLength, pattern: '^[^\\p{Cc}]+$', description });
const whole = (minimum, maximum, description) => ({ type: 'integer', minimum, maximum, description });
const oneOf = (values, description) => ({ type: 'string', enum: values, description });

const PROCESS_ID = printable(200, 'A process id such as "scrum", a name of it or its page address.');
const OFFSET = whole(0, 1000, 'Entries to skip. Defaults to 0.');

const answerDescription = ({ label, values: meanings }, values) => {
  const unclear = values.filter((value) => meanings[value].toLowerCase().replaceAll(' ', '-') !== value);
  return unclear.length ? `${label}: ${unclear.map((value) => `${value} = ${meanings[value]}`).join('; ')}.` : `${label}.`;
};

const ANSWERS = object(
  Object.fromEntries(
    Object.entries(AXES).map(([axis, values]) => [
      axis,
      oneOf(values, answerDescription(QUESTIONS[axis], values)),
    ]),
  ),
);

const output = (properties) => ({
  type: 'object',
  properties: { ...properties, about: { type: 'object' } },
  required: [...Object.keys(properties), 'about'],
});
const list = { type: 'array', items: { type: 'object' } };
const string = { type: 'string' };
const integer = { type: 'integer' };

const ANNOTATIONS = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

const fold = (value) => value.normalize('NFKC').toLowerCase();
const count = (haystack, needle) => {
  let found = 0;
  for (let at = haystack.indexOf(needle); at !== -1 && found < 5; at = haystack.indexOf(needle, at + needle.length)) found++;
  return found;
};

function snippetOf(body, terms) {
  const lower = fold(body);
  const at = Math.min(...terms.map((term) => lower.indexOf(term)).filter((i) => i >= 0), Infinity);
  const start = at === Infinity ? 0 : Math.max(0, at - 60);
  return `${start > 0 ? '…' : ''}${body.slice(start, start + 200)}${start + 200 < body.length ? '…' : ''}`;
}

const toolError = (message) => ({ content: [{ type: 'text', text: message }], isError: true });

const aboutOf = (catalog) => ({
  name: 'Process Bible',
  site: catalog.site,
  version: catalog.version,
  license: catalog.license.name,
  licenseUrl: catalog.license.url,
});

const structured = (catalog, data, body) => {
  const about = aboutOf(catalog);
  return { content: [{ type: 'text', text: `${body}\n\n${text.footer(about)}` }], structuredContent: { ...data, about } };
};

const documents = (catalog, data, ...bodies) => {
  const about = aboutOf(catalog);
  return { content: [...bodies, text.footer(about)].map((body) => ({ type: 'text', text: body })), structuredContent: { ...data, about } };
};

const addressed = (catalog, path) => new URL(path, catalog.site).href;
const markdownOf = async (env, catalog, path) => (await loadFile(env, path)).replaceAll('](/', `](${catalog.site}/`);

function findProcess(catalog, given) {
  const wanted = fold(given.trim());
  const id = wanted
    .replace(`${catalog.site}/`, '/')
    .replace(/^\/?processes\//, '')
    .replace(/\/+$|\.md$/g, '');
  const found =
    catalog.processes.find((p) => p.id === id) ??
    catalog.processes.find((p) => [p.title, ...p.aliases].includes(given.trim())) ??
    catalog.processes.find((p) => fold(p.title) === wanted) ??
    catalog.processes.find((p) => p.aliases.some((name) => fold(String(name)) === wanted));
  if (!found) throw new ToolInputError(`there is no process "${echo(given)}" in the catalog; find ids with search or list_processes`);
  return found;
}

const page = (items, { offset = 0, limit }) => items.slice(offset, offset + limit);

const TOOL_LIST = [
  {
    name: 'search',
    title: 'Search the catalog',
    description:
      'Searches the full text of every page. Best matches first, with a snippet; a page matches when it has any word of the query.',
    inputSchema: object(
      {
        query: printable(200, `Words to look for, at most ${MAX_QUERY_WORDS}.`),
        type: oneOf(SEARCH_TYPES, 'Only pages of this type.'),
        limit: whole(1, 25, 'Most results to return. Defaults to 10.'),
      },
      ['query'],
    ),
    outputSchema: output({ total: integer, results: list }),
    async run(env, catalog, { query, type, limit = 10 }) {
      const terms = [...new Set(fold(query).split(/\s+/).filter(Boolean))];
      if (terms.length === 0) throw new ToolInputError('"query" has no word to look for');
      if (terms.length > MAX_QUERY_WORDS) throw new ToolInputError(`"query" has ${terms.length} different words; it takes at most ${MAX_QUERY_WORDS}`);
      const whole = fold(query.trim());
      const scored = [];
      for (const entry of await loadSearch(env)) {
        if (type && entry.type !== type) continue;
        const names = [entry.title, ...entry.aliases].map((name) => fold(String(name)));
        const fields = [
          [names.join(' | '), 5],
          [fold(entry.description), 3],
          [fold(entry.symptoms.join(' ')), 3],
          [fold(entry.text), 1],
        ];
        const hits = terms.map((term) => fields.reduce((sum, [value, weight]) => sum + weight * count(value, term), 0));
        let score = hits.reduce((a, b) => a + b, 0);
        if (score === 0) continue;
        if (hits.every(Boolean)) score += 10;
        if (names.includes(whole)) score += 100;
        if (names[0] === whole) score += 100;
        scored.push({ entry, score });
      }
      scored.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title, 'en'));
      const results = scored.slice(0, limit).map(({ entry }) => {
        const { type: label, id, title, description, url, markdownUrl } = entry;
        return { type: label, id, title, description, url, markdownUrl, snippet: snippetOf(entry.text, terms) };
      });
      const lines = text.pageList(results.map((r) => ({ ...r, label: r.type })), 'No pages matched.');
      return structured(catalog, { total: scored.length, results }, `${scored.length} pages matched.\n${lines}\nEach page lists its sources.`);
    },
  },
  {
    name: 'list_processes',
    title: 'List processes',
    description:
      'Lists processes by name, filtered by kind, layer (the part of the work it organizes) and status in the AI era. Filters combine. ' +
      'For words use search; for a situation or a problem use recommend.',
    inputSchema: object({
      kind: oneOf(KINDS, 'Only this kind.'),
      layer: oneOf(Object.keys(LAYERS), 'Only this layer.'),
      ai_era: oneOf(AI_STATUS, 'Only this status in the AI era.'),
      limit: whole(1, 100, 'Most entries to return. Defaults to 50.'),
      offset: OFFSET,
    }),
    outputSchema: output({ total: integer, offset: integer, processes: list }),
    async run(env, catalog, { kind, layer, ai_era: era, limit = 50, offset = 0 }) {
      const matching = catalog.processes.filter(
        (p) => (!kind || p.kind === kind) && (!layer || p.layer === layer) && (!era || p.aiEra.status === era),
      );
      const processes = page(matching, { offset, limit }).map((p) => ({
        id: p.id,
        title: p.title,
        description: p.description,
        kind: p.kind,
        layer: p.layer,
        aiEra: p.aiEra.status,
        url: addressed(catalog, p.path),
      }));
      const lines = text.pageList(processes.map((p) => ({ ...p, label: `${p.kind}, ${p.layer}` })), 'No processes to show.');
      const head = `${matching.length} processes matched; showing ${processes.length} from offset ${offset}.`;
      return structured(catalog, { total: matching.length, offset, processes }, `${head}\n${lines}\nEach page lists its sources.`);
    },
  },
  {
    name: 'get_process',
    title: 'Read a process',
    description:
      'Returns the whole page of one process as Markdown: what it solves and does not, relations, fit, how it goes wrong, ' +
      'how to adopt it, changes with AI and sources.',
    inputSchema: object({ id: PROCESS_ID }, ['id']),
    outputSchema: output({ id: string, title: string, url: string, markdown: string }),
    async run(env, catalog, { id }) {
      const found = findProcess(catalog, id);
      const url = addressed(catalog, found.path);
      const markdown = await markdownOf(env, catalog, `/processes/${found.id}.md`);
      return documents(catalog, { id: found.id, title: found.title, url, markdown }, `Page: ${url}`, markdown);
    },
  },
  {
    name: 'get_problem',
    title: 'Read a problem',
    description:
      'With an id, returns the page of one problem a team runs into, with what helps and what does not. ' +
      'Without an id, lists every problem and its id.',
    inputSchema: object({ id: printable(200, 'A problem id such as "late-integration", or its title. Leave out to list all problems.') }),
    outputSchema: {
      type: 'object',
      properties: { problems: list, id: string, title: string, url: string, markdown: string, about: { type: 'object' } },
      required: ['about'],
    },
    async run(env, catalog, { id }) {
      if (id === undefined) {
        const problems = catalog.problems.map((p) => ({ id: p.id, title: p.title, group: p.group, url: addressed(catalog, p.path) }));
        const groups = Object.entries(PROBLEM_GROUPS).flatMap(([key, name]) => {
          const members = problems.filter((p) => p.group === key);
          return members.length ? [`## ${name}`, ...members.map((p) => `- ${p.id}: ${p.title}`)] : [];
        });
        return structured(catalog, { problems }, `${problems.length} problems. Each page is at ${catalog.site}/problems/<id>/.\n${groups.join('\n')}`);
      }
      const wanted = fold(id.trim());
      const found = catalog.problems.find((p) => p.id === wanted) ?? catalog.problems.find((p) => fold(p.title) === wanted);
      if (!found) throw new ToolInputError(`there is no problem "${echo(id)}"; call get_problem without an id to list them`);
      const url = addressed(catalog, found.path);
      const markdown = await markdownOf(env, catalog, `/problems/${found.id}.md`);
      return documents(catalog, { id: found.id, title: found.title, url, markdown }, `Page: ${url}`, markdown);
    },
  },
  {
    name: 'compare',
    title: 'Compare processes',
    description:
      'Puts two to four processes side by side: what each is, origin, what it solves and does not, fit, strengths and weaknesses, ' +
      'changes with AI, relations and sources.',
    inputSchema: object({ ids: { type: 'array', items: PROCESS_ID, minItems: 2, maxItems: 4, description: 'Two to four processes.' } }, ['ids']),
    outputSchema: output({ processes: list, pages: list }),
    async run(env, catalog, { ids }) {
      const found = ids.map((id) => findProcess(catalog, id));
      const chosen = new Set(found.map((p) => p.id));
      if (chosen.size !== found.length) throw new ToolInputError('"ids" names the same process twice');
      const index = await loadChooseIndex(env);
      const problemTitle = (id) => catalog.problems.find((p) => p.id === id)?.title ?? id;
      const titled = (statements) => statements.map((s) => ({ ...s, problemTitle: problemTitle(s.problem) }));
      const processes = found.map((p) => {
        const statements = index.processes.find((entry) => entry.id === p.id);
        return {
          id: p.id,
          title: p.title,
          url: addressed(catalog, p.path),
          description: p.description,
          kind: p.kind,
          kindName: p.kindName,
          layer: p.layer,
          layerName: p.layerName,
          origin: p.origin,
          aiEra: p.aiEra,
          solves: titled(statements.solves),
          doesNotSolve: titled(statements.doesNotSolve),
          fit: statements.fit,
          whatPeopleMean: p.whatPeopleMean,
          wordsUsedHere: p.wordsUsedHere,
          whatItSolves: p.whatItSolves,
          whatItDoesNotSolve: p.whatItDoesNotSolve,
          whenItFits: p.whenItFits,
          strengthsAndWeaknesses: p.strengthsAndWeaknesses,
          relations: p.relations.filter((r) => chosen.has(r.id)).map(({ type, label, id, title, note }) => ({ type, label, id, title, note })),
          sources: p.sources,
        };
      });
      const pages = new Map();
      for (const entry of found.flatMap((p) => p.appearsIn)) {
        if (entry.members.filter((member) => chosen.has(member)).length > 1) {
          pages.set(entry.path, { type: entry.type, title: entry.title, url: addressed(catalog, entry.path) });
        }
      }
      const shared = [...pages.values()];
      return structured(catalog, { processes, pages: shared }, text.comparison(processes, shared));
    },
  },
  {
    name: 'recommend',
    title: 'Processes for a situation',
    description:
      'Lists processes for a situation, problems or both, each with why and the source, as the chooser on the site does; no score. ' +
      'Those that strain under an answer are listed under "near". Give only the answers you know. Get problem ids from get_problem without an id.',
    inputSchema: object({
      answers: { ...ANSWERS, description: 'What the work is like.' },
      problems: { type: 'array', items: printable(100, 'A problem id.'), maxItems: 20, uniqueItems: true, description: 'Ids of what is going wrong.' },
      limit: whole(1, 20, 'Most processes in each of the two lists. Defaults to 5.'),
      offset: OFFSET,
    }),
    outputSchema: output({
      answers: { type: 'object' },
      problems: { type: 'array', items: string },
      candidateCount: integer,
      nearCount: integer,
      offset: integer,
      candidates: list,
      near: list,
      unmatched: { type: 'array', items: string },
      ignored: list,
      chooserUrl: string,
    }),
    async run(env, catalog, { answers = {}, problems = [], limit = 5, offset = 0 }) {
      const index = await loadChooseIndex(env);
      const titles = new Map(index.problems.map((p) => [p.id, p.title]));
      const unknown = problems.filter((id) => !titles.has(id));
      if (unknown.length) {
        throw new ToolInputError(`unknown problem ids: ${unknown.map((id) => `"${echo(id)}"`).join(', ')}; call get_problem without an id to list them`);
      }
      const result = recommend(index, { answers, problems });
      const shown = (candidates) => page(candidates, { offset, limit }).map((c) => ({ ...c, url: addressed(catalog, c.path) }));
      const chooser = new URL('/choose/', catalog.site);
      for (const [axis, value] of Object.entries(result.answers)) chooser.searchParams.set(axis, value);
      for (const id of result.problems) chooser.searchParams.append('problem', id);
      const data = {
        answers: result.answers,
        problems: result.problems,
        candidateCount: result.candidates.length,
        nearCount: result.near.length,
        offset,
        candidates: shown(result.candidates),
        near: shown(result.near),
        unmatched: result.unmatched,
        ignored: result.ignored,
        chooserUrl: chooser.href,
      };
      return structured(catalog, data, text.recommendation(data, (id) => titles.get(id)));
    },
  },
  {
    name: 'get_starter_kit',
    title: 'Get a starter kit',
    description:
      'Returns the starter kit of a process (first day, first two weeks, template files), or says there is none and ' +
      'returns how to adopt it.',
    inputSchema: object({ id: printable(200, 'A process (id, name or page address), or the id of a starter kit.') }, ['id']),
    outputSchema: output({ id: string, title: string, url: string, available: { type: 'boolean' }, markdown: string, files: list }),
    async run(env, catalog, { id }) {
      const kit = catalog.kits.find((k) => k.id === id);
      const found = kit ? findProcess(catalog, kit.process) : findProcess(catalog, id);
      const url = addressed(catalog, found.path);
      if (found.kit.status === 'available') {
        const page = catalog.kits.find((k) => k.id === found.kit.id);
        const files = await Promise.all(
          found.kit.files.map(async (name) => {
            const path = `/start/${page.id}/${name}`;
            return { name, url: addressed(catalog, path), text: await loadFile(env, path) };
          }),
        );
        const parent = found.kit.via && catalog.processes.find((p) => p.id === found.kit.via).title;
        const shared = parent ? `${found.title} is started as part of ${parent}; what follows is the starter kit of ${parent}.\n` : '';
        const head = `${shared}Starter kit for ${found.title}: ${addressed(catalog, page.path)}\nProcess page: ${url}`;
        const kitPage = await markdownOf(env, catalog, `/start/${page.id}.md`);
        return documents(
          catalog,
          { id: found.id, title: found.title, url, available: true, markdown: `${head}\n\n${kitPage}`, files },
          head,
          kitPage,
          ...files.map((file) => `File "${file.name}" (${file.url}):\n\n${file.text}`),
        );
      }
      const why =
        found.kit.status === 'not-applicable'
          ? `There is no starter kit for ${found.title}: ${found.kit.reason}`
          : `There is no starter kit for ${found.title} yet.`;
      const adopt = found.howToAdopt
        ? `## How to adopt it\n\n${found.howToAdopt}\n\nSources of the page:\n${text.sourceLines(found.sources)}`
        : 'Its page has no "How to adopt it" part.';
      const head = `${why}\nProcess page: ${url}`;
      const data = { id: found.id, title: found.title, url, available: false, markdown: `${head}\n\n${adopt}`, files: [] };
      return documents(catalog, data, head, adopt);
    },
  },
  {
    name: 'get_relations',
    title: 'Relations of a process',
    description:
      'Lists how one process relates to others, with a sentence each, and the comparison, combination and tool pages it appears on.',
    inputSchema: object({ id: PROCESS_ID }, ['id']),
    outputSchema: output({ id: string, title: string, url: string, relations: list, pages: list, sources: list }),
    async run(env, catalog, { id }) {
      const found = findProcess(catalog, id);
      const data = {
        id: found.id,
        title: found.title,
        url: addressed(catalog, found.path),
        relations: found.relations.map(({ path, ...relation }) => ({ ...relation, ...(path ? { url: addressed(catalog, path) } : {}) })),
        pages: found.appearsIn.map(({ type, title, path }) => ({ type, title, url: addressed(catalog, path) })),
        sources: found.sources,
      };
      return structured(catalog, data, text.relations(data));
    },
  },
];

export const TOOLS = TOOL_LIST.map(({ run, ...tool }) => ({ ...tool, annotations: ANNOTATIONS }));

const byteLength = (value) => new TextEncoder().encode(JSON.stringify(value)).length;

export async function callTool(env, name, rawArgs, { responseBytes }) {
  const tool = TOOL_LIST.find((t) => t.name === name);
  if (!tool) return null;
  let result;
  try {
    const args = validateArguments(tool.inputSchema, rawArgs);
    result = await tool.run(env, await loadCatalog(env), args);
  } catch (error) {
    if (error instanceof ToolInputError) return toolError(`Invalid arguments for ${name}: ${error.message}.`);
    throw error;
  }
  if (byteLength(result) <= responseBytes) return result;
  return toolError('The answer is too large to send. Ask for less: a smaller "limit", fewer "ids" or a narrower filter.');
}
