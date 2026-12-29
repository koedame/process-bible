import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from '@playwright/test';

const font = readFileSync(resolve('node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2')).toString('base64');
const icon = readFileSync(resolve('public/favicon.svg'), 'utf8');

const card = `<!doctype html><style>
  @font-face { font-family: Serif; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 200 900; }
  body { margin: 0; width: 1200px; height: 630px; background: #ffffff; color: #1f2328; font-family: Serif; }
  svg { position: absolute; left: 0; top: 0; }
  h1 { position: absolute; left: 96px; top: 318px; margin: 0; font-size: 104px; font-weight: 650; }
  p { position: absolute; left: 98px; top: 462px; margin: 0; font-size: 38px; color: #59636e; width: 980px; line-height: 1.35; }
</style>
<svg width="1200" height="630" viewBox="0 0 1200 630">
  <line x1="96" y1="250" x2="1104" y2="250" stroke="#d1d9e0" stroke-width="3"/>
  <path d="M140 250C240 40 880 40 1040 228" fill="none" stroke="#8250df" stroke-width="10" stroke-linecap="round"/>
  <circle cx="140" cy="250" r="18" fill="#8250df"/>
  <path d="M1046 214l30 36-30 30-30-30z" fill="#8250df"/>
</svg>
<h1>Process Bible</h1>
<p>Ways of working: what each one solves, what it does not, and how to start.</p>`;

const browser = await chromium.launch();
const shot = async (html, width, height, transparent) => {
  const page = await browser.newPage({ viewport: { width, height }, colorScheme: 'light' });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ omitBackground: transparent });
  await page.close();
  return png;
};
const framed = (size, pad, background) =>
  `<!doctype html><body style="margin:0;background:${background}"><div style="padding:${pad}px">${icon.replace('<svg ', `<svg width="${size - pad * 2}" height="${size - pad * 2}" `)}</div></body>`;

writeFileSync(resolve('public/og.png'), await shot(card, 1200, 630, false));
writeFileSync(resolve('public/apple-touch-icon.png'), await shot(framed(180, 22, '#ffffff'), 180, 180, false));

const small = await shot(framed(48, 0, 'transparent'), 48, 48, true);
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(48, 6);
header.writeUInt8(48, 7);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(small.length, 14);
header.writeUInt32LE(22, 18);
writeFileSync(resolve('public/favicon.ico'), Buffer.concat([header, small]));

await browser.close();
