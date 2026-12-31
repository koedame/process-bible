import { parseTree } from '../../../tools/lib/markdown.js';
import { AI_NAMES, helpersOf, layerGroups, oneLine, problemGroups } from './catalog.js';
import { absolute, ABOUT_PARTS, markdownUrl, MORE_SECTIONS, resolveLink, SITE_NAME } from './urls.js';
import { CHOOSE, pageList } from './routes.js';
import { QUESTIONS } from './choose-labels.js';

const LINK = /(!?)\[((?:[^[\]]|\[[^\]]*\])*)\]\(([^()\s]+)\)/g;

function outsideCode(text, change) {
  const ranges = [];
  const collect = (node) => {
    if (node.type === 'code' || node.type === 'inlineCode') ranges.push([node.position.start.offset, node.position.end.offset]);
    node.children?.forEach(collect);
  };
  collect(parseTree(text));
  let masked = '';
  let at = 0;
  ranges.forEach(([start, end], n) => {
    masked += `${text.slice(at, start)}\u0000${n}\u0000`;
    at = end;
  });
  return change(masked + text.slice(at)).replace(/\u0000(\d+)\u0000/g, (whole, n) => text.slice(...ranges[Number(n)]));
}

function withoutComments(text) {
  let rest = text;
  let before;
  do {
    before = rest;
    rest = rest.replace(/<!--[\s\S]*?-->\n*/g, '');
  } while (rest !== before);
  return rest;
}

const relink = (text, dir, data) =>
  withoutComments(text).replace(LINK, (whole, bang, label, href) => {
    const url = resolveLink(href, dir, data, { markdown: true });
    return url ? `${bang}[${label}](${url})` : label;
  });

export const rewrite = (text, dir, data) => outsideCode(text, (prose) => relink(prose, dir, data));

export const pageMarkdown = (page, data) => rewrite(page.text, page.dir, data);

export const indexMarkdown = (dir, text, data) => rewrite(text, dir, data);

const guidePart = (data, id, level) => {
  const guide = data.find('guides', id);
  const body = outsideCode(guide.body, (prose) =>
    relink(prose, 'guides', data)
      .replace(/^# .*\n/gm, '')
      .replace(/^(#{2,6}) /gm, (whole, marks) => `${marks}${'#'.repeat(level - 1)} `)
      .replace(/\[\^([^\]\s]+)\]/g, `[^${id}-$1]`),
  );
  return `${'#'.repeat(level)} ${guide.title}\n\n${body.trim()}\n`;
};

export const guideMarkdown = (data, id) => guidePart(data, id, 1);

export const aboutMarkdown = (data) => `# About ${SITE_NAME}\n\n${ABOUT_PARTS.map(([id]) => guidePart(data, id, 2)).join('\n')}`;

export function aiMarkdown(data) {
  const groups = ['new', 're-evaluated', 'changed'].flatMap((status) => {
    const rows = data.sections.processes.filter((p) => p.data['x-pb-ai-era'].status === status);
    if (!rows.length) return [];
    return [`## ${AI_NAMES[status]}\n\n${rows.map((p) => `* [${p.title}](/processes/${p.id}.md): ${oneLine(p.data['x-pb-ai-era'].summary)}`).join('\n')}\n`];
  });
  return `${guidePart(data, 'ai-era', 1)}\n${groups.join('\n')}`;
}

export function chooseMarkdown(data) {
  const questions = Object.entries(QUESTIONS).map(
    ([axis, question]) => `* ${question.label} (\`${axis}\`): ${Object.entries(question.values).map(([value, text]) => `${text} (\`${value}\`)`).join(', ')}`,
  );
  const problems = problemGroups(data)
    .filter((g) => g.pages.length)
    .map((g) => `### ${g.title}\n\n${g.pages.map((p) => `* [${p.title}](/problems/${p.id}.md) (\`${p.id}\`)`).join('\n')}\n`);
  return [
    `# ${CHOOSE.title}`,
    '',
    CHOOSE.description,
    '',
    'A process is listed when its page says it solves a chosen problem or, with no problem chosen, that it fits an answer. A process whose page says it strains under an answer is set aside. There is no score. The data behind the page is [choose-index.json](/choose-index.json).',
    '',
    '## What is your work like?',
    '',
    ...questions,
    '',
    '## What is going wrong?',
    '',
    ...problems,
  ].join('\n');
}

export function homeMarkdown(data) {
  const problems = problemGroups(data)
    .filter((g) => g.pages.length)
    .map((g) => `### ${g.title}\n\n${g.pages.map((p) => `* [${p.title}](/problems/${p.id}.md): ${p.description} Processes listed: ${helpersOf(data, p.id).length}.`).join('\n')}\n`);
  const layers = layerGroups(data)
    .filter((g) => g.pages.length)
    .map((g) => `### ${g.title}\n\n${g.pages.map((p) => `* [${p.title}](/processes/${p.id}.md): ${p.description}`).join('\n')}\n`);
  return [
    `# ${SITE_NAME}`,
    '',
    data.description,
    '',
    'Each claim cites a public source or says that it is our reading.',
    '',
    '## What is going wrong?',
    '',
    ...problems,
    '## Processes by layer',
    '',
    ...layers,
    ...MORE_SECTIONS.flatMap(([section, title]) =>
      data.sections[section].length ? [`## ${title}`, '', ...data.sections[section].map((p) => `* [${p.title}](/${section}/${p.id}.md): ${p.description}`), ''] : [],
    ),
    '## More',
    '',
    '* [Choose a process for your problem and situation](/choose/index.md)',
    '* [AI era](/ai/index.md)',
    '* [About: what gets in and kinds of evidence](/about/index.md)',
    '* [Use with agents](/for-agents/index.md)',
    '',
  ].join('\n');
}

export function llmsText(data) {
  const pages = pageList(data);
  const line = (page) => `- [${page.title}](${absolute(markdownUrl(page.path.split('#')[0]))}): ${page.description}`;
  const of = (kind) => pages.filter((p) => p.kind === kind);
  const kinds = [
    ['Processes', 'Process'],
    ['Problems', 'Problem'],
    ['Comparisons', 'Comparison'],
    ['Combinations', 'Combination'],
    ['Starter kits', 'Starter Kit'],
    ['Tools', 'Tool'],
    ['Guides', 'Guide'],
  ];
  return [
    `# ${SITE_NAME}`,
    '',
    `> ${data.description}`,
    '',
    'Each claim cites a public source or is marked "Our reading". Every page below is Markdown. Process pages carry structured frontmatter: the problems each one solves and does not solve, its relations and its sources. Text and figures are CC BY 4.0, except the template files of the starter kits, which are MIT.',
    '',
    '## Start here',
    '',
    ...of('Page').map(line),
    ...kinds.flatMap(([title, kind]) => (of(kind).length ? ['', `## ${title}`, '', ...of(kind).map(line)] : [])),
    '',
  ].join('\n');
}
