import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertFinding, check, edit, validBundle } from './helpers.js';

const page = 'processes/kanban-method.md';
const why = '    why: Work can be reordered until it is started.';

for (const markup of ['**Our reading:** work moves.', 'Run `git pull` first.', 'See [Scrum](scrum.md).', 'Work moves.[^guide]']) {
  test(`when a frontmatter string holds Markdown such as ${markup}, it is reported`, () => {
    const dir = validBundle();
    edit(dir, page, why, `    why: "${markup}"`);
    assertFinding(check(dir), 'markdown-in-frontmatter', { path: `en/${page}`, message: /x-pb-fit\[0\]\.why/ });
  });
}

test('when a source address holds brackets or underscores, nothing is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'url: https://kanban.university/kanban-guide/', 'url: https://kanban.university/a_(b)/[c](d)');
  assert.deepEqual(check(dir).filter((f) => f.code === 'markdown-in-frontmatter'), []);
});
