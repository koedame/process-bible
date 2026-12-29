import { readdirSync, readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const paths = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const FIGURES = readdirSync('../bundle/en', { recursive: true })
  .filter((file) => file.endsWith('.svg'))
  .map((file) => `../bundle/en/${file}`)
  .sort();
const MAP_FIGURES = readdirSync('dist/map', { recursive: true })
  .filter((file) => file.endsWith('.svg'))
  .map((file) => `dist/map/${file}`)
  .sort();
const WIDE_FONT = [
  ...['400', '700'].map((weight) => {
    const face = readFileSync(`node_modules/@fontsource/dejavu-sans/files/dejavu-sans-latin-${weight}-normal.woff2`).toString('base64');
    return `@font-face { font-family: Wide; font-weight: ${weight}; src: url(data:font/woff2;base64,${face}) format('woff2'); }`;
  }),
  'text { font-family: Wide; }',
].join('\n');
const CHOSEN = '/choose/?requirements=evolving&release-cadence=continuous&problem=late-integration';
const SAMPLES = ['/', '/choose/', CHOSEN, '/processes/', '/processes/scrum/', '/problems/', '/problems/plan-cannot-change/', '/ai/', '/about/', '/for-agents/', '/privacy/', '/map/', '/no-such-page/'];

function watch(page, baseURL) {
  const seen = { errors: [], elsewhere: [] };
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') seen.errors.push(message.text());
  });
  page.on('pageerror', (error) => seen.errors.push(error.message));
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.protocol !== 'data:' && url.origin !== baseURL) seen.elsewhere.push(request.url());
  });
  return seen;
}

async function violations(page) {
  const result = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  return result.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).slice(0, 5).join(', ')})`);
}

const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

for (const path of paths) {
  test(`when ${path} is opened, it passes axe, stays on this host and fits a 320px screen`, async ({ page, context, request, baseURL }) => {
    const seen = watch(page, baseURL);
    const response = await page.goto(path, { waitUntil: 'networkidle' });
    expect(response.status()).toBe(200);
    expect(response.headers()['content-security-policy']).toContain("default-src 'none'");
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://process-bible.koeda.me${path}`);
    for (const data of await page.locator('script[type="application/ld+json"]').allTextContents()) JSON.parse(data);
    const markdown = await request.get(await page.locator('link[rel="alternate"][type="text/markdown"]').getAttribute('href'));
    expect(markdown.status()).toBe(200);
    expect(markdown.headers()['content-type']).toContain('text/markdown');
    expect(seen.errors).toEqual([]);
    expect(await violations(page)).toEqual([]);
    await page.setViewportSize({ width: 320, height: 700 });
    expect(await overflow(page)).toBe(0);
    expect(await context.cookies()).toEqual([]);
    expect(seen.elsewhere).toEqual([]);
    expect(seen.errors).toEqual([]);
  });
}

for (const path of SAMPLES) {
  for (const [scheme, width] of [['dark', 1280], ['light', 390], ['dark', 390]]) {
    test(`when ${path} is shown in ${scheme} at ${width}px, it passes axe`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path, { waitUntil: 'networkidle' });
      expect(await violations(page)).toEqual([]);
    });
  }
}

test('when an address has no page, the answer is 404 with a way back', async ({ page }) => {
  const response = await page.goto('/no-such-page/');
  expect(response.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Page not found');
  await expect(page.locator('main a[href="/processes/"]')).toBeVisible();
});

test('when another name for a process is searched with the keyboard, its page opens and nothing leaves this host', async ({ page, baseURL }) => {
  const seen = watch(page, baseURL);
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.keyboard.press('/');
  const dialog = page.locator('dialog[data-search]');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('input')).toBeFocused();
  await dialog.locator('input').fill('daily stand-up');
  await expect(dialog.locator('.search-results a').first()).toContainText('Daily');
  expect(await violations(page)).toEqual([]);
  await page.keyboard.press('Tab');
  await expect(dialog.locator('.search-results a').first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/processes\/[a-z0-9-]+\/$/);
  await expect(page.getByRole('button', { name: 'Search', exact: true })).toBeVisible();
  await page.keyboard.press('/');
  await expect(page.locator('dialog[data-search]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[data-search]')).toBeHidden();
  expect(seen.elsewhere).toEqual([]);
  expect(seen.errors).toEqual([]);
});

test('when a search matches nothing, the dialog says what to try', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await page.locator('dialog input').fill('zzzzqqqq');
  await expect(page.locator('.search-status')).toContainText('Nothing matches');
});

test('when a layer filter is chosen, the list, the count and the address follow, and clearing restores them', async ({ page }) => {
  await page.goto('/processes/');
  const shown = page.locator('[data-item]:visible');
  const all = await shown.count();
  await page.getByLabel('Layer').selectOption({ index: 1 });
  const some = await shown.count();
  expect(some).toBeGreaterThan(0);
  expect(some).toBeLessThan(all);
  await expect(page.locator('[data-count]')).toContainText(String(some));
  await expect(page).toHaveURL(/\?layer=/);
  await page.reload();
  await expect(shown).toHaveCount(some);
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(shown).toHaveCount(all);
  await expect(page).toHaveURL(/\/processes\/$/);
});

for (const path of ['/processes/', '/processes/?layer=code-flow']) {
  test(`when the filter script arrives late on ${path}, the page on a phone hardly moves`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.route('**/filter.js', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      await route.continue();
    });
    await page.goto(path, { waitUntil: 'load' });
    const shift = await page.evaluate(
      () =>
        new Promise((resolve) => {
          let total = 0;
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) total += entry.value;
          }).observe({ type: 'layout-shift', buffered: true });
          setTimeout(() => resolve(total), 500);
        }),
    );
    expect(shift).toBeLessThan(0.1);
  });
}

test('when a problem is ticked with the keyboard and a question is answered, the list, the count and the address follow, and clearing restores them', async ({ page, baseURL }) => {
  const seen = watch(page, baseURL);
  await page.goto('/choose/', { waitUntil: 'networkidle' });
  const listed = page.locator('.results > [data-results] > .candidates > .candidate');
  await expect(listed).toHaveCount(0);
  await page.locator('summary', { hasText: 'We learn we were wrong too late' }).press('Enter');
  await page.getByLabel('Integration problems pile up until the end').press('Space');
  await expect(page).toHaveURL(/\/choose\/\?problem=late-integration$/);
  const problemOnly = await listed.count();
  expect(problemOnly).toBeGreaterThan(0);
  await expect(page.locator('[data-status]')).toHaveText(`${problemOnly} listed`);
  await page.locator('select[name="release-cadence"]').selectOption('continuous');
  await expect(page).toHaveURL(/release-cadence=continuous&problem=late-integration$/);
  await expect(page.locator('.candidate[data-id="trunk-based-development"] a[href^="https://"]').first()).toBeVisible();
  const both = await listed.count();
  await page.reload({ waitUntil: 'networkidle' });
  await expect(listed).toHaveCount(both);
  await expect(page.getByLabel('Integration problems pile up until the end')).toBeChecked();
  await page.getByRole('button', { name: 'Clear all' }).click();
  await expect(listed).toHaveCount(0);
  await expect(page).toHaveURL(/\/choose\/$/);
  expect(seen.elsewhere).toEqual([]);
  expect(seen.errors).toEqual([]);
});

test('when no process is free of a strain, the closest ones are shown with the condition they strain under', async ({ page }) => {
  await page.goto('/choose/?release-cadence=continuous&problem=multiple-versions');
  await expect(page.locator('.none')).toContainText('No process matches everything you chose');
  await expect(page.locator('.candidate[data-id="git-flow"] .reason-strains .lead')).toHaveText('Strains when you release continuously');
});

test('when no page speaks to the answers, the chooser says so instead of listing something', async ({ page }) => {
  await page.route('**/choose-index.json', async (route) => {
    const response = await route.fetch();
    const index = await response.json();
    await route.fulfill({ response, json: { ...index, processes: index.processes.map((process) => ({ ...process, fit: [] })) } });
  });
  await page.goto('/choose/?who-writes-code=people-with-ai-assistants');
  await expect(page.locator('.none')).toContainText('No page in the catalog');
  await expect(page.locator('.candidate')).toHaveCount(0);
});

test('when the list behind the chooser does not load, it says so and links to the problems', async ({ page }) => {
  await page.route('**/choose-index.json', (route) => route.abort());
  await page.goto('/choose/');
  await expect(page.locator('[data-results]')).toContainText('The list did not load');
  await expect(page.locator('[data-results] a[href="/problems/"]')).toBeVisible();
});

test('when choices are made on a 320px screen, nothing runs off the side and the count leads to the list', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(CHOSEN, { waitUntil: 'networkidle' });
  await page.locator('[data-jump]').click();
  await expect(page.locator('.candidate').first()).toBeInViewport();
  expect(await overflow(page)).toBe(0);
});

test('when the first Tab is pressed, a skip link leads to the content', async ({ page }) => {
  await page.goto('/processes/scrum/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await expect(page.locator('.skip')).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('when a block of commands is shown, its first line starts at the same place as the others', async ({ page }) => {
  await page.goto('/for-agents/');
  const code = page.locator('.prose pre > code').first();
  await expect(code).toContainText('claude plugin install');
  expect(await code.evaluate((element) => getComputedStyle(element).paddingLeft)).toBe('0px');
});

test('when a footnote number is followed, the source it names is on the same page', async ({ page }) => {
  await page.goto('/processes/scrum/');
  const cite = page.locator('sup.cite a').first();
  const target = await cite.getAttribute('href');
  await cite.click();
  await expect(page.locator(target)).toBeInViewport();
  await expect(page.locator(`${target} a[href^="https://"]`).first()).toBeVisible();
});

test('when a figure is opened by itself, it draws with its styles and no policy error', async ({ page, baseURL }) => {
  await page.goto('/processes/scrum/');
  const source = await page.locator('figure.diagram figcaption a').first().getAttribute('href');
  const seen = watch(page, baseURL);
  const response = await page.goto(source, { waitUntil: 'networkidle' });
  expect(response.headers()['content-security-policy']).toContain("style-src 'unsafe-inline'");
  expect(seen.errors).toEqual([]);
});

for (const colorScheme of ['light', 'dark']) {
  test(`when a figure is drawn in a page in ${colorScheme}, every part looks as it does in its file`, async ({ page }) => {
    const look = (selector) =>
      page.locator(selector).first().evaluate((svg) =>
        [svg, ...svg.querySelectorAll('rect, path, circle, polygon, text')].map((part) => {
          const style = getComputedStyle(part);
          const names = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'opacity', 'font-family', 'font-size', 'font-weight', 'letter-spacing', 'text-anchor'];
          return [part.tagName, ...names.map((name) => style.getPropertyValue(name))].join(' | ');
        }),
      );
    await page.emulateMedia({ colorScheme });
    for (const path of ['/processes/scrum/', '/processes/kanban-method/', '/compare/branching-models/']) {
      await page.goto(path);
      const source = await page.locator('figure.diagram figcaption a').first().getAttribute('href');
      const inPage = await look('figure.diagram > svg');
      await page.goto(source);
      expect(inPage.length).toBeGreaterThan(10);
      expect(inPage).toEqual(await look('svg'));
    }
  });
}

test('when a figure is drawn in a wide font, every label stays inside its frame and clear of lines and other labels', async ({ page }) => {
  const files = [...FIGURES, ...MAP_FIGURES];
  test.setTimeout(files.length * 500);
  const faults = [];
  for (const file of files) {
    await page.setContent(readFileSync(file, 'utf8'));
    await page.addStyleTag({ content: WIDE_FONT });
    const found = await page.evaluate(async () => {
      const faces = await Promise.all(['400', '700'].map((weight) => document.fonts.load(`${weight} 14px Wide`)));
      if (faces.some((loaded) => !loaded.length)) return ['the wide font did not load'];
      const frame = document.querySelector('svg').viewBox.baseVal;
      const strokes = [...document.querySelectorAll('path')].flatMap((path) =>
        Array.from({ length: Math.ceil(path.getTotalLength()) + 1 }, (_, at) => path.getPointAtLength(at)),
      );
      const labels = [...document.querySelectorAll('text')].map((label) => ({ words: label.textContent, box: label.getBBox() }));
      const outside = ({ box }) => box.x < frame.x || box.y < frame.y || box.x + box.width > frame.x + frame.width || box.y + box.height > frame.y + frame.height;
      const crossed = ({ box }) => strokes.some(({ x, y }) => x > box.x + 2 && x < box.x + box.width - 2 && y > box.y + box.height * 0.25 && y < box.y + box.height * 0.8);
      const meet = (a, b) => a.x + 1 < b.x + b.width && b.x + 1 < a.x + a.width && a.y + 3 < b.y + b.height - 3 && b.y + 3 < a.y + a.height - 3;
      return [
        ...labels.filter(outside).map((label) => `outside the frame: ${label.words}`),
        ...labels.filter(crossed).map((label) => `crossed by a line: ${label.words}`),
        ...labels.flatMap((one, i) => labels.slice(i + 1).filter((other) => meet(one.box, other.box)).map((other) => `covering another: ${one.words} / ${other.words}`)),
      ];
    });
    faults.push(...found.map((fault) => `${file}: ${fault}`));
  }
  expect(FIGURES.length).toBeGreaterThan(0);
  expect(MAP_FIGURES.length).toBeGreaterThan(0);
  expect(faults).toEqual([]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('when JavaScript is off, every process is listed and no control that needs it is shown', async ({ page }) => {
    await page.goto('/processes/');
    await expect(page.locator('[data-filters]')).toBeHidden();
    await expect(page.locator('[data-search-open]')).toBeHidden();
    expect(await page.locator('[data-item]:visible').count()).toBeGreaterThan(0);
  });

  test('when JavaScript is off, the chooser leads from a list of problems to the processes that answer them', async ({ page }) => {
    await page.goto('/choose/');
    await expect(page.locator('[data-choose]')).toBeHidden();
    await page.getByRole('link', { name: 'Integration problems pile up until the end' }).click();
    await expect(page.locator('main a[href="/processes/trunk-based-development/"]').first()).toBeVisible();
  });

  test('when a process is chosen on the map with JavaScript off, only the figure of its surroundings is shown', async ({ page }) => {
    await page.goto('/map/', { waitUntil: 'networkidle' });
    const shown = page.locator('.around:visible');
    await expect(shown).toHaveCount(1);
    const second = page.locator('.around').nth(1);
    const id = await second.getAttribute('id');
    await page.goto(`/map/#${id}`);
    await expect(shown).toHaveCount(1);
    await expect(shown).toHaveAttribute('id', id);
  });
});

test.describe('on a touch screen', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });

  for (const path of ['/', CHOSEN, '/processes/', '/processes/scrum/', '/problems/', '/problems/plan-cannot-change/', '/map/']) {
    test(`when ${path} is shown on a phone, every control and list link is at least 44px high`, async ({ page }) => {
      await page.goto(path, { waitUntil: 'networkidle' });
      const controls = '.site-header a, .site-header button, .filters select, .filters button, .choose summary, .choose .option, .choose select, .choose button, .choose-bar a, .candidate h3 a, .site-footer a, .rows li > a, .index-list a, .jump a, .breadcrumb a, .toc a, .toc summary, .listed-under a, .relations dd > a, .back, .as-table summary, .as-table td > a';
      const small = await page.locator(controls).evaluateAll((nodes) =>
        nodes
          .filter((node) => node.checkVisibility())
          .map((node) => [node.textContent.trim().slice(0, 30), Math.round(node.getBoundingClientRect().height)])
          .filter(([, height]) => height < 44),
      );
      expect(small).toEqual([]);
    });
  }
});
