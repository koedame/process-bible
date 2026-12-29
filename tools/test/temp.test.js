import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { test } from 'node:test';

const helpers = new URL('./helpers.js', import.meta.url).href;

test('when a test process that made temporary directories ends, none of them are left behind', () => {
  const script = `
    import { tempDir, validBundle } from ${JSON.stringify(helpers)};
    console.log(JSON.stringify([tempDir('pb-temp-'), validBundle()]));
  `;
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' });
  assert.equal(child.status, 0, child.stderr);
  const dirs = JSON.parse(child.stdout);
  assert.equal(dirs.length, 2);
  for (const dir of dirs) assert.equal(existsSync(dir), false, dir);
});
