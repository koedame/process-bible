import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { test } from 'node:test';
import { absolute, SITE_URL } from '../../src/lib/urls.js';

const dist = resolve('dist');
assert.ok(existsSync(dist), 'Run `npm run build` first.');

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]));
const files = walk(dist);
const read = (file) => readFileSync(file, 'utf8');
const named = (file) => `/${relative(dist, file)}`;
const ending = (suffix) => files.filter((file) => file.endsWith(suffix));

const fileFor = (path) => {
  const target = join(dist, decodeURIComponent(path));
  if (path.endsWith('/')) return join(target, 'index.html');
  return existsSync(target) && statSync(target).isDirectory() ? null : target;
};

const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) ids.set(file, new Set([...read(file).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(file);
};

const broken = (link, from) => {
  const url = new URL(link.replaceAll('&amp;', '&'), absolute(named(from).replace(/index\.html$/, '')));
  if (url.origin !== SITE_URL) return null;
  const target = fileFor(url.pathname);
  if (!target || !existsSync(target)) return `${named(from)} -> ${link}`;
  if (url.hash && target.endsWith('.html') && !idsOf(target).has(decodeURIComponent(url.hash.slice(1)))) return `${named(from)} -> ${link} (no such id)`;
  return null;
};

test('when the site is built, every link and asset in every page points at a file that exists', () => {
  const found = ending('.html').flatMap((file) => [...read(file).matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => broken(m[1], file)).filter(Boolean));
  assert.deepEqual(found, []);
});

test('when the site is built, every link in every Markdown version and in llms.txt points at a file that exists', () => {
  const written = (file) => !/^start\/[^/]+\//.test(relative(dist, file));
  const found = [...ending('.md').filter(written), ...ending('llms.txt')].flatMap((file) =>
    [...read(file).matchAll(/\]\(([^()\s]+)\)/g)].map((m) => broken(m[1], file)).filter(Boolean),
  );
  assert.deepEqual(found, []);
});

test('when the site is built, every address in the sitemap and the search index has a page', () => {
  const sitemap = [...read(join(dist, 'sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const index = JSON.parse(read(join(dist, 'search-index.json'))).map((entry) => entry.u);
  assert.deepEqual([...sitemap, ...index].map((link) => broken(link, join(dist, 'index.html'))).filter(Boolean), []);
  assert.equal(sitemap.length, ending('.html').length - 1, 'every page except 404 is in the sitemap');
});

test('when the site is built, every page in the sitemap can be reached by following links from the home page', () => {
  const reached = new Set(['/']);
  for (const path of reached) {
    for (const [, href] of read(fileFor(path)).matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
      const url = new URL(href.replaceAll('&amp;', '&'), absolute(path));
      const target = url.origin === SITE_URL ? fileFor(url.pathname) : null;
      if (target?.endsWith('.html') && existsSync(target)) reached.add(url.pathname);
    }
  }
  const sitemap = [...read(join(dist, 'sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  assert.deepEqual(sitemap.filter((path) => !reached.has(path)), []);
});

test('when a candidate has no page of its own, the search index carries its name and leads to the page that covers it', () => {
  const index = JSON.parse(read(join(dist, 'search-index.json')));
  const found = (name) => index.find((entry) => entry.t === name);
  assert.equal(found('OneFlow').u, '/processes/git-flow/');
  assert.match(found('OneFlow').d, /^Counted under Git Flow\. /);
  assert.equal(found('Linear Method').u, '/about/#what-gets-in');
});

test('when the site is built, no page, stylesheet or script loads anything from another host', () => {
  const offsite = (url) => /^(?:[a-z]+:)?\/\//i.test(url) && !url.startsWith(`${SITE_URL}/`);
  const found = [];
  for (const file of ending('.html')) {
    const html = read(file);
    for (const [, tag, attributes] of html.matchAll(/<(script|img|iframe|source|video|audio|embed|object|link)\b([^>]*)>/gi)) {
      if (tag.toLowerCase() === 'link' && /rel="(?:canonical|alternate)"/i.test(attributes)) continue;
      for (const [, url] of attributes.matchAll(/\s(?:src|href|data|srcset|poster)="([^"]+)"/gi)) if (offsite(url)) found.push(`${named(file)}: ${url}`);
    }
  }
  for (const file of [...ending('.css'), ...ending('.svg')]) {
    for (const [, url] of read(file).matchAll(/(?:url\(\s*['"]?|@import\s+['"]|<image\b[^>]*href=")([^'")]+)/g)) {
      if (offsite(url)) found.push(`${named(file)}: ${url}`);
    }
  }
  for (const file of ending('.js')) if (/https?:\/\//.test(read(file))) found.push(`${named(file)} names a host`);
  assert.deepEqual(found, []);
});

test('when the site is built, no page has styles of its own, which the content security policy would drop', () => {
  assert.deepEqual(ending('.html').filter((file) => /<style\b|\sstyle="/.test(read(file))).map(named), []);
});

test('when the site is built, security.txt is valid for at least sixty more days and at most a year', () => {
  const expires = new Date(/^Expires: (.+)$/m.exec(read(join(dist, '.well-known/security.txt')))[1]);
  const days = (expires - Date.now()) / 86_400_000;
  assert.ok(days > 60 && days <= 366, `expires in ${Math.round(days)} days`);
});

test('when the site is built, the notices name the font that the site serves', () => {
  assert.match(read(join(dist, 'THIRD-PARTY-NOTICES.txt')), /SIL OPEN FONT LICENSE/);
});
