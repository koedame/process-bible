import { existsSync } from 'node:fs';
import { join, posix } from 'node:path';
import { figureProblems, figureYears, YEARS } from './figures.js';
import { generated, INCLUSION_PAGE, isProcessListSwallowed, PROCESS_LISTS, sourceLine, sourcesSection, withoutProcessList } from './generate.js';
import { loadBundle, readText } from './load.js';
import { FOOTNOTE_REF, parseBody, parseTree } from './markdown.js';
import * as schema from './schema.js';
import { countWords, loadStyle, sentences, styleProblems } from './style.js';

const MIN_ALT_WORDS = 5;
const MIN_RESTATEMENT_WORDS = 15;

const COURSE_FILE = /\/(~[a-z]{2,4}-?\d{3,}|~[A-Z]{3,}\d{2}|cs\d{3,}|[Cc]ourses?|[Ll]ectures?|[Tt]eaching|[Dd]ispense[^/]*)\/.*\.(pdf|docx?|pptx?)$/;

const isText = (value) => typeof value === 'string' && value.trim() !== '';
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isDate = (value) => isText(value) && /^\d{4}-\d{2}-\d{2}$/.test(value) && new Date(`${value}T00:00:00Z`).toJSON()?.startsWith(value);
const oneOf = (values) => `use one of: ${values.join(', ')}`;
const MARKDOWN_MARKUP = /\*\*|`|\[[^\]]*\]\([^)]*\)|\[\^/;
const RESEARCH_NOTE = /\([^()]*\b(?:not read|we read|catalogue record)\b[^()]*\)\s*$/i;

export function checkBundle(bundleDir, { catalog, leftOut, strict = false, style = loadStyle() }) {
  const findings = [];
  const add = (rel, line, code, message) => findings.push({ path: `en/${rel}`, line, code, message });
  const bundle = loadBundle(bundleDir);
  if (!existsSync(bundle.root)) {
    add('', 1, 'missing-bundle', `create ${bundle.root}.`);
    return { findings, pages: 0 };
  }

  const ids = (dir) => new Set(bundle.pages.filter((p) => p.dir === dir).map((p) => p.id));
  const context = {
    add,
    bundle,
    catalog,
    strict,
    style,
    processes: ids('processes'),
    problems: ids('problems'),
    kits: new Map(bundle.pages.filter((p) => p.dir === 'start').map((p) => [p.id, p])),
    processSources: new Set(bundle.pages.filter((p) => p.dir === 'processes').flatMap((p) => [p.data?.['x-pb-sources'] ?? []].flat()).map((s) => s?.url)),
    usedFigures: new Set(),
  };

  for (const stray of bundle.strays) {
    add(stray, 1, 'misplaced-file', `pages go in one of ${Object.keys(schema.TYPES).join('/, ')}/ (templates in start/<id>/); move or delete this.`);
  }
  for (const page of bundle.pages) checkPage(page, context);
  checkRelations(context);
  if (strict) checkProblemsReferenced(context);
  for (const rel of bundle.figures) {
    if (!context.usedFigures.has(rel)) add(rel, 1, 'unused-figure', 'no page shows this figure; add ![description](file.svg) to its page or delete the file.');
  }
  for (const { name, into } of leftOut?.folded ?? []) {
    if (!bundle.pages.some((p) => `${p.dir}/${p.id}` === into)) {
      add(INCLUSION_PAGE, 1, 'unknown-covering-page', `"${name}" in tools/catalog.json is covered on "${into}", which has no page; name one as processes/<id> or tools/<id>.`);
    }
  }
  for (const [rel, content] of generated(bundle.pages, leftOut)) {
    const path = join(bundle.root, rel);
    if (!existsSync(path) || readText(path) !== content) add(rel, 1, 'stale-generated', 'run `node tools/build-index`; this file is derived from the pages.');
  }
  findings.sort((a, b) => a.path.localeCompare(b.path) || a.line - b.line || a.code.localeCompare(b.code));
  return { findings, pages: bundle.pages.length };
}

function checkPage(page, context) {
  const add = (line, code, message) => context.add(page.rel, line, code, message);
  if (!schema.ID_PATTERN.test(page.id)) add(1, 'bad-file-name', 'name the file in lower-case words joined by hyphens, for example git-flow.md.');
  if (page.error) return add(1, 'bad-frontmatter', `fix the YAML: ${page.error}`);
  if (!page.data) return add(1, 'missing-frontmatter', 'start the file with a --- frontmatter block.');

  const spec = schema.TYPES[page.dir];
  const front = frontmatterContext(page, context);
  for (const key of schema.requiredKeys(spec)) {
    if (page.data[key] === undefined || page.data[key] === null) add(1, 'missing-key', `add "${key}" to the frontmatter.`);
  }
  const allowed = schema.allowedKeys(spec);
  for (const key of Object.keys(page.data)) {
    if (!allowed.includes(key)) front.bad([key], 'unknown-key', `"${key}" is not a key of a ${spec.type} page; fix the spelling or remove it (allowed: ${allowed.join(', ')}).`);
  }
  if (page.data.type !== undefined && page.data.type !== spec.type) front.bad(['type'], 'bad-type', `pages in ${page.dir}/ have "type: ${spec.type}".`);
  if (page.data['x-pb-id'] !== undefined && page.data['x-pb-id'] !== page.id) front.bad(['x-pb-id'], 'bad-id', `set "x-pb-id: ${page.id}" to match the file name.`);
  if (front.text(['title'])) front.styled(['title']);
  front.prose(['description']);
  front.date(['x-pb-reviewed']);
  checkPlainText(front, page.data);
  const sources = checkSources(page, spec, front);
  checkTypeKeys(page, context, front, sources);
  checkBody(page, spec, context, front, sources);
}

function checkPlainText(front, value, path = []) {
  if (typeof value === 'string') {
    if (path.at(-1) !== 'url' && MARKDOWN_MARKUP.test(value)) {
      front.bad(path, 'markdown-in-frontmatter', `${front.label(path)}: frontmatter is shown as plain text; remove the Markdown marks.`);
    }
  } else if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) checkPlainText(front, child, [...path, Array.isArray(value) ? Number(key) : key]);
  }
}

function frontmatterContext(page, context) {
  const get = (path) => path.reduce((node, step) => node?.[step], page.data);
  const own = (value) => (isText(value) || typeof value === 'number' ? String(value) : JSON.stringify(value));
  const label = (path) => path.map((step) => (typeof step === 'number' ? `[${step}]` : `.${step}`)).join('').slice(1);
  const bad = (path, code, message) => context.add(page.rel, page.lineOf(path), code, message);
  const expect = (path, ok, wanted) => {
    const value = get(path);
    if (value === undefined || value === null) {
      if (path.length > 1) bad(path, 'missing-key', `add "${label(path)}": ${wanted}.`);
      return false;
    }
    if (ok(value)) return true;
    bad(path, 'bad-value', `"${label(path)}: ${own(value)}" is not valid; ${wanted}.`);
    return false;
  };
  const styled = (path) => {
    for (const p of styleProblems(get(path), context.style)) bad(path, p.code, `${label(path)}: ${p.message}`);
  };
  return {
    bad,
    label,
    get,
    expect,
    styled,
    text: (path) => expect(path, isText, 'write a non-empty string'),
    prose: (path) => expect(path, isText, 'write one sentence') && styled(path),
    choice: (path, values) => expect(path, (v) => values.includes(v), oneOf(values)),
    date: (path) => expect(path, isDate, 'write a date as YYYY-MM-DD'),
    list: (path, { min = 0, of = 'items' } = {}) => {
      if (!expect(path, (v) => Array.isArray(v) && v.length >= min, `write a list${min ? ` of at least ${min} ${of}` : ''}`)) return [];
      return get(path).map((_, i) => i);
    },
    map: (path) => expect(path, isObject, 'write a mapping'),
  };
}

const PLAIN_URL = /^[A-Za-z0-9._~:/?#=&%+,-]+$/;

function linkedFrom(markdown) {
  const addresses = [];
  const walk = (node) => {
    if (node.type === 'link' || node.type === 'image') addresses.push(node.url);
    node.children?.forEach(walk);
  };
  walk(parseTree(markdown));
  return addresses;
}

function checkVendorLinks(page, source, at, front) {
  for (const key of ['title', 'author']) {
    if (/[[\]]/.test([source[key]].flat().join(' '))) front.bad(at(key), 'not-vendor', `a tool page source cannot have square brackets in its ${key}; they can turn into a link to another site.`);
  }
  const sites = (schema.TOOL_SOURCE_HOSTS[page.id] ?? []).map((host) => `https://${host}/`);
  const onSite = (address) => sites.some((site) => address.startsWith(site));
  const outside = [source.url, ...linkedFrom(sourceLine(source))].find((address) => !onSite(address));
  if (outside === undefined && PLAIN_URL.test(source.url)) return;
  front.bad(at('url'), 'not-vendor', `the source line links to ${JSON.stringify(outside ?? source.url)}, which is not a plain https address on a site of this tool's vendor; cite the vendor's documentation, or add the site to TOOL_SOURCE_HOSTS in tools/lib/schema.js.`);
}

function checkSources(page, spec, front) {
  const sources = new Map();
  if (page.data['x-pb-sources'] === undefined) return sources;
  for (const i of front.list(['x-pb-sources'], { min: 1, of: 'source' })) {
    const at = (key) => ['x-pb-sources', i, key];
    if (!front.map(['x-pb-sources', i])) continue;
    const source = front.get(['x-pb-sources', i]);
    if (front.expect(at('key'), (v) => isText(v) && /^[a-z0-9][a-z0-9-]*$/.test(v), 'use lower-case letters, digits and hyphens')) {
      if (sources.has(source.key)) front.bad(at('key'), 'duplicate-source', `the key "${source.key}" is used twice; give each source its own key.`);
      sources.set(source.key, { ...source, line: page.lineOf(['x-pb-sources', i]) });
    }
    if (front.text(at('title')) && RESEARCH_NOTE.test(source.title)) front.bad(at('title'), 'title-note', 'take the note out of the title and say in the citing sentence which part of the source was read.');
    front.expect(at('author'), (v) => isText(v) || (Array.isArray(v) && v.length > 0 && v.every(isText)), 'write the author, or a list of authors');
    front.expect(at('year'), (v) => Number.isInteger(v) || v === 'n.d.', 'write the year of publication as a number, or n.d.');
    front.expect(at('url'), (v) => isText(v) && /^https?:\/\/\S+$/.test(v), 'write the http(s) address you opened');
    if (isText(source.url) && COURSE_FILE.test(source.url)) front.bad(at('url'), 'course-copy', 'this is a file in a course folder; cite the publisher, the author\'s own page or an institutional repository.');
    front.choice(at('kind'), schema.SOURCE_KINDS);
    front.date(at('accessed'));
    if (spec.primaryOnly && source.kind && source.kind !== 'primary') front.bad(at('kind'), 'not-primary', `${spec.type} pages cite the vendor's own documentation only (kind: primary).`);
    if (page.dir === 'tools' && isText(source.url)) checkVendorLinks(page, source, at, front);
  }
  return sources;
}

function sourceRef(front, path, sources) {
  if (!front.text(path)) return;
  const key = front.get(path);
  if (!sources.has(key)) front.bad(path, 'unknown-source', `"${key}" is not in x-pb-sources; add the source there or fix the key.`);
}

function processRef(front, path, context) {
  if (!front.text(path)) return;
  const id = front.get(path);
  if (context.processes.has(id)) return;
  if (!context.catalog.has(id)) front.bad(path, 'unknown-process', `there is no process "${id}": not a page in processes/ and not an id in tools/catalog.json.`);
  else if (context.strict) front.bad(path, 'unwritten-process', `"${id}" has no page yet; write processes/${id}.md before publishing.`);
}

function evidenceFields(front, base, sources) {
  front.choice([...base, 'evidence'], schema.EVIDENCE);
  const evidence = front.get([...base, 'evidence']);
  const key = front.get([...base, 'source']);
  if (key !== undefined || (evidence && evidence !== 'reading')) sourceRef(front, [...base, 'source'], sources);
  if (evidence === 'origin' && sources.get(key) && sources.get(key).kind !== 'primary') {
    front.bad([...base, 'source'], 'wrong-evidence', `"evidence: origin" needs the proposer's own material (kind: primary); cite it, or use "field".`);
  }
  if (key === undefined) {
    const claim = front.get([...base, 'how']) ?? front.get([...base, 'why']);
    const name = [...sources.values()].flatMap(surnames).find((n) => typeof claim === 'string' && attribution(n).test(claim));
    if (name) front.bad([...base, 'evidence'], 'unsourced-attribution', `the sentence reports what ${name} states and names no source; add "source:" with the key you read it in.`);
  }
}

const surnames = (source) => [source.author ?? []].flat().map((a) => String(a).trim().split(/\s+/).at(-1)).filter((n) => /^\p{Lu}\p{L}+$/u.test(n));

const attribution = (name) => new RegExp(`(?<![\\p{L}])${name} (?:says|reports|writes|argues|teaches|describes|found|mentions)(?![\\p{L}])`, 'u');

function checkTypeKeys(page, context, front, sources) {
  const present = (key) => page.data[key] !== undefined && page.data[key] !== null;

  if (page.dir === 'processes') {
    if (!context.catalog.has(page.id)) front.bad(['x-pb-id'], 'not-in-catalog', `add "${page.id}" to tools/catalog.json, or use the id listed there.`);
    if (present('x-pb-kind')) front.choice(['x-pb-kind'], schema.KINDS);
    if (present('x-pb-layer')) front.choice(['x-pb-layer'], Object.keys(schema.LAYERS));
    if (present('x-pb-aliases')) front.list(['x-pb-aliases']).forEach((i) => front.text(['x-pb-aliases', i]));
    if (present('x-pb-origin') && front.map(['x-pb-origin'])) {
      front.list(['x-pb-origin', 'by'], { min: 1, of: 'name' }).forEach((i) => front.text(['x-pb-origin', 'by', i]));
      front.expect(['x-pb-origin', 'year'], Number.isInteger, 'write the year as a number');
      if (page.data['x-pb-origin']['year-of-account'] !== undefined) {
        front.expect(['x-pb-origin', 'year-of-account'], (v) => v === true, 'write true when the year is that of an account of an older practice, or leave the key out');
      }
      sourceRef(front, ['x-pb-origin', 'source'], sources);
    }
    if (present('x-pb-sources') && sources.size && ![...sources.values()].some((s) => s.kind === 'primary')) {
      front.bad(['x-pb-sources'], 'no-primary-source', 'cite at least one source of the proposer\'s or vendor\'s own (kind: primary).');
    }
    if (present('x-pb-relations')) {
      const seen = new Set();
      for (const i of front.list(['x-pb-relations'])) {
        const at = (key) => ['x-pb-relations', i, key];
        if (!front.map(['x-pb-relations', i])) continue;
        const { to, type } = front.get(['x-pb-relations', i]);
        processRef(front, at('to'), context);
        front.choice(at('type'), schema.RELATION_TYPES);
        front.prose(at('note'));
        const pair = JSON.stringify([to, type]);
        if (to === page.id) front.bad(at('to'), 'self-relation', 'a process cannot relate to itself; remove this entry.');
        if (seen.has(pair)) front.bad(at('to'), 'duplicate-relation', `${pair} is listed twice; remove one.`);
        seen.add(pair);
      }
    }
    const solved = new Set();
    for (const key of ['x-pb-solves', 'x-pb-does-not-solve']) {
      if (!present(key)) continue;
      for (const i of front.list([key], { min: 1, of: 'problem' })) {
        const at = (name) => [key, i, name];
        if (!front.map([key, i])) continue;
        const { problem } = front.get([key, i]);
        if (front.text(at('problem')) && !context.problems.has(problem)) {
          front.bad(at('problem'), 'unknown-problem', `there is no problems/${problem}.md; fix the id or add the problem page.`);
        }
        if (solved.has(problem)) front.bad(at('problem'), 'duplicate-problem', `"${problem}" is listed twice across x-pb-solves and x-pb-does-not-solve; keep one.`);
        solved.add(problem);
        front.prose(at('how'));
        evidenceFields(front, [key, i], sources);
      }
    }
    if (present('x-pb-fit')) {
      for (const i of front.list(['x-pb-fit'], { min: 1, of: 'situation' })) {
        const at = (name) => ['x-pb-fit', i, name];
        if (!front.map(['x-pb-fit', i])) continue;
        if (front.map(at('when'))) {
          const axes = Object.keys(front.get(at('when')));
          if (!axes.length) front.bad(at('when'), 'bad-value', `name an axis: ${Object.keys(schema.AXES).join(', ')}.`);
          for (const axis of axes) {
            if (!Object.hasOwn(schema.AXES, axis)) front.bad([...at('when'), axis], 'bad-value', `"${axis}" is not an axis; ${oneOf(Object.keys(schema.AXES))}.`);
            else front.choice([...at('when'), axis], schema.AXES[axis]);
          }
        }
        front.choice(at('effect'), schema.FIT_EFFECTS);
        front.prose(at('why'));
        evidenceFields(front, ['x-pb-fit', i], sources);
      }
    }
    if (present('x-pb-ai-era') && front.map(['x-pb-ai-era'])) {
      front.choice(['x-pb-ai-era', 'status'], schema.AI_STATUS);
      front.prose(['x-pb-ai-era', 'summary']);
      const { status, source } = page.data['x-pb-ai-era'];
      if (source !== undefined || (status && status !== 'no-change-reported')) sourceRef(front, ['x-pb-ai-era', 'source'], sources);
    }
    if (present('x-pb-kit')) checkKit(page, context, front);
  }

  if (page.dir === 'problems') {
    if (present('x-pb-group')) front.choice(['x-pb-group'], Object.keys(schema.PROBLEM_GROUPS));
    if (present('x-pb-symptoms')) front.list(['x-pb-symptoms'], { min: 1, of: 'symptom' }).forEach((i) => front.prose(['x-pb-symptoms', i]));
  }
  if (schema.TYPES[page.dir].setsProcessesTogether) checkProcessesTogether(page, context, front, sources);
  if (page.dir === 'combine' && present('x-pb-verdict')) front.choice(['x-pb-verdict'], schema.VERDICTS);
  if (page.dir === 'tools' && present('x-pb-implements')) {
    front.list(['x-pb-implements']).forEach((i) => processRef(front, ['x-pb-implements', i], context));
  }
  if (page.dir === 'start' && present('x-pb-process')) processRef(front, ['x-pb-process'], context);
}

function checkProcessesTogether(page, context, front, sources) {
  if (page.data['x-pb-items'] !== undefined) {
    const linked = new Set(parseBody(page.body).links.map(({ url }) => /^\.\.\/processes\/([^/#]+)\.md(?:#|$)/.exec(url)?.[1]));
    for (const i of front.list(['x-pb-items'], { min: 2, of: 'processes' })) {
      const at = ['x-pb-items', i];
      processRef(front, at, context);
      const id = front.get(at);
      if (isText(id) && !linked.has(id)) front.bad(at, 'unlinked-item', `the text never links to "${id}"; link ../processes/${id}.md where the page first names it.`);
    }
  }
  for (const { url, line } of sources.values()) {
    if (isText(url) && !context.processSources.has(url)) {
      context.add(page.rel, line, 'source-not-on-a-process-page', `no process page cites ${url}; copy a source from the pages of the processes, or add it to one of them first.`);
    }
  }
}

function checkKit(page, context, front) {
  const kit = page.data['x-pb-kit'];
  if (kit === 'planned') {
    if (context.strict) front.bad(['x-pb-kit'], 'planned-kit', 'write the starter kit, or give { none: "why" }, before publishing.');
    return;
  }
  const wanted = 'write the id of a page in start/, "planned", { see: "the process whose kit covers this one" } or { none: "why there is nothing to start" }';
  if (isObject(kit)) {
    const keys = Object.keys(kit);
    if (keys.length !== 1 || !['none', 'see'].includes(keys[0])) return front.bad(['x-pb-kit'], 'bad-value', `"x-pb-kit" takes exactly one of "none" or "see"; ${wanted}.`);
    return void (keys[0] === 'see' ? checkSharedKit(page, context, front) : front.prose(['x-pb-kit', 'none']));
  }
  if (!front.expect(['x-pb-kit'], isText, wanted)) return;
  const target = context.kits.get(kit);
  if (!target) front.bad(['x-pb-kit'], 'unknown-kit', `there is no start/${kit}.md; ${wanted}.`);
  else if (target.data && target.data['x-pb-process'] !== page.id) front.bad(['x-pb-kit'], 'kit-mismatch', `start/${kit}.md has a different x-pb-process; point both at each other.`);
}

function checkSharedKit(page, context, front) {
  const at = ['x-pb-kit', 'see'];
  if (!front.text(at)) return;
  const id = front.get(at);
  const wanted = 'point at a process whose x-pb-kit is a kit id or "planned"';
  if (id === page.id) return front.bad(at, 'self-kit', `a process cannot take its kit from itself; ${wanted}.`);
  const parent = context.bundle.pages.find((p) => p.dir === 'processes' && p.id === id);
  if (!parent) return front.bad(at, 'unknown-process', `there is no processes/${id}.md; ${wanted}.`);
  if (!parent.data) return;
  const kit = parent.data['x-pb-kit'];
  if (!isText(kit)) return front.bad(at, 'unshared-kit', `processes/${id}.md has no kit of its own to share; ${wanted}.`);
  const shared = context.kits.get(kit);
  if (!shared) return;
  const link = `processes/${page.id}.md`;
  if (!parseBody(shared.body, shared.bodyLine).links.some(({ url }) => bundlePath(shared.dir, url) === link)) {
    front.bad(at, 'kit-without-link', `start/${kit}.md does not link to this process; put what it needs in that kit, with a link to ../${link}.`);
  }
}

function checkRelations(context) {
  const relations = context.bundle.pages
    .filter((p) => p.dir === 'processes' && Array.isArray(p.data?.['x-pb-relations']))
    .flatMap((p) => p.data['x-pb-relations'].filter(isObject).map((r) => ({ from: p, to: r.to, type: r.type })));
  const connected = new Set(relations.flatMap((r) => [r.from.id, r.to]));
  for (const page of context.bundle.pages) {
    if (page.dir === 'processes' && page.data && !connected.has(page.id)) {
      context.add(page.rel, page.lineOf(['x-pb-relations']), 'no-relation', 'add at least one entry to x-pb-relations; no page relates to this process either.');
    }
  }
  checkRelationOrder(context, relations);
  for (const r of relations) {
    const mirrored = relations.some((o) => o.from.id === r.to && o.to === r.from.id && o.type === r.type);
    if (mirrored && schema.SYMMETRIC_RELATIONS.includes(r.type) && r.from.id > r.to) {
      context.add(r.from.rel, r.from.lineOf(['x-pb-relations']), 'relation-both-ways', `"${r.type}: ${r.to}" is already written on processes/${r.to}.md and is shown both ways; remove it here.`);
    }
  }
}

const RELATION_DIRECTIONS = { 'derived-from': 'lineage', 'reaction-to': 'lineage', 'part-of': 'part-of', implements: 'implements' };
const COMES_AFTER = 'lineage';

function checkRelationOrder(context, relations) {
  const origins = new Map(context.bundle.pages.filter((p) => p.dir === 'processes').map((p) => [p.id, p.data?.['x-pb-origin']]));
  for (const r of relations) {
    const direction = RELATION_DIRECTIONS[r.type];
    if (!direction) continue;
    const report = (code, message) => context.add(r.from.rel, r.from.lineOf(['x-pb-relations']), code, message);
    const own = origins.get(r.from.id);
    const other = origins.get(r.to);
    if (direction === COMES_AFTER && other?.['year-of-account'] !== true && other?.year > own?.year) {
      report('relation-year-order', `this process (${own.year}) is "${r.type}: ${r.to}" (${other.year}), which began later; correct a year or the relation.`);
    }
    if (r.from.id < r.to && relations.some((o) => o.from.id === r.to && o.to === r.from.id && RELATION_DIRECTIONS[o.type] === direction)) {
      report('relation-loop', `"${r.type}: ${r.to}" is contradicted by processes/${r.to}.md, which points back the same way; keep one direction.`);
    }
  }
}

function checkProblemsReferenced(context) {
  const named = new Set(
    context.bundle.pages
      .filter((p) => p.dir === 'processes')
      .flatMap((p) => [p.data?.['x-pb-solves'], p.data?.['x-pb-does-not-solve']].flat())
      .map((entry) => entry?.problem),
  );
  for (const page of context.bundle.pages) {
    if (page.dir === 'problems' && !named.has(page.id)) {
      context.add(page.rel, 1, 'unreferenced-problem', 'no process names this problem in x-pb-solves or x-pb-does-not-solve; link one or delete the page.');
    }
  }
}

function checkBody(page, spec, context, front, sources) {
  const add = (line, code, message) => context.add(page.rel, line, code, message);
  const written = page.dir === 'problems' ? withoutProcessList(page.body) : page.body;
  const body = parseBody(written, page.bodyLine);
  const { headings, blocks } = body;
  if (page.dir === 'problems') {
    if (isProcessListSwallowed(page.body)) {
      add(page.bodyLine, 'unclosed-block', 'close the code block or comment left open before the generated list of processes.');
    }
    for (const h of headings.filter((h) => Object.values(PROCESS_LISTS).includes(h.text))) {
      add(h.line, 'handwritten-process-list', `only build-index writes "## ${h.text}"; delete it, and name this problem in the process page's frontmatter.`);
    }
  }
  checkHeadings(page, spec, headings, blocks, add);
  if (spec.intro && !blocks.some((b) => b.section === null && b.kind === 'paragraph' && b.text !== '')) {
    add(page.bodyLine, 'missing-intro', 'open with a paragraph saying what this is, before the first "##".');
  }
  for (const line of body.html) add(line, 'raw-html', 'use Markdown; HTML tags are not allowed in a page.');
  checkSourcesSection(page, sources, add);

  const cited = new Set();
  for (const block of blocks) {
    const generatedSection = block.section === schema.SOURCES_HEADING;
    if (block.kind === 'footnote') {
      if (!generatedSection) add(block.line, 'handwritten-footnote', 'delete this definition; put the source in x-pb-sources and run `node tools/build-index`.');
      continue;
    }
    if (generatedSection) continue;
    const refs = [...block.text.matchAll(FOOTNOTE_REF)].map(([, key]) => key);
    for (const key of refs) {
      cited.add(key);
      if (!sources.has(key)) add(block.line, 'unknown-source', `[^${key}] is not in x-pb-sources; add the source there or fix the key.`);
    }
    if (needsEvidence(spec, block) && !refs.length && !isOurReading(block)) {
      add(block.line, 'no-evidence', `add a source [^key] to this ${block.kind === 'row' ? 'table row' : block.kind}, or start it with "${schema.OUR_READING}".`);
    }
    if (spec.setsProcessesTogether && block.kind === 'row' && spec.evidence.includes(block.section)) {
      block.cells.slice(1).forEach((cell, i) => {
        if (![...cell.matchAll(FOOTNOTE_REF)].length && !cell.startsWith(schema.OUR_READING)) {
          add(block.line, 'cell-without-evidence', `cell ${i + 2} of the row "${block.cells[0]}" has no evidence of its own; add a source [^key] to it or start it with "${schema.OUR_READING}".`);
        }
      });
    }
    for (const part of block.parts) {
      for (const p of styleProblems(part, context.style, block.text)) add(block.line, p.code, p.message);
    }
    if (block.kind === 'quote' && block.parts.flatMap((part) => sentences(part.replace(FOOTNOTE_REF, '').trim())).length > 1) {
      add(block.line, 'long-quote', 'quote one sentence at most, and say the rest in your own words.');
    }
  }
  for (const h of headings) {
    for (const p of styleProblems(h.text, context.style)) add(h.line, p.code, p.message);
  }
  checkTargets(page, body, context, add);

  for (const key of ['x-pb-origin', 'x-pb-ai-era']) cited.add(page.data[key]?.source);
  for (const key of ['x-pb-solves', 'x-pb-does-not-solve', 'x-pb-fit']) {
    for (const entry of Array.isArray(page.data[key]) ? page.data[key] : []) cited.add(entry?.source);
  }
  for (const [key, source] of sources) {
    if (!cited.has(key)) add(source.line, 'unused-source', `nothing cites "${key}"; cite it with [^${key}] or remove it.`);
  }
  if (spec.figure) checkFigure(page, body, context, add);
}

function statedYears(page) {
  const section = sourcesSection(page);
  const text = section ? page.text.slice(0, section.start) + page.text.slice(section.end) : page.text;
  return new Set(text.replace(/^\s*(?:accessed|x-pb-reviewed):.*$/gm, '').match(YEARS));
}

function checkSourcesSection(page, sources, add) {
  const section = sourcesSection(page);
  const lineAt = (node) => page.bodyLine + node.position.start.line - 1;
  for (const node of section?.handwritten ?? []) {
    add(lineAt(node), 'handwritten-source', `only build-index writes under "## ${schema.SOURCES_HEADING}"; delete this or move it to another section, and put sources in x-pb-sources.`);
  }
  if (!section && sources.size && generated([page]).get(page.rel) === undefined) {
    add(page.bodyLine, 'unclosed-block', 'close the code block or comment left open at the end of the page, so that the sources can be added.');
  }
}

const isOurReading = (block) =>
  (block.kind === 'row' ? block.parts : [block.text]).some((text) => text.startsWith(schema.OUR_READING));

const needsEvidence = (spec, block) => {
  if (!spec.evidence || block.kind === 'header' || block.text === '') return false;
  if (block.section === null) return Boolean(spec.setsProcessesTogether);
  return spec.evidence === 'all' || spec.evidence.includes(block.section);
};

function checkHeadings(page, spec, headings, blocks, add) {
  for (const h of headings.filter((h) => h.level === 1)) add(h.line, 'extra-title', 'delete the "#" heading; the site shows the title from the frontmatter.');
  const sections = headings.filter((h) => h.level === 2);
  if (!spec.headings) return;
  const names = sections.map((h) => h.text);
  for (const name of spec.headings) {
    if (!names.includes(name) && !spec.optionalHeadings?.includes(name)) add(page.bodyLine, 'missing-section', `add "## ${name}" (sections, in order: ${spec.headings.join(' / ')}).`);
  }
  let last = -1;
  const seen = new Set();
  for (const h of sections) {
    const at = spec.headings.indexOf(h.text);
    if (at < 0) add(h.line, 'unexpected-section', `"## ${h.text}" is not a section of a ${spec.type} page; use "###" inside one of: ${spec.headings.join(' / ')}.`);
    else if (seen.has(h.text)) add(h.line, 'duplicate-section', `"## ${h.text}" appears twice; merge the two.`);
    else if (at < last) add(h.line, 'section-order', `move "## ${h.text}" up: the order is ${spec.headings.join(' / ')}.`);
    seen.add(h.text);
    last = Math.max(last, at);
  }
  for (const name of spec.headings) {
    if (name !== schema.SOURCES_HEADING && names.includes(name) && !blocks.some((b) => b.section === name)) {
      add(sections.find((h) => h.text === name).line, 'empty-section', `write at least one paragraph under "## ${name}".`);
    }
  }
}

function checkTargets(page, body, context, add) {
  for (const { url, alt, line } of body.images) {
    if (!/^[a-z0-9-]+\.svg$/.test(url) || (url !== `${page.id}.svg` && !url.startsWith(`${page.id}-`))) {
      add(line, 'bad-figure-name', `name the figure ${page.id}.svg or ${page.id}-<what>.svg and keep it beside the page (got "${url}").`);
    }
    for (const p of styleProblems(alt, context.style)) add(line, p.code, p.message);
  }
  for (const { url, line } of body.links) {
    if (/^(https?:|mailto:|#)/.test(url)) continue;
    if (/^[a-z][a-z0-9+.-]*:/i.test(url)) {
      add(line, 'bad-link', `"${url}" is not a web address or a page; use an http(s) link.`);
      continue;
    }
    const resolved = bundlePath(page.dir, url);
    if (existsSync(join(context.bundle.root, resolved))) continue;
    const planned = /^processes\/([^/]+)\.md$/.exec(resolved)?.[1];
    if (!planned || !context.catalog.has(planned) || context.strict) {
      add(line, 'broken-link', `"${url}" points at en/${resolved}, which does not exist; fix the path or remove the link.`);
    }
  }
}

function bundlePath(dir, url) {
  const clean = url.replace(/[?#].*$/, '');
  return posix.normalize(clean.startsWith('/') ? clean.slice(1) : posix.join(dir, clean));
}

function checkFigure(page, body, context, add) {
  const images = body.images.filter((i) => i.section === schema.FIGURE_HEADING);
  if (!images.length) {
    add(page.bodyLine, 'no-figure', `add a figure under "## ${schema.FIGURE_HEADING}": ![what it shows](${page.id}.svg).`);
  }
  for (const { alt, line } of images) {
    if (countWords(alt) < MIN_ALT_WORDS) add(line, 'no-alt-text', `describe what the figure shows in the alt text, in ${MIN_ALT_WORDS} words or more.`);
  }
  const restated = body.blocks.some((b) => b.section === schema.FIGURE_HEADING && b.kind === 'paragraph' && countWords(b.text) >= MIN_RESTATEMENT_WORDS);
  if (images.length && !restated) {
    add(images[0].line, 'figure-not-restated', `after the figure, say in a paragraph what it shows (${MIN_RESTATEMENT_WORDS} words or more), for readers who cannot see it.`);
  }
  for (const { url, line } of body.images) {
    const rel = `${page.dir}/${url}`;
    if (!context.bundle.figures.includes(rel)) {
      add(line, 'missing-figure', `there is no en/${rel}; draw it or fix the file name.`);
    } else if (!context.usedFigures.has(rel)) {
      context.usedFigures.add(rel);
      const svg = readText(join(context.bundle.root, rel));
      for (const message of figureProblems(svg)) context.add(rel, 1, 'bad-figure', message);
      const stated = statedYears(page);
      for (const year of figureYears(svg)) {
        if (!stated.has(year)) context.add(rel, 1, 'figure-year-not-on-page', `the figure draws ${year}, which the page does not state; say it on the page with its source, or take it off the figure.`);
      }
    }
  }
}
