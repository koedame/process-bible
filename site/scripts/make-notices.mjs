import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const shipped = ['@fontsource-variable/source-serif-4'];

const notices = shipped.map((name) => {
  const dir = resolve('node_modules', name);
  const { version, license } = JSON.parse(readFileSync(resolve(dir, 'package.json'), 'utf8'));
  return `${name} ${version} (${license})\n\n${readFileSync(resolve(dir, 'LICENSE'), 'utf8').trim()}\n`;
});

writeFileSync(resolve('dist', 'THIRD-PARTY-NOTICES.txt'), `Third-party material served by this site\n\n${notices.join('\n----\n\n')}`);
