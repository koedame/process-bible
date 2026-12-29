import { posix } from 'node:path';

export const SITE_URL = 'https://process-bible.koeda.me';
export const SITE_NAME = 'Process Bible';
export const REPOSITORY = 'koedame/process-bible';
export const REPOSITORY_URL = `https://github.com/${REPOSITORY}`;

export const INSTALL_IN_CLAUDE_CODE = `claude plugin marketplace add ${REPOSITORY}
claude plugin install koedame@process-bible`;
export const INSTALL_WITH_SKILLS_CLI = `npx skills add ${REPOSITORY}`;

export const absolute = (path) => new URL(path, SITE_URL).href;

export const OPTIONAL_SECTIONS = ['compare', 'combine', 'start', 'tools'];

export const MORE_SECTIONS = [
  ['compare', 'Compare'],
  ['combine', 'Combine'],
  ['start', 'Start one'],
  ['tools', 'Tools'],
];

export const ABOUT_PARTS = [
  ['inclusion', 'what-gets-in'],
  ['evidence', 'kinds-of-evidence'],
  ['updates', 'updates'],
  ['corrections', 'report-an-error'],
  ['trademarks', 'trademarks'],
];

export const GUIDE_ROUTES = {
  ...Object.fromEntries(ABOUT_PARTS.map(([id, anchor]) => [id, `/about/#${anchor}`])),
  privacy: '/privacy/',
  'use-with-agents': '/for-agents/',
  'ai-era': '/ai/',
};

export const UNPUBLISHED_GUIDES = new Set(['authoring', 'authoring-comparisons', 'diagram-grammar']);

export const pageUrl = (dir, id) => (dir === 'guides' ? (GUIDE_ROUTES[id] ?? `/guides/${id}/`) : `/${dir}/${id}/`);

export const markdownUrl = (path) => {
  if (path === '/') return '/index.md';
  if (/^\/(processes|compare|combine|start|tools|guides|problems)\/[^/]+\/$/.test(path)) return `${path.slice(0, -1)}.md`;
  return `${path}index.md`;
};

export function resolveLink(href, dir, catalog, { markdown = false } = {}) {
  if (!href) return null;
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('#') || href.startsWith('/')) return href;
  const [path, anchor] = href.split('#');
  const target = posix.normalize(posix.join(dir, path));
  const suffix = anchor ? `#${anchor}` : '';
  if (target.startsWith('..')) return null;
  if (catalog.figures.has(target) || catalog.templates.has(target)) return `/${target}`;
  const match = /^([a-z]+)\/([^/]+)\.md$/.exec(target);
  if (!match) return null;
  const [, section, id] = match;
  if (id === 'index') {
    if (section === 'guides') return null;
    const listed = section === 'processes' || section === 'problems' || catalog.sections[section]?.length;
    return listed ? `${markdown ? `/${section}/index.md` : `/${section}/`}${suffix}` : null;
  }
  if (!catalog.sections[section]?.some((page) => page.id === id)) return null;
  if (section === 'guides') {
    if (UNPUBLISHED_GUIDES.has(id)) return null;
    const url = pageUrl('guides', id);
    if (!markdown) return url.includes('#') && anchor ? `${url}-${anchor}` : url.includes('#') ? url : `${url}${suffix}`;
    return markdownUrl(url.split('#')[0]);
  }
  const url = pageUrl(section, id);
  return `${markdown ? markdownUrl(url) : url}${suffix}`;
}
