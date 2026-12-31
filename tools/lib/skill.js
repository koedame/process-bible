import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, posix, relative, sep } from 'node:path';
import { parse } from 'yaml';
import { INCLUSION_PAGE, LEFT_OUT_LISTS, sourceLine, withSources } from './generate.js';
import { loadBundle, membersOf, parsePage, readText } from './load.js';
import { FOOTNOTE_REF, isComment, parseTree } from './markdown.js';
import { pluginProblems } from './plugin.js';
import { AXES, ID_PATTERN, LAYERS, PROBLEM_GROUPS, withTemplateLicense } from './schema.js';

export const SKILL_NAME = 'process-bible';
export const hasSkill = (skillDir) => existsSync(join(skillDir, 'SKILL.md'));

const CATALOG = 'references/catalog';
const SITE = 'https://process-bible.koeda.me';
const ATTRIBUTION = `From [Process Bible](${SITE}) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).`;
const CLAIM_LABEL = { origin: "the proposer's own material", field: 'a study or report' };
const CARD_SECTIONS = ['What people mean by it', 'Words used here', 'What it solves', 'What it does not solve', 'When it fits, when it strains', 'Strengths and weaknesses', 'How to adopt it', 'How it goes wrong'];
const OVER_PROCESSES = [
  { dir: 'compare', heading: 'Comparisons', name: 'Comparison' },
  { dir: 'combine', heading: 'Combinations', name: 'Combination' },
  { dir: 'tools', heading: 'Tools', name: 'Tool' },
];
const VERDICT_WORDS = { 'works-together': 'work together', clashes: 'pull against each other' };

const oneLine = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
const asList = (value) => (Array.isArray(value) ? value : value ? [value] : []);
const entries = (value) => asList(value).filter((v) => v && typeof v === 'object');
const byTitle = (a, b) => oneLine(a.data.title).localeCompare(oneLine(b.data.title), 'en') || a.id.localeCompare(b.id);
const stripRefs = (text) => text.replace(new RegExp(`\\s*${FOOTNOTE_REF.source}`, 'g'), '');
const sentence = (value) => stripRefs(oneLine(value)).replace(/([^.!?"”])$/, '$1.');
const document = (blocks) => `${blocks.filter(Boolean).join('\n\n')}\n`;
const ids = (list) => (list.length ? list.map((id) => `\`${id}\``).join(', ') : 'none recorded');

const nodesOfType = (markdown, types) => {
  const found = [];
  const walk = (node) => {
    if (types.includes(node.type)) found.push(node);
    else node.children?.forEach(walk);
  };
  walk(parseTree(markdown));
  return found;
};

const definitionsOf = (markdown) => new Map(nodesOfType(markdown, ['definition']).map((d) => [d.identifier, d.url]));

const replaceNodes = (markdown, nodes, change) =>
  [...nodes].reverse().reduce((text, node) => {
    const { offset: start } = node.position.start;
    const { offset: end } = node.position.end;
    const changed = change(node, text.slice(start, end));
    return text.slice(0, start) + changed + text.slice(end);
  }, markdown);

const dropComments = (markdown) => replaceNodes(markdown, nodesOfType(markdown, ['html']).filter(isComment), () => '').replace(/\n{3,}/g, '\n\n');

const labelOf = (node, text) => {
  if (node.alt !== undefined && node.alt !== null) return node.alt;
  const [first, last] = [node.children[0], node.children.at(-1)];
  return first ? text.slice(first.position.start.offset, last.position.end.offset) : '';
};

function relink(markdown, fromDir, toRel, pages, defined) {
  const target = (url) => {
    if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('#')) return url;
    const [path, anchor] = url.split('#');
    const at = posix.normalize(path.startsWith('/') ? path.slice(1) : posix.join(fromDir, path));
    const local = pages.local.get(at);
    const suffix = anchor ? `#${anchor}` : '';
    if (local) return `${posix.relative(posix.dirname(toRel), local)}${local.includes('#') ? '' : suffix}`;
    const [section, file] = at.split('/');
    if (section === 'guides' || file === 'index.md' || !at.endsWith('.md')) return null;
    return `${SITE}/${at}${suffix}`;
  };
  const known = [...defined].map(([id, url]) => `[${id}]: <${url}>`).join('\n');
  const found = nodesOfType(`${markdown}\n\n${known}`, ['link', 'image', 'linkReference', 'imageReference', 'definition'])
    .filter((node) => node.position.end.offset <= markdown.length);
  return replaceNodes(markdown, found, (node, source) => {
    if (node.type === 'definition') return '';
    const image = node.type === 'image' || node.type === 'imageReference';
    const inline = node.type === 'link' || node.type === 'image';
    const address = inline ? node.url : defined.get(node.identifier);
    const url = target(address);
    if (inline && url === address) return source;
    const label = labelOf(node, markdown);
    if (url === null || (image && url !== address)) return label;
    return `${image ? '!' : ''}[${label}](${url})`;
  }).trim();
}

function sectionOf(page, heading) {
  const nodes = parseTree(page.body).children;
  const isHeading = (node) => node.type === 'heading' && node.depth <= 2;
  const at = nodes.findIndex((node) => isHeading(node) && node.children.map((c) => c.value ?? '').join('') === heading);
  if (at < 0) return '';
  const next = nodes.slice(at + 1).find(isHeading);
  return page.body.slice(nodes[at].position.end.offset, next ? next.position.start.offset : page.body.length).trim();
}

const label = (item) => {
  const cite = item.source ? `[^${item.source}]` : '';
  if (item.evidence === 'reading') return (text) => `**Our reading:** ${text}${cite}`;
  return (text) => `${text} (${CLAIM_LABEL[item.evidence] ?? 'source'})${cite}`;
};

const claimsOf = (items, subject, text) => entries(items).map((item) => `* ${subject(item)}: ${label(item)(sentence(item[text]))}`);

const situationOf = (item) => Object.entries(item.when ?? {}).map(([axis, value]) => `\`${axis}=${value}\``).join(' and ');

const titled = (heading, lines) => `## ${heading}\n\n${lines.length ? lines.join('\n') : 'The page records none.'}`;

function relationLines(page, context) {
  const link = (id) => {
    const other = context.processes.get(id);
    return other ? `[${oneLine(other.data.title)}](${id}.md)` : `${context.names.get(id) ?? id} (no page yet)`;
  };
  const own = entries(page.data['x-pb-relations']).map((r) => `* this ${r.type} ${link(r.to)}: ${sentence(r.note)}`);
  const incoming = [...context.processes.values()].flatMap((other) =>
    entries(other.data['x-pb-relations'])
      .filter((r) => r.to === page.id)
      .map((r) => `* ${link(other.id)} ${r.type} this: ${sentence(r.note)}`),
  );
  return [...own, ...incoming];
}

const writtenKit = (kit, context, rel) => {
  const written = context.kits.get(kit);
  return written && `[${oneLine(written.data.title)}](${posix.relative(posix.dirname(rel), `${CATALOG}/kits/${kit}.md`)})`;
};

const kitIdOf = (page, context) => {
  const kit = page.data['x-pb-kit'];
  return kit?.see ? context.processes.get(kit.see)?.data['x-pb-kit'] : kit;
};

function kitLine(page, context, rel) {
  const kit = page.data['x-pb-kit'];
  if (typeof kit !== 'string' && !kit?.see) return `nothing to start: ${sentence(kit?.none)}`;
  const link = writtenKit(kitIdOf(page, context), context, rel);
  if (!kit.see) return link ?? 'none yet; start from "How to adopt it" below';
  const parent = context.processes.get(kit.see);
  const name = parent ? `[${oneLine(parent.data.title)}](${kit.see}.md)` : `\`${kit.see}\``;
  return link ? `part of ${name}: ${link}` : `part of ${name}, which has none yet; start from "How to adopt it" below`;
}

const fileOf = (page) => `${CATALOG}/${page.dir}/${page.id}.md`;

const naming = (context, id) =>
  OVER_PROCESSES.flatMap(({ dir, name }) => context.over[dir].filter((page) => membersOf(page).includes(id)).map((page) => ({ name, page })));

const pageBody = (page, rel, context) => {
  const body = dropComments(withSources(page).slice(page.text.length - page.body.length)).trim();
  return relink(body, page.dir, rel, context, definitionsOf(body));
};

function overFile(page, context) {
  const rel = fileOf(page);
  const verdict = VERDICT_WORDS[page.data['x-pb-verdict']];
  return [
    rel,
    document([
      `# ${oneLine(page.data.title)}`,
      oneLine(page.data.description),
      `This page as Markdown: ${SITE}/${page.dir}/${page.id}.md`,
      verdict && `These ${verdict}.`,
      pageBody(page, rel, context),
      ATTRIBUTION,
    ]),
  ];
}

function togetherList(context) {
  const line = (page) => {
    const members = membersOf(page).map((id) => `\`${id}\``).join(', ');
    const facts = [members, VERDICT_WORDS[page.data['x-pb-verdict']]].filter(Boolean).join('; ');
    return `* [${oneLine(page.data.title)}](${page.dir}/${page.id}.md)${facts ? ` (${facts})` : ''}: ${oneLine(page.data.description)}`;
  };
  return document([
    '# Comparisons, combinations and tools',
    'The pages that set several processes side by side, say which work together, and say how a management tool shapes a process. The ids in brackets are the processes on the page. A set of processes with no page here has no comparison in the catalog.',
    ...OVER_PROCESSES.map(({ dir, heading }) => `## ${heading}\n\n${context.over[dir].map(line).join('\n') || 'none'}`),
    ATTRIBUTION,
  ]);
}

function leftOutList(context) {
  const section = (heading) => {
    const text = context.inclusion ? dropComments(sectionOf(context.inclusion, heading)).trim() : '';
    return `## ${heading}\n\n${text ? relink(text, 'guides', `${CATALOG}/left-out.md`, context, new Map()) : 'none'}`;
  };
  return document([
    '# Left out of the catalog',
    'Candidates that have no page of their own, with the reason. The watch list has not been shown to meet the criteria; "Not included" was ruled out. A candidate covered on another page may not be named on that page.',
    ...Object.values(LEFT_OUT_LISTS).map(section),
    `The criteria and these lists on the site: ${SITE}/about/`,
    ATTRIBUTION,
  ]);
}

function card(page, context) {
  const rel = `${CATALOG}/processes/${page.id}.md`;
  const data = page.data;
  const aliases = asList(data['x-pb-aliases']).map(oneLine);
  const origin = data['x-pb-origin'] ?? {};
  const ai = data['x-pb-ai-era'] ?? {};
  const weighed = claimsOf(data['x-pb-fit'], (f) => `${f.effect === 'fits' ? 'Fits' : 'Strains'} ${situationOf(f)}`, 'why');
  const problem = (item) => `\`${item.problem}\``;
  const facts = [
    `* This page as Markdown: ${SITE}/processes/${page.id}.md`,
    `* Origin: ${asList(origin.by).map(oneLine).join(', ')}, ${origin.year}`,
    `* Starter kit: ${kitLine(page, context, rel)}`,
    `* With AI (${ai.status}): ${sentence(ai.summary)}${ai.source ? `[^${ai.source}]` : ''}`,
  ];
  const together = naming(context, page.id).map(({ name, page: found }) => `* ${name}: [${oneLine(found.data.title)}](../${found.dir}/${found.id}.md)`);
  const sections = CARD_SECTIONS.map((heading) => {
    const text = sectionOf(page, heading);
    return text && `## ${heading}\n\n${relink(text, 'processes', rel, context, definitionsOf(page.body))}`;
  });
  const body = document([
    `# ${oneLine(data.title)}`,
    `\`${page.id}\` · ${data['x-pb-kind']} · ${LAYERS[data['x-pb-layer']] ?? data['x-pb-layer']}${aliases.length ? ` · also called ${aliases.join(', ')}` : ''}`,
    oneLine(data.description),
    facts.join('\n'),
    ...sections,
    titled('Problems it addresses', claimsOf(data['x-pb-solves'], problem, 'how')),
    titled('Problems it is named as not solving', claimsOf(data['x-pb-does-not-solve'], problem, 'how')),
    weighed.length && titled('The rows the chooser weighs', weighed),
    titled('Relations', relationLines(page, context)),
    `## Comparisons, combinations and tools\n\n${together.join('\n') || 'The catalog has none that names it.'}`,
  ]);
  const cited = new Set([...body.matchAll(/\[\^([^\]\s]+)\]/g)].map(([, key]) => key));
  const sources = entries(data['x-pb-sources']).filter((s) => cited.has(s.key));
  return [rel, document([body.trimEnd(), '## Sources', ...sources.map(sourceLine), ATTRIBUTION])];
}

function processList(context) {
  const line = (page) => {
    const aliases = asList(page.data['x-pb-aliases']).map(oneLine);
    const see = page.data['x-pb-kit']?.see;
    const kit = context.kits.has(kitIdOf(page, context)) && (see ? `starter kit as part of \`${see}\`` : 'starter kit');
    const facts = [page.data['x-pb-kind'], aliases.length && `also called ${aliases.join(', ')}`, kit];
    return `* [${oneLine(page.data.title)}](processes/${page.id}.md) \`${page.id}\` (${facts.filter(Boolean).join('; ')}): ${oneLine(page.data.description)}`;
  };
  const pages = [...context.processes.values()].sort(byTitle);
  const groups = Object.entries(LAYERS).map(([key, title]) => {
    const members = pages.filter((page) => page.data['x-pb-layer'] === key);
    return members.length ? `## ${title}\n\n${members.map(line).join('\n')}` : '';
  });
  return document([
    '# Every process in the catalog',
    `${pages.length} processes, by the part of the work each one organizes. Each card is in \`processes/<id>.md\`. A name that is not in this list has no page in the catalog.`,
    ...groups,
    ATTRIBUTION,
  ]);
}

function problemList(context) {
  const naming = (key, id) => [...context.processes.values()].sort(byTitle).filter((p) => entries(p.data[key]).some((n) => n.problem === id)).map((p) => p.id);
  const entry = (page) =>
    [
      `### \`${page.id}\`: ${oneLine(page.data.title)}`,
      '',
      oneLine(page.data.description),
      '',
      `- Sounds like: ${asList(page.data['x-pb-symptoms']).map((s) => `"${oneLine(s)}"`).join(' ')}`,
      `- Addressed by: ${ids(naming('x-pb-solves', page.id))}`,
      `- Named as not solving it: ${ids(naming('x-pb-does-not-solve', page.id))}`,
    ].join('\n');
  const groups = Object.entries(PROBLEM_GROUPS).map(([key, title]) => {
    const members = context.problems.filter((p) => p.data['x-pb-group'] === key).sort(byTitle);
    return members.length ? `## ${title}\n\n${members.map(entry).join('\n\n')}` : '';
  });
  return document([
    '# Problems',
    'Situations teams find themselves in. The ids under each one are processes; the card `processes/<id>.md` says how it addresses the problem or why it does not, and from which source.',
    ...groups,
    ATTRIBUTION,
  ]);
}

function situationList(context) {
  const pages = [...context.processes.values()].sort(byTitle);
  const otherConditions = (when, axis) => Object.entries(when).filter(([other]) => other !== axis).map(([other, value]) => `\`${other}=${value}\``);
  const where = (axis, value, effect) => {
    const found = pages.flatMap((p) =>
      entries(p.data['x-pb-fit'])
        .filter((f) => f.effect === effect && f.when?.[axis] === value)
        .map((f) => {
          const others = otherConditions(f.when, axis);
          return `\`${p.id}\`${others.length ? ` (only with ${others.join(' and ')})` : ''}`;
        }),
    );
    return found.length ? [...new Set(found)].join(', ') : 'none recorded';
  };
  const axes = Object.entries(AXES).map(([axis, values]) =>
    [
      `## ${axis}`,
      ...values.map((value) => `### ${axis}=${value}\n\n- Fits: ${where(axis, value, 'fits')}\n- Strains: ${where(axis, value, 'strains')}`),
    ].join('\n\n'),
  );
  return document([
    '# Situations',
    'Which processes the catalog records as fitting or straining in each situation. The reason and its source are in the card `processes/<id>.md`. A process that is not listed under a value has nothing recorded for it, which is not the same as fitting.',
    ...axes,
    ATTRIBUTION,
  ]);
}

const templateNames = (bundleRoot, id) => {
  const dir = join(bundleRoot, 'start', id);
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).filter((e) => e.isFile() && e.name !== '.DS_Store').map((e) => e.name).sort();
};

const isInKitFile = (name) => name.endsWith('.md');
const anchorOf = (heading) => heading.toLowerCase().replace(/[^a-z0-9_ -]/g, '').replaceAll(' ', '-');

const templateHeading = (name) => `File: ${name}`;

const templatePath = (id, name) => (isInKitFile(name) ? `${CATALOG}/kits/${id}.md#${anchorOf(templateHeading(name))}` : `${CATALOG}/kits/${id}/${name}`);

function fenced(text) {
  const inside = [...text.matchAll(/^ {0,3}(`+)/gm)].map(([, run]) => run.length);
  const fence = '`'.repeat(Math.max(2, ...inside) + 1);
  return `${fence}markdown\n${text.replace(/\n$/, '')}\n${fence}`;
}

function templateSection(templates) {
  const inline = templates.filter(([name]) => isInKitFile(name));
  if (!inline.length) return [];
  return [
    '## Template files',
    'Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.',
    ...inline.flatMap(([name, text]) => [`### ${templateHeading(name)}`, fenced(text)]),
  ];
}

function kitFiles(page, context, bundleRoot) {
  const rel = `${CATALOG}/kits/${page.id}.md`;
  const templates = templateNames(bundleRoot, page.id).map((name) => [name, readText(join(bundleRoot, 'start', page.id, name))]);
  const kit = document([
    `# ${oneLine(page.data.title)}`,
    oneLine(page.data.description),
    `This page as Markdown: ${SITE}/start/${page.id}.md`,
    withTemplateLicense(pageBody(page, rel, context)),
    ...templateSection(templates),
    ATTRIBUTION,
  ]);
  const beside = templates.filter(([name]) => !isInKitFile(name)).map(([name, text]) => [templatePath(page.id, name), text]);
  return [[rel, kit], ...beside];
}

export function skillCatalog(bundle, listed) {
  const usable = bundle.pages.filter((p) => p.data && ID_PATTERN.test(p.id));
  const of = (dir) => new Map(usable.filter((p) => p.dir === dir).map((p) => [p.id, p]));
  const processes = of('processes');
  const kits = of('start');
  const over = Object.fromEntries(OVER_PROCESSES.map(({ dir }) => [dir, [...of(dir).values()].sort(byTitle)]));
  const local = new Map([
    ...[...processes.values(), ...Object.values(over).flat()].map((page) => [page.rel, fileOf(page)]),
    ...[...kits.keys()].map((id) => [`start/${id}.md`, `${CATALOG}/kits/${id}.md`]),
  ]);
  for (const id of kits.keys()) {
    for (const name of templateNames(bundle.root, id)) local.set(`start/${id}/${name}`, templatePath(id, name));
  }
  const inclusion = bundle.pages.find((p) => p.rel === INCLUSION_PAGE);
  const context = { processes, kits, over, local, inclusion, problems: [...of('problems').values()], names: new Map(asList(listed?.processes).map((p) => [p.id, p.name])) };
  return new Map([
    [`${CATALOG}/processes.md`, processList(context)],
    [`${CATALOG}/problems.md`, problemList(context)],
    [`${CATALOG}/situations.md`, situationList(context)],
    [`${CATALOG}/together.md`, togetherList(context)],
    [`${CATALOG}/left-out.md`, leftOutList(context)],
    ...[...processes.values()].map((page) => card(page, context)),
    ...Object.values(over).flat().map((page) => overFile(page, context)),
    ...[...kits.values()].flatMap((page) => kitFiles(page, context, bundle.root)),
  ]);
}

const relPath = (skillDir, entry) => relative(skillDir, join(entry.parentPath, entry.name)).split(sep).join('/');

const onDisk = (skillDir) =>
  readdirSync(skillDir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name !== '.DS_Store')
    .map((entry) => relPath(skillDir, entry));

const notPlainFiles = (skillDir) =>
  readdirSync(skillDir, { recursive: true, withFileTypes: true })
    .filter((entry) => !entry.isFile() && !entry.isDirectory())
    .map((entry) => relPath(skillDir, entry));

function assemble(skillDir, bundle, listed) {
  const written = onDisk(skillDir)
    .filter((rel) => !rel.startsWith(`${CATALOG}/`))
    .map((rel) => [rel, readFileSync(join(skillDir, rel))]);
  const built = [...skillCatalog(bundle, listed)].map(([rel, text]) => [rel, Buffer.from(text)]);
  return new Map([...written, ...built].sort(([a], [b]) => (a < b ? -1 : 1)));
}

export function skillFiles(repoDir, listed) {
  return assemble(join(repoDir, 'skills', SKILL_NAME), loadBundle(join(repoDir, 'bundle')), listed);
}

export function writeCatalog(repoDir, listed) {
  const skillDir = join(repoDir, 'skills', SKILL_NAME);
  const catalog = skillCatalog(loadBundle(join(repoDir, 'bundle')), listed);
  rmSync(join(skillDir, CATALOG), { recursive: true, force: true });
  for (const [rel, text] of catalog) {
    mkdirSync(dirname(join(skillDir, rel)), { recursive: true });
    writeFileSync(join(skillDir, rel), text);
  }
  return catalog.size;
}

function staleCatalogFiles(skillDir, files) {
  const inCatalog = (rel) => rel.startsWith(`${CATALOG}/`);
  const committed = new Set(onDisk(skillDir).filter(inCatalog));
  const changed = [...files.keys()].filter((rel) => inCatalog(rel) && !(committed.has(rel) && files.get(rel).equals(readFileSync(join(skillDir, rel)))));
  return [...changed, ...[...committed].filter((rel) => !files.has(rel))].sort();
}

const FRONTMATTER_KEYS = new Set(['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools']);
const MAX_DESCRIPTION = 1024;
const MAX_BODY_LINES = 500;
const MAX_SKILL_BYTES = 5 * 1024 * 1024;
const MAX_SKILL_FILES = 512;

function frontmatterProblems(text) {
  const page = parsePage(text);
  if (!page.data) return ['must start with YAML frontmatter'];
  const { name, description } = page.data;
  return [
    name !== SKILL_NAME && `name must be "${SKILL_NAME}", the name of its directory`,
    (typeof description !== 'string' || !description.trim() || description.length > MAX_DESCRIPTION) && `description must be 1 to ${MAX_DESCRIPTION} characters`,
    ...Object.keys(page.data).filter((key) => !FRONTMATTER_KEYS.has(key)).map((key) => `"${key}" is not a SKILL.md frontmatter key`),
    page.body.split('\n').length > MAX_BODY_LINES && `keep the body under ${MAX_BODY_LINES} lines and move detail to references/`,
  ].filter(Boolean);
}

function brokenLinks(rel, files) {
  const found = [];
  const walk = (node) => {
    if (['link', 'image', 'definition'].includes(node.type) && !/^[a-z][a-z0-9+.-]*:|^#/i.test(node.url)) {
      const path = posix.normalize(posix.join(posix.dirname(rel), node.url.split('#')[0]));
      if (!files.has(path)) found.push(`${node.url} does not exist in the skill`);
    }
    node.children?.forEach(walk);
  };
  walk(parseTree(files.get(rel).toString('utf8')));
  return found;
}

export function checkSkill(repoDir, listed, { maxBytes = MAX_SKILL_BYTES, maxFiles = MAX_SKILL_FILES } = {}) {
  const skillDir = join(repoDir, 'skills', SKILL_NAME);
  const findings = pluginProblems(repoDir, SKILL_NAME);
  const add = (rel, message) => findings.push({ path: `skills/${SKILL_NAME}/${rel}`, message });
  if (!hasSkill(skillDir)) {
    add('SKILL.md', 'missing');
    return { findings, files: 0 };
  }
  const bundle = loadBundle(join(repoDir, 'bundle'));
  const files = assemble(skillDir, bundle, listed);
  for (const message of frontmatterProblems(readText(join(skillDir, 'SKILL.md')))) add('SKILL.md', message);
  if (!files.has('LICENSE') || !files.get('LICENSE').equals(readFileSync(join(repoDir, 'LICENSE')))) {
    add('LICENSE', 'must be the same text as the LICENSE at the root of the repository');
  }
  for (const rel of notPlainFiles(skillDir)) add(rel, 'must be a plain file, not a link; the directory is installed as it is');
  if (!files.has('NOTICE.md')) add('NOTICE.md', 'missing; it says where the catalog text comes from');
  const stale = staleCatalogFiles(skillDir, files);
  if (stale.length) add(stale[0], `differs from what bundle/ gives${stale.length > 1 ? `, and so do ${stale.length - 1} more` : ''}; run ./build-skill and commit ${CATALOG}/`);
  for (const page of bundle.pages.filter((p) => p.dir === 'processes' || OVER_PROCESSES.some(({ dir }) => dir === p.dir))) {
    const file = fileOf(page);
    const what = page.dir === 'processes' ? 'card' : 'file';
    if (!files.has(file)) add(file, `missing; bundle/en/${page.rel} gets no ${what} until check-bundle passes on it`);
  }
  for (const { id } of bundle.pages.filter((p) => p.dir === 'start')) {
    for (const name of templateNames(bundle.root, id).filter(isInKitFile)) {
      if (!readText(join(bundle.root, 'start', id, name)).endsWith('\n')) {
        findings.push({ path: `bundle/en/start/${id}/${name}`, message: 'end the file with a newline, so that the code block in the kit file gives it back unchanged' });
      }
    }
  }
  for (const rel of [...files.keys()].filter((f) => f.endsWith('.md') && !/^references\/catalog\/kits\/[^/]+\//.test(f))) {
    for (const message of brokenLinks(rel, files)) add(rel, message);
  }
  const bytes = [...files.values()].reduce((sum, data) => sum + data.length, 0);
  if (bytes > maxBytes) add('', `${bytes} bytes unpacked, over the limit of ${maxBytes}; move detail out of the cards`);
  if (files.size > maxFiles) add('', `${files.size} files, over the limit of ${maxFiles}; put more of the templates into their kit files`);
  return { findings, files: files.size };
}
