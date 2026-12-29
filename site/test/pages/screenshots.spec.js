import { test } from '@playwright/test';

const PAGES = [
  ['home', '/'],
  ['choose', '/choose/?requirements=evolving&release-cadence=continuous&problem=late-integration'],
  ['processes', '/processes/'],
  ['process', '/processes/scrum/'],
  ['problem', '/problems/plan-cannot-change/'],
  ['about', '/about/'],
  ['map', '/map/'],
];

for (const [name, path] of PAGES) {
  for (const scheme of ['light', 'dark']) {
    for (const width of [390, 1280]) {
      test(`when ${path} is shown in ${scheme} at ${width}px, it is captured`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        await page.setViewportSize({ width, height: width < 600 ? 844 : 800 });
        await page.goto(path, { waitUntil: 'networkidle' });
        await page.screenshot({ path: `test-results/screenshots/${name}-${width}-${scheme}.png`, fullPage: true });
      });
    }
  }
}
