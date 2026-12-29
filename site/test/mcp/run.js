import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const directory = mkdtempSync(join(tmpdir(), 'pb-mcp-trace-'));
const file = join(directory, 'trace.log');
const { status, signal } = spawnSync(process.execPath, ['--test', '--test-timeout=120000', 'test/mcp/*.test.js'], {
  cwd: resolve(import.meta.dirname, '../..'),
  env: { ...process.env, MCP_TEST_TRACE: file },
  stdio: 'inherit',
});
if (status !== 0 && existsSync(file)) {
  process.stdout.write(`\n--- wrangler dev output and requests of the failed run (${signal ?? `exit ${status}`}) ---\n`);
  process.stdout.write(readFileSync(file, 'utf8'));
}
rmSync(directory, { recursive: true, force: true });
process.exitCode = status ?? 1;
